"use client";

import { useEffect, useRef, useState, type PointerEvent as RPointerEvent, type ReactNode } from "react";
import { IconClose } from "@/components/icons";
import { cn } from "@/lib/utils";

const MIN_H = 240; // 끌어서 줄일 수 있는 최소 높이
const ENTER_MS = 500; // Vaul(iOS 시트) 곡선과 시간
const EXIT_MS = 300;
const EASE = "cubic-bezier(0.32, 0.72, 0, 1)";

/**
 * 설문 안에서 쓰는 하단 시트(기능 다시 보기·개인정보 동의).
 * - 등장·퇴장: transform 만 움직인다(아래에서 올라오고 같은 길로 내려감). 막의 투명도는 시트 위치에서 계산해 항상 같이 움직인다.
 * - 핸들 끌기: 손가락을 1:1로 따라간다(React 상태 없이 style 직접 쓰기). 위로 끌면 높이가 늘고 최대에서 고무줄처럼 버틴다.
 *   놓을 때 높이의 40% 넘게 내렸거나 빠르게 튕기면 닫히고, 아니면 놓은 자리의 높이로 그대로 남는다(움찔하지 않게 높이·위치를 한 번에 바꿈).
 * - 우측 위 닫기 버튼, 바깥 누르기, Esc 로도 닫는다.
 * - 무거운 내용(실제 화면 iframe)은 올라오는 모션이 끝난 뒤에 붙여 모션이 끊기지 않게 한다.
 */
