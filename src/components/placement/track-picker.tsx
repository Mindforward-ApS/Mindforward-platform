"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";
import { Choice, Primary } from "@/components/onboarding/parts";

// Start of the standalone level test: pick the tool, then "Start testen". "Ved ikke / flere" starts the ChatGPT track.
export function TrackPicker({ tracks, label, start }: { tracks: { slug: string; href: string; title: string; sub: string; icon: ReactNode }[]; label: string; start: string }) {
  const router = useRouter();
  const [chosen, setChosen] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const href = tracks.find((t) => t.slug === chosen)?.href;
    if (href) router.push(href);
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-[clamp(8px,1.6vh,20px)]">
      <fieldset className="min-w-0">
        <legend className="sr-only">{label}</legend>
        <div className="grid gap-[clamp(4px,0.8vh,10px)]">
          {tracks.map((t) => (
            <Choice key={t.slug} name="track" value={t.slug} checked={chosen === t.slug} onSelect={setChosen} title={t.title} sub={t.sub} icon={t.icon} bareIcon />
          ))}
        </div>
      </fieldset>
      <Primary disabled={!chosen}>{start}</Primary>
    </form>
  );
}
