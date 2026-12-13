/**
 * 사용 후기 설문(최종 시안 A+). 문구 기준은 Claude Docs 검토 문서의 "설문 v3 반영본" 탭.
 * 한 화면에 질문 하나. 8·9번의 후속 질문은 따로 화면을 두지 않고 같은 화면 아래에 연다.
 */

export type Section = "가치" | "핵심 기능" | "나에 대해";
export const SECTIONS: Section[] = ["가치", "핵심 기능", "나에 대해"];

/** 선택지. ex 는 회색 예시(7번 직무) */
export type Opt = { label: string; ex?: string };

export type Question = {
  id: string;
  section: Section;
  type: "single" | "multi" | "text";
  title: string;
  help?: string;
  opts?: Opt[];
  /** 복수 선택 최대 개수 */
  max?: number;
  /** false 면 아무것도 안 골라도 넘어갈 수 있다(건너뛰기) */
  required?: boolean;
  /** 이 선택지를 고르면 직접 입력란이 열린다 */
  other?: string;
  /** 이 선택지를 고르면 나머지 선택이 풀린다("없어요" 류) */
  exclusive?: string;
  /** 사람마다 선택지 순서를 섞는다(첫 항목 쏠림 방지) */
  shuffle?: boolean;
  /** 같은 화면의 선택 입력란 */
  input?: { label: string; placeholder: string };
  /** 3~5번: 기능 다시 보기 시트 */
  preview?: { kind: "filter" | "article"; label: string };
  /** 같은 화면 아래에 열리는 후속 질문 */
  /** 같은 화면 아래에 열리는 후속 질문. 답마다 다른 후속 질문을 둘 수 있다 */
  follow?: Follow[];
  /** text 질문의 placeholder */
  placeholder?: string;
};

export type Follow = {
  id: string;
  when: (v: string) => boolean;
  title: string;
  opts: Opt[];
  /** 해당하는 것을 모두 고르는 후속 질문 */
  multi?: boolean;
  help?: string;
};

/** 지금 답에 맞는 후속 질문(없으면 undefined) */
export function followOf(q: Question, v: unknown): Follow | undefined {
  return typeof v === "string" ? q.follow?.find((f) => f.when(v)) : undefined;
}

const o = (...labels: string[]): Opt[] => labels.map((label) => ({ label }));
const OTHER = "기타 (직접 입력)";

