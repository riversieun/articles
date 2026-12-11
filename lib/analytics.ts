import mixpanel from "mixpanel-browser";
import * as amplitude from "@amplitude/analytics-browser";
import { lib } from "./content";

const MIXPANEL_TOKEN = process.env.NEXT_PUBLIC_MIXPANEL_TOKEN;
const AMPLITUDE_KEY = process.env.NEXT_PUBLIC_AMPLITUDE_API_KEY;
let started = false;

/** 분석에서 제외하는 경로. 디자인 시스템 페이지는 내부 확인용이라 집계하지 않는다. */
const UNTRACKED_PATH = /^\/design-system(\/|$)/;
const UNTRACKED_URL = /^https?:\/\/[^/]+\/design-system(\/|\?|#|$)/; // Amplitude 제외 목록은 전체 URL과 비교한다
/** 제외 경로이거나, 설문의 "기능 다시 보기" 시트 안(iframe)에서 띄운 화면이면 수집하지 않는다 */
const onUntrackedPath = () =>
  typeof window !== "undefined" && (UNTRACKED_PATH.test(window.location.pathname) || window.self !== window.top);

/** 디자인 버전. 리디자인(v2) 이후 모든 이벤트에 붙는다. 값이 없는 옛 데이터는 v1이다. 디자인을 크게 바꿀 때 올린다. */
const DESIGN_VERSION = "v2";
/** 배포 환경. Vercel이 NEXT_PUBLIC_VERCEL_ENV 로 production / preview / development 를 알려 준다. 없으면 빌드 모드로 가른다. */
const APP_ENV = process.env.NEXT_PUBLIC_VERCEL_ENV ?? (process.env.NODE_ENV === "development" ? "development" : "production");
/** 운영자 본인 기기 표시. `?internal=1` 로 한 번 열면 이 브라우저에 남고, `?internal=0` 으로 지운다. 브라우저·주소(origin)마다 따로 켠다. */
const INTERNAL_KEY = "articles:is-internal";

function readInternal(): boolean {
  try {
    const q = new URLSearchParams(window.location.search).get("internal");
    if (q === "1") localStorage.setItem(INTERNAL_KEY, "1");
    else if (q === "0") localStorage.removeItem(INTERNAL_KEY);
    return localStorage.getItem(INTERNAL_KEY) === "1";
  } catch {
    return false; // 저장소를 못 쓰면(사생활 보호 모드 등) 외부 사용자로 본다
  }
}

/** 모든 이벤트에 붙는 공통 속성. 초기화 때 한 번 정하고 이후 바꾸지 않는다. */
let commonProps: { design_version: string; env: string; is_internal: boolean } | null = null;

/** 로그인 진입 경로. Login Button Clicked / Login Completed 의 trigger 값. */
export type LoginTrigger = "profile" | "backup_prompt";

/** 글 단위 이벤트에 공통으로 붙이는 속성. 값은 콘텐츠 데이터에서 가져온다. */
export function articleProps(aid: string) {
  const a = lib.byId[aid];
  return { article_id: aid, source: a?.src, content_type: a?.kind };
}

/**
 * 글을 어디서 열었는지는 Article Opened 를 보내는 목록 쪽만 안다. 상세 화면의 Article Viewed 가 이 값을 읽을 수 있게
 * 이 탭의 sessionStorage 에 글별로 남긴다. 기록이 없으면(링크로 바로 들어옴) `direct` 다.
 */
const ENTRY_KEY = "articles:article-entry";
type ArticleEntry = { entry_point: string; position?: number };

function readEntries(): Record<string, ArticleEntry> {
  try {
    return JSON.parse(sessionStorage.getItem(ENTRY_KEY) ?? "{}") as Record<string, ArticleEntry>;
  } catch {
    return {};
  }
}

/** 목록·카드에서 글을 눌렀을 때 보낸다. Article Opened 이벤트와 진입 경로 기록을 한 번에 처리한다. */
export function trackArticleOpened(aid: string, entryPoint: string, position: number) {
  try {
    const map = readEntries();
    map[aid] = { entry_point: entryPoint, position };
    sessionStorage.setItem(ENTRY_KEY, JSON.stringify(map));
  } catch {
    // 저장소를 못 써도 이벤트는 보낸다
  }
  track("Article Opened", { ...articleProps(aid), entry_point: entryPoint, position });
}

/** 아티클 상세 화면에 들어왔을 때 보낸다. 목록을 거치지 않았으면 entry_point 는 `direct`. */
export function trackArticleViewed(aid: string) {
  const e = readEntries()[aid];
  track("Article Viewed", {
    ...articleProps(aid),
    entry_point: e?.entry_point ?? "direct",
    ...(e?.position !== undefined ? { position: e.position } : {}),
  });
}

/**
 * Amplitude 세션 리플레이. 운영 배포와 운영자 확인용 기기(`?internal=1`)에서만 녹화한다.
 * 제외 경로·설문의 미리보기 iframe에서 시작하면 켜지 않는다. 번들이 커서 필요할 때만 불러온다.
 * 가리는 법: 입력란은 기본(medium)으로 가려지고, 유저가 쓴 글·이메일은 `amp-mask`, 설문 답 영역은 `amp-block`을 건다.
 */
function startSessionReplay(isInternal: boolean) {
  if ((APP_ENV !== "production" && !isInternal) || onUntrackedPath()) return;
  import("@amplitude/plugin-session-replay-browser")
    .then(({ sessionReplayPlugin }) => {
      amplitude.add(sessionReplayPlugin({ sampleRate: 1, privacyConfig: { defaultMaskLevel: "medium" } }));
    })
    .catch(() => {
      // 녹화 코드를 못 불러와도 이벤트 수집은 계속한다
    });
}

/** 브라우저에서 한 번만 두 도구를 초기화한다. 키가 없는 쪽은 조용히 건너뛴다. */
export function initAnalytics(): boolean {
  if (typeof window === "undefined") return false;
  if (!started) {
    started = true;
    commonProps = { design_version: DESIGN_VERSION, env: APP_ENV, is_internal: readInternal() };
    if (MIXPANEL_TOKEN) {
      mixpanel.init(MIXPANEL_TOKEN, {
        autocapture: false,
        track_pageview: false,
        persistence: "localStorage",
        debug: process.env.NODE_ENV !== "production",
      });
      mixpanel.register(commonProps);
    }
    if (AMPLITUDE_KEY) {
      startSessionReplay(commonProps.is_internal);
      amplitude.init(AMPLITUDE_KEY, {
        flushQueueSize: 1, // 이벤트마다 바로 전송 (기본값은 30개 또는 1초 단위로 묶어서 전송)
        flushIntervalMillis: 500,
        autocapture: {
          pageViews: { trackOn: () => !onUntrackedPath() },
          sessions: true,
          formInteractions: true,
          fileDownloads: true,
          elementInteractions: { pageUrlExcludelist: [UNTRACKED_URL] }, // 클릭은 기본값이 꺼짐이라 명시(켜기). 제외 경로만 뺀다
        },
      });
      // 위 옵션으로 못 거르는 자동 이벤트(예: Viewport Content Updated)까지 제외 경로에서 온 것은 전송 전에 버린다.
      amplitude.add({
        name: "exclude-untracked-paths",
        type: "before",
        setup: async () => undefined,
        execute: async (event) => {
          const props = event.event_properties as Record<string, unknown> | undefined;
          const url = props?.["[Amplitude] Page URL"]; // 자동 이벤트는 URL만 있고 경로 속성은 없을 수 있다
          const path = props?.["[Amplitude] Page Path"];
          const excluded =
            (typeof url === "string" && UNTRACKED_URL.test(url)) || (typeof path === "string" && UNTRACKED_PATH.test(path));
          return excluded ? null : event;
        },
      });
      // 직접 보낸 이벤트뿐 아니라 자동 수집 이벤트에도 공통 속성(design_version·env·is_internal)을 붙인다.
      amplitude.add({
        name: "common-properties",
        type: "enrichment",
        setup: async () => undefined,
        execute: async (event) => {
          event.event_properties = { ...event.event_properties, ...commonProps };
          return event;
        },
      });
      // 본인 기기 코호트를 사용자 속성으로도 만들 수 있게 한다. (is_guest와 같은 방식)
      amplitude.identify(new amplitude.Identify().set("is_internal", commonProps.is_internal));
    }
  }
  return !!(MIXPANEL_TOKEN || AMPLITUDE_KEY);
}

/** 같은 이름·속성으로 Mixpanel과 Amplitude에 보낸다. 코멘트·생각 본문 같은 유저 텍스트는 보내지 않는다. */
export function track(event: string, props?: Record<string, unknown>) {
  if (onUntrackedPath() || !initAnalytics()) return;
  if (MIXPANEL_TOKEN) mixpanel.track(event, props);
  if (AMPLITUDE_KEY) amplitude.track(event, props);
}

/** 로그인(Supabase) 후 호출: 두 도구에 같은 사용자 ID를 넣는다. 이메일 대신 내부 ID(user.id)를 쓴다. */
export function identifyUser(userId: string) {
  if (!initAnalytics()) return;
  if (MIXPANEL_TOKEN) mixpanel.identify(userId);
  if (AMPLITUDE_KEY) amplitude.setUserId(userId);
}

/** 로그인 상태가 바뀔 때마다 호출: 이후 모든 이벤트에 is_guest가 붙는다. (Mixpanel은 register, Amplitude는 사용자 속성) */
export function setGuestState(guest: boolean) {
  if (!initAnalytics()) return;
  if (MIXPANEL_TOKEN) mixpanel.register({ is_guest: guest });
  if (AMPLITUDE_KEY) amplitude.identify(new amplitude.Identify().set("is_guest", guest));
}

/** 로그아웃 시 호출: 다음 사용자와 섞이지 않게 두 도구의 사용자를 초기화한다. */
export function resetUser() {
  if (!initAnalytics()) return;
  if (MIXPANEL_TOKEN) mixpanel.reset();
  if (AMPLITUDE_KEY) amplitude.reset();
  // reset()이 등록해 둔 속성을 지우므로 공통 속성과 게스트 상태를 다시 등록한다. (Amplitude의 공통 속성은 플러그인이 붙이므로 그대로다)
  if (MIXPANEL_TOKEN && commonProps) mixpanel.register(commonProps);
  if (AMPLITUDE_KEY && commonProps) amplitude.identify(new amplitude.Identify().set("is_internal", commonProps.is_internal));
  setGuestState(true);
}
