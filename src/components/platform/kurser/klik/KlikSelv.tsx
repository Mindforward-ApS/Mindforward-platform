"use client";

// "Prøv selv" as a click simulation (Marco 2026-12-15): the same recreated screens as the lesson video, driven by the
// learner's clicks. Every click is checked against the step's target and logged, and Sofia (in LektionNy's bubble)
// reacts. Help levels: Vist = hint after a miss, the target is marked after two misses; Støttet = a hint after two
// misses, no marking; Selv = no hints (after three misses the learner may ask to be shown, so it is never a dead end).
// After the last step: "Åbn i din egen …" with the real tool and the lesson's tips.
import dynamic from "next/dynamic";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ComponentType, type MouseEvent, type ReactNode } from "react";
import { ArrowCounterClockwiseIcon, ArrowUpRightIcon, CheckIcon, MagnifyingGlassMinusIcon, MagnifyingGlassPlusIcon } from "@phosphor-icons/react";
import { useCalm } from "@/components/platform/gamification/store";
import { useT } from "@/components/i18n/I18nProvider";
import { format } from "@/lib/i18n/client";
import type { KlikApp, Lesson } from "./types";
import { useNarrow } from "../use-narrow";

export type KlikHelp = "vist" | "stoettet" | "selv";
export type KlikOutcome = "selv" | "hint" | "loesning";
export type KlikResult = { outcome: KlikOutcome; misses: number[]; secs: number };

type AppProps = { s: Record<string, unknown> };
const APPS: Record<KlikApp, ComponentType<AppProps>> = {
  chatgpt: dynamic(() => import("./apps/chatgpt/App").then((m) => m.ChatGPTApp as unknown as ComponentType<AppProps>), { ssr: false }),
  claude: dynamic(() => import("./apps/claude/App").then((m) => m.ClaudeApp as unknown as ComponentType<AppProps>), { ssr: false }),
};
/** Both recreated apps are drawn at 1536×864 (APP_W/APP_H in the video project). */
const APP_W = 1536;
const APP_H = 864;
/** The fields every screen expects. */
const DEFAULTS: Record<KlikApp, Record<string, unknown>> = {
  chatgpt: { sidebar: true, draft: "", messages: [], time: 0 },
  claude: { sidebar: true, plusMenu: false, draft: "", messages: [], artifact: 0, artifactLines: 0, time: 0 },
};
/** Clicks that leave the lesson's path (other parts of the app). */
const OFF_ROUTE = new Set(["ny", "bibliotek", "mere", "soeg", "toggle", "plus", "taenk", "stemme", "projekter", "plugins", "konto"]);
const BAR = "linear-gradient(90deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
/** Phones: how much of the app's width the camera shows around the step's target (app pixels). */
const VIEW_W = 480;
/** Phones: a tap this close to the target (screen pixels) counts as a hit, so small buttons in the zoomed app can be hit. */
const SLACK = 14;
type Cam = { z: number; x: number; y: number; top: boolean };
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

const hits = (t: string | string[], id: string) => (Array.isArray(t) ? t.includes(id) : t === id);
/** The data-targets from the clicked element outwards (the innermost first). */
function targetsOf(el: Element | null): string[] {
  const out: string[] = [];
  for (let n = el?.closest("[data-target]") ?? null; n; n = n.parentElement?.closest("[data-target]") ?? null) {
    const id = n.getAttribute("data-target");
    if (id) out.push(id);
  }
  return out;
}

