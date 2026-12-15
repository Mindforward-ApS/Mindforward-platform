"use client";

// Indstillinger (Marco 2026-11-30, his own design): a menu of sections on the left, one section on the right. "Konto"
// is the default (brown banner removed 2026-12-01): account details, profile photo, security, learning preferences and
// notifications. The existing, working server sections (organisation, reminders, training, data, legal) are passed in
// from the page and shown under the matching menu item. The page never scrolls; a tall section scrolls inside itself.
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, useSyncExternalStore, useTransition, type ReactNode } from "react";
import {
  BellIcon, CaretDownIcon, CaretRightIcon, CheckIcon, CreditCardIcon, EnvelopeSimpleIcon, GlobeIcon,
  GraduationCapIcon, ImageIcon, LinkIcon, MoonIcon, PencilSimpleIcon, PlusIcon, ShieldCheckIcon, SignOutIcon, TrashIcon,
  UploadSimpleIcon, UserIcon, UsersThreeIcon, XIcon,
} from "@phosphor-icons/react";
import { signOut, updateName } from "@/app/(learner)/konto/actions";
import { setTrainingReminders } from "@/app/(learner)/konto/paamindelser/actions";
import { useT } from "@/components/i18n/I18nProvider";
import { format } from "@/lib/i18n";

const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const CARD = "rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white";
const FIELD = "h-9 w-full rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white px-3.5 text-[14px] outline-none transition focus:border-[#141416]/35";
const GHOST = "inline-flex h-8 items-center gap-1.5 rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white px-3 text-[13px] font-semibold transition hover:bg-[#f7f7f8]";

export interface IndstillingerSektioner { betaling: ReactNode; organisation: ReactNode; traening: ReactNode; data: ReactNode; juridisk: ReactNode }
/** Real subscription data, or `free` while billing is off (testers have free access, Marco 2026-12-16). */
export type Abonnement = { free: true } | { free?: false; planName: string; statusName: string; endDate: string | null; business: boolean };

// Titles and subtitles come from t.pages.settings.menu[k].
const MENU = [
  { k: "konto", Icon: UserIcon },
  { k: "laering", Icon: GraduationCapIcon },
  // Sprog & region and Udseende are one tab (Marco 2026-12-01).
  { k: "udseende", Icon: GlobeIcon },
  { k: "privatliv", Icon: ShieldCheckIcon },
  { k: "abonnement", Icon: CreditCardIcon },
  { k: "teams", Icon: UsersThreeIcon },
  { k: "integrationer", Icon: LinkIcon },
] as const;
type Sektion = (typeof MENU)[number]["k"];
// Old ?fane= keys still open the matching section.
const OLD: Record<string, Sektion> = { notifikationer: "konto", sprog: "udseende", profil: "konto", organisation: "teams", traening: "laering", data: "privatliv", juridisk: "privatliv" };

function Toggle({ on, onClick, label }: { on: boolean; onClick: () => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={onClick} className="relative h-6 w-11 shrink-0 rounded-full transition" style={{ background: on ? ORANGE : "var(--pf-ebe4e0)" }}>
      <span className={`absolute top-0.5 size-5 rounded-full bg-pf-white shadow transition-all ${on ? "left-[22px]" : "left-0.5"}`} />
    </button>
  );
}

function Check({ on, onClick, children, disabled }: { on: boolean; onClick: () => void; children: ReactNode; disabled?: boolean }) {
  return (
    <button type="button" role="checkbox" aria-checked={on} onClick={onClick} disabled={disabled} className="flex items-center gap-3 text-left text-[14px] disabled:opacity-60">
      <span className={`grid size-[18px] shrink-0 place-items-center rounded-[5px] ${on ? "text-pf-white" : "border-[1.5px] border-heading/25"}`} style={on ? { background: ORANGE } : undefined}>{on && <CheckIcon size={12} weight="bold" />}</span>
      {children}
    </button>
  );
}

