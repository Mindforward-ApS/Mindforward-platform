"use client";

// The platform's badge look (from Præstationer, Marco 2026-11-30), shared so every badge — existing and new — is drawn
// the same way: a Phosphor icon in a pointy-top hexagon. Tones: fire (orange rim), ember (orange face), lock (grey).
import { useId, type ComponentType } from "react";
import {
  ArrowCounterClockwiseIcon, CalendarCheckIcon, ChartBarIcon, ChatsCircleIcon, ChatTextIcon, CheckCircleIcon, CoffeeIcon,
  ConfettiIcon, CrownIcon, EnvelopeSimpleIcon, FireIcon, GearSixIcon, GraduationCapIcon, HandHeartIcon, HandWavingIcon,
  HourglassIcon, LightningIcon, LockSimpleIcon, MagnifyingGlassIcon, MegaphoneIcon, NotePencilIcon, PlugsIcon, QuestionIcon,
  RocketLaunchIcon, SealCheckIcon, ShieldCheckIcon, SparkleIcon, StackIcon, StarIcon, StudentIcon, TrophyIcon, UsersThreeIcon,
  WavesIcon, type IconProps,
} from "@phosphor-icons/react";

type Icon = ComponentType<IconProps>;
export type Tone = "fire" | "ember" | "lock";

/** Badge.icon (Phosphor name) → component. */
export const BADGE_ICONS: Record<string, Icon> = {
  ArrowCounterClockwise: ArrowCounterClockwiseIcon, CalendarCheck: CalendarCheckIcon, ChartBar: ChartBarIcon, ChatsCircle: ChatsCircleIcon,
  ChatText: ChatTextIcon, CheckCircle: CheckCircleIcon, Coffee: CoffeeIcon, Confetti: ConfettiIcon, Crown: CrownIcon,
  EnvelopeSimple: EnvelopeSimpleIcon, Fire: FireIcon, GearSix: GearSixIcon, GraduationCap: GraduationCapIcon, HandHeart: HandHeartIcon,
  HandWaving: HandWavingIcon, Hourglass: HourglassIcon, Lightning: LightningIcon, MagnifyingGlass: MagnifyingGlassIcon,
  Megaphone: MegaphoneIcon, NotePencil: NotePencilIcon, Plugs: PlugsIcon, RocketLaunch: RocketLaunchIcon, SealCheck: SealCheckIcon,
  ShieldCheck: ShieldCheckIcon, Sparkle: SparkleIcon, Stack: StackIcon, Star: StarIcon, Student: StudentIcon, Trophy: TrophyIcon,
  UsersThree: UsersThreeIcon, Waves: WavesIcon,
};

// Pointy-top hexagon in a 100×110 box.
const HEX = "50,4 94,29 94,81 50,106 6,81 6,29";
const HEX_IN = "50,16 84,35.5 84,74.5 50,94 16,74.5 16,35.5";
const TONES: Record<Tone, { rim: [string, string, string]; face: [string, string]; icon: string }> = {
  fire: { rim: ["#FFC542", "#FF7A2F", "#EC333B"], face: ["#3a2722", "#1a0f0c"], icon: "#FFB066" },
  ember: { rim: ["#4a332c", "#2e1f1c", "#1a0f0c"], face: ["#FF9A3C", "#EC333B"], icon: "#fff" },
  lock: { rim: ["#e6e6e9", "#d9d1cc", "#c9c0ba"], face: ["#f5f1ee", "#e6dfda"], icon: "#a59a94" },
};

/** COMMON badges use the fire tone, RARE ones ember; anything not unlocked is the grey lock. */
export const toneFor = (tier: "COMMON" | "RARE", unlocked: boolean): Tone => (!unlocked ? "lock" : tier === "RARE" ? "ember" : "fire");

export function HexBadge({ icon, tone, size, showLock = true }: { icon: string; tone: Tone; size: number; showLock?: boolean }) {
  const id = useId();
  const c = TONES[tone];
  const I = BADGE_ICONS[icon] ?? QuestionIcon;
  return (
    <span className="relative grid shrink-0 place-items-center" style={{ width: size, height: size * 1.1 }} aria-hidden>
      <svg viewBox="0 0 100 110" className="absolute inset-0 size-full drop-shadow-[0_6px_10px_rgba(120,50,10,.22)]">
        <defs>
          <linearGradient id={`${id}r`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c.rim[0]} /><stop offset=".5" stopColor={c.rim[1]} /><stop offset="1" stopColor={c.rim[2]} /></linearGradient>
          <linearGradient id={`${id}f`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c.face[0]} /><stop offset="1" stopColor={c.face[1]} /></linearGradient>
        </defs>
        <polygon points={HEX} fill={`url(#${id}r)`} stroke={`url(#${id}r)`} strokeWidth="6" strokeLinejoin="round" />
        <polygon points={HEX_IN} fill={`url(#${id}f)`} stroke={`url(#${id}f)`} strokeWidth="4" strokeLinejoin="round" />
        <path d="M18 36 L50 17.5 L82 36" fill="none" stroke="#fff" strokeOpacity={tone === "lock" ? 0.6 : 0.18} strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <I size={size * 0.4} weight="fill" className="relative" style={{ color: c.icon }} />
      {tone === "lock" && showLock && <span className="absolute -bottom-0.5 -right-0.5 grid size-6 place-items-center rounded-full bg-pf-white text-[#a59a94] ring-1 ring-[var(--pf-ebe4e0)]"><LockSimpleIcon size={12} weight="fill" /></span>}
    </span>
  );
}
