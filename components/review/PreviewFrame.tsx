"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** 스켈레톤을 최소 이만큼은 보여 준다. 너무 빨리 바뀌면 깜빡임으로 읽힌다 */
const MIN_SKELETON = 700;

/**
 * 설문 "다시 보기" 시트 안의 실제 화면(iframe).
 * - 시트가 올라오기 시작할 때부터 화면 모양 스켈레톤을 보인다(시트와 함께 올라옴).
 * - iframe 은 시트가 다 올라온 뒤(ready) 붙인다. 올라오는 중에 무거운 페이지를 불러 모션이 끊기지 않게.
 * - 안 화면에 글자가 그려지면(같은 출처라 직접 확인. load 이벤트는 이미지·글꼴까지 기다려 늦다) 최소 시간을 채운 뒤
 *   300ms ease-out 으로 iframe 이 나타나고 스켈레톤은 같은 시간에 사라진다(transition 이라 끊겨도 자연스럽다).
 * - 스켈레톤은 opacity 만 1.6s로 숨 쉬고, 모션 줄이기 설정에서는 멈춘다.
 */
export function PreviewFrame({ src, title, kind, ready }: { src: string; title: string; kind: "filter" | "article"; ready: boolean }) {
  const ref = useRef<HTMLIFrameElement>(null);
  const [shown, setShown] = useState(false);
  const since = useRef(0);

  useEffect(() => {
    since.current = performance.now();
  }, []);

  useEffect(() => {
    if (!ready) return;
    let done = false;
    let timer = 0;
    const reveal = () => {
      if (done) return;
      done = true;
      clearInterval(poll);
      const wait = Math.max(0, MIN_SKELETON - (performance.now() - since.current));
      timer = window.setTimeout(() => setShown(true), wait);
    };
    const poll = window.setInterval(() => {
      try {
        if ((ref.current?.contentDocument?.body?.innerText.trim().length ?? 0) > 0) reveal();
      } catch {
        /* 다른 출처면 load 이벤트로 */
      }
    }, 100);
    const el = ref.current;
    el?.addEventListener("load", reveal);
    return () => {
      done = true;
      clearInterval(poll);
      clearTimeout(timer);
      el?.removeEventListener("load", reveal);
    };
  }, [ready]);

  const ease = "duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:duration-150";
  return (
    <div className="relative flex h-full w-full flex-1">
      {ready && (
        <iframe ref={ref} title={title} src={src} className={cn("h-full w-full flex-1 border-0 transition-opacity", ease, shown ? "opacity-100" : "opacity-0")} />
      )}
      <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 bg-surface transition-opacity", ease, shown ? "opacity-0" : "opacity-100")}>
        <div className="flex animate-pulse flex-col gap-6 px-6 pt-6 [animation-duration:1.6s] motion-reduce:animate-none">
          {kind === "filter" ? <FilterSkeleton /> : <ArticleSkeleton />}
        </div>
      </div>
      {!shown && (
        <span className="sr-only" role="status">
          화면을 불러오는 중이에요
        </span>
      )}
    </div>
  );
}

const Bar = ({ className }: { className: string }) => <span className={cn("block rounded-md bg-pd-chip", className)} />;

function FilterSkeleton() {
  return (
    <>
      <div className="flex gap-2">
        {["w-14", "w-20", "w-16", "w-20"].map((w, i) => (
          <Bar key={i} className={cn("h-9 rounded-md", w)} />
        ))}
      </div>
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="flex gap-4">
          <div className="flex flex-1 flex-col gap-2">
            <Bar className="h-5 w-full" />
            <Bar className="h-5 w-2/3" />
            <Bar className="mt-1 h-3.5 w-1/3" />
          </div>
          <Bar className="h-16 w-28 shrink-0 rounded-panel" />
        </div>
      ))}
    </>
  );
}

function ArticleSkeleton() {
  return (
    <>
      <Bar className="aspect-video w-full rounded-panel" />
      <div className="flex flex-col gap-2">
        <Bar className="h-6 w-full" />
        <Bar className="h-6 w-3/4" />
        <Bar className="mt-1 h-4 w-1/3" />
      </div>
      {[0, 1].map((i) => (
        <div key={i} className="flex flex-col gap-2">
          <Bar className="h-6 w-1/2" />
          <Bar className="h-4 w-full" />
          <Bar className="h-4 w-full" />
          <Bar className="h-4 w-5/6" />
        </div>
      ))}
    </>
  );
}