function Select({ label, value, options, onChange }: { label: string; value: string; options: readonly string[]; onChange: (v: string) => void }) {
  return (
    <label className="block min-w-0">
      <span className="mb-1 block text-[13px] font-semibold">{label}</span>
      <span className="relative block">
        <select value={value} onChange={(e) => onChange(e.target.value)} className={`${FIELD} appearance-none pr-9`}>{options.map((o) => <option key={o}>{o}</option>)}</select>
        <CaretDownIcon size={15} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
      </span>
    </label>
  );
}

function CardHead({ Icon, title, children }: { Icon: typeof UserIcon; title: string; children?: ReactNode }) {
  return (
    <div className="flex h-7 items-center justify-between">
      <h2 className="flex items-center gap-2.5 text-[17px] font-bold"><Icon size={22} />{title}</h2>
      {children}
    </div>
  );
}

function Photo({ src, initials, size, ring }: { src: string | null; initials: string; size: number; ring?: boolean }) {
  return (
    <span className="relative block shrink-0 rounded-full" style={{ width: size, height: size, padding: ring ? 3 : 0, background: ring ? ORANGE : undefined }}>
      <span className={`relative grid size-full place-items-center overflow-hidden rounded-full bg-[var(--ink)] font-semibold text-pf-white ${ring ? "ring-[3px] ring-pf-white" : ""}`} style={{ fontSize: size * 0.32 }}>
        {src ? <Image src={src} alt="" fill sizes={`${size}px`} className="object-cover" unoptimized={!src.startsWith("/")} /> : initials}
      </span>
    </span>
  );
}

// Learning preferences: local to this page for now (no backend field yet). Indexes into the option lists in
// t.pages.settings.learning, so the choice survives a language switch.
function useLearning() {
  const [level, setLevel] = useState(0);
  const [goals, setGoals] = useState([0, 1, 2]);
  const [hours, setHours] = useState(2);
  const [style, setStyle] = useState(0);
  return { level, setLevel, goals, setGoals, hours, setHours, style, setStyle };
}
type Learning = ReturnType<typeof useLearning>;

function ForetrukkenLaering({ l }: { l: Learning }) {
  const t = useT().pages.settings.learning;
  const next = t.goals.findIndex((_, i) => !l.goals.includes(i));
  const pickIn = (opts: readonly string[], set: (i: number) => void) => (v: string) => set(Math.max(0, opts.indexOf(v)));
  return (
    <section className={`${CARD} flex flex-col px-5 py-4`}>
      <CardHead Icon={GraduationCapIcon} title={t.title} />
      <div className="mt-2 grid grid-cols-[128px_minmax(0,1fr)] gap-x-4">
        <Select label={t.level} value={t.levels[l.level]} options={t.levels} onChange={pickIn(t.levels, l.setLevel)} />
        <div className="min-w-0">
          <span className="mb-1 block text-[13px] font-semibold">{t.goalsLabel}</span>
          <div className="flex flex-wrap gap-1.5">
            {l.goals.map((g) => (
              <span key={g} className="inline-flex h-7 items-center gap-1 rounded-full border border-[#e6e6e9] bg-pf-white pl-2.5 pr-1.5 text-[12.5px] font-medium text-heading">
                {t.goals[g]}<button type="button" aria-label={format(t.removeGoal, { goal: t.goals[g] })} onClick={() => l.setGoals(l.goals.filter((x) => x !== g))} className="grid size-4 place-items-center rounded-full hover:bg-[#141416]/[0.06]"><XIcon size={11} weight="bold" /></button>
              </span>
            ))}
            {next >= 0 && <button type="button" onClick={() => l.setGoals([...l.goals, next])} className="inline-flex h-7 items-center gap-1 rounded-[8px] border border-dashed border-heading/25 px-2.5 text-[12.5px] font-medium hover:bg-[#f7f7f8]"><PlusIcon size={11} weight="bold" />{t.add}</button>}
          </div>
        </div>
      </div>
      <div className="mt-auto grid grid-cols-2 gap-4 pt-2">
        <Select label={t.hoursLabel} value={t.hours[l.hours]} options={t.hours} onChange={pickIn(t.hours, l.setHours)} />
        <Select label={t.styleLabel} value={t.styles[l.style]} options={t.styles} onChange={pickIn(t.styles, l.setStyle)} />
      </div>
    </section>
  );
}

