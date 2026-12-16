"use client";

// Below Tailwind's lg breakpoint (1024px): phones and small tablets. Lets a component switch to its phone layout in
// JavaScript where CSS alone cannot (fx the click simulation's camera). The server and the first paint assume desktop.
import { useSyncExternalStore } from "react";

const QUERY = "(max-width: 1023.98px)";
const subscribe = (cb: () => void) => {
  const m = window.matchMedia(QUERY);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

export const useNarrow = () => useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);
