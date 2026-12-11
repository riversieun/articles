"use client";

import { useEffect, useRef, useState } from "react";
import { articleProps, track } from "@/lib/analytics";

const COMPLETE_AT = 90; // 완독 기준: 본문 영역 스크롤 90% (PRD F-41의 95%에서 변경)

const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));

/**
 * 읽기 진행률과 체류 시간 분석. 아티클 상세와 문장 병기 리더가 같이 쓴다.
 * 반환한 endRef 를 "본문 끝" 표식에 달면 그 위치까지의 스크롤 진행률이 progress(0~100)가 된다.
 */
export function useReadTracking(aid: string) {
  const [progress, setProgress] = useState(0);
  const endRef = useRef<HTMLDivElement>(null);
  const maxPctRef = useRef(0);
  const completedRef = useRef(false);

  // 상단 프로그레스: 본문 끝 표식까지의 스크롤 진행률
  useEffect(() => {
    const update = () => {
      const end = endRef.current;
      if (!end) return;
      const endTop = end.getBoundingClientRect().top + window.scrollY;
      const span = Math.max(1, endTop - window.innerHeight + 40);
      const pct = Math.round(clamp(window.scrollY / span, 0, 1) * 100);
      setProgress(pct);
      maxPctRef.current = Math.max(maxPctRef.current, pct);
      if (pct >= COMPLETE_AT) {
        if (!completedRef.current) {
          completedRef.current = true;
          track("Article Completed", articleProps(aid));
        }
      }
    };
    maxPctRef.current = 0;
    completedRef.current = false;
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [aid]);

  // 체류 시간: 탭이 보이는 동안만 센다. 화면이 가려질 때(앱 전환·탭 전환·닫기)와 글을 떠날 때마다 그때까지 본 구간을 한 번 보낸다.
  // 모바일 브라우저는 앱을 전환하거나 닫을 때 pagehide 를 보내지 않는 경우가 많아서 visibilitychange(hidden)에서도 보낸다.
  // 같은 글을 보다가 나갔다 돌아오면 구간마다 이벤트가 따로 나가므로, seconds_visible 은 구간 값이고 합치면 총 체류 시간이다.
  useEffect(() => {
    let visibleMs = 0;
    let since = document.visibilityState === "visible" ? Date.now() : 0;
    let episode = 0;

    const flush = () => {
      if (since) {
        visibleMs += Date.now() - since;
        since = 0;
      }
      if (visibleMs >= 1000) {
        episode += 1;
        track("Article Read", {
          ...articleProps(aid),
          seconds_visible: Math.round(visibleMs / 1000),
          max_scroll_pct: maxPctRef.current, // 이 글을 본 동안의 누적 최댓값
          completed: completedRef.current, // 이 글에서 지금까지 완독했는지
          episode, // 1부터. 1이 첫 구간
        });
      }
      visibleMs = 0;
    };
    const onVisibility = () => {
      if (document.visibilityState === "visible") since = Date.now();
      else flush();
    };

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", flush);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", flush);
      flush();
    };
  }, [aid]);

  return { progress, endRef };
}
