"use client";

// Trin 1 · Lær: the role hook, then the same content as Læs (three depths), Se (video with captions, chapters and a
// transcript) or Hør (read aloud with the current sentence highlighted). The choice is saved on the user.
import { useEffect, useMemo, useRef, useState } from "react";
import { BookOpenTextIcon, CheckIcon, ClosedCaptioningIcon, HeadphonesIcon, PauseIcon, PlayIcon, StopIcon, VideoCameraIcon } from "@phosphor-icons/react";
import { updatePreferences } from "@/app/(learner)/gamification-actions";
import { gamification, useGamification } from "@/components/platform/gamification/store";
import { ACCENT_TEXT, ORANGE_AA } from "@/components/platform/gamification/tokens";
import type { FlowView } from "@/server/lessonflow/service";
import { Segmented } from "./parts";
import { webSpeechProvider } from "./tts";

type Format = "read" | "watch" | "listen";
type Depth = "bullets" | "short" | "long";

const FORMATS = [
  { id: "read" as const, label: <><BookOpenTextIcon size={16} weight="bold" aria-hidden />Læs</> },
  { id: "watch" as const, label: <><VideoCameraIcon size={16} weight="bold" aria-hidden />Se</> },
  { id: "listen" as const, label: <><HeadphonesIcon size={16} weight="bold" aria-hidden />Hør</> },
];
const DEPTHS = [
  { id: "bullets" as const, label: "Punktform" },
  { id: "short" as const, label: "Kort" },
  { id: "long" as const, label: "Grundig" },
];

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

function Read({ content, depth }: { content: FlowView["content"]; depth: Depth }) {
  if (depth === "bullets")
    return (
      <ul className="flex flex-col gap-2">
        {content.bullets.map((b) => <li key={b} className="flex gap-2.5 text-[15.5px] leading-relaxed"><CheckIcon size={16} weight="bold" className="mt-1 shrink-0" style={{ color: ACCENT_TEXT }} aria-hidden />{b}</li>)}
      </ul>
    );
  return <div className="flex max-w-[68ch] flex-col gap-3.5">{content[depth].map((p) => <p key={p} className="text-[15.5px] leading-relaxed">{p}</p>)}</div>;
}

function Watch({ video }: { video: FlowView["video"] }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [captions, setCaptions] = useState(true);
  if (!video) return <p className="text-[15px] text-heading/70">Der er ingen video til denne lektion endnu. Vælg Læs eller Hør.</p>;
  const seek = (at: number) => {
    if (ref.current) {
      ref.current.currentTime = at;
      void ref.current.play();
    }
  };
  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <div>
        {video.url ? (
          <video ref={ref} controls preload="metadata" className="aspect-video w-full rounded-[10px] bg-[#1a0f0c]" crossOrigin="anonymous">
            <source src={video.url} />
            {video.captions && <track kind="captions" src={video.captions} srcLang="da" label="Dansk" default={captions} />}
          </video>
        ) : (
          <div className="grid aspect-video w-full place-items-center rounded-[10px] bg-[#201613] text-pf-white">
            <div className="text-center">
              <span className="mx-auto grid size-14 place-items-center rounded-full bg-pf-white/15"><PlayIcon size={24} weight="fill" aria-hidden /></span>
              <p className="mt-3 text-[14px] font-semibold">Videoen med Sofia kommer snart</p>
              <p className="mt-1 text-[13px] text-pf-white/75">Indtil da kan du læse det hele i transskriptionen.</p>
            </div>
          </div>
        )}
        <div className="mt-2 flex items-center gap-2 text-[13px]">
          <button type="button" role="switch" aria-checked={captions} onClick={() => setCaptions((c) => !c)} className="inline-flex h-8 items-center gap-1.5 rounded-[8px] border border-[#141416]/15 px-3 font-semibold">
            <ClosedCaptioningIcon size={15} weight="bold" aria-hidden />Undertekster: {captions ? "Til" : "Fra"}
          </button>
          <span className="text-heading/60">Plads til tegnsprog kommer senere.</span>
        </div>
      </div>
      <div className="min-w-0">
        <h3 className="text-[14px] font-bold">Kapitler</h3>
        <ol className="mt-1.5 flex flex-col gap-1">
          {video.chapters.map((c) => (
            <li key={c.at}><button type="button" onClick={() => seek(c.at)} disabled={!video.url} className="flex w-full items-center gap-3 rounded-[10px] px-2 py-1.5 text-left text-[14px] hover:bg-[#f7f7f8] disabled:hover:bg-transparent"><span className="w-10 shrink-0 tabular-nums text-heading/65">{mmss(c.at)}</span>{c.title}</button></li>
          ))}
        </ol>
        <h3 className="mt-3 text-[14px] font-bold">Transskription</h3>
        <div className="mt-1.5 flex flex-col gap-2 text-[14px] leading-relaxed text-heading/85">{video.transcript.map((t) => <p key={t}>{t}</p>)}</div>
      </div>
    </div>
  );
}

