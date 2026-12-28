"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { articleProps, track } from "@/lib/analytics";
import { TOPIC_LABEL, lib } from "@/lib/content";
import { goBackInApp } from "@/lib/nav";
import { useStore } from "@/lib/store";
import { useReadTracking } from "@/lib/useReadTracking";
import { useScrollChrome } from "@/lib/useScrollChrome";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { AppBar } from "./AppBar";
import { FeedbackDialog } from "./FeedbackDialog";
import { NavDrawer } from "./NavDrawer";
import { RatingCard } from "./RatingCard";
import { CoachMark } from "./CoachMark";
import { SourceLine } from "./ArticleRow";
import "./float-bar.css";
import { IconArrowUpRight, IconBack, IconBookmark, IconCheckCircle, IconPenEdit, IconPenFilled, IconTextDescription, IconThumbUp } from "./icons";

const SECTION = "flex flex-col gap-5 px-6 pt-8 pb-10";
// 인사이트 → 원문 인용 → 적용점 사이는 80px(앞 구획 아래 40 + 뒤 구획 위 40)
const NEXT_SECTION = cn(SECTION, "pt-10");
const HEADING = "m-0 text-heading font-bold tracking-display text-pd-ink";
// 누르면 자리는 그대로 두고 95%로 줄어든다(shadcn 버튼 기본의 1px 내려가기는 끈다).
// 글자가 위아래로 흔들려 보이지 않게: 줄 높이를 24px로 고정해 세로 위치를 정수 px에 맞추고, 누르기 전부터 같은 레이어에서 그린다.
const FOOTER_BUTTON =
  "h-11.5 rounded-md border-pd-line px-4 text-body-md leading-6 font-semibold text-pd-ink backface-hidden will-change-transform transition-[scale,background-color] duration-160 ease-[cubic-bezier(0.23,1,0.32,1)] active:not-aria-[haspopup]:translate-y-0 motion-safe:active:scale-95";

/**
 * 아티클 상세(요약형). 한 줄 요약 → 핵심 인사이트 → 원문 인용 → 업무 적용 → 별점 카드 → 피드백·원문 읽기.
 * 하단에 떠 있는 바에 추천해요(엄지 척, 1개 이상일 때만 숫자) · 내 생각 기록 · 저장이 있다.
 * 문장 병기 읽기(하이라이트·코멘트)는 이 화면에서 쓰지 않는다. 기능은 /contents/[id]/read 에 그대로 있다.
 */
