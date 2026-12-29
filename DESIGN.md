---
version: alpha
name: crumbit
description: 영어 아티클을 읽으며 인사이트를 얻고 내 생각을 남기는 모바일 우선 리더. 흑백 중심 화면에 브랜드 초록 한 가지로만 강조한다.
colors:
  primary: "#1E1E28"
  on-primary: "#FFFFFF"
  accent: "#3FE2AA"
  accent-hover: "#35D09B"
  accent-strong: "#008759"
  accent-tint: "#D5F7EC"
  accent-soft: "#A6EDD5"
  on-accent: "#1E1E28"
  accent-sub: "#E7E0FF"
  accent-sub-strong: "#CBBCFF"
  surface: "#FFFFFF"
  on-surface: "#1E1E28"
  surface-muted: "#F4F4F6"
  on-surface-muted: "#5E5E66"
  subtle: "#8E8E96"
  label: "#7F7F8A"
  border: "#E7E7EA"
  border-strong: "#D5D5DA"
  danger: "oklch(0.577 0.245 27.325)"
  on-danger: "#FFFFFF"
  focus-ring: "#1E1E28"
  like: "#C994FF"
  like-strong: "#8550C4"
  sky: "#DCEBFF"
  sky-hand: "#3570D6"
  snack: "#4A4A52"
  pd-ink: "#1E1E28"
  pd-ink-muted: "#5E5E66"
  pd-ink-soft: "#313142"
  pd-ink-faint: "#8D8D99"
  pd-ink-quiet: "#77778D"
  pd-icon: "#5E5E66"
  pd-line: "#E6E6EA"
  pd-dot: "#C6C6CF"
  pd-tint: "#F9F9F9"
  pd-chip: "#F1F1F3"
  pd-star: "#B4B4B8"
  pd-glow: "#AEFFE4"
  pd-glow-mid: "#C4FBDE"
  pd-glow-soft: "#E2FAED"
  pd-note: "#F5EBFF"
typography:
  display:
    fontFamily: Pretendard Variable
    fontSize: 28px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: -0.03em
  headline:
    fontFamily: Pretendard Variable
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: -0.02em
  body-lg:
    fontFamily: Pretendard Variable
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: Pretendard Variable
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: Pretendard Variable
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
  body-lg-semibold:
    fontFamily: Pretendard Variable
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.6
  body-md-semibold:
    fontFamily: Pretendard Variable
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.6
  label-md-semibold:
    fontFamily: Pretendard Variable
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1
  label-md:
    fontFamily: Pretendard Variable
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1
  label-sm:
    fontFamily: Pretendard Variable
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1
  title:
    fontFamily: Pretendard Variable
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
  heading:
    fontFamily: Pretendard Variable
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
  title-md:
    fontFamily: Pretendard Variable
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
  title-sm:
    fontFamily: Pretendard Variable
    fontSize: 18px
    fontWeight: 700
    lineHeight: 26px
  note:
    fontFamily: Pretendard Variable
    fontSize: 15px
    fontWeight: 400
    lineHeight: 20px
  caption:
    fontFamily: Pretendard Variable
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
rounded:
  sm: 6px
  md: 8px
  lg: 10px
  panel: 12px
  xl: 14px
  card: 16px
  hero: 20px
  box: 24px
  pill: 26px
  sheet: 28px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
  3xl: 80px
  page: 20px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    height: 36px
    padding: 12px
  button-accent:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.label-md}"
    rounded: "{rounded.pill}"
    height: 52px
    padding: 18px
  button-secondary:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    height: 36px
    padding: 12px
  button-danger:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.danger}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    height: 36px
    padding: 12px
  input:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.full}"
    height: 36px
    padding: 12px
  textarea:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xl}"
    padding: 14px
  card:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.card}"
    padding: 14px
  badge:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.md}"
    height: 28px
    padding: 12px
  dialog:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.pill}"
    padding: 24px
  bottom-sheet:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sheet}"
    padding: 24px
  toggle:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.full}"
    height: 22px
    width: 38px
  tab-bar:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    height: 64px
  popover-menu:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.pill}"
    height: 48px
  comment-bubble:
    backgroundColor: "{colors.accent-sub-strong}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.xl}"
    padding: 12px
  toast:
    backgroundColor: "{colors.snack}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.panel}"
    padding: 12px 16px
---

# crumbit

## Overview

영어 아티클을 읽으며 인사이트를 얻고 내 생각을 남기는 모바일 우선 서비스다. 화면의 주인공은 항상 본문이고, UI는 읽기를 방해하지 않아야 한다. 그래서 화면 대부분은 흰 배경과 검정 글자로 정리하고, 눈에 띄어야 하는 것(핵심 행동)에만 브랜드 초록을 쓴다. 느낌은 조용하고 정돈된 편집물에 가깝고, 장식은 쓰지 않는다.

컴포넌트는 shadcn/ui(Base UI, 프리셋 `b2D2mxv2w`)로 만들며 `components/ui`에 있다. 토큰은 `app/globals.css`의 `@theme`에 정의돼 있고, 이 문서의 값은 그 파일과 같아야 한다. 값이 다르면 `globals.css`가 우선이다. `theme.css`는 이 문서에서 내보낸 참고용 사본이다(앱이 직접 읽지 않는다).

## Colors

색 이름이 아니라 역할로 부른다.