function NotifikationsIndstillinger({ reminders }: { reminders: boolean }) {
  const [on, setOn] = useState({ nye: true, community: true, team: true, produkt: false });
  const [pending, start] = useTransition();
  // "Påmindelser om læring" is the real monthly reminder setting.
  const flipReminders = () => start(async () => { const fd = new FormData(); fd.set("enabled", reminders ? "0" : "1"); await setTrainingReminders(fd); });
  const flip = (k: keyof typeof on) => setOn((o) => ({ ...o, [k]: !o[k] }));
  const t = useT().pages.settings.notifications;
  return (
    <section className={`${CARD} flex flex-col px-5 py-4`}>
      <CardHead Icon={BellIcon} title={t.title} />
      <div className="mt-3 flex flex-col gap-2.5">
        <Check on={on.nye} onClick={() => flip("nye")}>{t.newContent}</Check>
        {/* Træningspåmindelser live here now (Marco 2026-12-01: no separate Notifikationer tab). The real setting. */}
        <Check on={reminders} onClick={flipReminders} disabled={pending}>
          <span className="leading-tight">{t.reminders}<span className="mt-0.5 block text-[12px] text-heading/55">{t.remindersHint}</span></span>
        </Check>
        <Check on={on.community} onClick={() => flip("community")}>{t.community}</Check>
        <Check on={on.team} onClick={() => flip("team")}>{t.team}</Check>
        <Check on={on.produkt} onClick={() => flip("produkt")}>{t.product}</Check>
      </div>
    </section>
  );
}

