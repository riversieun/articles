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

/** 홈·탐색·아카이브 "저장한 글"에서 쓰는 글 카드. 왼쪽에 한글 제목·영어 제목과 그 아래 출처·저장 책갈피를 묶고, 오른쪽에 16:9 썸네일. */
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
    // PC(md~): hover 하면 썸네일 이미지만 커지고(ArticleThumb), 누르는 순간 98%로 줄어 눌림을 알린다.
    <div className="group/article md:transition-transform md:duration-150 md:ease-[cubic-bezier(0.23,1,0.32,1)] md:active:scale-[0.98] motion-reduce:transform-none">
      {position > 0 && <div aria-hidden="true" className="mx-6 h-px bg-panel" />}
      <div className="flex items-start gap-4 px-6 py-6">
        <div className="flex min-w-0 flex-1 flex-col gap-3.5">
          <Link href={href} onClick={open} className="flex flex-col gap-1.5 text-left text-pd-ink no-underline">
            <span className="text-title-md font-semibold tracking-body">{a.titleKo}</span>
            <span lang="en" className="text-body-md leading-6 tracking-body text-pd-ink-muted">
              {a.titleEn}
            </span>
          </Link>
          <div className="flex h-6 items-center justify-between gap-3">
            <SourceLine a={a} />
            <SaveButton aid={a.id} className="-my-2.5 -mr-2.5" />
          </div>
        </div>
        {/* 오른쪽 16:9 썸네일. 모바일 112×63px, 768px~ 160×90px. 제목 링크와 같은 곳으로 가서 스크린 리더·탭 순서에서는 뺀다 */}
        <Link href={href} onClick={open} tabIndex={-1} aria-hidden="true" className="mt-1 shrink-0">
          <ArticleThumb a={a} className="w-28 rounded-panel md:w-40" />
        </Link>
      </div>
    </div>
  );
}
