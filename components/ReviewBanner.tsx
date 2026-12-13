"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { isDone } from "@/lib/review";
import { track } from "@/lib/analytics";

/**
 * 홈의 사용 후기 안내 배너(연보라 면 + 말풍선 일러스트, Figma 홈 프레임). 누르면 서비스 안 설문(/review)으로 간다.
 * 배너 폭이 480px을 넘으면(넓은 휴대폰·태블릿·PC) 글(최대 320px)과 일러스트를 한 덩어리로 배너 가운데에 둔다. 그보다 좁으면 글이 남은 폭을 채운다.
 * 설문을 제출한 기기에서는 보이지 않는다. 피드백을 충분히 받은 뒤에는 이 컴포넌트와 Home 의 <ReviewBanner /> 한 줄을 지우면 된다.
 */
export function ReviewBanner() {
  // 설문을 제출한 기기에서는 배너를 숨긴다. 완료 화면 "확인했어요"로 홈에 오는 클라이언트 이동에서는 렌더 때 바로 읽어
  // 배너가 잠깐 보였다 사라지지 않게 한다(useEffect 로 확인하면 한 번 그려진 뒤 숨었다). 서버 렌더·첫 수화 때만 서버 값(false)을 쓴다.
  const done = useSyncExternalStore(noop, isDone, () => false);
  if (done) return null;
  return (
    <section aria-label="사용 후기 안내" className="px-6 pt-3 pb-2">
      <Link
        href="/review"
        onClick={() => track("Home Banner Clicked", { banner: "review" })}
        className="@container flex w-full items-center justify-center gap-4 rounded-card bg-pd-note px-6 py-5 text-left text-pd-ink no-underline"
      >
        <span className="flex min-w-0 flex-1 flex-col gap-1 @min-[480px]:max-w-[320px] @min-[480px]:flex-none">
          <span className="text-title-sm font-semibold tracking-body">크럼빗 사용 후기를 들려주세요</span>
          <span className="text-body-md tracking-body text-pd-ink-muted">의견 남기면 커피 기프티콘 추첨해 증정 🎁</span>
        </span>
        {/* 일러스트는 원본(71.487×68) 비율 그대로 높이 62px */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/illustrations/message-detail.svg" alt="" aria-hidden="true" width="65.18" height="62" className="shrink-0" />
      </Link>
    </section>
  );
}

const noop = () => () => {};