function Konto({ name, email, photo, setPhoto, initials, twoFactor, reminders, l }: {
  name: string; email: string; photo: string | null; setPhoto: (p: string | null) => void; initials: string; memberSince: string;
  twoFactor: boolean; reminders: boolean; l: Learning;
}) {
  const [edit, setEdit] = useState(false);
  const [draft, setDraft] = useState({ name, title: "", about: "" });
  const [saved, setSaved] = useState({ name, title: "", about: "" });
  const [tfa, setTfa] = useState(twoFactor);
  const [pending, start] = useTransition();
  const file = useRef<HTMLInputElement>(null);
  const v = edit ? draft : saved;
  const t = useT().pages.settings.account;

  function save() {
    const next = { ...draft, name: draft.name.trim() || saved.name };
    start(async () => {
      if (next.name !== saved.name) { const fd = new FormData(); fd.set("name", next.name); await updateName(fd); }
      setSaved(next); setDraft(next); setEdit(false);
    });
  }
  function pick(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (f) setPhoto(URL.createObjectURL(f));
    e.target.value = "";
  }

  return (
    <div className="grid h-full grid-rows-[auto_auto_minmax(min-content,1fr)] gap-3">
      <input ref={file} type="file" accept="image/*" className="hidden" onChange={pick} />

      {/* Account details */}
      <section className={`${CARD} flex flex-col px-5 py-4`}>
        <CardHead Icon={UserIcon} title={t.title}>
          {edit ? (
            <span className="flex gap-2">
              <button type="button" onClick={() => { setDraft(saved); setEdit(false); }} className={GHOST}>{t.cancel}</button>
              <button type="button" onClick={save} disabled={pending} className="inline-flex h-8 items-center gap-1.5 rounded-[10px] px-3.5 text-[13px] font-semibold text-pf-white disabled:opacity-60" style={{ background: ORANGE }}><CheckIcon size={14} weight="bold" />{t.save}</button>
            </span>
          ) : (
            <button type="button" onClick={() => setEdit(true)} className={GHOST}><PencilSimpleIcon size={14} />{t.edit}</button>
          )}
        </CardHead>
        <div className="mt-2 grid flex-1 grid-cols-2 grid-rows-[auto_minmax(0,1fr)] gap-x-5 gap-y-2.5">
          <label className="block"><span className="mb-1 block text-[13px] font-semibold">{t.fullName}</span><input value={v.name} readOnly={!edit} onChange={(e) => setDraft({ ...draft, name: e.target.value })} className={FIELD} /></label>
          <label className="block"><span className="mb-1 block text-[13px] font-semibold">{t.email}</span><input value={email} readOnly className={FIELD} /></label>
          <label className="block"><span className="mb-1 block text-[13px] font-semibold">{t.jobTitle}</span><input value={v.title} readOnly={!edit} placeholder={edit ? t.jobTitlePlaceholder : t.noJobTitle} onChange={(e) => setDraft({ ...draft, title: e.target.value })} className={FIELD} /></label>
          <label className="flex flex-col"><span className="mb-1 block text-[13px] font-semibold">{t.about}</span><textarea value={v.about} readOnly={!edit} placeholder={edit ? t.aboutPlaceholder : t.notFilled} onChange={(e) => setDraft({ ...draft, about: e.target.value })} rows={2} className={`${FIELD} h-auto min-h-[52px] flex-1 resize-none py-2 leading-snug`} /></label>
        </div>
      </section>

      {/* Photo + security */}
      <div className="grid grid-cols-2 gap-3">
        <section className={`${CARD} flex flex-col px-5 py-4`}>
          <CardHead Icon={ImageIcon} title={t.photo} />
          <div className="mt-2 flex flex-1 items-center gap-5">
            <Photo src={photo} initials={initials} size={80} />
            <div className="min-w-0">
              <p className="text-[13px] leading-snug text-heading/60">{t.photoHint}</p>
              <div className="mt-3 flex gap-2">
                <button type="button" onClick={() => file.current?.click()} className="inline-flex h-9 items-center gap-1.5 rounded-[10px] px-4 text-[13.5px] font-semibold text-pf-white shadow-[0_8px_18px_-10px_rgba(236,51,59,.6)]" style={{ background: ORANGE }}><UploadSimpleIcon size={15} weight="bold" />{t.upload}</button>
                <button type="button" onClick={() => setPhoto(null)} disabled={!photo} className={`${GHOST} h-9 disabled:opacity-50`}><TrashIcon size={15} />{t.remove}</button>
              </div>
            </div>
          </div>
        </section>
        <section className={`${CARD} flex flex-col px-5 py-4`}>
          <CardHead Icon={ShieldCheckIcon} title={t.security}>
            <form action={signOut}><button type="submit" className={GHOST}><SignOutIcon size={14} />{t.signOut}</button></form>
          </CardHead>
          <div className="mt-2 flex flex-1 flex-col justify-center divide-y divide-[#f0f0f2]">
            <div className="flex items-center gap-3.5 py-2">
              <EnvelopeSimpleIcon size={22} className="shrink-0" />
              <span className="min-w-0 flex-1 leading-tight"><b className="block text-[14px] font-semibold">{t.magicLink}</b><span className="text-[12.5px] text-heading/60">{t.magicLinkHint}</span></span>
            </div>
            <div className="flex items-center gap-3.5 py-2">
              <ShieldCheckIcon size={22} className="shrink-0" />
              <span className="min-w-0 flex-1 leading-tight"><b className="block text-[14px] font-semibold">{t.twoFactor}</b><span className="text-[12.5px] text-heading/60">{t.twoFactorHint}</span></span>
              <Toggle on={tfa} onClick={() => setTfa(!tfa)} label={t.twoFactorLabel} />
            </div>
          </div>
        </section>
      </div>

      {/* Learning + notifications */}
      <div className="grid grid-cols-2 gap-3">
        <ForetrukkenLaering l={l} />
        <NotifikationsIndstillinger reminders={reminders} />
      </div>
    </div>
  );
}

function Udseende() {
  const [figs, setFigs] = useState(() => { try { return localStorage.getItem("figurer") !== "fra"; } catch { return true; } });
  const toggle = () => { const v = !figs; setFigs(v); try { localStorage.setItem("figurer", v ? "til" : "fra"); } catch {} };
  const t = useT().pages.settings.appearance;
  return (
    <section className={`${CARD} p-5`}>
      <CardHead Icon={MoonIcon} title={t.title} />
      <p className="mt-1 text-[13px] text-heading/60">{t.lead}</p>
      <div className="mt-4 flex items-center justify-between gap-4 rounded-[10px] bg-[#f7f7f8] px-4 py-3.5">
        <span className="leading-tight"><b className="block text-[14px]">{t.figures}</b><span className="text-[12.5px] text-heading/60">{t.figuresHint}</span></span>
        <Toggle on={figs} onClick={toggle} label={t.figures} />
      </div>
    </section>
  );
}