export const QUESTIONS: Question[] = [
  {
    id: "q3",
    section: "핵심 기능",
    type: "single",
    title: "탐색 탭의 주제 필터로 원하는 글을 찾는 데 얼마나 도움이 됐나요?",
    preview: { kind: "filter", label: "주제 필터 다시 보기" },
    opts: o("매우 도움이 됐어요", "도움이 됐어요", "보통이에요", "별로 도움이 안 됐어요", "전혀 도움이 안 됐어요"),
    input: { label: "주제 필터에 대해 하고 싶은 말이 있다면 적어 주세요 (선택)", placeholder: "'찾는 주제가 없었어요', '주제를 추가해주세요' 등 자유롭게 작성해 주세요." },
  },
  {
    id: "q4",
    section: "핵심 기능",
    type: "multi",
    max: 2,
    title: "아티클 본문에서 가장 도움이 된 부분은 무엇인가요?",
    help: "최대 2개까지 고를 수 있어요.",
    preview: { kind: "article", label: "본문 다시 보기" },
    opts: o("한 문장 요약", "핵심 인사이트예요", "원문은 이렇게 말해요", "업무에 적용해보세요"),
  },
  {
    id: "q5",
    section: "핵심 기능",
    type: "single",
    title: "아티클 본문의 길이와 내용은 어땠나요?",
    preview: { kind: "article", label: "본문 다시 보기" },
    opts: o("딱 좋아요", "더 자세했으면 좋겠어요", "더 짧았으면 좋겠어요"),
    input: { label: "본문에 더 있었으면 하는 내용이나 기능이 있다면 적어 주세요 (선택)", placeholder: "'본문 하이라이트', '특정 문장 코멘트' 등 자유롭게 작성해 주세요." },
  },
  {
    id: "q6",
    section: "핵심 기능",
    type: "text",
    title: "그 밖에 크럼빗을 사용하면서 아쉬웠던 점이나 바라는 점, 칭찬할 점이 있다면 알려주세요",
    placeholder: "솔직한 피드백이 서비스 개선에 도움이 되니 편하게 말씀해 주세요.",
  },
  {
    id: "q1",
    section: "가치",
    type: "single",
    title: "크럼빗을 더 이상 쓸 수 없다면, 어떨 것 같나요?",
    opts: o("매우 아쉬울 것 같아요", "조금 아쉬울 것 같아요", "아쉽지 않을 것 같아요"),
  },
  {
    id: "q2",
    section: "가치",
    type: "multi",
    max: 3,
    title: "어떤 순간에 크럼빗이 가장 도움이 될 것 같나요?",
    help: "최대 3개까지 고를 수 있어요.",
    opts: o(
      "해외 아티클의 핵심만 빠르게 얻고 싶을 때",
      "영어 원문을 읽기 부담스러울 때",
      "업무에 적용할 인사이트를 찾을 때",
      "디자인 트렌드를 놓치고 싶지 않을 때",
      "포트폴리오 또는 면접을 준비할 때",
    ),
  },
  {
    id: "q7",
    section: "나에 대해",
    type: "single",
    title: "어떤 일을 하고 계세요?",
    help: "취업을 준비 중이라면 희망하는 직무를 골라 주세요.",
    opts: [
      { label: "UXUIㆍ프로덕트 디자이너", ex: "앱, 웹 등" },
      { label: "그래픽ㆍBX 디자이너", ex: "브랜드, 편집 등" },
      { label: "콘텐츠 디자이너", ex: "마케팅, SNS 등" },
      { label: "그 외 디자이너", ex: "모션, 산업, 공간 등" },
      { label: "기획자ㆍPM" },
      { label: "개발자" },
      { label: OTHER },
    ],
    other: OTHER,
  },
  {
    id: "q8",
    section: "나에 대해",
    type: "single",
    // 7번에서 고른 일(지금 하는 일 또는 희망 직무)을 실무로 해 봤는지만 묻는다. 지금 재직 중이 아니어도(이직·휴직·프리랜서) 해 봤으면 "있어요"
    title: "그 일을 실무로 해 본 경험이 있나요?",
    help: "지금 쉬고 있어도 해 본 적이 있다면 '있어요'를 골라 주세요.",
    opts: o("네, 실무 경험이 있어요.", "아직 없어요. 취업을 준비하고 있어요."),
    follow: [
      {
        id: "q8_1",
        when: (v) => v === "네, 실무 경험이 있어요.",
        title: "실무 경력은 얼마나 되나요?",
        opts: o("1년 미만", "1~3년", "4~7년", "8년 이상"),
      },
    ],
  },
  {
    id: "q9",
    section: "나에 대해",
    type: "single",
    title: "프로덕트 디자인 관련 정보는 어느 매체를 통해서 보세요?",
    opts: [
      { label: "해외 매체 위주로 봐요", ex: "Medium, NN/G, YouTube 등" },
      { label: "국내 매체 위주로 봐요", ex: "국내 기업 블로그, 브런치, 요즘 IT 등" },
      { label: "국내, 해외 매체 모두 봐요" },
      { label: "거의 챙겨 보지 않아요" },
    ],
    follow: [
      {
        id: "q9_1",
        when: (v) => v !== "거의 챙겨 보지 않아요",
        title: "주로 어떤 형태로 보세요?",
        opts: o("글 위주로 봐요", "영상 위주로 봐요", "글, 영상을 비슷한 비율로 봐요"),
      },
    ],
  },
  {
    id: "q10_1",
    section: "나에 대해",
    type: "single",
    title: "해외 아티클(글, 영상)에 관심 있으세요?",
    opts: o("관심 있어서 챙겨봐요", "관심은 있지만 잘 안 보게 돼요", "관심이 없어요"),
    follow: [
      {
        id: "q10_1_form",
        when: (v) => v === "관심 있어서 챙겨봐요",
        title: "글과 영상 중 어떤 걸 더 많이 보세요?",
        opts: o("글을 더 많이 봐요", "영상을 더 많이 봐요", "비슷하게 봐요"),
      },
      {
        id: "q10_1_want",
        when: (v) => v === "관심은 있지만 잘 안 보게 돼요",
        title: "글과 영상 중 어디에 더 관심이 가세요?",
        opts: o("글에 더 관심이 가요", "영상에 더 관심이 가요", "둘 다 비슷해요"),
      },
      {
        id: "q10_1_why",
        when: (v) => v === "관심이 없어요",
        title: "관심이 없는 이유는 무엇인가요?",
        multi: true,
        help: "해당하는 것을 모두 골라 주세요.",
        opts: o(
          "영어로 된 콘텐츠가 부담돼요",
          "국내 콘텐츠로도 충분해요",
          "제 업무와 거리가 멀게 느껴져요",
          "어디서 찾아봐야 할지 몰라요",
        ),
      },
    ],
  },
  {
    id: "q10_2",
    section: "나에 대해",
    type: "multi",
    title: "해외 아티클 원문 어디서 보세요?",
    help: "해당하는 것을 모두 골라 주세요.",
    opts: o(
      "Nielsen Norman Group",
      "Medium",
      "Figma Blog",
      "The Verge",
      "TechCrunch",
      "Hacker News",
      "GeekNews",
      "개인 또는 기업 뉴스레터",
      "YouTube",
      "LinkedIn",
      "X(Twitter)",
      "Instagram",
      "Threads",
      OTHER,
      "따로 챙겨 보는 곳은 없어요",
    ),
    other: OTHER,
    exclusive: "따로 챙겨 보는 곳은 없어요",
  },
  {
    id: "q10_3",
    section: "나에 대해",
    type: "multi",
    title: "해외 아티클을 볼 때 어떤 어려움이 있나요?",
    help: "해당하는 것을 모두 골라 주세요.",
    opts: o(
      "영어를 해석하는 데 시간이 오래 걸려요",
      "모르는 표현이 많아요",
      "좋은 아티클을 찾기 어려워요",
      "내용을 업무에 어떻게 쓸지 모르겠어요",
      "볼 시간이 없어요",
      OTHER,
      "특별한 어려움은 없어요",
    ),
    other: OTHER,
    exclusive: "특별한 어려움은 없어요",
  },
];

