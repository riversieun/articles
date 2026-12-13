/**
 * 설문 화면 일러스트. 색은 모두 디자인 시스템 토큰(var(--color-*)).
 * 둘 다 화면에 들어올 때 한 번만 움직인다(드물게 보는 화면이라 delight 허용 구간). 동작 줄이기 설정이면 움직이지 않고 완성된 모습만 보인다.
 */

const CSS = `
.rv-pencil{transform-box:fill-box;transform-origin:10% 90%;animation:rv-pencil 1.1s cubic-bezier(0.77,0,0.175,1) .35s both}
.rv-check{stroke-dasharray:40;stroke-dashoffset:40;animation:rv-draw .7s cubic-bezier(0.23,1,0.32,1) .55s forwards}
.rv-paper{transform-box:fill-box;transform-origin:50% 100%;animation:rv-in .4s cubic-bezier(0.23,1,0.32,1) both}
@keyframes rv-in{from{opacity:0;transform:translateY(6px) scale(.96)}}
@keyframes rv-draw{to{stroke-dashoffset:0}}
@keyframes rv-pencil{
  0%{opacity:0;transform:translate(-10px,-14px)}
  15%{opacity:1;transform:translate(-14px,-4px)}
  40%{transform:translate(-8px,4px)}
  75%{transform:translate(6px,-10px)}
  100%{opacity:1;transform:translate(4px,-6px)}
}
.rv-gift{transform-box:fill-box;transform-origin:50% 100%;animation:rv-hop 1.2s linear(0,.3 6%,.75 14%,1 22%,1.08 30%,1 40%,.97 50%,1 62%,1 100%) both}
@keyframes rv-hop{
  0%{transform:translateY(0) scale(1.08,.9)}
  20%{transform:translateY(-18px) scale(.95,1.06)}
  45%{transform:translateY(0) scale(1.06,.93)}
  60%{transform:translateY(-5px) scale(.99,1.01)}
  75%,100%{transform:translateY(0) scale(1)}
}
.rv-shadow{transform-box:fill-box;transform-origin:center;animation:rv-shadow 1.2s ease-out both}
@keyframes rv-shadow{20%{transform:scaleX(.6);opacity:.4}45%,100%{transform:scaleX(1);opacity:1}}
/* 완료 체크: 아티클 별점 카드(rating-card.css F3)와 같은 값. 원 스프링 560ms(180ms 뒤), 체크 선 380ms(320ms 뒤) */
.rv-done{transform-box:fill-box;transform-origin:center;animation:rv-done-in 560ms linear(0,0.25 8%,0.62 17%,0.88 26%,1.03 37%,1.05 44%,1.02 55%,1 70%,1 100%) 180ms both}
.rv-done-p{stroke-dasharray:1;stroke-dashoffset:1;animation:rv-draw 380ms cubic-bezier(0.4,0,0.2,1) 320ms forwards}
@keyframes rv-done-in{from{opacity:0;transform:scale(.5)}30%{opacity:1}}
@media (prefers-reduced-motion:reduce){
  .rv-done{animation:none}
  .rv-done-p{animation:none;stroke-dashoffset:0}
  .rv-pencil,.rv-paper,.rv-gift,.rv-shadow{animation:none}
  .rv-check{animation:none;stroke-dashoffset:0}
}
`;

/** 시작 화면: 세로로 긴 종이 위에 연필이 체크 표시를 그린다 */
export function PaperCheckArt() {
  return (
    <svg width="72" height="80" viewBox="0 0 72 80" fill="none" aria-hidden="true" className="overflow-visible">
      <style>{CSS}</style>
      <g className="rv-paper">
        <rect x="10" y="4" width="44" height="64" rx="6" fill="var(--color-surface)" stroke="var(--color-pd-ink)" strokeWidth="2" />
        <path d="M19 18h26M19 26h18" stroke="var(--color-pd-dot)" strokeWidth="2.5" strokeLinecap="round" />
        <path className="rv-check" d="M21 44l8 8 15-17" stroke="var(--color-brand-strong)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* 연필: 끝이 체크 끝점(44,35) 근처를 따라간다 */}
      <g className="rv-pencil">
        <g transform="translate(40 32) rotate(40)">
          <rect x="-3.5" y="-30" width="7" height="24" rx="1.5" fill="var(--color-pd-like)" stroke="var(--color-pd-ink)" strokeWidth="1.6" />
          <rect x="-3.5" y="-34" width="7" height="5" rx="1.5" fill="var(--color-pd-note)" stroke="var(--color-pd-ink)" strokeWidth="1.6" />
          <path d="M-3.5 -6 L0 2 L3.5 -6Z" fill="var(--color-pd-tint)" stroke="var(--color-pd-ink)" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M-1.2 -1.2 L0 2 L1.2 -1.2Z" fill="var(--color-pd-ink)" />
        </g>
      </g>
    </svg>
  );
}

