"use client";

// Sofia beside the lesson (Marco 2026-12-07: clips of her waving, talking and celebrating, "hun skal ikke bevæge sig
// hele tiden"). She stands still by default (a still frame) and plays one short clip at a few moments, then is still
// again:
//   - wave: when the lesson opens
//   - talk: when she says something new (her line changes), at most once every 20 s
//   - celebrate: on Gennemført
// Calm mode / reduced motion: always the still frame. The clips have a white background; mix-blend-multiply makes the
// white take the page's grey, so there is no box around her. Clips are muted.
import { useEffect, useRef, useState } from "react";

export type SofiaMoment = "wave" | "talk" | "celebrate";
const TALK_GAP_MS = 20_000;

export function SofiaFigur({ moment, calm }: { moment: { kind: SofiaMoment; key: string | number } | null; calm: boolean }) {
  const [playing, setPlaying] = useState<SofiaMoment | null>(null);
  const lastTalk = useRef(0);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!moment || calm) return;
    if (moment.kind === "talk") {
      if (Date.now() - lastTalk.current < TALK_GAP_MS) return;
      lastTalk.current = Date.now();
    }
    const id = window.setTimeout(() => setPlaying(moment.kind), 0);
    return () => window.clearTimeout(id);
  }, [moment?.kind, moment?.key, calm]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (playing) video.current?.play().catch(() => setPlaying(null));
  }, [playing]);

  return (
    <div className="relative h-full w-full mix-blend-multiply">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/video/sofia/rest.png" alt="" className="absolute inset-0 size-full object-contain object-bottom" />
      {playing && (
        <video key={playing} ref={video} src={`/video/sofia/${playing}.mp4`} muted playsInline preload="auto" onEnded={() => setPlaying(null)} aria-hidden className="absolute inset-0 size-full object-contain object-bottom" />
      )}
    </div>
  );
}
