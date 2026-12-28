"use client";

import Link from "next/link";
import { articleProps, track } from "@/lib/analytics";
import { SOURCE_LABEL, formatDate } from "@/lib/content";
import { useStore } from "@/lib/store";
import type { Article } from "@/lib/types";
import { ArticleThumb } from "./ArticleThumb";
import { IconBookmark, IconSparkle } from "./icons";

/** 출처 · 발행일 한 줄. 별 아이콘 + 출처, 점, 날짜. 글 카드는 13px, 아티클 상세(large)는 14px */
export function SourceLine({ a, large = false }: { a: Article; large?: boolean }) {
  return (
    <span className={`flex min-w-0 items-center gap-1.5 tracking-body ${large ? "text-body-sm leading-4.5" : "text-caption"}`}>
      <span className="flex shrink-0 items-center gap-0.5 text-pd-ink">
        <IconSparkle size={14} />
        {SOURCE_LABEL[a.src]}
      </span>
      <span aria-hidden="true" className="size-0.75 shrink-0 rounded-full bg-pd-dot" />
      <span className="truncate text-pd-ink-faint">{formatDate(a.date)}</span>
    </span>
  );
}

/** 글 저장 책갈피. 저장하면 브랜드 초록으로 채운다. 눈에 보이는 크기는 24px, 누르는 영역은 44px. */
export function SaveButton({ aid, className = "", onImage = false }: { aid: string; className?: string; onImage?: boolean }) {
  const { savedA, toggleA } = useStore();
  const saved = !!savedA[aid];
  return (
    <button
      onClick={() => toggleA(aid)}
      aria-label={saved ? "글 저장 해제" : "글 저장"}
      aria-pressed={saved}
      className={`flex size-11 shrink-0 items-center justify-center border-0 bg-transparent ${
        saved ? "text-brand" : "text-pd-icon"
      } ${className}`}
    >
      {onImage ? (
        // 썸네일 위에 올리는 모양: 흰 원 40px 안에 24px 아이콘(목록 카드는 20px)
        <span className="flex size-10 items-center justify-center rounded-full bg-surface">
          <IconBookmark filled={saved} size={24} />
        </span>
      ) : (
        <IconBookmark filled={saved} size={20} />
      )}
    </button>
  );
}

/** 홈·탐색·아카이브 "저장한 글"에서 쓰는 글 카드. 오른쪽에 16:9 썸네일. 출처·책갈피 줄은 휴대폰에서 카드 폭 전체, 768px 이상에서 제목 아래 왼쪽 묶음. */
export function ArticleRow({
  a,
  position,
  entryPoint = "feed",
}: {
  a: Article;
  position: number;
  entryPoint?: string;
}) {
  const href = `/contents/${a.id}`;
  const open = () => track("Article Opened", { ...articleProps(a.id), entry_point: entryPoint, position });
  return (
    // 누르거나 hover 하면 썸네일 이미지만 커진다(ArticleThumb). 마우스를 쓰는 PC(md~)에서는 누르는 순간 카드도 98%로 줄어든다.
    <div className="group/article md:transition-transform md:duration-150 md:ease-[cubic-bezier(0.23,1,0.32,1)] md:pointer-fine:motion-safe:active:scale-[0.98]">
      {position > 0 && <div aria-hidden="true" className="mx-6 h-px bg-panel" />}
      {/* 휴대폰: [제목 | 썸네일] 아래에 출처·책갈피 줄이 카드 폭을 채운다(책갈피는 카드 오른쪽 아래).
          768px~: 제목과 출처·책갈피를 왼쪽 한 묶음으로, 썸네일과 32px 띄워 두 덩어리로 나눈다. */}
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-4 gap-y-3.5 px-6 py-6 md:gap-x-8">
        <Link href={href} onClick={open} className="flex flex-col gap-1.5 text-left text-pd-ink no-underline">
          {/* 휴대폰 18px, 768px~ 20px */}
          <span className="text-title-sm font-semibold tracking-body md:text-title-md">{a.titleKo}</span>
          <span lang="en" className="text-body-md leading-6 tracking-body text-pd-ink-muted">
            {a.titleEn}
          </span>
        </Link>
        {/* 오른쪽 16:9 썸네일. 모바일 112×63px, 768px~ 160×90px. 제목 링크와 같은 곳으로 가서 스크린 리더·탭 순서에서는 뺀다 */}
        <Link href={href} onClick={open} tabIndex={-1} aria-hidden="true" className="mt-1 md:row-span-2">
          <ArticleThumb a={a} className="w-28 rounded-panel md:w-40" />
        </Link>
        <div className="col-span-2 flex h-6 items-center justify-between gap-3 md:col-span-1">
          <SourceLine a={a} />
          <SaveButton aid={a.id} className="-my-2.5 -mr-2.5" />
        </div>
      </div>
    </div>
  );
}
