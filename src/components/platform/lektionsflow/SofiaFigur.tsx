"use client";

// Sofia beside the lesson (Marco 2026-12-07): she moves at a few moments only and otherwise stands still.
//   - wave: when the lesson opens
//   - talk: when she says something new (her line changes), at most once every 20 s
//   - celebrate: on Gennemført
// Every pose is a video from the same source and encoding, so colours never change. When a clip ends she stays on its
// last frame (no jump back to a still), and the next clip crossfades in over the one before ("naturligt cut").
// Calm mode / reduced motion: the still rest frame only. White background is blended into the page grey
// (mix-blend-multiply), so there is no box around her. Clips are muted.
import { useEffect, useRef, useState } from "react";

export type SofiaMoment = "wave" | "talk" | "celebrate";
type Clip = SofiaMoment | "rest";
const CLIPS: Clip[] = ["rest", "wave", "talk", "celebrate"];
const TALK_GAP_MS = 20_000;

export function SofiaFigur({ moment, calm }: { moment: { kind: SofiaMoment; key: string | number } | null; calm: boolean }) {
  const [active, setActive] = useState<Clip>("rest");
  const lastTalk = useRef(0);
  const refs = useRef<Partial<Record<Clip, HTMLVideoElement | null>>>({});

  useEffect(() => {
    if (!moment || calm) return;
    if (moment.kind === "talk") {
      if (Date.now() - lastTalk.current < TALK_GAP_MS) return;
      lastTalk.current = Date.now();
    }
    const v = refs.current[moment.kind];
    if (!v) return;
    v.currentTime = 0;
    v.play().then(() => setActive(moment.kind)).catch(() => {});
  }, [moment?.kind, moment?.key, calm]); // eslint-disable-line react-hooks/exhaustive-deps

  const shown: Clip = calm ? "rest" : active;
  return (
    <div className="relative h-full w-full mix-blend-multiply">
      {CLIPS.map((c) => (
        <video
          key={c}
          ref={(el) => { refs.current[c] = el; }}
          src={`/video/sofia/${c}.mp4`}
          muted
          playsInline
          preload="auto"
          aria-hidden
          className={`absolute inset-0 size-full object-contain object-bottom transition-opacity duration-300 ease-out ${shown === c ? "opacity-100" : "opacity-0"}`}
        />
      ))}
    </div>
  );
}
