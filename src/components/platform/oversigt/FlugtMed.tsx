"use client";

// Lader en kolonne slutte på samme linje som et andet element (Marco 2026-12-09: "Dagens øvelse" skal fylde, så der
// ikke er et hul i bunden, og I dag skal flugte med Værktøjer). Kun på store skærme; på mobil er højden fri.
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

export function FlugtMed({ target, className = "", children }: { target: string; className?: string; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [h, setH] = useState<number | null>(null);
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => {
      const t = document.querySelector(target);
      if (!t || window.innerWidth < 1024) return setH(null);
      const height = Math.round(t.getBoundingClientRect().bottom - el.getBoundingClientRect().top);
      setH(height > 0 ? height : null);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [target]);
  return (
    <div ref={box} className={className} style={h ? { height: h } : undefined}>
      {children}
    </div>
  );
}
