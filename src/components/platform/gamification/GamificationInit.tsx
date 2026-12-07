"use client";

import { useEffect } from "react";
import { GamificationLayer } from "./GamificationLayer";
import { gamification, type Hud, type Prefs, type UnlockBadge } from "./store";

/** Seeds the client store with the server's numbers once, then renders the unlock layer. */
export function GamificationInit({ hud, prefs, unseen, levels }: { hud: Hud; prefs: Prefs; unseen: UnlockBadge[]; levels: { title: string; minXp: number }[] }) {
  useEffect(() => {
    gamification.init(hud, prefs, unseen, levels);
  }, [hud, prefs, unseen, levels]);
  return <GamificationLayer />;
}