function AbonnementKort({ a }: { a: Abonnement | null }) {
  const t = useT().pages.settings.subscription;
  if (a?.free) {
    return (
      <section className={`${CARD} p-5`}>
        <CardHead Icon={CreditCardIcon} title={t.title} />
        <p className="mt-3 text-[15px] font-bold">{t.freeTitle}</p>
        <p className="mt-1 text-[13px] text-heading/60">{t.freeBody}</p>
      </section>
    );
  }
  return (
    <section className={`${CARD} p-5`}>
      <CardHead Icon={CreditCardIcon} title={t.title} />
      {a ? (
        <dl className="mt-4 grid grid-cols-3 gap-3">
          {[[t.plan, a.planName], [t.status, a.statusName], [t.access, a.endDate ?? "–"]].map(([k, val]) => (
            <div key={k} className="rounded-[10px] bg-[#f7f7f8] px-4 py-3"><dt className="text-[12.5px] text-heading/60">{k}</dt><dd className="mt-0.5 text-[15px] font-bold">{val}</dd></div>
          ))}
        </dl>
      ) : (
        <p className="mt-2 text-[13px] text-heading/60">{t.none}</p>
      )}
      {a && <Link href={a.business ? "/virksomhed/abonnement" : "/konto/abonnement"} className="mt-4 inline-flex h-10 items-center gap-1.5 rounded-[8px] bg-[var(--pf-201613)] px-4 text-[13.5px] font-semibold text-pf-white transition hover:bg-[#141416]">{t.manage}<CaretRightIcon size={14} weight="bold" /></Link>}
    </section>
  );
}

// Integrationer (Marco 2026-12-12): tools the learner can connect, so Mindforward works where they already work —
// learning time in the calendar, reminders and skub in chat, files for the exercises. The connections themselves are
// not built yet: "Forbind" puts you on the list (saved in this browser) and the card says so honestly.
// Names and descriptions: t.pages.settings.integrations.items[id]; group labels: ….groups[group].
type IntegId = "google-kalender" | "outlook" | "slack" | "teams" | "google-drive" | "onedrive" | "zoom" | "notion";
type IntegGroup = "kalender" | "beskeder" | "filer" | "moeder" | "noter";
const INTEGRATIONER: { id: IntegId; logo: string; group: IntegGroup }[] = [
  { id: "google-kalender", logo: "/img/integrationer/google-kalender.svg", group: "kalender" },
  { id: "outlook", logo: "/img/integrationer/outlook.svg", group: "kalender" },
  { id: "slack", logo: "/img/integrationer/slack.svg", group: "beskeder" },
  { id: "teams", logo: "/img/integrationer/teams.svg", group: "beskeder" },
  { id: "google-drive", logo: "/img/integrationer/google-drive.svg", group: "filer" },
  { id: "onedrive", logo: "/img/integrationer/onedrive.svg", group: "filer" },
  { id: "zoom", logo: "/img/integrationer/zoom.svg", group: "moeder" },
  { id: "notion", logo: "/img/integrationer/notion.svg", group: "noter" },
];
const INTEG_KEY = "mf-integrationer-v1";
const integRead = () => {
  try {
    return localStorage.getItem(INTEG_KEY) ?? "[]";
  } catch {
    return "[]";
  }
};
const integSubscribe = (cb: () => void) => {
  window.addEventListener(INTEG_KEY, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(INTEG_KEY, cb);
    window.removeEventListener("storage", cb);
  };
};

