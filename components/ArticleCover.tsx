"use client";

import { useEffect, useState } from "react";
import type { Article, TopicKey } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * 글 커버 실험 (2026-11-28). 주소 끝에 ?cover=thumb 또는 ?cover=pattern 을 붙이면 켜지고, ?cover=none 이면 끈다.
 * 고른 값은 탭을 닫을 때까지(sessionStorage) 유지된다. 아무것도 고르지 않으면 지금처럼 커버 없음.
 *   thumb   : 원문이 공유용으로 내건 대표 이미지(data/thumbnails.json)를 원 주소에서 그대로 불러온다. 없거나 실패하면 생성 커버로 대신한다.
 *   pattern : 글 id 로 모양·배치를, 주제로 색을 정하는 생성 커버(SVG). 같은 글은 언제나 같은 그림.
 * 썸네일은 글 목록에서만 쓰고 아티클 상세에는 넣지 않는다.
 */
export type CoverVariant = "none" | "thumb" | "pattern";
const KEY = "crumbit.cover";

export function useCoverVariant(): CoverVariant {
  const [v, setV] = useState<CoverVariant>("none");
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("cover");
    let next: string | null = q;
    try {
      if (q) sessionStorage.setItem(KEY, q);
      else next = sessionStorage.getItem(KEY);
    } catch {}
    if (next === "thumb" || next === "pattern") setV(next);
  }, []);
  return v;
}

/** 글 커버 한 칸. shape 가 wide 면 2:1(홈 캐러셀 카드 위), square 면 정사각(목록 오른쪽) */
export function ArticleCover({ a, variant, shape, className }: { a: Article; variant: Exclude<CoverVariant, "none">; shape: "wide" | "square"; className?: string }) {
  const [broken, setBroken] = useState(false);
  const useThumb = variant === "thumb" && a.thumb && !broken;
  return (
    <div className={cn("relative shrink-0 overflow-hidden bg-pd-chip", shape === "wide" ? "aspect-[2/1] w-full" : "aspect-square", className)}>
      {useThumb ? (
        // 원 주소에서 바로 불러온다(우리 서버나 이미지 최적화 서버에 복제본을 만들지 않는다). 제목이 바로 옆에 있어 대체 텍스트는 비운다.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={a.thumb!}
          alt=""
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setBroken(true)}
          className="absolute inset-0 size-full object-cover"
        />
      ) : (
        <PatternCover seed={a.id} topic={a.topic} shape={shape} />
      )}
      {a.kind === "video" && (
        <span aria-hidden="true" className="absolute bottom-2 left-2 flex size-6 items-center justify-center rounded-full bg-pd-snack/80 text-surface">
          <svg width="10" height="10" viewBox="0 0 10 10"><path d="M2.5 1.5v7l6-3.5z" fill="currentColor" /></svg>
        </span>
      )}
    </div>
  );
}

/* ───── 생성 커버 ───── */

/** 주제별 색 세 가지(배경, 주색, 보조색). 모두 DESIGN.md 에 있는 토큰이다 */
const PALETTE: Record<TopicKey, [bg: string, main: string, sub: string]> = {
  process: ["var(--color-pd-glow-soft)", "var(--color-brand)", "var(--color-pd-glow)"],
  collab: ["var(--color-pd-note)", "var(--color-pd-like)", "var(--color-lilac-strong)"],
  ux: ["var(--color-brand-tint)", "var(--color-brand-strong)", "var(--color-brand-soft)"],
  system: ["var(--color-panel)", "var(--color-pd-ink-soft)", "var(--color-line-strong)"],
  mindset: ["var(--color-lilac)", "var(--color-pd-like)", "var(--color-pd-glow)"],
};

/** 문자열 → 32비트 시드 (FNV-1a) */
function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}
/** 시드 고정 난수 (mulberry32) */
function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * 격자 위에 기본 도형 6종(사분원·반원·원·정사각·삼각·빈칸)을 놓는다. 규칙:
 *  - 칸 크기 20, 와이드 8×4칸, 정사각 2×2칸
 *  - 색은 주제 팔레트 세 가지만. 주색은 전체 칸의 1/5 이하
 *  - 칸의 40%쯤은 비워 숨 쉴 자리를 남긴다
 */
export function PatternCover({ seed, topic, shape }: { seed: string; topic: TopicKey; shape: "wide" | "square" }) {
  const [bg, main, sub] = PALETTE[topic];
  const r = rng(hash(seed));
  const cols = shape === "wide" ? 8 : 2;
  const rows = shape === "wide" ? 4 : 2;
  const S = 20;
  const cells: React.ReactNode[] = [];
  let mainUsed = 0;
  const mainMax = Math.max(1, Math.floor((cols * rows) / 5));
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const kind = Math.floor(r() * 6);
      const rot = Math.floor(r() * 4) * 90;
      if (kind === 5 || r() < 0.28) continue; // 빈칸
      let fill = r() < 0.3 && mainUsed < mainMax ? main : sub;
      if (fill === main) mainUsed++;
      const cx = x * S + S / 2;
      const cy = y * S + S / 2;
      const t = `rotate(${rot} ${cx} ${cy})`;
      const k = `${x}-${y}`;
      const o = x * S;
      const p = y * S;
      if (kind === 0) cells.push(<path key={k} transform={t} d={`M${o} ${p}h${S}v${S}A${S} ${S} 0 0 1 ${o} ${p}z`} fill={fill} />);
      else if (kind === 1) cells.push(<path key={k} transform={t} d={`M${o} ${p + S}a${S / 2} ${S / 2} 0 0 1 ${S} 0z`} fill={fill} />);
      else if (kind === 2) cells.push(<circle key={k} cx={cx} cy={cy} r={S / 2 - 1} fill={fill} />);
      else if (kind === 3) cells.push(<rect key={k} x={o + 2} y={p + 2} width={S - 4} height={S - 4} rx={3} fill={fill} />);
      else cells.push(<path key={k} transform={t} d={`M${o} ${p}h${S}L${o} ${p + S}z`} fill={fill} />);
    }
  }
  return (
    <svg aria-hidden="true" viewBox={`0 0 ${cols * S} ${rows * S}`} preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
      <rect width="100%" height="100%" fill={bg} />
      {cells}
    </svg>
  );
}
