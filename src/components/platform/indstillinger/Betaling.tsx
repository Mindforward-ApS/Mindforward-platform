// Betalingsmetoder (Marco 2026-11-30, after his "Payment Methods" reference): the saved card(s) as real-looking cards
// with the card brand, last 4 digits and expiry from Stripe, and the latest payments under them. The full card number
// is never available (Stripe only gives the last 4). Without Stripe data: an example, marked "Eksempeldata".
import { ArrowRightIcon, CaretRightIcon, CreditCardIcon, DotsThreeVerticalIcon, PlusIcon } from "@phosphor-icons/react/dist/ssr";
import { addCard } from "@/app/(learner)/konto/abonnement/actions";
import Image from "next/image";
import Link from "next/link";
import { Demo } from "@/components/platform/ui";
import type { PaymentOverview } from "@/server/billing/payment-overview";
import { intlTag } from "@/lib/i18n";
import { getLocale, getT } from "@/server/i18n/locale";

// The example payments' title is filled in from t.pages.payment.exampleTitle.
const EXAMPLE: PaymentOverview = {
  cards: [
    { id: "a", brand: "visa", last4: "8942", exp: "09/28", holder: "Marco Nielsen" },
    { id: "b", brand: "mastercard", last4: "4417", exp: "03/27", holder: "Marco Nielsen" },
  ],
  payments: [
    { id: "1", title: "Mindforward Pro, månedligt", date: new Date("2026-11-01T09:23:00"), amount: 149, currency: "DKK", status: "betalt" },
    { id: "2", title: "Mindforward Pro, månedligt", date: new Date("2026-12-01T09:00:00"), amount: 149, currency: "DKK", status: "afventer" },
  ],
};

function BrandMark({ brand, dark }: { brand: string; dark: boolean }) {
  if (brand === "visa") return <span className={`text-[22px] font-black italic tracking-[-0.02em] ${dark ? "text-pf-white" : "text-[#1a1f71]"}`}>VISA</span>;
  if (brand === "mastercard") return <span aria-label="Mastercard" className="flex"><i className="size-7 rounded-full bg-[#eb001b]" /><i className="-ml-3 size-7 rounded-full bg-[#f79e1b] mix-blend-multiply" /></span>;
  if (brand === "amex") return <span className="rounded-[4px] bg-[#2e77bc] px-1.5 py-0.5 text-[11px] font-bold text-white">AMEX</span>;
  return <span className={`text-[13px] font-bold uppercase ${dark ? "text-pf-white" : "text-heading"}`}>{brand}</span>;
}

const STATUS = { betalt: "bg-[#d8f1e3] text-[#2f9b67]", afventer: "bg-[#fff1c2] text-[#a77d00]", fejlet: "bg-[#fbe1d6] text-[var(--coral)]" } as const;

export async function Betaling({ data, photo, manageHref = "/konto/abonnement", notice }: { data: PaymentOverview | null; photo?: string | null; manageHref?: string; notice?: "tilfoejet" | "fejl" | null }) {
  const pages = (await getT()).pages;
  const t = pages.payment;
  const tag = intlTag(await getLocale());
  const demo = !data || data.cards.length === 0;
  const d = demo ? { ...EXAMPLE, payments: EXAMPLE.payments.map((p) => ({ ...p, title: t.exampleTitle })) } : data;
  const kr = (n: number, c: string) => new Intl.NumberFormat(tag, { style: "currency", currency: c }).format(n);
  return (
    <section className="rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white px-5 py-4">
      <div className="flex h-7 items-center justify-between">
        <h2 className="flex items-center gap-2.5 text-[17px] font-bold"><CreditCardIcon size={22} />{t.title} {demo && <Demo />}</h2>
        <span className="flex items-center gap-1.5">
          {/* Tilføj kort (Marco 2026-12-11): Stripe's own card page saves it; we never see the card number. */}
          <form action={addCard}>
            <button type="submit" className="inline-flex h-8 items-center gap-1.5 rounded-[8px] border border-[#e6e6e9] bg-pf-white px-3 text-[13px] font-semibold text-heading transition hover:border-[#141416]/30">
              <PlusIcon size={13} weight="bold" />{t.addCard}
            </button>
          </form>
          <Link href={manageHref} aria-label={t.manage} className="grid size-8 place-items-center rounded-[4px] text-heading hover:bg-[var(--pf-f3eeeb)]"><DotsThreeVerticalIcon size={18} weight="bold" /></Link>
        </span>
      </div>
      {notice && (
        <p role="status" className="mt-3 rounded-[8px] bg-[#f4f4f6] px-3 py-2 text-[13px] text-heading/80">
          {notice === "tilfoejet" ? t.added : t.failed}
        </p>
      )}
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {d.cards.map((c, i) => {
          const dark = i === 0;
          return (
            <div key={c.id} className={`relative flex h-[190px] flex-col justify-between overflow-hidden rounded-[10px] p-5 ${dark ? "bg-[#0d0f14] text-pf-white" : "bg-[#e6f4fb] text-heading"}`}>
              <span aria-hidden className={`absolute -bottom-16 -right-10 size-56 rounded-full ${dark ? "bg-pf-white/[0.04]" : "bg-pf-white/50"}`} />
              <div className="relative flex items-start justify-between">
                <b className="font-mono text-[18px] tracking-[0.06em]">•••• {c.last4}</b>
                <BrandMark brand={c.brand} dark={dark} />
              </div>
              <div className="relative flex items-end justify-between">
                <span className="leading-tight"><span className={`block text-[11px] ${dark ? "text-pf-white/55" : "text-heading/55"}`}>{t.holder}</span><b className="text-[15px] font-semibold">{c.holder ?? "–"}</b></span>
                <span className="text-right leading-tight"><span className={`block text-[11px] ${dark ? "text-pf-white/55" : "text-heading/55"}`}>{t.expires}</span><b className="text-[15px] font-semibold">{c.exp}</b></span>
              </div>
              {i === 0 && <span className="absolute left-5 top-12 rounded-[4px] bg-pf-white/10 px-2 py-0.5 text-[10px] font-semibold">{t.defaultCard}</span>}
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <h3 className="text-[16px] font-bold">{t.payments}</h3>
        <Link href={manageHref} className="inline-flex items-center gap-0.5 text-[13px] font-semibold hover:underline">{pages.common.seeAll} <CaretRightIcon size={13} weight="bold" /></Link>
      </div>
      <ul className="mt-2 divide-y divide-[var(--pf-f3eeeb)] border-t border-[var(--pf-f3eeeb)]">
        {d.payments.map((p) => (
          <li key={p.id} className="flex items-center gap-3 py-3">
            {photo ? <Image src={photo} alt="" width={40} height={40} unoptimized={!photo.startsWith("/")} className="size-10 shrink-0 rounded-full object-cover" /> : <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[var(--pf-f3eeeb)] text-[15px] font-black text-heading">M</span>}
            <span className="min-w-0 flex-1 leading-tight"><b className="block truncate text-[14px] font-semibold">{p.title}</b><span className="text-[12px] text-pf-muted">{p.date.toLocaleDateString(tag, { day: "numeric", month: "short", year: "numeric" })}</span></span>
            <span className={`rounded-[4px] px-2.5 py-0.5 text-[11.5px] font-semibold ${STATUS[p.status]}`}>{t.status[p.status]}</span>
            <b className="w-24 text-right text-[14px] font-semibold">{kr(p.amount, p.currency)}</b>
          </li>
        ))}
      </ul>
      <Link href={manageHref} className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-heading hover:underline">{t.change} <ArrowRightIcon size={13} weight="bold" /></Link>
    </section>
  );
}