- **Primary (#1E1E28):** 글자와 기본 버튼의 검정(순검정이 아니라 남색 기운이 도는 검정, 2026-11-23 피그마 기준). 화면에서 가장 무게 있는 색이다.
- **Accent (#3FE2AA):** 브랜드 초록(redesign v2에서 예전 라임 #D9F25C 자리를 대신함). 서비스의 시그니처 강조색으로, 핵심 행동 버튼(`variant="accent"`)·저장(북마크) 켜짐·앱 바 로고의 별·프로필 이니셜 원에 쓴다(아티클 읽기 진행 바는 중성색). 위에 올리는 글자는 반드시 `on-accent`(검정)를 쓴다. CSS 토큰은 `--color-brand`(`bg-brand`, `text-brand`).
- **Accent-hover (#35D09B):** `accent` 버튼에 마우스를 올렸을 때(hover)의 배경. `accent`보다 한 톤 어둡다(밝아지면 비활성처럼 보여서 어두운 쪽으로 정함). CSS 토큰은 `--color-brand-hover`(`bg-brand-hover`). `variant="accent"`에 이미 들어 있어 따로 붙이지 않는다.
- **Accent-strong (#008759) / Accent-tint (#D5F7EC) / Accent-soft (#A6EDD5):** 초록의 보조 단계. `accent-strong`은 연한 초록 면 위의 글자(주제 뱃지), `accent-tint`는 주제 뱃지 배경, `accent-soft`는 번호·인용선·불릿 같은 장식이다. CSS 토큰은 `brand-strong`·`brand-tint`·`brand-soft`.
- **Accent-sub (#E7E0FF), Accent-sub-strong (#CBBCFF):** 연보라. 초록과 겹치지 않는 보조 구분용으로만 쓴다. 사용자가 하이라이트한 문장은 `accent-sub`, 코멘트 말풍선은 `accent-sub-strong`.
- **Surface (#FFFFFF) / Surface-muted (#F4F4F6):** 페이지와 팝업은 흰색, 그 위의 카드·주제 뱃지·보조 버튼·구획 배경은 연회색.
- **On-surface-muted (#5E5E66):** 보조 설명과 메타 정보, 읽는 글자 중 한 단계 약한 것(부연설명, 한글 번역, 안내 문구).
- **Label (#7F7F8A):** 입력창 placeholder 전용. `on-surface-muted`보다 한 단계 옅어 입력한 글과 확실히 구분되고, 흰 배경 대비 3.96:1이다. 다른 읽는 글자에는 쓰지 않는다. CSS 토큰은 `--color-pd-label`(`text-pd-label`).
- **Subtle (#8E8E96):** 읽는 글자에는 쓰지 않는다(흰 배경 대비 3.25:1로 읽기 기준에 못 미침). 토글 꺼짐 배경, 로그인 전 프로필 아이콘 같은 장식에 쓴다. 예외로 **하단 탭바의 선택 안 된 탭**(아이콘과 라벨)에는 글자색으로 쓴다(대비 3.25:1). 본문의 **"- 중략 -" 구분 표시**는 한 단계 더 약한 `border-strong`을 쓴다.
- **Border (#E7E7EA) / Border-strong (#D5D5DA):** 구분선. 일반 구분은 `border`, 입력창 테두리와 카드 안의 구분선처럼 경계를 조금 더 또렷하게 할 때는 `border-strong`.
- **Danger:** 삭제 등 되돌릴 수 없는 행동과 입력 오류에만 쓴다. 배경에 깔 때는 옅게(10~20%) 깔고 글자만 진하게 쓴다.
- **Focus-ring (#1E1E28):** 키보드 포커스 표시. 지우지 않는다.
- **Like (#C994FF):** 연보라. 추천해요(엄지)가 켜졌을 때의 색이다(2026-11-23 피그마 기준, 이전에는 별점과 같은 앰버 #FFBF00). 별점에서 채워진 별은 앰버 `#FFBF00`(`--color-pd-star-on`)로 따로 둔다. 흰 배경 대비가 낮아(약 2.2:1) 아이콘에만 쓰고 글자에는 쓰지 않는다. CSS 토큰은 `--color-pd-like`(`text-pd-like`).
- **Like strong (lavender-600) · Sky (blue-100) · Sky hand (blue-600):** 후기 설문 시작 화면 아이콘 전용(선물 리본, 시계 배경·바늘). 글자에는 쓰지 않는다. CSS 토큰 `--color-pd-like-strong`·`--color-pd-sky`·`--color-pd-sky-hand`(2026-12-13).
- **색 단계 foundation(50~900, 2026-12-13):** `brand`·`blue`·`lavender`·`neutral` 네 줄. 클래스는 `bg-brand-500`·`text-neutral-700`처럼 쓰되, 역할 이름이 있으면 역할 이름을 먼저 쓴다. brand 500·100·200·700 = `brand`·`brand-tint`·`brand-soft`·`brand-strong`, lavender 300 = `like`, neutral은 흰색(50)부터 `pd-ink`(900)까지. 값은 `app/globals.css`, 견본은 `/design-system` "Color scales".

  - brand: 50 #EEFCF7 · 100 #D5F7EC · 200 #A6EDD5 · 300 #7CEAC4 · 400 #5BE6B6 · 500 #3FE2AA · 600 #22BF8B · 700 #008759 · 800 #006B47 · 900 #004F35
  - blue: 50 #EEF5FF · 100 #DCEBFF · 200 #BCD8FF · 300 #93BFFF · 400 #6AA4FA · 500 #4A8AF0 · 600 #3570D6 · 700 #2A59AD · 800 #234885 · 900 #1E3A66
  - lavender: 50 #F5EBFF · 100 #EDDCFF · 200 #DBBBFC · 300 #C994FF · 400 #B97FF3 · 500 #A066E0 · 600 #8550C4 · 700 #6A3EA0 · 800 #52317B · 900 #3D255C
  - neutral: 50 #FFFFFF · 100 #F5F5F7 · 200 #E6E6EA · 300 #D1D1D7 · 400 #B3B3BC · 500 #8D8D99 · 600 #7F7F8A · 700 #5E5E66 · 800 #313142 · 900 #1E1E28
- **Snack (#4A4A52):** 어두운 회색. 스낵바(토스트) 배경(80% 투명도로 깔고 뒤를 흐리게 한다, Components의 Snackbar 참고)이고, 위에 올리는 글자는 `on-primary`(흰색)다. 기존 검정(`primary`)에서 한 단계 풀어 화면을 덜 누른다. CSS 토큰은 `--color-pd-snack`(`bg-pd-snack`).

**redesign v2 중성색(`pd-*`).** Paper 디자인 값을 그대로 가져온 것으로 기존 토큰과 한두 단계 차이가 난다. 기존 토큰으로 합칠지는 색 정리표를 본 뒤에 정하므로 지금은 이 이름으로 쓴다(CSS 토큰 `--color-pd-*`, 클래스 `text-pd-ink` 등).

| 토큰 | 값 | 쓰는 곳 |
|---|---|---|
| `pd-ink` | #1E1E28 | 본문·제목 글자, 선택된 탭, 선택된 필터 칩 배경, 읽기 진행 막대 |
| `pd-ink-muted` | #5E5E66 | 부제·날짜·영어 제목(약한 읽는 글자). 기존 `on-surface-muted`와 거의 같음 |
| `pd-ink-soft` | #313142 | 로고·홈 카드 제목·출처 이름·더보기 글자, 기록한 글의 펜 |
| `pd-ink-faint` | #8D8D99 | 출처 옆 발행일. 흰 배경 대비 약 3.3:1로 읽기 기준에 못 미치지만 피그마 결정(2026-11-23)으로 날짜에만 예외로 쓴다 |
| `pd-ink-quiet` | #77778D | (쓰지 않음) 요약 카드 라벨이던 값 |
| `pd-icon` | #5E5E66 | 글 저장 아이콘(저장 전) |
| `pd-line` | #E6E6EA | 구분선·카드 테두리. 기존 `border`와 거의 같음 |
| `pd-dot` | #C6C6CF | 출처와 날짜 사이 점, 읽기 진행 막대 트랙 |
| `pd-tint` | #F9F9F9 | 한 문장 요약 카드, 더보기 버튼, 생각 카드 안 글 링크 배경 |
| `pd-chip` | #F1F1F3 | 선택 안 된 주제 칩 배경 |
| `pd-star` | #B4B4B8 | 비어 있는 별점 별 |
| `pd-glow` / `pd-glow-mid` / `pd-glow-soft` | #AEFFE4 / #C4FBDE / #E2FAED | 초록 빛 그라데이션(홈 "새로 등록된 글" 카드는 2026-11-28부터 썸네일로 바뀌어 쓰지 않음) |
| `pd-note` | #F5EBFF | 홈 사용 후기 배너 배경(연보라) |
| `pd-label` / `pd-like` / `pd-snack` | 위 Label / Like / Snack과 같은 값 | CSS 토큰 이름 |

다크 모드 토큰은 `globals.css`에 정의돼 있지만 현재 화면에서는 사용하지 않는다.

## Typography

글꼴은 **Pretendard Variable** 하나로 한글과 영어 모두 쓴다(세리프는 쓰지 않는다). 한글은 단어 단위로 줄바꿈(`word-break: keep-all`)하고, 영어(`lang="en"`)는 일반 줄바꿈으로 되돌린다.

토큰은 크기와 줄 높이를 `text-*` 클래스가 정하고, 굵기와 자간은 `font-*`, `tracking-*`를 함께 붙인다.

| 토큰 | 크기 / 굵기 / 줄 높이 | 쓰는 곳 |
|---|---|---|
| `display` | 28 / 700 / 1.2, 자간 -0.03em | 디자인 시스템 페이지 제목, 아티클 한글 제목(1280px~, 행간 40px·자간 -0.01em으로 덮어씀) |
| `headline` | 20 / 700 / 1.4, 자간 -0.02em | 앱 바 제목(crumbit·아카이브·프로필), 섹션 제목(내 생각), 다이얼로그·시트 제목, 카드 목록의 영어 제목, 후기 설문 질문·화면 제목(줄 높이 30px `leading-7.5`) |
| `body-lg` | 18 / 400 / 1.6 | 본문 영어 문장 |
| `body-lg-semibold` | 18 / 600 | 빈 상태 제목 |
| `body-md` | 16 / 400 / 1.6 | 한글 제목, 원문 요약, 내 생각, 입력창, 다이얼로그 설명, 문장 코멘트 시트의 영어 문장, 후기 배너 본문, 후기 설문 선택지·서브텍스트 |
| `body-md-semibold` | 16 / 600 | 구글 로그인 버튼, 앱 안 브라우저 시트의 "링크 복사하기" 버튼(구글 로그인 버튼과 같은 52px 높이), 빈 상태 버튼 |
| `body-sm` | 14 / 400 / 1.6 | 한글 문장 번역, 안내 문구, 출처·발행일, helper text |
| `label-md` | 14 / 500 | 버튼, 코멘트 말풍선, 팝오버 메뉴 (스낵바는 같은 크기에 400 굵기) |
| `label-md-semibold` | 14 / 600 | 원문 요약 라벨, 아카이브의 원문 링크 |
| `label-sm` | 12 / 500 | 주제 뱃지, 탭바 라벨, 저장 날짜 |
| `title` | 24 / 700 / 30px | 아티클 한글 제목 |
| `heading` | 22 / 700 / 28px | 아티클 섹션 제목(핵심 인사이트예요 · 원문은 이렇게 말해요 · 업무에 적용해보세요) |
| `title-md` | 20 / 600 / 26px | 홈 새 글 카드의 한글 제목, 768px~ 글 카드 한글 제목 |
| `title-sm` | 18 / 700 / 26px | 핵심 인사이트 소제목(700), 후기 배너 제목(600), 휴대폰 글 카드 한글 제목(600) |
| `note` | 15 / 400 / 20px | 필터 칩(줄 높이 24px, 선택되면 600) |
| `caption` | 13 / 400 / 18px | 글 카드의 출처·발행일, 생각 카드의 날짜 |

글꼴은 Pretendard Variable 하나이고, 예외 두 가지: 원문 인용(영어)은 Roboto(`font-quote`), 앱 바 로고 "crumbit"은 Plus Jakarta Sans bold(`font-logo`, 자간 -3%). 굵기는 400·500·600·700만 쓴다. 600은 위 `*-semibold` 토큰에서만 쓴다.

## Layout

모바일 우선의 한 줄 세로 흐름이다. 휴대폰에서 데스크탑까지 반응형이며, 어느 해상도에서도 본문은 한 컬럼이다(모바일 430px, 768px 이상 680px). 해상도에 따라 바뀌는 것은 아래 "반응형 기준점" 표에 모았다. 페이지 좌우 여백은 20px(`page`)이고, 요소 간격은 4px 단위 스케일(`xs` 4 · `sm` 8 · `md` 12 · `lg` 16 · `xl` 24 · `2xl` 32 · `3xl` 80)을 따른다. 코드에서는 이름 대신 같은 값의 Tailwind 숫자 클래스(`1`·`2`·`3`·`4`·`6`·`8`·`20`)를 쓴다. 간격 이름을 CSS 토큰으로 만들면 `max-w-md`처럼 같은 이름의 Tailwind 클래스가 깨진다(실제로 다이얼로그 폭이 12px로 줄어든 적이 있다).

- **상단 고정:** 앱 바(높이 48px)와 필터 칩이 스크롤해도 위에 붙어 있다. 탐색·아카이브의 고정 칩 줄은 아래에 12px의 흰 띠가 있어(`pb-3`) 내용이 그 밑으로 잘려 지나간다. 늘린 8px는 음수 여백(`-mb-2`)으로 상쇄해 맨 위에서의 배치는 그대로다.
- **하단 탭바:** 화면 아래에 떠 있는 알약(탭 3개: 홈·탐색·아카이브, 기본 296×64px, 흰 배경, 아티클 플로팅 바와 같은 퍼지는 그림자, 테두리 없음). 탭 하나는 기본 88×48px, 아이콘 24px, 라벨 12px이다. 아래로 스크롤하면 라벨을 접고 266×56px(탭 너비 78px)로 축소하며, 위로 스크롤하거나 화면 상단으로 돌아오면 기본 상태로 복원한다. 크기 전환은 300ms의 감속 곡선을 쓰고 모션 감소 설정에서는 즉시 바뀐다.
- **구획 간격:** 아티클에서 큰 구획(본문과 내 생각) 사이는 80px(`3xl`), 다이얼로그 안 구획 사이는 24px(`xl`)이다.
- 큰 구획은 간격과 얇은 구분선(`border`)으로 나누고, 박스를 겹겹이 쌓지 않는다. 터치 대상은 높이 36px 이상을 지킨다(저장·닫기 같은 아이콘 버튼은 44px, 주요 행동 `button-accent`는 52px).

### 반응형 기준점

기준점은 두 개이고 Tailwind 기본 중단점을 그대로 쓴다. 모바일 화면은 접두어 없는 클래스로 두고, PC 쪽 변화만 `md:`·`xl:` 접두어로 덧붙인다(그래야 모바일 화면이 바뀌지 않는다).

| 구간 | 폭 | Tailwind | 대상 기기 |
|---|---|---|---|
| 모바일 | ~767px | (접두어 없음) | 휴대폰. 640~767px(`sm:max-md:`)는 가운데 430px 컬럼 양옆에 1px 선(`border`)만 더한다 |
| 태블릿·노트북 | 768~1279px | `md:` | 태블릿 세로·가로, 작은 노트북 |
| 데스크탑 | 1280px~ | `xl:` | 노트북·데스크탑 모니터 |

원칙: **상단 헤더는 모든 해상도에서 유지하고, 탭 이동만 위치를 바꾼다.** 하단 탭바는 엄지가 닿는 자리를 위한 모바일 해법이라 768px부터 왼쪽 내비(LNB)로 옮기고, 로고(왼쪽 위)·프로필(오른쪽 위)은 어느 해상도에서도 같은 자리에 둔다. 읽기·프로필·방침처럼 뒤로가기가 있는 화면에는 헤더와 내비가 없다(모바일과 같다). 아티클 상세만 768px부터 뒤로가기 바 대신 헤더 + 햄버거를 쓴다(좌측 내비는 없다).

| 컴포넌트 | ~767px | 768~1279px (`md`) | 1280px~ (`xl`) |
|---|---|---|---|
| 본문 컬럼(`Column`) | 폭 430px(화면이 더 넓으면 가운데) | 폭 680px. 탭 화면은 좌측 내비를 뺀 영역의 가운데, 그 밖의 화면은 화면 가운데 | 같음 |
| 상단 헤더(App bar, 탭 화면) | 본문 컬럼 폭, 스크롤하면 위에 붙음(sticky) | 화면 전체 폭으로 위에 고정(fixed), 아래 `pd-line` 1px. 높이 48px 그대로 | 같음 |
| 탭 이동(홈·탐색·아카이브) | 하단 탭바(떠 있는 알약) | 좌측 레일 폭 80px: 항목은 레일 폭을 채우고 높이 64px·항목 사이 16px, 아이콘 24px 위·라벨 `label-sm` 아래 | 960px(`lg`)부터 좌측 사이드바 폭 192px: 항목 높이 48px, 아이콘 24px 옆 라벨 `body-md`(간격 12px) |
| 탭 화면 첫 콘텐츠 | 헤더 바로 아래 | 헤더 아래 20px(좌측 내비 첫 항목과 같은 높이) | 같음 |
| 필터 칩 줄 | 헤더 아래(위에서 48px)에 붙음 | 같음 | 같음 |
| 바텀 시트(로그인·내 생각·앱 안 브라우저) | 하단 시트, 손잡이·끌어서 닫기 | 가운데 모달(폭 448px, 네 모서리 `sheet` 28px), 손잡이·끌어서 닫기 없음. 8px 떠오르며 나타남(200ms)·사라짐(150ms) | 같음 |
| 스낵바 | 탭 화면은 바닥에서 96px(탭바 위) | 탭 화면은 바닥에서 24px, 좌측 내비를 뺀 영역의 가운데 | 같음(사이드바 폭 기준) |
| 아티클 하단 플로팅 바 | 화면 가운데 | 본문 컬럼(680px) 가운데 | 같음 |
| 글 카드 | 누르는 동안 썸네일 이미지만 105% 확대 | 터치는 ~767px과 같음. 마우스는 호버하면 이미지 105%, 누를 때 카드 98% | 같음 |
| 아티클 상세 제목 | 한글 24px·행간 32px, 영어 20px, 사이 8px | 같음 | 한글 28px(`display`)·행간 40px, 영어 22px(`heading`), 사이 12px |
| 아티클 상세 상단 | 뒤로가기만 있는 바(48px) + 진행 막대, 본문 컬럼 폭 | 홈과 같은 헤더(로고·프로필) + 햄버거, 아래 선 대신 진행 막대. 화면 전체 폭에 고정 | 같음 |
| 사용 후기 배너 | 배너 폭 480px 이하: 글이 폭을 채우고 일러스트 오른쪽 끝(430px 화면은 382px). 480px 초과: 글(최대 320px)+일러스트를 가운데로 | 가운데(배너 632px) | 같음 |
| 홈 캐러셀·목록 | 한 열 | 한 열(카드 폭만 넓어짐) | 같음 |

## Elevation & Depth

그림자보다 **색 면과 구분선**으로 위계를 만든다. 흰 페이지 위에 연회색(`surface-muted`) 면을 올린다. 떠 있는 요소만 그림자를 쓴다: 탭바와 아티클 플로팅 바는 `drop-shadow`(`0 2px 6px`, 투명도 0.1), 팝오버 메뉴는 큰 그림자 하나(`0 12px 28px`, 투명도 0.28), 스낵바(토스트)는 가까운 그림자와 먼 그림자 두 층(`0 2px 8px` 투명도 0.2 + `0 8px 16px -6px` 투명도 0.18)으로 가볍게 띄운다. 팝업(Dialog)과 바텀 시트는 뒷배경을 어둡게 눌러서 분리한다. 그림자를 겹쳐 쓰지 않는다. 예외는 스낵바뿐이다.

## Shapes

둥근 모서리가 기본이다. 버튼은 알약형(`full`), 필터 칩은 `md`(8px), 주제 뱃지는 `md`(8px), 카드(생각 카드·후기 배너·한 문장 요약 카드)는 `card`(16px), 홈 "새로 등록된 글" 썸네일은 `hero`(20px), 글 카드 썸네일은 `panel`(12px), 더보기 버튼·스낵바는 `panel`(12px), 입력창은 `xl`(14px), 다이얼로그·팝오버 메뉴·주요 행동 버튼은 `pill`(26px), 바텀 시트는 위쪽 모서리만 `sheet`(28px), 스낵바는 `panel`(12px). 한 화면에서 둥근 정도가 다른 모양을 섞을 때는 용도(행동 요소 = 알약, 담는 그릇 = 카드)로만 구분한다.

토큰에 없는 예외 두 가지: 하이라이트된 문장의 배경(3px)과 코멘트 말풍선(왼쪽 위만 4px, 나머지 14px).

## Components

shadcn 컴포넌트는 `components/ui`에, 서비스 전용 조합은 `components/`에 있다. 새로 만들기 전에 먼저 여기서 찾는다.

- **Button:** `variant` 7종(`default`, `outline`, `secondary`, `ghost`, `destructive`, `link`, `accent`)과 `size` 4종(`xs`, `sm`, `default`, `lg`) + 아이콘 버튼. 글자는 `label-md`. `default`는 검정(`primary`), `outline`은 연한 회색 테두리, `accent`는 브랜드 초록 배경 + 검정 글자(hover 시 `accent-hover`로 한 톤 어두워짐), `destructive`는 옅은 빨강 배경 + 빨강 글자다. 초록 버튼은 `bg-brand`를 직접 붙이지 말고 `variant="accent"`를 쓴다.
- **Filter chip:** 8px 모서리(`md`). 홈·탐색·아카이브가 모두 같은 값을 쓴다. 선택되면 `pd-ink` 면 + 흰 글자 600, 선택 안 되면 `pd-chip` 면 + `pd-ink-muted` 글자 400. 글자는 15px / 줄 높이 24px(`text-note leading-6`). 칩을 감싼 줄은 위 8px·아래 4px 여백(`pt-2 pb-1`, 탐색·아카이브의 고정 줄만 아래 12px `pb-3 -mb-2`)이고 가로로 스크롤되며 스크롤바는 숨긴다. 홈·탐색·아카이브가 같은 컴포넌트를 쓴다. 탐색 탭은 맨 앞에 "최신"(전체) 칩이 있다.
- **Textarea:** 흰 배경, `border-strong` 테두리, `xl` 모서리. 포커스되면 바깥 링 없이 테두리만 `primary`로 바뀐다. placeholder는 `label`(#7F7F8A). 피드백·내 생각·코멘트 입력이 모두 이것을 쓴다.
- **Topic tag(주제 표시):** 아티클 상세 머리의 주제 라벨. 모서리 8px(`md`), 안 여백 위아래 6px·좌우 10px, `accent-tint` 배경 + `accent-strong` 글자 `body-sm` 500. 누르는 요소가 아니다. (shadcn `Badge`와는 별개)
- **Card:** 연회색 면, 모서리 16px, 안 여백 14px. 하이라이트·코멘트·내 생각·요약 카드가 모두 같은 모양이다. 카드 안 구분선은 `border-strong`.
- **Dialog:** 중앙 팝업(`ConfirmDeleteDialog`, 피드백). 제목과 닫기 버튼이 같은 줄에 있고(닫기는 오른쪽, 배경 없는 X 아이콘만. 모든 다이얼로그 공통), 설명은 한 단계 약한 색, 구획 사이 24px. 삭제 확인은 "삭제할까요?" / "삭제하면 되돌릴 수 없어요." 문구로 통일하고 취소(왼쪽)·삭제(오른쪽, danger)를 한 줄에 둔다.
- **Bottom sheet:** 하단에서 올라오는 시트(로그인, 코멘트, 내 생각, 앱 안 브라우저 안내). 위쪽 모서리 `sheet`(28px), 좌우 여백 24px, 위에 손잡이(grabber)가 있고 제목은 `headline`. 모션: 아래에서 올라올 때 iOS 시트 곡선(0.32, 0.72, 0, 1) 500ms, 닫기 버튼·바깥·Esc로 닫을 때는 같은 길로 300ms 내려간다. **아래로 끌어서도 닫는다**: 누른 동안 손가락과 1:1로 따라오고(위로는 20% 고무줄), 높이의 40% 이상 끌었거나 빠르게 튕기면(0.5px/ms 이상) 놓은 속도로 마무리하며 내려가고, 아니면 제자리로 돌아온다. 뒤의 어두운 배경은 끌린 만큼 같이 옅어진다. 투명도 변화 없이 화면 아래로 그대로 내려간다(들어온 방향 = 나가는 방향). **768px 이상에서는 가운데 모달**로 바뀐다: 폭 448px, 네 모서리 `sheet`(28px), 안 여백은 모바일과 같음(좌우·아래 24px, 위 28px), 손잡이 없음, 끌어서 닫기 없음(바깥·닫기 버튼·Esc로 닫는다). 8px 아래에서 떠오르며 나타나고(200ms) 같은 길로 사라진다(150ms).
- **Toggle:** 38×22px 알약, 손잡이 18px. 켜짐은 `primary`, 꺼짐은 `subtle`. 병기 읽기의 "번역 켜기"와 알림·설정류 스위치가 같은 컴포넌트를 쓴다. (프로필의 "번역 항상 켜기"는 v2에서 삭제)
- **Progress bar:** 아티클 상단 고정 영역 아래 2px 막대. 트랙은 구분선과 같은 연한 회색(`--color-pd-line` #E6E6EA, 2026-11-23 피그마 기준. 이전에는 `pd-dot` #C6C6CF), 읽은 만큼은 아티클 제목 글자색(`--color-pd-ink` #1E1E28). 초록은 쓰지 않는다. 768px 이상 아티클 상세에서는 화면 전체 폭을 채운다.
- **Tab bar:** ~767px에서만 보인다(768px 이상은 Side nav). 위 Layout 참고. 선택된 탭은 `primary`, 선택 안 된 탭은 `subtle`. 아카이브 아이콘은 북마크(채움), 탐색은 나침반.
- **Nav drawer(햄버거 메뉴, `components/NavDrawer.tsx`):** 768px 이상 아티클 상세에서 헤더 프로필 오른쪽 햄버거(24px 아이콘, 누르는 영역 44px)를 누르면 오른쪽에서 폭 256px 서랍이 나온다. 뒷배경 `primary` 50%, 닫기 버튼, 홈·탐색·아카이브(높이 48px, 아이콘 24px + `body-md` 500, `pd-ink`). 들어올 때 400ms·나갈 때 250ms(`cubic-bezier(0.32,0.72,0,1)`), 오른쪽으로 밀기·바깥·Esc로 닫는다. 모션 줄이기 설정에서는 밀려 나오지 않고 나타난다.
- **Side nav(좌측 내비, LNB):** 768px 이상 탭 화면에서 하단 탭바 대신 쓰는 탭 이동(홈·탐색·아카이브, `components/SideNav.tsx`). 로고·프로필은 넣지 않는다(상단 헤더에 있다). 헤더 아래부터 화면 바닥까지 붙어 있고 오른쪽에 `pd-line` 1px, 첫 항목은 위 20px에서 시작한다. 768~959px은 폭 80px 레일(항목 높이 64px, 사이 16px)(아이콘 위·라벨 아래, 하단 탭바와 같은 모양), 960px(`lg`, globals.css에서 당긴 기준점) 이상은 폭 192px 사이드바(아이콘 옆 라벨)로 펼친다. 선택된 항목은 `pd-ink` 600, 선택 안 된 항목은 `subtle` 500(하단 탭바와 같은 예외, 선택 항목과 위계를 크게 벌린다. 흰 배경 대비 3.3:1), 마우스를 올리면 `pd-chip` 배경(모서리 `md`)과 함께 아이콘·라벨도 선택된 항목과 같은 `pd-ink`, 키보드 포커스는 2px `ring`. 탭바와 같은 목록(`components/tabs.tsx`)을 쓴다.
- **Snackbar(토스트):** 동작 결과를 하단에 알리는 상자. 배경 `snack`(#4A4A52)을 **80%**로 깔고 뒤를 **12px 흐리게**(+채도 120%) 하는 유리 효과, 글자 `on-primary` `label-md` **400 굵기**, 모서리 `panel`(12px), 안 여백 좌우 16px·위아래 12px, 글자 폭에 맞추되(hug) 최대 폭은 화면 좌우 24px씩을 뺀 값(390px 화면에서 342px). 두 줄 문구는 가운데 정렬. 시트가 열려 있으면 띄우지 않고 닫힌 뒤에 띄운다. 위치: 탭바가 있는 화면은 탭바 위(바닥에서 96px), 아티클 상세는 플로팅 바 위 12px, 그 밖은 바닥에서 24px. 768px 이상의 탭 화면은 탭바가 없으므로 바닥에서 24px이고, 좌측 내비를 뺀 영역의 가운데에 뜬다. 모션: 아래에서 14px 올라오며 나타나고(320ms, ease-out) 더 빠르게 사라진다(180ms). 2.4초 뒤 사라진다. 스낵바를 띄우는 경우와 문구는 아래 표가 기준이고, 글 저장·하이라이트 켜고 끄기·내 생각 수정·아카이브 카드 수정·구글 로그인 성공에는 띄우지 않는다.
  | 상황 | 문구 |
  |---|---|
  | 내 생각 기록 | 내 생각을 남겼어요 |
  | 내 생각 삭제 | 생각을 삭제했어요 |
  | 피드백 제출 | 소중한 의견 감사합니다 |
  | 피드백 제출 실패 | 피드백을 보내지 못했어요⏎잠시 후 다시 시도해주세요! |
  | 구글 계정 연결 실패 | 구글 계정을 연결하지 못했어요⏎잠시 후 다시 시도해주세요! |
- **Login help snackbar(로그인 도움 스낵바):** 구글 로그인이 **2번 연속** 실패하면, 두 번째 실패 스낵바가 뜬 0.9초 뒤 그 **위**(8px 간격)에 "로그인 문제가 있나요? **피드백 보내기**"가 올라온다. 스낵바와 같은 모양이고 왼쪽에 문구, 오른쪽에 `label-md` 600 밑줄 CTA(간격 16px). 실패 스낵바는 위 모션대로 사라지지만 이 스낵바는 **스스로 사라지지 않고**, 빈자리로 360ms 동안 부드럽게 내려와 자리를 잡는다. 보이는 화면(경로)을 벗어나거나 CTA를 누르면 사라진다. CTA는 피드백 다이얼로그를 연다. 로그인에 성공하면 연속 실패 횟수를 0으로 되돌린다.
- **Floating bar(아티클 하단):** 추천해요(엄지) · 내 생각 기록 · 저장(북마크)이 있는 알약 바. 내려 읽으면 아래로 내려가며 숨고(준비 동작 후 94%로 작아지며 360ms) 올리거나 본문 끝에 닿으면 300ms 동안 스프링 없이 올라온다. 버튼은 누르는 동안 86%로 줄었다가 손을 떼면 스프링으로 돌아온다. 엄지는 켜지면 `like` 색으로 바뀌며 14° 기울어 6px 올라갔다 내려오고, 추천 수는 첫 추천부터 표기되며 아래에서 위로 롤링한다. 안 눌린 엄지·펜·북마크 아이콘은 `#5E5E66`(`pd-ink-muted`·`pd-icon`)이고, 기록한 글이면 펜이 채워지며 색은 `#313142`(`--color-pd-ink-soft`)다. 엄지가 켜지면 연보라(`like`)다. 저장은 `accent` 초록으로 채워지며 저장 스낵바는 띄우지 않는다. 모션 줄이기 설정에서는 이동·기울임 없이 투명도·색 전환만 남는다. 768px 이상에서는 본문 컬럼(680px)의 가운데에 둔다.
- **Popover menu:** 문장 위, 코멘트 말풍선 위에 뜨는 검정 알약 메뉴. 아이콘은 선(stroke) 형태이고 각 버튼 높이 48px.
- **Excerpt gap marker:** 원문에서 건너뛴 자리에 문단 사이 가운데로 "- 중략 -"을 `label-sm`(12px) 이탤릭, `border-strong` 색으로 두고, 위아래 여백은 기본 문단 간격보다 8px씩 줄인다. 이어지는 문단 사이에는 두지 않고 여백만 쓴다.
- **Empty state:** 카드 배경 없이 가운데 정렬. 제목 `body-lg-semibold`(18px/600), 필요한 경우에만 제목 아래 8px에 안내 `body-sm`(`on-surface-muted`), 그 아래 20px에 초록 "글 읽으러 가기" 버튼. 칩 아래 빈 영역의 가로·세로 가운데에 둔다.
- **Comment bubble:** 문장 아래에 붙는 연보라 말풍선. 본문에서는 누르면 "수정·삭제" 팝오버가 열리고, 아카이브 카드에서는 모양만 쓴다.
- **Save / bookmark icon:** 저장 전에는 `on-surface-muted` 테두리, 저장 후에는 `on-surface` 채움. 탐색 카드와 아카이브는 22px, 본문 상단 바는 24px.
- **Profile avatar:** 로그인 전에는 회색 원 + 실루엣 아이콘, 로그인 후에는 구글 계정 프로필 사진(없으면 초록 이니셜 원). 앱 바에서 32px, 프로필 페이지에서 80px.

- **App bar(탭 화면 위):** 높이 48px, 왼쪽 "crumbit" 로고(`headline` 크기, Plus Jakarta Sans bold) 오른쪽 위에 초록 별(12px), 오른쪽 프로필 아이콘(로그인 전 회색 실루엣 / 후 구글 사진, 32px, 누르는 영역 44px). 스크롤해도 위에 붙는다. **모든 해상도에서 유지**하고, 768px 이상에서는 화면 전체 폭으로 펼쳐 위에 고정하며 아래에 `pd-line` 1px을 둔다(로고는 왼쪽 끝, 프로필은 오른쪽 끝). 아티클 상세는 이 바 대신 뒤로가기만 있는 48px 바를 쓰고, 내려 읽으면 위로 들어가며 읽기 진행 막대(2px)만 맨 위에 남는다.
- **Home hero card(새로 등록된 글):** 홈 위쪽 가로 캐러셀. 카드 한 장 폭(좌우 여백 24px)으로 넘기고 다음 카드가 12px쯤 보인다. 카드 면은 없고 위에 16:9 썸네일(모서리 `hero` 20px), 16px 아래에 `title-md` 한글 제목(`pd-ink-soft`)·`body-md` 영어 제목(`pd-ink-muted`), 그 아래 출처·저장 책갈피(Apple Music "New" 카드 방식, 이미지 위·글 아래). 저장 책갈피는 출처 줄 오른쪽 끝(썸네일 위 흰 원 버튼 안은 2026-12-03 모션 랩에서 비교 후 되돌림). 캐러셀은 가로로만 넘기고 세로 스크롤은 막는다. 캐러셀과 사용 후기 배너 사이는 휴대폰 24px, 768px 이상 32px. 캐러셀 위에 섹션 제목 "새로 등록된 글"(`heading` 22px 700, `pd-ink`). 카드 아래 점 표시는 없다(2026-12-03 삭제).
- **Article card(글 카드, 홈·탐색·아카이브 저장):** 한글 제목 휴대폰 `title-sm`(18px) 600, 768px~ `title-md`(20px) 600, 아래 영어 제목 `body-md` `pd-ink-muted`, 오른쪽에 16:9 썸네일(모바일 112×63px, 768px~ 160×90px, 모서리 `panel` 12px). NN/G 글은 NN/G 아티클 목록에 썸네일이 있을 때만 그 이미지를 쓰고, 없으면 흰 바탕(`surface`)에 1px `panel` 테두리를 두르고 가운데에 NN/G 사이트 로고(`public/source-logos/nng.svg`, 칸 폭의 40%)를 둔다. 홈 카드도 같다. 출처·발행일과 저장 책갈피 줄은 휴대폰(~767px)에서 카드 폭 전체를 채워 책갈피가 카드 오른쪽 아래에 오고, 768px 이상에서는 제목 아래로 들어가 왼쪽 묶음이 되며 썸네일과 32px 띄운다(휴대폰은 16px). 카드 사이는 `panel` 구분선(좌우 24px 들여쓰기, 모든 해상도). 마우스를 올려도 색은 바뀌지 않는다. 터치 기기에서는 글(제목·썸네일)을 누르는 동안, 768px 이상 마우스에서는 올려도 썸네일 칸 안의 이미지만 105%로 커진다(칸 크기 그대로, 저장 책갈피를 누를 때는 커지지 않음). 마우스로 누르는 순간만 카드가 98%로 줄었다 돌아온다(150ms). 출처 이름은 `pd-ink`, 날짜는 `pd-ink-faint`. 출처 줄은 별 아이콘 + 출처, 점(3px, `pd-dot`), 날짜이고 카드는 `caption`(13px), 상세는 `body-sm`(14px).
- **Save button:** 책갈피 20px, 누르는 영역 44px. 저장 전 `pd-icon` 윤곽, 저장 후 `accent`(초록) 채움.
- **Article detail(아티클 상세, 요약형):** 머리(주제 라벨 → `title` 한글 제목(행간 32px, 자간 -0.01em) → 8px → 영어 제목 `headline` 400 → 출처·발행일, 1280px~는 `display` 제목(행간 40px, 자간 -0.01em) → 12px → `heading` 400 영어 제목) → "한 문장 요약" 카드(`pd-tint`, 모서리 `card`(16px), 안 여백 24px, 제목 `body-sm` 600 + 아이콘) → "핵심 인사이트예요"(번호 `accent-soft` 01·02, `title-sm` 소제목, `body-md` 설명) → "원문은 이렇게 말해요"(인용 시작에 8px `accent-soft` 원, 영어는 Roboto 18px, 번역 `body-md`(16px) `pd-ink-muted`) → "업무에 적용해보세요"(20px 원형 체크 아이콘(원 brand-100, 체크 brand-600) + 문장, 누르는 요소 아님) → 별점 카드 → 푸터 버튼 두 개(피드백 보내기 · 원문 보기, 높이 46px, 모서리 `md`, `pd-line` 테두리, 누르면 자리는 그대로 95%로 줄어듦 160ms). 섹션 제목은 `heading`, 구획 안 간격 20px, 좌우 24px. 핵심 인사이트 → 원문 인용 → 업무 적용 사이는 80px. 인사이트 하나 안에서는 번호·소제목·문단 사이가 모두 8px(데이터의 빈 줄은 문단 나눔으로 그린다). 문장 병기 읽기(하이라이트·코멘트)는 `/contents/[id]/read`에 있다.
- **Rating card(별점 카드):** 아티클 본문 아래 "이 아티클 얼마나 도움됐나요?" + 별 5개. 별을 고르면 별이 스프링으로 차오르고(700ms) 문구가 롤링으로 "의견 감사합니다"로 바뀌며 초록 체크가 그려지고(1.6초), 카드가 접히며(340ms) 사라진다. 이미 평가한 글에서는 처음부터 보이지 않는다. 빈 별은 `pd-star`, 채운 별은 `like`(#FFBF00).
- **Review banner(홈 사용 후기 배너):** `pd-note`(연보라) 면 + 보라 말풍선 일러스트(#B97FF3·#DBBBFC, 높이 62px), 모서리 `card`(16px), 안 여백 좌우 24px·위아래 20px. 제목 `title-sm` 600, 본문 `body-md`(16px) `pd-ink-muted`("의견 남기면 커피 기프티콘 추첨해 증정 🎁"). 배너 폭 480px 이하는 글이 남은 폭을 채우고 일러스트가 오른쪽 끝에 붙는다. 480px을 넘으면(넓은 휴대폰·태블릿·PC) 글(최대 320px)과 일러스트를 한 덩어리로 배너 가운데에 둔다(컨테이너 쿼리, 2026-12-08 모션 랩 B안). 누르면 서비스 안 설문(`/review`)으로 가고, 설문을 제출한 기기에서는 숨긴다.
- **Review survey(사용 후기 설문, `/review`):** `Column` 폭(430/680px) 한 화면에 한 질문. 상단 바 56px(이전 · 진행 막대 4px `pd-line` 위 `pd-ink` · 닫기), 본문 좌우 24px, 하단 고정 버튼(주 버튼 알약 52px). 질문 제목 `headline` 700·줄 높이 30px, 서브텍스트 `body-md` `on-surface-muted`, 제목↔선택지 20px. 선택지 행은 최소 52px, `pd-line` 테두리·모서리 `panel`(12px), 고르면 `pd-ink` 테두리 + `pd-tint` 면 + 600. 선택지 아래 추가 입력은 40px 띄우고 라벨 `body-md` 600 + `components/ui/textarea`(설문에서는 모서리 `panel` 12px). 설문 안 모서리: 체크박스 `sm` 6px, 선택지·입력 `panel` 12px, 버튼 `full`, 시트 `sheet` 28px. "기타 (직접 입력)"는 고르면 같은 행이 "기타 : 직접 입력해주세요" 입력칸이 되어 여러 줄로 늘어난다("기타 :"는 고른 답처럼 600, 뒤는 `pd-label` placeholder, 커서는 placeholder 앞. 밑줄 없음, 2026-12-06 모션 랩 2안·2026-12-13 수정). 입력칸 아래 글자 수는 `caption`, 입력한 수는 `pd-ink`·"/300"은 `pd-ink-faint`. 선택지 보조 글(예: "앱, 웹 등")은 라벨 아래 줄에 `body-sm` `pd-ink-faint`. 추가 입력 placeholder는 "'…', '…' 등 자유롭게 작성해 주세요." 형식("예)" 없음). 선택지 안 나열 구분은 중간점 `∙`(U+2219 불릿 연산자, 2026-12-13 모션 랩 결정). 꼬리 질문은 같은 화면 아래에 `title-sm` 700 제목으로 펼친다. 시작·응모 화면은 일러스트(종이에 연필 체크 / 선물 상자, 들어올 때 한 번만 움직임)를 위에 둔다. 시작 화면은 제목 아래 카드 없이 아이콘+글 두 줄(24px 채운 파스텔 아이콘: 시계 배경 `pd-sky`(blue-100 #DCEBFF)·바늘 `pd-sky-hand`(blue-600 #3570D6)·선물 상자 `pd-like`(라벤더 300)·뚜껑 `accent-sub-strong`(200)·리본 `pd-like-strong` #8550C4(라벤더 600). 제목↔안내 40px, 아이콘↔글 12px, 줄 사이 20px, `body-md` `pd-ink-muted`, 아이콘은 첫 줄에 맞춤). 응모 화면은 제목 묶음↔번호 입력 40px, 번호 라벨 `body-md` 600, 번호↔[필수] 동의 줄 8px(동의 글 `pd-ink-muted`·화살표 `pd-ink-faint`), 주 버튼 "응모하고 제출하기"(번호·동의 전 비활성) + 텍스트 보조 버튼 "응모 없이 제출하기". 완료 화면은 상단 바 없이 가운데 정렬(가운데보다 조금 위), 추첨 안내 문구는 응모하고 제출한 경우에만, 별점 카드와 같은 체크 모션(원 `brand-tint`(brand-100), 체크 선 brand-600 #22BF8B). 실제 화면 다시 보기·동의 시트는 바텀 시트(위 모서리 `sheet`, 손잡이 36×4, 오른쪽 위 닫기 44px 영역·아이콘 20px `pd-icon`, 호버·누르면 36px `pd-chip` 원(누르는 영역 44px). 시트가 올라오기 시작할 때부터 화면 모양 스켈레톤(`pd-chip` 막대, 1.6s 숨쉬기, 모션 줄이기 때 멈춤)을 보이고, 실제 화면(iframe)은 시트가 다 올라온 뒤 붙인다. 안에 글자가 그려지면 최소 700ms를 채운 뒤 300ms ease-out으로 교차해 나타난다. 동의 시트는 오른쪽 위 닫기 없이 아래 "닫기" 버튼으로 닫는다)이며 768px 이상에서도 가운데 모달로 바꾸지 않고 `Column` 폭 하단 시트로 둔다. 등장 500ms·퇴장 300ms `cubic-bezier(0.32,0.72,0,1)`, 손잡이를 끌면 높이가 손가락을 따라가고 40% 넘게 내리거나 빠르게 튕기면 닫힌다. 나가기 확인은 다이얼로그("설문을 그만둘까요?" / 그만두기 · 설문 계속하기).
- **Coach mark(아티클 첫 방문 안내):** 플로팅 바를 설명하는 말풍선 3단계 투어. 막은 `#1E1E28` 40%에 바만 구멍을 내고, 설명하는 버튼 뒤에 `accent-tint` 알약(56×44)을 깔고 나머지 버튼은 투명도 35%로 흐리게 한다. 말풍선은 `surface` 카드(300px, 모서리 `box` 24px, 안 여백 20px), 제목 `title-sm` 700, 제목과 본문 사이 8px, 본문 `body-md`(16px) `on-surface-muted`, 아래에 단계 숫자 "1/3"(`body-sm`, `on-surface-muted`, 현재 순서 숫자만 700 `on-surface`, `tabular-nums`)과 `accent` 알약 버튼("다음", 마지막은 "알겠어요", 글자 `on-accent` 14px 600). 버튼의 눈에 보이는 높이는 40px이고 눌리는 영역(투명)은 44px이다. 건너뛰기는 없다. 다음 단계로 넘어갈 때는 말풍선이 360ms로 미끄러지고 글자는 바로 바뀐다. "알겠어요"를 누르면 말풍선이 아래로 10px 내려가며 94%로 작아지고 투명해지고(200ms, ease-out), 막·알약도 함께 걷힌 뒤(220ms) 닫힌다. 모션 줄이기 설정에서는 이동·사라짐 전환 없이 바로 닫힌다.
- **Thought card(아카이브 내 생각):** 테두리 `pd-line` 1px, 모서리 `card`, 안 여백 20px. 위에 날짜(`caption`)와 수정·삭제 아이콘(20px, 누르는 영역 44px), 본문 `body-md`, 아래에 글 링크 박스(`pd-tint`, 모서리 `panel`, 한글·영어 제목 + 오른쪽 화살표).

컴포넌트 확인 페이지는 개발 서버의 `/design-system`에서 볼 수 있다. 배포 환경에서는 열리지 않는다.

## Do's and Don'ts

- Do: 강조색(`accent`)과 `primary` 버튼은 한 화면에 하나만 둔다. 둘 다 있으면 눌러야 할 곳이 흐려진다.
- Don't: 초록 위에 흰 글자를 올리지 않는다. 항상 `on-accent`(검정)를 쓴다.
- Do: 모든 색은 역할 토큰(`primary`, `danger`, `surface-muted`)으로 부른다. 화면에서 `#hex`나 임의 색을 직접 쓰지 않는다.
- Don't: `danger`는 삭제·오류 외에는 쓰지 않는다. 강조나 장식으로 빨강을 쓰지 않는다.
- Don't: `subtle`을 읽는 글자에 쓰지 않는다. 읽는 글자의 가장 약한 단계는 `on-surface-muted`다(예외: 입력창 placeholder는 `label`, 선택 안 된 탭바 라벨은 `subtle`, "- 중략 -" 구분 표시는 `border-strong`).
- Do: 글자는 `text-display`·`text-headline`·`text-title*`·`text-heading`·`text-body-*`·`text-label-*`·`text-note`·`text-caption` 토큰으로 정한다. `text-[13.5px]` 같은 임의 크기를 쓰지 않는다.
- Do: 해상도에 따른 변화는 `md:`(768px)·`xl:`(1280px) 두 기준점만 쓴다. 모바일 값은 접두어 없이 두고 PC 값을 접두어로 덧붙여, PC 작업이 모바일 화면을 바꾸지 않게 한다. 폭은 `Column`(430/680px)이 정하고 화면에서 `max-w-[430px]` 같은 폭을 따로 만들지 않는다(고정 위치 요소는 예외로 같은 값을 맞춘다).
- Do: 새 UI가 필요하면 `components/ui`에서 먼저 찾고, 없을 때만 `npx shadcn@latest add`로 추가한다. 같은 역할의 컴포넌트를 따로 만들지 않는다.
- Do: 토큰 이름(글자 크기, 자간, 간격, 모서리)을 새로 만들면 `lib/utils.ts`의 클래스 병합 설정에도 같이 등록한다(자세한 이유는 `CLAUDE.md`).