function Listen({ sentences }: { sentences: string[] }) {
  const tts = useMemo(() => webSpeechProvider(), []);
  const rate = useGamification((s) => s.prefs.ttsRate);
  const [state, setState] = useState<"idle" | "playing" | "paused">("idle");
  const [at, setAt] = useState(-1);
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => () => tts.stop(), [tts]);
  useEffect(() => {
    if (at < 0) return;
    list.current?.querySelector(`[data-i="${at}"]`)?.scrollIntoView({ block: "nearest" });
  }, [at]);
  const play = (from = Math.max(0, at)) => {
    setState("playing");
    tts.speak(sentences, { from, rate, onSentence: setAt, onEnd: (finished) => { if (finished) { setState("idle"); setAt(-1); } } });
  };
  const toggle = () => {
    if (state === "playing") { tts.pause(); setState("paused"); }
    else if (state === "paused") { tts.resume(); setState("playing"); }
    else play(0);
  };
  const setRate = (r: number) => {
    gamification.setPrefs({ ttsRate: r });
    void updatePreferences({ ttsRate: r });
    if (state === "playing") tts.speak(sentences, { from: Math.max(0, at), rate: r, onSentence: setAt, onEnd: (f) => { if (f) { setState("idle"); setAt(-1); } } });
  };
  if (!tts.available) return <p className="text-[15px] text-heading/70">Din browser kan ikke læse op. Vælg Læs, eller prøv en anden browser.</p>;
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={toggle} className="inline-flex h-11 items-center gap-2 rounded-[8px] px-5 text-[14px] font-semibold text-pf-white" style={{ background: ORANGE_AA }}>
          {state === "playing" ? <><PauseIcon size={16} weight="fill" aria-hidden />Pause</> : <><PlayIcon size={16} weight="fill" aria-hidden />{state === "paused" ? "Fortsæt" : "Afspil"}</>}
        </button>
        {state !== "idle" && <button type="button" onClick={() => { tts.stop(); setState("idle"); setAt(-1); }} className="inline-flex h-11 items-center gap-2 rounded-[8px] border border-[#141416]/20 px-4 text-[14px] font-semibold"><StopIcon size={15} weight="fill" aria-hidden />Stop</button>}
        <label className="flex items-center gap-2 text-[13.5px] font-semibold">
          Tempo
          <input type="range" min={0.7} max={1.4} step={0.1} value={rate} onChange={(e) => setRate(Number(e.target.value))} aria-valuetext={`${rate.toFixed(1)} gange`} className="w-32 accent-[#141416]" />
          <span className="w-9 tabular-nums">{rate.toFixed(1)}x</span>
        </label>
      </div>
      <ol ref={list} className="flex max-w-[68ch] flex-col gap-1.5" aria-label="Teksten, der læses op">
        {sentences.map((s, i) => (
          <li key={i} data-i={i} aria-current={i === at ? "true" : undefined} className={`rounded-[8px] px-2 py-1 text-[15.5px] leading-relaxed transition-colors ${i === at ? "bg-[#ececef] font-medium" : ""}`}>{s}</li>
        ))}
      </ol>
    </div>
  );
}

export function Learn({ v, onFormat }: { v: FlowView; onFormat: () => void }) {
  const prefs = useGamification((s) => s.prefs);
  const format = prefs.learnFormat as Format;
  const depth = prefs.readDepth as Depth;
  const save = (patch: { learnFormat?: Format; readDepth?: Depth }) => {
    gamification.setPrefs(patch);
    void updatePreferences(patch);
    onFormat();
  };
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-[28px] font-extrabold leading-tight tracking-[-0.025em]">{v.lesson.title}</h1>
        <p className="mt-1.5 text-[15.5px] font-medium" style={{ color: ACCENT_TEXT }}>{v.roleHook}</p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Segmented label="Vælg format" role="tablist" panelId="lf-format" value={format} options={FORMATS} onChange={(f) => save({ learnFormat: f })} />
        {format === "read" && <Segmented label="Vælg dybde" role="radiogroup" size="sm" value={depth} options={DEPTHS} onChange={(d) => save({ readDepth: d })} />}
      </div>
      <div id="lf-format" role="tabpanel" aria-label={format === "read" ? "Læs" : format === "watch" ? "Se" : "Hør"} tabIndex={0} className="rounded-[10px] outline-offset-4">
        {format === "read" && <Read content={v.content} depth={depth} />}
        {format === "watch" && <Watch video={v.video} />}
        {format === "listen" && <Listen sentences={v.audio} />}
      </div>
    </div>
  );
}