function Integrationer() {
  const t = useT().pages.settings.integrations;
  const raw = useSyncExternalStore(integSubscribe, integRead, () => "[]");
  const valgt: string[] = (() => {
    try {
      const v: unknown = JSON.parse(raw);
      return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
    } catch {
      return [];
    }
  })();
  const toggle = (id: string) => {
    const next = valgt.includes(id) ? valgt.filter((x) => x !== id) : [...valgt, id];
    try {
      localStorage.setItem(INTEG_KEY, JSON.stringify(next));
    } catch {
      /* privat tilstand */
    }
    window.dispatchEvent(new Event(INTEG_KEY));
  };
  return (
    <section className={`${CARD} p-5`}>
      <CardHead Icon={LinkIcon} title={t.title} />
      <p className="mt-1 text-[13px] text-heading/60">{t.lead}</p>
      <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
        {INTEGRATIONER.map((x) => {
          const on = valgt.includes(x.id);
          return (
            <li key={x.id} className={`flex items-center gap-3.5 rounded-[10px] border px-3.5 py-3 ${on ? "border-[#141416]/25 bg-[#f4f4f6]" : "border-[#e6e6e9] bg-pf-white"}`}>
              {/* eslint-disable-next-line @next/next/no-img-element -- small static SVG logo */}
              <img src={x.logo} alt="" className="size-9 shrink-0 object-contain" />
              <span className="min-w-0 flex-1 leading-tight">
                <span className="flex items-center gap-2 text-[14px] font-semibold">
                  {t.items[x.id].n}
                  <span className="rounded-[4px] bg-[#141416]/[0.06] px-1.5 py-0.5 text-[10.5px] font-semibold text-heading/60">{t.groups[x.group]}</span>
                </span>
                <span className="mt-0.5 block truncate text-[12.5px] text-heading/60">{on ? t.pending : t.items[x.id].d}</span>
              </span>
              <button
                type="button"
                onClick={() => toggle(x.id)}
                aria-pressed={on}
                className={`inline-flex h-8 shrink-0 items-center rounded-[8px] px-3 text-[12.5px] font-semibold transition ${on ? "border border-[#e6e6e9] bg-pf-white text-heading hover:border-[#141416]/30" : "bg-[var(--pf-201613)] text-pf-white hover:bg-[#141416]"}`}
              >
                {on ? t.undo : t.connect}
              </button>
            </li>
          );
        })}
      </ul>
      <Link href="/playbook/connectors" className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-heading hover:underline">
        {t.playbookLink}
      </Link>
    </section>
  );
}

function DitJob({ job }: { job?: { stilling: string | null; branche: string | null } }) {
  const t = useT().pages.settings.job;
  return (
    <section className={`${CARD} flex items-center justify-between gap-4 p-5`}>
      <div className="min-w-0">
        <CardHead Icon={UserIcon} title={t.title} />
        <p className="mt-1 text-[13px] text-heading/60">
          {job?.stilling ? format(t.set, { role: job.stilling, industry: job.branche ?? "" }) : t.unset}
        </p>
      </div>
      <Link href="/konto/job" className="inline-flex h-9 shrink-0 items-center rounded-[8px] border border-[#e6e6e9] bg-pf-white px-3.5 text-[13px] font-semibold transition hover:border-[#141416]/30">
        {job?.stilling ? t.change : t.choose}
      </Link>
    </section>
  );
}

function Sprog() {
  const t = useT().pages.settings.language;
  // Language and time zone have one option each (the language itself is switched in the profile menu).
  const [s, setS] = useState({ dato: "30.11.2026", uge: 0 });
  return (
    <section className={`${CARD} p-5`}>
      <CardHead Icon={GlobeIcon} title={t.title} />
      <div className="mt-4 grid grid-cols-2 gap-4">
        <Select label={t.language} value={t.languageName} options={[t.languageName]} onChange={() => {}} />
        <Select label={t.timeZone} value={t.timeZoneName} options={[t.timeZoneName]} onChange={() => {}} />
        <Select label={t.dateFormat} value={s.dato} options={["30.11.2026", "30-11-2026", "2026-11-30"]} onChange={(v) => setS({ ...s, dato: v })} />
        <Select label={t.weekStarts} value={t.weekdays[s.uge]} options={t.weekdays} onChange={(v) => setS({ ...s, uge: Math.max(0, t.weekdays.indexOf(v)) })} />
      </div>
    </section>
  );
}

