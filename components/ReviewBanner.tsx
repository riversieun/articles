"use client";

import { track } from "@/lib/analytics";

/** 설문(사용 후기) 주소. 설문 플로우가 정해지면 NEXT_PUBLIC_REVIEW_URL 에 넣는다. 없으면 배너는 안내만 하고 눌러도 이동하지 않는다. */
const REVIEW_URL = process.env.NEXT_PUBLIC_REVIEW_URL;

const BOX = "@container flex w-full items-center justify-center gap-4 rounded-card bg-pd-note px-6 py-5 text-left text-pd-ink no-underline";

/**
 * 홈의 사용 후기 안내 배너(연보라 면 + 말풍선 일러스트, Figma 홈 프레임).
 * 배너 폭이 480px을 넘으면(넓은 휴대폰·태블릿·PC) 글(최대 320px)과 일러스트를 한 덩어리로 배너 가운데에 둔다. 그보다 좁으면 글이 남은 폭을 채운다.
 * 피드백을 충분히 받은 뒤에는 이 컴포넌트와 Home 의 <ReviewBanner /> 한 줄을 지우면 된다.
 * 여러 단계의 설문 플로우로 이어질 예정이라 기존 피드백 다이얼로그는 연결하지 않는다.
 */
export function ReviewBanner() {
  const inner = (
    <>
      <span className="flex min-w-0 flex-1 flex-col gap-1 @min-[480px]:max-w-[320px] @min-[480px]:flex-none">
        <span className="text-title-sm font-semibold tracking-body">크럼빗 사용 후기를 들려주세요</span>
        <span className="text-note tracking-body text-pd-ink-muted">
          의견 주시면 커피 기프티콘 추첨해 증정 🎁
        </span>
      </span>
      {/* 일러스트는 원본(71.487×68) 비율 그대로 높이 62px */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/illustrations/message-detail.svg" alt="" aria-hidden="true" width="65.18" height="62" className="shrink-0" />
    </>
  );

  return (
    <section aria-label="사용 후기 안내" className="px-6 pt-3 pb-2">
      {REVIEW_URL ? (
        <a
          href={REVIEW_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("Home Banner Clicked", { banner: "review" })}
          className={BOX}
        >
          {inner}
        </a>
      ) : (
        <div className={BOX}>{inner}</div>
      )}
    </section>
  );
}
