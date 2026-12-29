"use client";

import { useState } from "react";
import type { Article } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * 글 썸네일. 원문이 공유용으로 내건 대표 이미지(data/thumbnails.json, scripts/fetch-thumbnails.mjs)를 원 주소에서 그대로 불러온다.
 * 비율은 원본을 따라 16:9. 이미지가 없거나 불러오지 못하면 panel 회색으로 자리를 채운다. SOURCE_LOGO 에 있는 출처는 대신 가운데에 사이트 로고를 둔다.
 * 로고를 두는 칸은 흰 바탕에 panel 테두리다. NN/G 는 아티클 목록에 썸네일이 있는 글만 data/thumbnails.json 에 직접 적는다(CLAUDE.md "글 등록").
 * 글(부모의 group/article)을 누르는 동안, 768px 이상에서는 마우스를 올려도 칸 안의 이미지만 5% 커진다. 칸 크기는 그대로.
 * 썸네일은 글 목록에서만 쓰고 아티클 상세에는 넣지 않는다.
 */
export const SOURCE_LOGO: Partial<Record<Article["src"], string>> = { nng: "/source-logos/nng.svg" };

const ZOOM =
  "transition-[scale] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:group-has-[a:active]/article:scale-105 motion-safe:group-has-[a:active]/article:duration-160 motion-safe:md:group-hover/article:scale-105 motion-reduce:transition-none";

export function ArticleThumb({ a, className }: { a: Article; className?: string }) {
  const [broken, setBroken] = useState(false);
  const show = a.thumb && !broken;
  const logo = SOURCE_LOGO[a.src];
  return (
    <div className={cn("relative aspect-video shrink-0 overflow-hidden bg-panel", !show && logo && "border border-panel bg-surface", className)}>
      {show && (
        // 원 주소에서 바로 불러온다(우리 서버·이미지 최적화 서버에 복제본을 만들지 않는다). 제목이 바로 옆에 있어 대체 텍스트는 비운다.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={a.thumb!}
          alt=""
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setBroken(true)}
          className={cn("absolute inset-0 size-full object-cover", ZOOM)}
        />
      )}
      {!show && logo && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={logo} alt="" className={cn("absolute inset-0 m-auto h-auto w-2/5", ZOOM)} />
      )}
      {a.kind === "video" && (
        <span aria-hidden="true" className="absolute bottom-2 left-2 flex size-6 items-center justify-center rounded-full bg-pd-snack/80 text-surface">
          <svg width="10" height="10" viewBox="0 0 10 10">
            <path d="M2.5 1.5v7l6-3.5z" fill="currentColor" />
          </svg>
        </span>
      )}
    </div>
  );
}
