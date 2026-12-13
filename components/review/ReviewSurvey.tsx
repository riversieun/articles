"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { track } from "@/lib/analytics";
import { lib } from "@/lib/content";
import { submitReviewRemote } from "@/lib/remote";
import { supabaseEnabled } from "@/lib/supabase";
import {
  PHONE_OK,
  Q,
  QUESTIONS,
  followOf,
  clearDraft,
  formatPhone,
  isAnswered,
  isDone,
  markDone,
  nextOf,
  pathOf,
  readDraft,
  writeDraft,
  type Answers,
  type Opt,
  type Question,
} from "@/lib/review";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { IconBack, IconChevron, IconClose } from "@/components/icons";
import { ReviewSheet } from "./ReviewSheet";
import { PreviewFrame } from "./PreviewFrame";
import { ClockIcon, DoneCheck, GiftArt, GiftIcon, PaperCheckArt } from "./ReviewArt";

const MAX_TEXT = 300;

/** 답변 형식 버전. 문항이 바뀌면 올린다(분석할 때 구분용) */
const SURVEY_VERSION = "v5-261213";

type SheetKind = "filter" | "article" | "terms" | null;

/**
 * 사용 후기 설문(/review). 홈의 후기 배너에서 들어온다.
 * 시작 → 질문(한 화면에 하나, 8·9번은 후속 질문이 같은 화면 아래에 열림) → 추첨 응모 → 완료.
 * 답은 이 기기에 임시 보관해 다시 들어오면 이어서 답할 수 있고, 서버에는 제출할 때 한 번 보낸다.
 * 답변 본문과 휴대폰 번호는 분석 이벤트 속성에 넣지 않는다.
 */
