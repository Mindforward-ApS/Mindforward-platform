"use client";

import { useEffect } from "react";
import { useT } from "@/components/i18n/I18nProvider";
import { GamificationLayer } from "./GamificationLayer";
import { gamification, type Hud, type Prefs, type UnlockBadge } from "./store";

/** Seeds the client store with the server's numbers once, then renders the unlock layer. */
export function GamificationInit({ hud, prefs, unseen, levels, noXp = false }: { hud: Hud; prefs: Prefs; unseen: UnlockBadge[]; levels: { title: string; minXp: number }[]; noXp?: boolean }) {
  const t = useT();
  useEffect(() => {
    gamification.setMessages(t);
  }, [t]);
  useEffect(() => {
    gamification.init(hud, prefs, unseen, levels, noXp);
  }, [hud, prefs, unseen, levels, noXp]);
  return <GamificationLayer />;
}