export function ArticleDetail({ aid }: { aid: string }) {
  const art = lib.byId[aid];
  const router = useRouter();
  const { liked, savedA, notes, toggleLike, toggleA, openThought, likeCount, refreshLikeCounts } = useStore();
  const { progress, endRef } = useReadTracking(aid);
  const { hidden, atEnd } = useScrollChrome(endRef);
  const showBar = !hidden || atEnd; // 내려 읽는 중에는 숨고, 끝까지 읽으면 다시 나온다
  const [fbOpen, setFbOpen] = useState(false);
  const [likeTouched, setLikeTouched] = useState(false); // 직접 누르기 전에는 엄지가 움직이지 않는다(이미 추천한 글에 다시 들어왔을 때)

  // 열 때마다 서버의 추천 수를 새로 받아온다
  useEffect(() => {
    void refreshLikeCounts();
  }, [refreshLikeCounts, aid]);

  const isLiked = !!liked[aid];
  const isSaved = !!savedA[aid];
  // 글 아래에 직접 적은 내 생각(가장 최근 것). 있으면 펜이 채워지고, 다시 누르면 같은 시트로 보고 고친다.
  const myThought = [...notes].reverse().find((n) => n.aid === aid && !n.sid);
  const hasThought = !!myThought;
  // 내가 추천했다면 서버 집계가 아직 반영되지 않았어도 최소 1로 보여준다(첫 추천부터 숫자 표기)
  const count = Math.max(likeCount(aid), isLiked ? 1 : 0);

  return (
    <div className="min-h-dvh bg-surface tracking-body">
      {/* 상단 고정: 앱 바 + 읽기 진행 막대. 내려 읽으면 앱 바는 위로 들어가고 막대만 맨 위에 남는다.
          ~767px 는 뒤로가기만 있는 바(본문 컬럼 폭), 768px~ 는 홈과 같은 헤더 + 햄버거를 화면 전체 폭에 고정하고 막대도 전체 폭으로 채운다. */}
      <div className="pointer-events-none sticky top-0 z-30 md:fixed md:inset-x-0">
        <div
          className={cn(
            "pointer-events-auto transition-transform ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none",
            hidden ? "-translate-y-12 duration-220" : "duration-300",
          )}
        >
          <div inert={hidden}>
            <div className="flex h-12 items-center justify-between bg-surface px-3 md:hidden">
              <button
                onClick={() => goBackInApp(router)}
                aria-label="목록으로 돌아가기"
                className="flex size-11 shrink-0 items-center justify-center border-0 bg-transparent text-pd-ink"
              >
                <IconBack size={22} sw={1.75} />
              </button>
            </div>
            <AppBar className="hidden md:static md:flex md:border-b-0" trailing={<NavDrawer />} />
          </div>
          <div
            role="progressbar"
            aria-label="읽은 정도"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            className="h-0.5 bg-pd-line"
          >
            <div className="h-0.5 bg-pd-ink transition-[width] duration-100 ease-linear" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>

      {/* 768px 이상에서 고정한 헤더(48px)와 막대(2px)의 자리 */}
      <div aria-hidden="true" className="hidden h-12.5 md:block" />

      <article>
        <header className="flex flex-col gap-4.5 px-6 py-5">
          <span className="w-fit rounded-md bg-brand-tint px-2.5 py-1.5 text-body-sm leading-4.5 font-medium text-brand-strong">
            {TOPIC_LABEL[art.topic]}
          </span>
          <div className="flex flex-col gap-2 xl:gap-3">
            <h1 className="m-0 text-title leading-8 font-bold tracking-body text-pd-ink xl:text-display xl:leading-10">{art.titleKo}</h1>
            <p lang="en" className="m-0 text-headline text-pd-ink-muted xl:text-heading">
              {art.titleEn}
            </p>
          </div>
          <div className="flex h-6 items-center">
            <SourceLine a={art} large />
          </div>
        </header>

        <section aria-label="한 문장 요약" className="flex flex-col px-6 pt-8 pb-5">
          <div className="flex flex-col gap-4 rounded-card bg-pd-tint p-6">
            <div className="flex items-center gap-0.5">
              <span className="relative size-4.5 shrink-0 overflow-clip text-pd-ink">
                {/* 아이콘 색은 옆 글자(pd-ink)와 같다. currentColor */}
                <IconTextDescription className="absolute top-[4.2px] left-[1.74px] max-w-none" />
              </span>
              <h2 className="m-0 text-body-sm leading-4.5 font-semibold text-pd-ink">한 문장 요약</h2>
            </div>
            <p className="m-0 text-body-md leading-6 text-pd-ink [word-break:normal]">{art.summary}</p>
          </div>
        </section>

        {art.insights.length > 0 && (
          <section className={SECTION}>
            <h2 className={HEADING}>핵심 인사이트예요</h2>
            <ol className="m-0 flex list-none flex-col gap-7 p-0">
              {art.insights.map((it, i) => (
                <li key={i} className="flex flex-col gap-2">
                  <span className="text-body-md leading-6.25 font-bold text-brand-soft">{String(i + 1).padStart(2, "0")}</span>
                  <div className="flex flex-col gap-2">
                    <h3 className="m-0 text-title-sm font-bold text-pd-ink">{it.title}</h3>
                    {/* 빈 줄로 나뉜 문단은 소제목–첫 문단과 같은 8px 간격 */}
                    {it.body.split(/\n{2,}/).map((para, j) => (
                      <p key={j} className="m-0 whitespace-pre-line text-body-md leading-6 text-pd-ink">
                        {para}
                      </p>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}

        {art.quotes.length > 0 && (
          <section className={NEXT_SECTION}>
            <h2 className={HEADING}>원문은 이렇게 말해요</h2>
            <div className="flex flex-col gap-5">
              {art.quotes.map((q, i) => (
                <blockquote key={i} className="m-0 flex items-start gap-3">
                  <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-brand-soft" />
                  <div className="flex min-w-0 flex-1 flex-col gap-2.5">
                    <p lang="en" className="m-0 font-quote text-body-lg leading-6 text-pd-ink">
                      “{q.en}”
                    </p>
                    <p className="m-0 whitespace-pre-line text-body-md leading-6 text-pd-ink-muted">{q.ko}</p>
                  </div>
                </blockquote>
              ))}
            </div>
          </section>
        )}

        {art.actions.length > 0 && (
          <section className={NEXT_SECTION}>
            <h2 className={HEADING}>업무에 적용해보세요</h2>
            <ul className="m-0 flex list-none flex-col gap-5 p-0">
              {art.actions.map((t, i) => (
                <li key={i} className="flex items-start gap-2">
                  <IconCheckCircle className="mt-0.5 shrink-0" />
                  <span className="min-w-0 flex-1 text-body-md leading-6 text-pd-ink">{t}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* 본문 끝 표식 — 프로그레스 100%의 기준 */}
        <div ref={endRef} />

        <RatingCard aid={aid} />

        <div className="flex items-center justify-center gap-3 px-6 pt-5 pb-25">
          <button onClick={() => setFbOpen(true)} className={cn(buttonVariants({ variant: "outline" }), FOOTER_BUTTON)}>
            피드백 보내기
          </button>
          <a
            href={art.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("Original Article Clicked", articleProps(aid))}
            className={cn(buttonVariants({ variant: "outline" }), FOOTER_BUTTON, "gap-1 pr-3 pl-4 no-underline")}
          >
            원문 보기
            <IconArrowUpRight />
          </a>
        </div>
      </article>

      {/* 하단에 떠 있는 바: 추천해요(엄지) · 내 생각 기록 · 저장. 움직임은 float-bar.css */}
      <div
        inert={!showBar}
        data-hidden={!showBar}
        className="fb-bar pointer-events-none fixed inset-x-0 bottom-[max(16px,env(safe-area-inset-bottom))] z-40 mx-auto flex w-full max-w-[430px] justify-center px-6 md:max-w-170"
      >
        <div className="pointer-events-auto flex items-center gap-2 rounded-full bg-surface px-4 py-1 drop-shadow-[0_2px_6px_rgba(0,0,0,0.1)]">
          <button
            onPointerDown={() => setLikeTouched(true)}
            onKeyDown={() => setLikeTouched(true)}
            onClick={() => toggleLike(aid)}
            aria-label={count > 0 ? `추천해요 ${count}` : "추천해요"}
            aria-pressed={isLiked}
            data-on={isLiked}
            data-touched={likeTouched}
            className="fb-btn fb-like flex h-11 min-w-11 items-center justify-center gap-1 border-0 bg-transparent text-pd-ink-muted"
          >
            <span className="fb-ico">
              <span className="fb-tilt">
                <IconThumbUp />
                <span className="fb-fill">
                  <IconThumbUp filled />
                </span>
              </span>
            </span>
            {count > 0 && (
              <span aria-hidden="true" className="fb-count text-body-sm leading-4.5 tracking-body text-pd-ink-muted">
                <span>{count - (isLiked ? 1 : 0) || ""}</span>
                <span>{count - (isLiked ? 1 : 0) + 1}</span>
              </span>
            )}
          </button>
          <button
            onClick={() => openThought(aid, myThought?.id)}
            aria-label="내 생각 기록"
            data-on={hasThought}
            className="fb-btn flex size-11 items-center justify-center border-0 bg-transparent text-pd-ink-muted data-[on=true]:text-pd-ink-soft"
          >
            {/* 기록한 글이면 윤곽 펜 위에 채운 펜이 겹쳐 보인다(P1) */}
            <span className="fb-ico">
              <IconPenEdit />
              <span className="fb-fill">
                <IconPenFilled />
              </span>
            </span>
          </button>
          <button
            onClick={() => toggleA(aid)}
            aria-label={isSaved ? "글 저장 해제" : "글 저장"}
            aria-pressed={isSaved}
            data-on={isSaved}
            className="fb-btn fb-mark flex size-11 items-center justify-center border-0 bg-transparent text-pd-icon"
          >
            <span className="fb-ico">
              <IconBookmark size={20} />
              <span className="fb-fill">
                <IconBookmark filled size={20} />
              </span>
            </span>
          </button>
        </div>
      </div>

      <FeedbackDialog open={fbOpen} onOpenChange={setFbOpen} />
      <CoachMark />
    </div>
  );
}