/** 응모 화면: 3D풍 선물 상자가 탄성 있게 튀어 올랐다 내려온다 */
export function GiftArt() {
  return (
    <svg width="72" height="76" viewBox="0 0 72 76" fill="none" aria-hidden="true" className="overflow-visible">
      <style>{CSS}</style>
      <defs>
        <linearGradient id="rv-box" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--color-pd-note)" />
          <stop offset="1" stopColor="var(--color-pd-like)" />
        </linearGradient>
        <linearGradient id="rv-lid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--color-pd-note)" />
          <stop offset="1" stopColor="var(--color-pd-like)" />
        </linearGradient>
        <linearGradient id="rv-ribbon" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="var(--color-brand)" />
          <stop offset="1" stopColor="var(--color-brand-strong)" />
        </linearGradient>
      </defs>
      <ellipse className="rv-shadow" cx="36" cy="71" rx="22" ry="3.5" fill="var(--color-pd-line)" />
      <g className="rv-gift">
        {/* 몸통: 앞면 + 오른쪽 옆면(어둡게)으로 입체감 */}
        <path d="M12 34h40v32a3 3 0 0 1-3 3H15a3 3 0 0 1-3-3z" fill="url(#rv-box)" />
        <path d="M52 34l6-4v31a3 3 0 0 1-1.5 2.6L52 66z" fill="var(--color-pd-like)" opacity=".75" />
        <rect x="28" y="34" width="8" height="35" fill="url(#rv-ribbon)" />
        {/* 뚜껑 */}
        <path d="M9 24h46v10H9z" fill="url(#rv-lid)" />
        <path d="M9 24l6-5h46l-6 5z" fill="var(--color-pd-note)" />
        <path d="M55 24l6-5v10l-6 5z" fill="var(--color-pd-like)" opacity=".8" />
        <rect x="27" y="24" width="10" height="10" fill="url(#rv-ribbon)" />
        <path d="M30 19h10l-3 5H27z" fill="var(--color-brand)" />
        {/* 리본 매듭 */}
        <path d="M33 20c-9-12-20-6-13 0 3 2 8 1 13 0z" fill="url(#rv-ribbon)" />
        <path d="M35 20c7-12 19-7 13 0-3 2-8 1-13 0z" fill="url(#rv-ribbon)" />
        <circle cx="34" cy="20" r="3.5" fill="var(--color-brand-strong)" />
        {/* 하이라이트 */}
        <path d="M15 38v22" stroke="var(--color-surface)" strokeWidth="2" strokeLinecap="round" opacity=".6" />
      </g>
    </svg>
  );
}

/** 완료 화면 체크: 연한 초록 원(brand-tint, 100 자리)이 스프링으로 커지고 진한 초록(brand-strong #008759, 700 자리) 체크 선이 그려진다. 대비를 위해 500 대신 700 */
export function DoneCheck({ circle = "var(--color-brand-tint)", check = "var(--color-brand-strong)" }: { circle?: string; check?: string }) {
  return (
    <svg width="64" height="64" viewBox="-1.5 -1.5 36 36" fill="none" aria-hidden="true">
      <style>{CSS}</style>
      <g className="rv-done">
        <circle cx="16.5" cy="16.5" r="15" fill={circle} stroke={circle} strokeWidth="3" />
        <path className="rv-done-p" d="M10.5002 17.2499L15.0002 21.7499L22.5002 12.7499" pathLength="1" stroke={check} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

/** 시작 화면 안내 아이콘(채움형 컬러, 24px): 시계 */
/** 시작 화면 안내 아이콘(24px). 파스텔 톤으로 채도를 맞춘다: 시계는 하늘색(blue 300), 선물은 라벤더(300·200) + 진한 라벤더 리본(600). 색은 모션 랩에서 바꿔 볼 수 있게 받는다 */
export function ClockIcon({ face = "var(--color-pd-sky)", hand = "var(--color-surface)" }: { face?: string; hand?: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
      <circle cx="12" cy="12" r="10" fill={face} />
      <path d="M12 7v5.2l3.4 2.1" stroke={hand} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
export function GiftIcon({
  box = "var(--color-pd-like)",
  lid = "var(--color-accent-sub-strong)",
  ribbon = "var(--color-pd-like-strong)",
}: { box?: string; lid?: string; ribbon?: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
      <path d="M4 11h16v8.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19.5z" fill={box} />
      <rect x="2.5" y="7" width="19" height="4.5" rx="1.2" fill={lid} />
      <path d="M12 7c-1.6-3.2-5.4-3.6-5.4-1.4C6.6 7 9.5 7 12 7zm0 0c1.6-3.2 5.4-3.6 5.4-1.4C17.4 7 14.5 7 12 7z" fill={ribbon} />
      <path d="M12 7v14" stroke={ribbon} strokeWidth="2" />
    </svg>
  );
}