export function Indstillinger({ name, email, photo: initialPhoto, initials, memberSince, twoFactor, reminders, abonnement, sektioner, start, subscription, job }: {
  name: string; email: string; photo: string | null; initials: string; memberSince: string; twoFactor: boolean; reminders: boolean;
  abonnement: Abonnement | null; sektioner: IndstillingerSektioner; start?: string;
  /** Admin pages shown as links at the bottom of the menu (Marco 2026-12-01: under Indstillinger, not in the sidebar). */
  admin?: { company: boolean };
  /** false for employees in a company: no Abonnement tab at all (Marco 2026-12-10). */
  subscription: boolean;
  /** Branche and stilling (Marco 2026-12-12): what the Playbook and the examples are tailored to. */
  job?: { stilling: string | null; branche: string | null };
}) {
  const menu = MENU.filter((x) => subscription || x.k !== "abonnement");
  const pick = (f?: string): Sektion => (menu.some((x) => x.k === f) ? (f as Sektion) : (f && OLD[f]) || "konto");
  const [tab, setTab] = useState<Sektion>(() => pick(start));
  // A link to ?fane=… while already on Indstillinger (e.g. the Abonnement row) switches the tab too.
  const [prevStart, setPrevStart] = useState(start);
  if (start !== prevStart) { setPrevStart(start); setTab(pick(start)); }
  const [photo, setPhoto] = useState(initialPhoto);
  const l = useLearning();
  const ts = useT().pages.settings;
  const stack = "flex flex-col gap-3";
  const body: Record<Sektion, ReactNode> = {
    konto: <Konto name={name} email={email} photo={photo} setPhoto={setPhoto} initials={initials} memberSince={memberSince} twoFactor={twoFactor} reminders={reminders} l={l} />,
    laering: <div className={stack}><DitJob job={job} /><div className="grid min-h-[236px]"><ForetrukkenLaering l={l} /></div>{sektioner.traening}</div>,
    udseende: <div className={stack}><Sprog /><Udseende /></div>,
    privatliv: <div className={stack}>{sektioner.data}{sektioner.juridisk}</div>,
    abonnement: subscription ? <div className={stack}><AbonnementKort a={abonnement} />{sektioner.betaling}</div> : null,
    teams: sektioner.organisation,
    integrationer: <Integrationer />,
  };

  return (
    <div className="flex flex-col text-heading lg:-mb-6 lg:h-[calc(100svh-5rem)] lg:pb-[clamp(8px,1.6vh,16px)]">
      <h1 className="sr-only">{ts.title}</h1>
      <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-[288px_minmax(0,1fr)]">
        <nav aria-label={ts.title} className={`${CARD} flex min-h-0 flex-col p-2.5`}>
          {menu.map(({ k, Icon }, i) => {
            const { t, s } = ts.menu[k];
            const on = tab === k;
            const line = i > 0 && !on && menu[i - 1]!.k !== tab;
            return (
              <button key={k} type="button" onClick={() => setTab(k)} aria-current={on ? "page" : undefined}
                className={`relative flex min-h-[60px] flex-1 items-center gap-3.5 rounded-[10px] px-3.5 text-left transition ${on ? "bg-[#141416]/[0.06]" : "hover:bg-[#f7f7f8]"}`}>
                {line && <span aria-hidden className="absolute inset-x-3.5 top-0 border-t border-[#f0f0f2]" />}
                <Icon size={24} />
                <span className="min-w-0 leading-tight"><b className={`block text-[14.5px] font-bold`}>{t}</b><span className="mt-0.5 block truncate text-[12.5px] text-heading/60">{s}</span></span>
              </button>
            );
          })}
          {/* The admin pages moved to the sidebar (Marco 2026-12-11). */}
        </nav>
        {/* The section fills the rest of the page; a tall section scrolls inside. */}
        <div data-ind-cards className="min-h-0 min-w-0 overflow-y-auto [scrollbar-width:none]">{body[tab]}</div>
      </div>
    </div>
  );
}