export function KlikSelv({
  lesson,
  help,
  toolName,
  result,
  onLine,
  onFinish,
  onRestart,
  extra,
  line = "",
  onProgress,
}: {
  lesson: Lesson<object>;
  help: KlikHelp;
  toolName: string;
  /** Set when the exercise is done (also when the learner comes back to it). */
  result: KlikResult | null;
  /** Sofia's line for LektionNy's speech bubble. */
  onLine: (text: string) => void;
  onFinish: (r: KlikResult) => void;
  onRestart: () => void;
  /** Shown under the tips after the exercise (fx the lesson's answer steps). */
  extra?: ReactNode;
  /** Steps done out of all, so the lesson's "time left" moves while the simulation runs (FEJLLISTE 29). */
  onProgress?: (done: number, total: number) => void;
  /** Sofia's current line; on phones it is shown inside the screen, on the side away from the target. */
  line?: string;
}) {
  const steps = lesson.steps;
  const [step, setStep] = useState(0);
  useEffect(() => { onProgress?.(Math.min(step, steps.length), steps.length); }, [step, steps.length, onProgress]);
  const stepRef = useRef(0);
  const [typed, setTyped] = useState("");
  const [typing, setTyping] = useState(false);
  const [misses, setMisses] = useState(0);
  const [marked, setMarked] = useState(false);
  const [time, setTime] = useState(0);
  const log = useRef({ misses: steps.map(() => 0), hint: false, mark: false, start: 0 });
  const stage = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const cur = steps[Math.min(step, steps.length - 1)]!;
  const App = APPS[lesson.app];
  const tAll = useT();
  const tk = tAll.learn.klikSelv;
  const bubble = useRef<HTMLParagraphElement>(null);
  // Phones (Marco 2026-12-15): the 1536 px wide screen is shown through a camera that zooms in on the step's target and
  // pans to the next one; "Hele skærmen" zooms out. Desktop keeps the whole screen scaled into the card (below).
  const narrow = useNarrow();
  const calm = useCalm();
  const view = useRef<HTMLDivElement>(null);
  const [wide, setWide] = useState(false);
  const [cam, setCam] = useState<Cam | null>(null);
  const okAt = useRef(-1);

  useEffect(() => {
    stepRef.current = step;
  }, [step]);

  // A run starts when the component mounts (LektionNy remounts it with a new key for "Tag øvelsen igen").
  useEffect(() => {
    if (result) return;
    log.current = { misses: steps.map(() => 0), hint: false, mark: false, start: Date.now() };
    onLine(steps[0]!.task);
    // Only on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // The app screen is drawn at 1536×864 and scaled to the space the card has, so nothing scrolls.
  useLayoutEffect(() => {
    const el = stage.current;
    if (!el) return;
    const fit = () => setScale(Math.min(el.clientWidth / APP_W, el.clientHeight / APP_H));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [result]);

  // The caret in a field blinks while the learner types.
  useEffect(() => {
    if (!typing) return;
    const t = window.setInterval(() => setTime((x) => x + 0.5), 500);
    return () => window.clearInterval(t);
  }, [typing]);

  const finish = useCallback(() => {
    const l = log.current;
    onFinish({ outcome: l.mark ? "loesning" : l.hint ? "hint" : "selv", misses: l.misses, secs: Math.round((Date.now() - l.start) / 1000) });
  }, [onFinish]);

  const next = useCallback(
    (from: number) => {
      const s = steps[from]!;
      const n = from + 1;
      setMisses(0);
      setMarked(false);
      setTyping(false);
      setTyped("");
      if (n >= steps.length) {
        onLine(format(tk.finished, { done: s.done ?? tk.wellDone, tool: toolName }));
        setStep(n);
        finish();
        return;
      }
      onLine(s.done ?? tk.good);
      setStep(n);
      // Only show the next task if the learner is still on that step (fast clickers must not get an old task back).
      window.setTimeout(() => {
        if (stepRef.current === n) onLine(steps[n]!.task);
      }, s.done ? 2200 : 900);
    },
    [steps, onLine, toolName, finish, tk],
  );

  const say = (text: string, kind: "hint" | "plain" = "plain") => {
    if (kind === "hint") log.current.hint = true;
    onLine(text);
  };

  const onClick = (e: MouseEvent) => {
    if (result || step >= steps.length) return;
    const chain = targetsOf(e.target as Element);
    let ok = chain.some((id) => hits(cur.target, id));
    // Phones: a tap just beside a small target still counts (the browser maps the tap through the camera's scale).
    if (!ok && narrow && view.current) {
      ok = (Array.isArray(cur.target) ? cur.target : [cur.target]).some((id) => {
        const t = view.current!.querySelector(`[data-target="${CSS.escape(id)}"]`);
        if (!t) return false;
        const r = t.getBoundingClientRect();
        return e.clientX >= r.left - SLACK && e.clientX <= r.right + SLACK && e.clientY >= r.top - SLACK && e.clientY <= r.bottom + SLACK;
      });
    }
    if (typing) return;
    if (ok) {
      if (cur.type) {
        setTyping(true);
        onLine(cur.type.ask);
      } else next(step);
      return;
    }
    const m = misses + 1;
    setMisses(m);
    log.current.misses[step] = (log.current.misses[step] ?? 0) + 1;
    const id = chain[0] ?? null;
    const trap = cur.trap && chain.some((c) => c.includes(cur.trap!.target)) ? cur.trap.say : null;
    const off = id && (OFF_ROUTE.has(id) || id.startsWith("nav-") || lesson.offRoute?.includes(id));
    const plain = off ? tk.offRoute : tk.notRight;
    if (help === "selv") return say(m >= 3 ? tk.selvMissShow : tk.selvMiss);
    if (help === "stoettet") {
      if (trap) return say(trap, "hint");
      if (m >= 2) return say(cur.hint ?? cur.task, "hint");
      return say(plain);
    }
    // Vist
    if (m >= 2) {
      setMarked(true);
      log.current.mark = true;
      return say(trap ?? tk.marked);
    }
    if (trap) return say(trap, "hint");
    if (cur.hint && !off) return say(format(tk.notQuite, { hint: cur.hint }), "hint");
    say(plain);
  };

  // Typing step: keystrokes go into the app field (search or chat input). On a computer a text field elsewhere on the
  // page may still have focus (FEJLLISTE 24): it lets go, so the typing lands in the app. Phones type in their own field.
  useEffect(() => {
    const tp = cur.type;
    if (!typing || !tp) return;
    const f = document.activeElement;
    if (!narrow && f instanceof HTMLElement && (f.tagName === "INPUT" || f.tagName === "TEXTAREA" || f.isContentEditable)) f.blur();
    const judge = (v: string, enter: boolean) => {
      const r = tp.check(v, enter);
      if (r === "ok") window.setTimeout(() => next(stepRef.current), enter ? 200 : 900);
      else if (r !== "wait") onLine(r);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      if (e.key === "Backspace") {
        e.preventDefault();
        setTyped((x) => x.slice(0, -1));
        return;
      }
      if (e.key === "Enter") {
        e.preventDefault();
        setTyped((x) => {
          judge(x, true);
          return x;
        });
        return;
      }
      if (e.key.length !== 1) return;
      e.preventDefault();
      setTyped((x) => {
        const v = (x + e.key).slice(0, 160);
        if (tp.check(x, false) !== "ok") judge(v, false);
        return v;
      });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [typing, cur, next, onLine, narrow]);

  // Phones: aim the camera at the current target (after the screen for the step has rendered).
  const markTarget = cur.markId ?? (Array.isArray(cur.target) ? cur.target[0] : cur.target);
  useLayoutEffect(() => {
    if (!narrow || result) return;
    const st = stage.current;
    const el = view.current;
    if (!st || !el) return;
    let raf = 0;
    let tries = 0;
    const aim = () => {
      const w = st.clientWidth;
      const h = st.clientHeight;
      if (wide) {
        const z = w / APP_W;
        setCam({ z, x: 0, y: Math.max(0, (h - APP_H * z) / 2), top: false });
        return;
      }
      const z = Math.min(1, w / VIEW_W);
      const t = el.querySelector(`[data-target="${CSS.escape(markTarget)}"]`);
      // The app is loaded on demand: wait a little for the target to appear.
      if (!t && tries++ < 40) {
        raf = requestAnimationFrame(aim);
        return;
      }
      const ir = el.getBoundingClientRect();
      const k = ir.width / APP_W || 1;
      let cx = APP_W / 2;
      let cy = APP_H / 2;
      if (t) {
        const r = t.getBoundingClientRect();
        const left = (r.left - ir.left) / k;
        const top0 = (r.top - ir.top) / k;
        const tw = r.width / k;
        const th = r.height / k;
        // A target wider (or taller) than the view is shown from its start, where its text begins.
        cx = tw * z > w - 24 ? left + (w / 2 - 12) / z : left + tw / 2;
        cy = th * z > h * 0.6 ? top0 + (h * 0.3) / z : top0 + th / 2;
      }
      // Sofia's bubble goes on the side away from the target; the target is centred in the space that is left.
      const top = cy > APP_H / 2;
      const bh = (bubble.current?.offsetHeight ?? 60) + 12;
      const midY = top ? bh + (h - bh) / 2 : (h - bh) / 2;
      setCam({ z, x: clamp(w / 2 - cx * z, w - APP_W * z, 0), y: clamp(midY - cy * z, h - APP_H * z, 0), top });
    };
    aim();
    const ro = new ResizeObserver(() => aim());
    ro.observe(st);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [narrow, result, wide, step, typing, markTarget, line]);

  // Phones have no physical keyboard: a real text field below the screen takes the typing step.
  const typePhone = (v: string, enter: boolean) => {
    const tp = cur.type;
    if (!tp || okAt.current === step) return;
    const r = tp.check(v, enter);
    if (r === "ok") {
      okAt.current = step;
      window.setTimeout(() => next(stepRef.current), enter ? 200 : 900);
    } else if (r !== "wait") onLine(r);
  };

  const reveal = () => {
    setMarked(true);
    log.current.mark = true;
    onLine(tk.reveal);
  };

  if (result) return <Aabn lesson={lesson} toolName={toolName} result={result} onRestart={onRestart} extra={extra} />;

  const finished = step >= steps.length;
  const markId = cur.markId ?? (Array.isArray(cur.target) ? cur.target[0] : cur.target);
  const state = {
    ...DEFAULTS[lesson.app],
    ...lesson.base,
    ...cur.state,
    ...(finished ? lesson.end : {}),
    ...(typing && cur.type ? { [cur.type.into]: typed } : {}),
    time,
    mark: !finished && !typing && marked ? markId : undefined,
  } as Record<string, unknown>;

  if (narrow) {
    const z = cam?.z ?? 0;
    return (
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center gap-3">
          <span aria-hidden className="h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-[#ececef]">
            <span className="block h-full rounded-full transition-[width] duration-300" style={{ width: `${(Math.min(step, steps.length) / steps.length) * 100}%`, background: BAR }} />
          </span>
          <span className="shrink-0 text-[14px] font-semibold text-heading/70" aria-live="polite">
            {finished ? tk.done : format(tk.stepOf, { n: step + 1, total: steps.length })}
          </span>
          <button type="button" onClick={() => setWide((x) => !x)} aria-pressed={wide} className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-[8px] border border-[#e6e6e9] bg-pf-white px-3 text-[14px] font-semibold">
            {wide ? <MagnifyingGlassPlusIcon size={16} weight="bold" aria-hidden /> : <MagnifyingGlassMinusIcon size={16} weight="bold" aria-hidden />}
            {wide ? tk.zoomIn : tk.zoomOut}
          </button>
        </div>
        <div ref={stage} className={`relative overflow-hidden rounded-[10px] border border-[#e6e6e9] bg-pf-white ${typing ? "h-[clamp(220px,calc(100svh-372px),546px)]" : "h-[clamp(260px,calc(100svh-318px),600px)]"}`}>
          <div role="application" aria-label={format(tk.appAria, { tool: toolName, task: cur.task })} onClick={onClick} className="absolute inset-0 cursor-pointer touch-manipulation select-none">
            <div
              ref={view}
              style={{
                width: APP_W,
                height: APP_H,
                transformOrigin: "0 0",
                transform: `translate(${cam?.x ?? 0}px, ${cam?.y ?? 0}px) scale(${z || 0.0001})`,
                opacity: cam ? 1 : 0,
                transition: cam && !calm ? "transform 650ms cubic-bezier(.22,.8,.24,1), opacity 200ms" : undefined,
              }}
            >
              <App s={state} />
            </div>
          </div>
          {typing && <div aria-hidden className="absolute inset-x-0 top-0 h-[3px]" style={{ background: BAR }} />}
          {line && (
            <p
              ref={bubble}
              aria-live="polite"
              data-testid="tutor"
              className={`absolute inset-x-2 rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white px-3.5 py-2.5 text-[14px] leading-snug shadow-[0_10px_30px_-12px_rgba(26,15,12,.45)] ${cam?.top ? "top-2" : "bottom-2"}`}
            >
              <span className="sr-only">{tAll.learn.flow.sofiaPrefix}</span>
              {line}
            </p>
          )}
        </div>
        {typing && cur.type && (
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              typePhone(typed, true);
            }}
          >
            <input
              autoFocus
              value={typed}
              onChange={(e) => {
                const v = e.target.value.slice(0, 160);
                const was = typed;
                setTyped(v);
                if (cur.type!.check(was, false) !== "ok") typePhone(v, false);
              }}
              enterKeyHint="send"
              autoComplete="off"
              aria-label={cur.type.ask}
              placeholder={tk.typeHere}
              className="h-11 min-w-0 flex-1 rounded-[8px] border border-[#e6e6e9] bg-pf-white px-3 text-[16px] outline-none focus:border-[#141416]/35"
            />
            <button type="submit" className="h-11 shrink-0 rounded-[8px] bg-[#141416] px-4 text-[14px] font-semibold text-white">
              {tk.send}
            </button>
          </form>
        )}
        {help === "selv" && misses >= 3 && !marked && !finished && (
          <button type="button" onClick={reveal} className="h-11 rounded-[8px] border border-[#e6e6e9] bg-pf-white px-3 text-[14px] font-semibold">
            {tk.showMe}
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-0 flex-col gap-3">
      <div className="flex shrink-0 items-center gap-3">
        <span className="text-[12px] font-bold tracking-[0.06em] text-heading/55 uppercase">{tk.kicker}</span>
        <span aria-hidden className="h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-[#ececef]">
          <span className="block h-full rounded-full transition-[width] duration-300" style={{ width: `${(Math.min(step, steps.length) / steps.length) * 100}%`, background: BAR }} />
        </span>
        <span className="shrink-0 text-[13px] font-semibold text-heading/70" aria-live="polite">
          {finished ? tk.done : format(tk.stepOf, { n: step + 1, total: steps.length })}
        </span>
        {help === "selv" && misses >= 3 && !marked && !finished && (
          <button type="button" onClick={reveal} className="h-8 shrink-0 rounded-[8px] border border-[#e6e6e9] bg-pf-white px-3 text-[13px] font-semibold transition hover:border-[#141416]/30">
            {tk.showMe}
          </button>
        )}
      </div>
      <div ref={stage} className="relative min-h-0 flex-1">
        {scale > 0 && (
          <div
            role="application"
            aria-label={format(tk.appAria, { tool: toolName, task: cur.task })}
            onClick={onClick}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer overflow-hidden rounded-[10px] border border-[#e6e6e9] select-none"
            style={{ width: APP_W * scale, height: APP_H * scale }}
          >
            <div style={{ width: APP_W, height: APP_H, transform: `scale(${scale})`, transformOrigin: "0 0" }}>
              <App s={state} />
            </div>
            {typing && <div aria-hidden className="absolute inset-x-0 top-0 h-[3px]" style={{ background: BAR }} />}
          </div>
        )}
      </div>
    </div>
  );
}

/** Step 3 of the lesson: open the real tool, with what is worth switching on right away. */
function Aabn({ lesson, toolName, result, onRestart, extra }: { lesson: Lesson<object>; toolName: string; result: KlikResult; onRestart: () => void; extra?: ReactNode }) {
  const a = lesson.aabn;
  const t = useT();
  const tk = t.learn.klikSelv;
  const how = result.outcome === "selv" ? tk.howSelf : result.outcome === "hint" ? tk.howHint : tk.howHelp;
  return (
    <div className="flex flex-col gap-[clamp(10px,2vh,20px)]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-[12px] font-bold tracking-[0.06em] text-heading/55 uppercase">{tk.kicker}</span>
        <button type="button" onClick={onRestart} className="inline-flex h-8 max-lg:h-11 items-center gap-1.5 rounded-[8px] border border-[#e6e6e9] bg-pf-white px-3 text-[13px] font-semibold transition hover:border-[#141416]/30">
          <ArrowCounterClockwiseIcon size={13} weight="bold" aria-hidden /> {tk.again}
        </button>
      </div>
      <p role="status" className="flex items-center gap-2 text-[14px] font-semibold text-[#2f7a4f]">
        <span aria-hidden className="grid size-5 place-items-center rounded-full text-white" style={{ background: "#2f9b67" }}>
          <CheckIcon size={12} weight="bold" />
        </span>
        {how}
      </p>
      <div className="rounded-[10px] border border-[#e6e6e9] px-5 py-[clamp(12px,2vh,16px)]">
        <h2 className="text-[18px] leading-snug font-semibold">{format(tk.openOwn, { tool: toolName })}</h2>
        <p className="mt-1 text-[14px] leading-relaxed text-heading/65">{format(tk.openBody, { tool: toolName })}</p>
        <a href={a?.url ?? "#"} target="_blank" rel="noreferrer" className="mt-3.5 inline-flex h-10 max-lg:h-11 items-center gap-2 rounded-[8px] bg-[#141416] px-4 text-[13.5px] font-semibold text-white transition hover:bg-[#2a2a2e]">
          {a?.label ?? format(tk.open, { tool: toolName })} <ArrowUpRightIcon size={14} weight="bold" aria-hidden />
          <span className="sr-only">{t.learn.common.newTab}</span>
        </a>
        {a && a.tips.length > 0 && (
          <>
            <h3 className="mt-[clamp(12px,2.2vh,20px)] text-[13px] font-semibold text-heading/75">{tk.tips}</h3>
            <ul className="mt-2 flex flex-col gap-1.5">
              {a.tips.map((t) => (
                <li key={t} className="flex gap-2.5 text-[14.5px] leading-snug">
                  <span aria-hidden className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-[#141416]/55" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
      {extra}
    </div>
  );
}