export function ReviewSheet({
  open,
  onClose,
  label,
  labelledBy,
  top,
  children,
  footer,
  bare = false,
  closeButton = true,
}: {
  open: boolean;
  onClose: () => void;
  label?: string;
  labelledBy?: string;
  /** 시트 윗변의 화면 위 기준 위치(px). 없으면 내용 높이(최대 85dvh) */
  top?: number;
  /** bare 시트는 함수로 받아 올라오기가 끝났는지(settled)를 넘긴다. 스켈레톤은 바로, 무거운 iframe 은 끝난 뒤 붙여 올라오는 모션이 끊기지 않게 */
  children: ReactNode | ((settled: boolean) => ReactNode);
  footer?: ReactNode;
  /** 본문 여백 없이 꽉 채운다(실제 화면 iframe). 등장 모션이 끝난 뒤 붙인다 */
  bare?: boolean;
  /** 우측 위 닫기 버튼. 아래에 닫기 버튼이 따로 있는 시트(개인정보 동의)는 끈다 */
  closeButton?: boolean;
}) {
  const [mounted, setMounted] = useState(open);
  const [shown, setShown] = useState(false);
  const [settled, setSettled] = useState(false);
  const [h, setH] = useState<number | null>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const scrim = useRef<HTMLDivElement>(null);
  const drag = useRef<{ y: number; t: number; h0: number; max: number; dy: number; v: number } | null>(null);

  useEffect(() => {
    if (open) {
      setMounted(true);
      setSettled(false);
      setH(top != null ? window.innerHeight - top : null);
      let r2 = 0;
      const r1 = requestAnimationFrame(() => {
        r2 = requestAnimationFrame(() => setShown(true));
      });
      const t = setTimeout(() => setSettled(true), ENTER_MS);
      return () => {
        cancelAnimationFrame(r1);
        cancelAnimationFrame(r2);
        clearTimeout(t);
      };
    }
    setShown(false);
    const t = setTimeout(() => setMounted(false), EXIT_MS);
    return () => clearTimeout(t);
  }, [open, top]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    sheet.current?.focus({ preventScroll: true });
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    const el = sheet.current;
    if (!el || drag.current) return; // 두 번째 손가락은 무시
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* 캡처를 못 해도 끌기는 계속 */
    }
    const max = top != null ? window.innerHeight - top : window.innerHeight * 0.85;
    drag.current = { y: e.clientY, t: performance.now(), h0: el.offsetHeight, max, dy: 0, v: 0 };
    el.style.transition = "none";
    if (scrim.current) scrim.current.style.transition = "none";
  };

  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const el = sheet.current;
    if (!d || !el) return;
    const dy = e.clientY - d.y;
    const now = performance.now();
    d.v = (dy - d.dy) / Math.max(1, now - d.t); // px/ms, 아래가 +
    d.t = now;
    d.dy = dy;
    if (dy >= 0) {
      // 아래로: 시트를 그대로 내림(1:1), 막은 내린 만큼 옅어짐
      el.style.height = `${d.h0}px`;
      el.style.transform = `translateY(${dy}px)`;
      if (scrim.current) scrim.current.style.opacity = String(Math.max(0, 1 - dy / d.h0));
    } else {
      // 위로: 높이가 늘고, 최대를 넘으면 0.2배로 버팀
      const want = d.h0 - dy;
      const nh = want <= d.max ? want : d.max + (want - d.max) * 0.2;
      el.style.transform = "translateY(0)";
      el.style.height = `${nh}px`;
    }
  };

  const onUp = () => {
    const d = drag.current;
    const el = sheet.current;
    drag.current = null;
    if (!d || !el) return;
    el.style.transition = "";
    if (scrim.current) scrim.current.style.transition = "";
    const dismiss = d.dy > d.h0 * 0.4 || d.v > 0.5 || d.h0 - d.dy < MIN_H;
    if (dismiss) {
      // 지금 위치에서 같은 곡선으로 마저 내려간다(닫히면 컴포넌트가 내려가며 인라인 값도 사라짐)
      el.style.transition = `transform ${EXIT_MS}ms ${EASE}`;
      el.style.transform = "translateY(100%)";
      if (scrim.current) {
        scrim.current.style.transition = `opacity ${EXIT_MS}ms ${EASE}`;
        scrim.current.style.opacity = "0";
      }
      onClose();
      return;
    }
    // 놓은 자리의 높이로 남김: 높이를 줄이고 이동을 0으로 한 번에 바꾸면 윗변 위치가 그대로라 움찔하지 않는다
    const nh = Math.min(d.max, Math.max(MIN_H, d.h0 - d.dy));
    el.style.transition = "none";
    el.style.height = `${nh}px`;
    el.style.transform = "";
    if (scrim.current) scrim.current.style.opacity = "";
    setH(nh);
    requestAnimationFrame(() => {
      if (sheet.current) sheet.current.style.transition = "";
    });
  };

  if (!mounted) return null;
  return (
    <div className="fixed inset-0 z-50 mx-auto flex w-full max-w-[430px] flex-col justify-end md:max-w-[680px]">
      <div
        ref={scrim}
        aria-hidden="true"
        onClick={onClose}
        style={{ transition: `opacity ${shown ? ENTER_MS : EXIT_MS}ms ${EASE}` }}
        className={cn("absolute inset-0 bg-primary/50", shown ? "opacity-100" : "opacity-0")}
      />
      <div
        ref={sheet}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        aria-labelledby={labelledBy}
        tabIndex={-1}
        style={{
          height: h ?? undefined,
          transition: `transform ${shown ? ENTER_MS : EXIT_MS}ms ${EASE}`,
        }}
        className={cn(
          "relative flex max-h-[calc(100dvh-16px)] flex-col overflow-hidden rounded-t-sheet bg-surface outline-none will-change-transform motion-reduce:transition-none",
          h == null && "max-h-[85dvh]",
          shown ? "translate-y-0" : "translate-y-full",
        )}
      >
        {/* 끌 수 있는 머리: 핸들 막대(36×4)는 가운데. 닫기 버튼은 누름 영역 44px, 아이콘 20px(pd-icon)이고
            아이콘 오른쪽 끝이 본문 여백(24px)과 맞도록 right-3(12) + 버튼 안 여백 12. 누르는 영역은 44px, 호버·누름 때 깔리는 pd-chip 원은 36px(::before, 안쪽 4px) */}
        <div
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          aria-label="끌어서 시트 높이 조절"
          className="relative flex h-12 shrink-0 cursor-grab touch-none items-start justify-center pt-3 active:cursor-grabbing"
        >
          <span aria-hidden="true" className="h-1 w-9 rounded-full bg-pd-line" />
          {closeButton && (
          <button
            type="button"
            aria-label="닫기"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={onClose}
            className="absolute top-1 right-3 flex size-11 items-center justify-center rounded-full border-0 bg-transparent p-0 text-pd-icon transition-transform duration-150 ease-out before:absolute before:inset-1 before:rounded-full before:transition-colors before:duration-150 before:content-[''] active:scale-95 active:before:bg-pd-chip motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:hover:before:bg-pd-chip [&>svg]:relative"
          >
            <IconClose size={20} />
          </button>
          )}
        </div>
        <div className={cn("flex min-h-0 flex-1 flex-col overflow-y-auto", bare ? "" : "gap-4 px-6 pb-4")}>
          {typeof children === "function" ? children(settled) : children}
        </div>
        {footer && <div className="flex flex-col gap-1 px-6 pt-2 pb-[max(24px,env(safe-area-inset-bottom))]">{footer}</div>}
      </div>
    </div>
  );
}
