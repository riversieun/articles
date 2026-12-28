"use client";

import Link from "next/link";
import { Drawer } from "@base-ui/react/drawer";
import { TABS } from "./tabs";
import { IconClose, IconMenu } from "./icons";

const ICON_BUTTON =
  "flex size-11 shrink-0 items-center justify-center rounded-md border-0 bg-transparent text-pd-ink transition-[scale] duration-160 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none motion-safe:active:scale-95";

// 들어올 때 400ms(iOS 시트 곡선), 나갈 때 250ms. 손가락으로 미는 동안에는 전환 없이 그대로 따라온다.
const MOTION = "duration-400 ease-[cubic-bezier(0.32,0.72,0,1)] data-ending-style:duration-250 data-swiping:duration-0";

/**
 * 768px 이상 아티클 본문의 햄버거 메뉴. 오른쪽에서 서랍이 나와 홈·탐색·아카이브로 옮겨 간다.
 * 닫기: 닫기 버튼 · 바깥 누르기 · Esc · 오른쪽으로 밀기.
 */
export function NavDrawer() {
  return (
    <Drawer.Root swipeDirection="right">
      <Drawer.Trigger aria-label="메뉴 열기" className={ICON_BUTTON}>
        <IconMenu />
      </Drawer.Trigger>
      <Drawer.Portal>
        <Drawer.Backdrop
          className={`fixed inset-0 z-50 bg-primary/50 opacity-[calc(1-var(--drawer-swipe-progress))] transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0 ${MOTION}`}
        />
        <Drawer.Viewport className="fixed inset-0 z-50 flex justify-end">
          <Drawer.Popup
            className={`flex h-full w-64 flex-col bg-surface tracking-body outline-none [transform:translateX(var(--drawer-swipe-movement-x))] transition-[transform,opacity] data-ending-style:[transform:translateX(100%)] data-starting-style:[transform:translateX(100%)] motion-reduce:data-ending-style:[transform:none] motion-reduce:data-ending-style:opacity-0 motion-reduce:data-starting-style:[transform:none] motion-reduce:data-starting-style:opacity-0 ${MOTION}`}
          >
            <Drawer.Title className="sr-only">메뉴</Drawer.Title>
            <div className="flex h-12 items-center justify-end pr-4">
              <Drawer.Close aria-label="메뉴 닫기" className={ICON_BUTTON}>
                <IconClose size={22} sw={1.75} />
              </Drawer.Close>
            </div>
            <nav aria-label="주요 탭" className="px-3 pt-5">
              <ul className="m-0 flex list-none flex-col gap-1 p-0">
                {TABS.map(({ href, label, icon }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="flex h-12 items-center gap-3 rounded-md px-3 text-body-md font-medium text-pd-ink no-underline transition-colors hover:bg-pd-chip focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none active:bg-pd-chip"
                    >
                      {icon}
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
