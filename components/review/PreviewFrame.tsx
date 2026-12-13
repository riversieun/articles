"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * 설문 "다시 보기" 시트 안의 실제 화면(iframe). 불러오는 동안 화면 모양의 스켈레톤을 보이고,
 * 다 불러오면 iframe 이 200ms ease-out 으로 나타나며 스켈레톤은 같은 시간에 사라진다(교차, transition 이라 중간에 끊겨도 자연스럽다).
 * 스켈레톤은 opacity 만 천천히 숨 쉬고(1.6s), 모션 줄이기 설정에서는 멈춘다.
 */
export function PreviewFrame({ src, title, kind }: { src: string; title: string; kind: "filter" | "article" }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="relative flex h-full w-full flex-1">
      <iframe
        title={title}
        src={src}
        onLoad={() => setLoaded(true)}
        className={cn("h-full w-full flex-1 border-0 transition-opacity duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]", loaded ? "opacity-100" : "opacity-0")}
      />
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 bg-surface transition-opacity duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]",
          loaded ? "opacity-0" : "opacity-100",
        )}
      >
        <div className="flex animate-pulse flex-col gap-6 px-6 pt-6 [animation-duration:1.6s] motion-reduce:animate-none">
          {kind === "filter" ? <FilterSkeleton /> : <ArticleSkeleton />}
        </div>
      </div>
      {!loaded && <span className="sr-only" role="status">화면을 불러오는 중이에요</span>}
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
          <Bar className="h-16 w-28 shrink-0 rounded-xl" />
        </div>
      ))}
    </>
  );
}

function ArticleSkeleton() {
  return (
    <>
      <Bar className="aspect-video w-full rounded-xl" />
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