export function ReviewSurvey() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [step, setStep] = useState("start");
  const [a, setA] = useState<Answers>({});
  const [resume, setResume] = useState<string | null>(null);
  const [phone, setPhone] = useState("");
  const [agree, setAgree] = useState(false);
  const [sheet, setSheet] = useState<SheetKind>(null);
  const [sheetTop, setSheetTop] = useState(0);
  const [quitOpen, setQuitOpen] = useState(false);
  const [entered, setEntered] = useState(false);
  const [already, setAlready] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [overMax, setOverMax] = useState(false);
  const stepRef = useRef(step);
  stepRef.current = step;

  // 섞는 문항은 한 번만 섞는다(같은 사람에게 같은 순서)
  const order = useMemo(() => {
    const m: Record<string, Opt[]> = {};
    for (const q of QUESTIONS) if (q.shuffle && q.opts) m[q.id] = [...q.opts].sort(() => Math.random() - 0.5);
    return m;
  }, []);

  useEffect(() => {
    if (isDone()) {
      setAlready(true);
      setStep("done");
    } else {
      const d = readDraft();
      if (d) {
        setA(d.answers);
        if (d.step in Q || d.step === "contact") setResume(d.step);
      }
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready && (step in Q || step === "contact")) writeDraft({ step, answers: a });
  }, [ready, step, a]);

  const path = pathOf(a);
  const idx = path.indexOf(step);

  const goTo = (next: string) => {
    setStep(next);
    setOverMax(false);
    window.scrollTo(0, 0);
  };

  const complete = (answers: Answers, skipped = false) => {
    const id = stepRef.current;
    const p = pathOf(answers);
    track("Review Survey Step Completed", { step: p.indexOf(id) + 1, step_id: id, total_steps: p.length, skipped });
    goTo(nextOf(id, answers));
  };

  const back = () => {
    if (step === "contact") return goTo(path[path.length - 1]);
    goTo(idx > 0 ? path[idx - 1] : "start");
  };

  const start = () => {
    track("Review Survey Started", { resumed: !!resume });
    goTo(resume ?? QUESTIONS[0].id);
  };

  const quit = () => {
    const at = step === "contact" ? path.length + 1 : idx + 1;
    track("Review Survey Abandoned", { last_step: at, step_id: step });
    setQuitOpen(false);
    router.push("/");
  };

  const pickSingle = (q: Question, v: string) => {
    const nextA: Answers = { ...a, [q.id]: v };
    const f = followOf(q, v);
    for (const x of q.follow ?? []) if (x !== f) delete nextA[x.id];
    setA(nextA);
    if (f) {
      requestAnimationFrame(() => document.getElementById("follow")?.scrollIntoView({ block: "nearest", behavior: "smooth" }));
      return;
    }
  };

  const pickMulti = (q: Question, v: string) => {
    // 이전 버전 답 문구가 임시 저장에 남아 있으면 개수에 잡혀 선택이 막히므로, 지금 선택지에 있는 것만 센다
    const valid = new Set((q.opts ?? []).map((o) => o.label));
    let cur = ((a[q.id] as string[] | undefined) ?? []).filter((x) => valid.has(x));
    if (cur.includes(v)) cur = cur.filter((x) => x !== v);
    else if (q.exclusive && v === q.exclusive) cur = [v];
    else {
      cur = cur.filter((x) => x !== q.exclusive);
      if (q.max && cur.length >= q.max) {
        setOverMax(true);
        return;
      }
      cur = [...cur, v];
    }
    setOverMax(false);
    setA({ ...a, [q.id]: cur });
  };

  const setText = (key: string, v: string) => setA({ ...a, [key]: v });

  const submit = async (draw: boolean) => {
    if (sending) return;
    setSending(true);
    setError("");
    const digits = draw ? phone.replace(/\D/g, "") : null;
    const payload = { ...a, version: SURVEY_VERSION };
    try {
      let ok = true;
      if (supabaseEnabled) ok = await submitReviewRemote(payload, digits);
      if (!ok) setAlready(true);
      markDone(a, !supabaseEnabled);
      clearDraft();
      setEntered(draw && ok);
      track("Review Survey Submitted", { entered_draw: draw && ok, total_steps: path.length });
      goTo("done");
    } catch {
      setError("제출하지 못했어요. 잠시 후 다시 시도해주세요");
    } finally {
      setSending(false);
    }
  };

  if (!ready) return <div className="min-h-dvh" />;

  const q = Q[step];
  const inQuestions = !!q || step === "contact";

  // ── 상단 바 ──
  const progress = Math.round((idx / path.length) * 100);

  const header = (
    <div className="sticky top-0 z-30 flex h-14 items-center gap-1 bg-surface px-1">
      {inQuestions ? (
        <IconButton label="이전 질문" onClick={back}>
          <IconBack />
        </IconButton>
      ) : (
        <span className="size-11 shrink-0" />
      )}
      <div className="flex flex-1 flex-col items-stretch px-2">
        {!!q && (
            <div
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
              aria-label="설문 진행"
              className="h-1 overflow-hidden rounded-full bg-pd-line"
            >
              <div className="h-full rounded-full bg-pd-ink transition-[width] duration-300 ease-out motion-reduce:transition-none" style={{ width: `${progress}%` }} />
            </div>
        )}
      </div>
      <IconButton label={inQuestions ? "설문 닫기" : "닫기"} onClick={() => (inQuestions ? setQuitOpen(true) : router.push("/"))}>
        <IconClose />
      </IconButton>
    </div>
  );

  // ── 본문·하단 ──
  let body: ReactNode = null;
  let foot: ReactNode = null;

  if (step === "start") {
    body = (
      <div className="flex flex-col gap-4 pt-6">
        <PaperCheckArt />
        <h1 className="m-0 text-headline leading-7.5 font-bold tracking-headline text-pd-ink">
          아티클 1개를 읽어보고
          <br />
          후기를 남겨주세요
        </h1>
        {/* 안내: 배경 카드 없이 왼쪽 컬러 아이콘(채움) + 오른쪽 글 */}
        <ul className="m-0 mt-6 flex list-none flex-col gap-5 p-0">
          <li className="flex items-start gap-3 text-body-md text-pd-ink-muted">
            <span className="flex h-[1.6em] shrink-0 items-center"><ClockIcon /></span>약 2분 걸려요 (질문 10~12개)
          </li>
          <li className="flex items-start gap-3 text-body-md text-pd-ink-muted">
            <span className="flex h-[1.6em] shrink-0 items-center"><GiftIcon /></span>참여하신 분 중 추첨으로 커피 기프티콘을 드려요
          </li>
        </ul>
      </div>
    );
    foot = (
      <>
        <PrimaryButton onClick={start}>사용 후기 남기러 가기</PrimaryButton>
        <Link
          href="/explore"
          onClick={() => track("Review Survey Deferred", { to: "explore" })}
          className="flex h-11 items-center justify-center text-label-md text-on-surface-muted no-underline"
        >
          아티클 읽고 올게요
        </Link>
      </>
    );
  } else if (q) {
    const v = a[q.id];
    const multi = q.type === "multi";
    const opts = order[q.id] ?? q.opts ?? [];
    const follow = followOf(q, v);
    const text = (a[`${q.id}_text`] as string | undefined) ?? "";

    body = (
      <div className="flex flex-col gap-5 pt-2">
        <div className="flex flex-col gap-2">
          <h1 id="q-title" className="m-0 text-headline leading-7.5 font-bold tracking-headline text-pd-ink">{q.title}</h1>
          {q.help && <p className={cn("m-0 text-body-md", overMax ? "text-danger" : "text-on-surface-muted")}>{q.help}</p>}
        </div>
        {q.preview && (
          <button
            type="button"
            onClick={() => {
              track("Review Survey Feature Preview Opened", { step_id: q.id, preview: q.preview!.kind });
              setSheetTop(firstLineBottom());
              setSheet(q.preview!.kind);
            }}
            className="-mt-1 inline-flex h-9 items-center gap-1 self-start rounded-full border-0 bg-pd-chip pr-2.5 pl-3.5 text-label-md text-pd-ink"
          >
            {q.preview.label}
            <IconChevron size={16} />
          </button>
        )}

        {q.type === "text" ? (
          <TextField id={`t-${q.id}`} value={text} placeholder={q.placeholder ?? ""} onChange={(x) => setText(`${q.id}_text`, x)} />
        ) : (
          <div role={multi ? "group" : "radiogroup"} aria-label={q.title} className="flex flex-col gap-2">
            {opts.map((o) => {
              const on = multi ? Array.isArray(v) && v.includes(o.label) : v === o.label;
              return (
                <OptionRow
                  key={o.label}
                  opt={o}
                  on={on}
                  multi={multi}
                  onClick={() => (multi ? pickMulti(q, o.label) : pickSingle(q, o.label))}
                  other={o.label === q.other ? { value: (a[`${q.id}_other`] as string | undefined) ?? "", onChange: (x) => setText(`${q.id}_other`, x) } : undefined}
                />
              );
            })}
          </div>
        )}


        {follow && (
          <div id="follow" key={follow.id} className="mt-3 flex animate-in flex-col gap-3 duration-300 fade-in slide-in-from-bottom-2 motion-reduce:animate-none">
            <div className="flex flex-col gap-2">
              <h2 className="m-0 text-title-sm font-bold text-pd-ink">{follow.title}</h2>
              {follow.help && <p className="m-0 text-body-md text-on-surface-muted">{follow.help}</p>}
            </div>
            <div role={follow.multi ? "group" : "radiogroup"} aria-label={follow.title} className="flex flex-col gap-2">
              {follow.opts.map((o) => {
                const fv = a[follow.id];
                const on = follow.multi ? Array.isArray(fv) && fv.includes(o.label) : fv === o.label;
                const pick = () => {
                  if (!follow.multi) return setA({ ...a, [follow.id]: o.label });
                  const cur = Array.isArray(fv) ? fv : [];
                  setA({ ...a, [follow.id]: on ? cur.filter((x) => x !== o.label) : [...cur, o.label] });
                };
                return <OptionRow key={o.label} opt={o} on={on} multi={follow.multi} onClick={pick} />;
              })}
            </div>
          </div>
        )}

        {q.input && (
          <div className="mt-5 flex flex-col gap-2">
            <label htmlFor={`t-${q.id}`} className="text-body-md font-semibold text-pd-ink">
              {q.input.label}
            </label>
            <TextField id={`t-${q.id}`} value={text} placeholder={q.input.placeholder} onChange={(x) => setText(`${q.id}_text`, x)} />
          </div>
        )}
      </div>
    );

    foot =
      q.type === "text" ? (
        <>
          <PrimaryButton disabled={!text.trim()} onClick={() => complete(a)}>
            다음
          </PrimaryButton>
          <GhostButton
            onClick={() => {
              const nextA = { ...a };
              delete nextA[`${q.id}_text`];
              setA(nextA);
              complete(nextA, true);
            }}
          >
            건너뛰기
          </GhostButton>
        </>
      ) : (
        <PrimaryButton disabled={!isAnswered(q, a)} onClick={() => complete(a)}>
          다음
        </PrimaryButton>
      );
  } else if (step === "contact") {
    const valid = PHONE_OK.test(phone);
    const showWarn = phone.replace(/\D/g, "").length >= 10 && !valid;
    body = (
      <div className="flex flex-col gap-5 pt-2">
        <GiftArt />
        <div className="flex flex-col gap-2">
          <h1 className="m-0 text-headline leading-7.5 font-bold tracking-headline text-pd-ink">
            답변을 모두 마쳤어요.
            <br />
            커피 기프티콘 추첨에 응모하실래요?
          </h1>
          <p className="m-0 text-body-md text-on-surface-muted">휴대폰 번호는 기프티콘 발송 후 바로 삭제해요.</p>
        </div>
        {/* 타이틀 ↔ 번호 40px(gap 20 + 20), 번호 ↔ 동의 8px(gap 20 - 12) */}
        <div className="mt-5 flex flex-col gap-2">
          <label htmlFor="review-phone" className="text-body-md font-semibold text-pd-ink">
            휴대폰 번호
          </label>
          <input
            id="review-phone"
            type="tel"
            inputMode="numeric"
            autoComplete="off"
            placeholder="010-0000-0000"
            data-amp-mask
            value={phone}
            onChange={(e) => setPhone(formatPhone(e.target.value))}
            aria-invalid={showWarn || undefined}
            aria-describedby={showWarn ? "review-phone-warn" : undefined}
            className={FIELD}
          />
          {showWarn && (
            <p id="review-phone-warn" className="m-0 text-body-sm text-danger">
              번호를 다시 확인해 주세요.
            </p>
          )}
        </div>
        <div className="-mt-3 flex items-center gap-3 pr-1">
          <button
            type="button"
            role="checkbox"
            aria-checked={agree}
            aria-label="경품 추첨을 위한 개인정보 수집∙이용 동의"
            onClick={() => setAgree(!agree)}
            className={cn(
              "flex size-5.5 shrink-0 items-center justify-center rounded-md border-[1.5px] border-solid p-0",
              agree ? "border-pd-ink bg-pd-ink text-white" : "border-border-strong bg-surface text-transparent",
            )}
          >
            <Check />
          </button>
          <button
            type="button"
            onClick={() => {
              track("Review Survey Consent Viewed");
              setSheet("terms");
            }}
            className="flex min-h-11 flex-1 items-center justify-between gap-2 border-0 bg-transparent p-0 text-left text-body-sm text-pd-ink-muted"
          >
            <span>
              <span className="font-semibold">[필수]</span> 경품 추첨을 위한 개인정보 수집∙이용 동의
            </span>
            <IconChevron size={18} className="shrink-0 text-pd-ink-faint" />
          </button>
        </div>
        {error && (
          <p role="alert" className="m-0 text-body-sm text-danger">
            {error}
          </p>
        )}
      </div>
    );
    const canEnter = valid && agree;
    foot = (
      <>
        <div className="flex flex-col gap-1">
          <PrimaryButton disabled={!canEnter || sending} onClick={() => submit(true)}>
            응모하고 제출하기
          </PrimaryButton>
          <GhostButton disabled={sending} onClick={() => submit(false)}>
            응모 없이 제출하기
          </GhostButton>
        </div>
      </>
    );
  } else {
    body = (
      <div className="flex flex-col items-center gap-3 text-center">
        <DoneCheck />
        <h1 className="m-0 mt-3 text-headline leading-7.5 font-bold tracking-headline text-pd-ink">
          {already && !entered ? "이미 응답해 주셨어요" : "응답해 주셔서 감사합니다"}
        </h1>
        {/* 추첨 안내는 이번에 응모하고 제출한 사람에게만 */}
        {entered && (
          <p className="m-0 text-body-md text-on-surface-muted">
            추첨 결과는 12월 18일(금)에
            <br />
            당첨자에게 개별 연락 드려요.
          </p>
        )}
      </div>
    );
    foot = <PrimaryButton onClick={() => router.push("/")}>확인했어요</PrimaryButton>;
  }

  const art = lib.arts[0];

  return (
    <div className="flex min-h-dvh flex-col tracking-body">
      {step !== "done" && header}
      {/* 완료 화면: 헤더 없이, CTA 를 뺀 영역의 가운데에서 살짝 위(아래 여백 80px) */}
      <main className={cn("flex-1 px-6 pb-6", step === "done" && "flex flex-col justify-center pb-20")}>{body}</main>
      <div className="sticky bottom-0 z-20 flex flex-col gap-1 bg-surface px-6 pt-3 pb-[max(20px,env(safe-area-inset-bottom))]">{foot}</div>

      {/* 기능 다시 보기: 더미가 아니라 실제 화면(탐색 탭 / 아티클 상세)을 그대로 띄운다 */}
      <ReviewSheet open={sheet === "filter"} onClose={() => setSheet(null)} label="탐색 탭 주제 필터" top={sheetTop} bare>
        {(ready: boolean) => <PreviewFrame ready={ready} kind="filter" title="탐색 탭" src="/explore" />}
      </ReviewSheet>
      <ReviewSheet open={sheet === "article"} onClose={() => setSheet(null)} label="아티클 본문" top={sheetTop} bare>
        {(ready: boolean) => <PreviewFrame ready={ready} kind="article" title="아티클 본문" src={`/contents/${art.id}`} />}
      </ReviewSheet>

      {/* 개인정보 수집·이용 동의 */}
      <ReviewSheet
        open={sheet === "terms"}
        onClose={() => setSheet(null)}
        labelledBy="sheet-terms"
        closeButton={false}
        footer={
          <>
            <PrimaryButton
              onClick={() => {
                setAgree(true);
                setSheet(null);
              }}
            >
              동의하기
            </PrimaryButton>
            <GhostButton onClick={() => setSheet(null)}>닫기</GhostButton>
          </>
        }
      >
        <h2 id="sheet-terms" className="m-0 text-headline font-bold tracking-headline text-pd-ink">
          추첨을 위해 동의해주세요
        </h2>
        <dl className="m-0 grid grid-cols-[72px_1fr] gap-x-3 gap-y-3 text-body-sm">
          <dt className="text-on-surface-muted">수집 항목</dt>
          <dd className="m-0 text-pd-ink">휴대폰 번호</dd>
          <dt className="text-on-surface-muted">이용 목적</dt>
          <dd className="m-0 text-pd-ink">당첨자 기프티콘 발송</dd>
          <dt className="text-on-surface-muted">보관 기간</dt>
          <dd className="m-0 text-pd-ink">당첨되지 않으면 추첨 직후, 당첨되면 기프티콘을 보낸 직후 삭제</dd>
        </dl>
      </ReviewSheet>

      <Dialog open={quitOpen} onOpenChange={setQuitOpen}>
        <DialogContent showCloseButton={false}>
          <DialogHeader className="gap-2.5">
            <DialogTitle className="text-headline font-bold tracking-headline">설문을 그만둘까요?</DialogTitle>
            <DialogDescription className="text-body-md text-on-surface-muted">
              답한 내용은 이 기기에 남아 있어 다시 들어오면 이어서 할 수 있어요.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex-row">
            <Button variant="secondary" size="lg" onClick={quit} className="h-12 flex-1">
              그만두기
            </Button>
            <Button size="lg" onClick={() => setQuitOpen(false)} className="h-12 flex-1">
              설문 계속하기
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

const FIELD =
  "box-border h-13 w-full rounded-panel border border-solid border-pd-line bg-surface px-3.5 text-body-md text-on-surface outline-none placeholder:text-pd-label focus:border-primary aria-invalid:border-danger";

function IconButton({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex size-11 shrink-0 items-center justify-center border-0 bg-transparent text-on-surface"
    >
      {children}
    </button>
  );
}

function PrimaryButton({ children, ...p }: { children: ReactNode; onClick: () => void; disabled?: boolean }) {
  return (
    <Button variant="accent" {...p} className="h-13 w-full rounded-full text-body-md font-semibold">
      {children}
    </Button>
  );
}

function GhostButton({ children, ...p }: { children: ReactNode; onClick: () => void; disabled?: boolean }) {
  return (
    <Button variant="ghost" {...p} className="h-11 w-full rounded-full text-label-md text-on-surface-muted">
      {children}
    </Button>
  );
}

function Check({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

/**
 * 선택지 한 줄. "기타 (직접 입력)"는 고르면 같은 줄이 "기타 : 직접 입력해주세요" 입력란이 된다:
 * "기타 :"는 고른 선택지 글자 그대로, "직접 입력해주세요"는 placeholder 색이고 커서가 그 앞에서 깜빡인다. 한 줄을 넘으면 다음 줄로 넘어가며 줄이 늘어난다(별도 입력란을 아래에 열지 않는다).
 */
function OptionRow({
  opt,
  on,
  multi = false,
  onClick,
  other,
}: {
  opt: Opt;
  on: boolean;
  multi?: boolean;
  onClick: () => void;
  other?: { value: string; onChange: (v: string) => void };
}) {
  const typing = on && !!other;
  const box = (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-5 shrink-0 items-center justify-center border-[1.5px] border-solid",
        multi ? "rounded-md" : "rounded-full",
        on ? "border-pd-ink bg-pd-ink text-white" : "border-border-strong bg-surface text-transparent",
      )}
    >
      <Check size={12} />
    </span>
  );
  const cls = cn(
    "flex min-h-13 w-full items-center gap-3 rounded-panel border border-solid px-4 py-3 text-left text-body-md text-pd-ink transition-colors",
    on ? "border-pd-ink bg-pd-tint font-semibold" : "border-pd-line bg-surface font-normal",
  );
  if (typing)
    return (
      <div className={cn(cls, "items-start")}>
        <button type="button" role={multi ? "checkbox" : "radio"} aria-checked aria-label={opt.label} onClick={onClick} className="flex border-0 bg-transparent p-0 pt-0.5">
          {box}
        </button>
        {/* "기타 :"는 고른 선택지 글자, 뒤는 입력란(placeholder 는 옅게). 커서는 placeholder 앞에서 깜빡인다 */}
        <span className="shrink-0 font-semibold">기타 :</span>
        <textarea
          autoFocus
          rows={1}
          aria-label="기타 직접 입력"
          placeholder="직접 입력해주세요"
          maxLength={100}
          value={other.value}
          onChange={(e) => other.onChange(e.target.value)}
          className="-ml-2 field-sizing-content min-w-0 flex-1 resize-none border-0 bg-transparent p-0 text-body-md font-normal text-pd-ink caret-pd-ink outline-none placeholder:text-pd-label"
        />
      </div>
    );
  return (
    <button type="button" role={multi ? "checkbox" : "radio"} aria-checked={on} onClick={onClick} className={cls}>
      {box}
      <span className="flex min-w-0 flex-1 flex-col">
        {opt.label}
        {opt.ex && <span className="text-body-sm font-normal text-pd-ink-faint">{opt.ex}</span>}
      </span>
    </button>
  );
}

function TextField({ id, value, placeholder, onChange }: { id: string; value: string; placeholder: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-col gap-1">
      <Textarea id={id} rows={4} className="rounded-panel border-pd-line" maxLength={MAX_TEXT} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
      <span className="self-end text-caption text-pd-ink-faint">
        <span className="text-pd-ink">{value.length}</span>/{MAX_TEXT}
      </span>
    </div>
  );
}

/** 질문 첫 줄의 아래 끝(px). 기능 다시 보기 시트가 여기까지 올라온다 */
function firstLineBottom() {
  const el = document.getElementById("q-title");
  if (!el?.firstChild) return 120;
  const range = document.createRange();
  range.selectNodeContents(el);
  const first = range.getClientRects()[0];
  return Math.round((first?.bottom ?? el.getBoundingClientRect().bottom) + 8);
}