export const Q: Record<string, Question> = Object.fromEntries(QUESTIONS.map((q) => [q.id, q]));

export type Answers = Record<string, string | string[] | undefined>;

/** 질문 다음 화면. "contact" 는 추첨 응모 단계 */
export function nextOf(id: string, a: Answers): string {
  if (id === "q10_1" && a.q10_1 === "관심이 없어요") return "contact";
  const i = QUESTIONS.findIndex((q) => q.id === id);
  return QUESTIONS[i + 1]?.id ?? "contact";
}

/** 지금 답으로 예상되는 질문 경로(연락처 제외). 아직 답하지 않은 분기는 질문이 많은 쪽으로 본다. */
export function pathOf(a: Answers): string[] {
  const out: string[] = [];
  let id = QUESTIONS[0].id;
  while (id !== "contact") {
    out.push(id);
    id = id === "q10_1" && !a.q10_1 ? "q10_2" : nextOf(id, a);
  }
  return out;
}

/** 이 질문의 답이 다 됐는지(다음 버튼 활성) */
export function isAnswered(q: Question, a: Answers): boolean {
  const v = a[q.id];
  if (q.type === "text") return true;
  if (q.type === "multi") return q.required === false || (Array.isArray(v) && v.length > 0);
  if (typeof v !== "string") return false;
  const f = followOf(q, v);
  if (!f) return true;
  const fv = a[f.id];
  return f.multi ? Array.isArray(fv) && fv.length > 0 : typeof fv === "string";
}

export const PHONE_OK = /^01[016789]-\d{3,4}-\d{4}$/;
export function formatPhone(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length < 4) return d;
  if (d.length < 8) return `${d.slice(0, 3)}-${d.slice(3)}`;
  return `${d.slice(0, 3)}-${d.slice(3, d.length - 4)}-${d.slice(-4)}`;
}

/** 이 기기에 보관하는 임시 답(다시 들어오면 이어서). 번호는 보관하지 않는다. */
const DRAFT_KEY = "crumbit:review:draft";
const DONE_KEY = "crumbit:review:done";
const LOCAL_KEY = "crumbit:review:local"; // Supabase 없이 돌릴 때 제출본

export type Draft = { step: string; answers: Answers };

export function readDraft(): Draft | null {
  try {
    const v = JSON.parse(localStorage.getItem(DRAFT_KEY) ?? "null") as Draft | null;
    return v && typeof v.step === "string" && v.answers ? v : null;
  } catch {
    return null;
  }
}
export function writeDraft(d: Draft) {
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(d));
  } catch {
    /* 저장소를 못 써도 흐름은 계속 */
  }
}
export function clearDraft() {
  try {
    localStorage.removeItem(DRAFT_KEY);
  } catch {
    /* 무시 */
  }
}
export function isDone() {
  try {
    return localStorage.getItem(DONE_KEY) === "1";
  } catch {
    return false;
  }
}
export function markDone(answers: Answers, local: boolean) {
  try {
    localStorage.setItem(DONE_KEY, "1");
    if (local) localStorage.setItem(LOCAL_KEY, JSON.stringify({ answers, at: Date.now() }));
  } catch {
    /* 무시 */
  }
}
