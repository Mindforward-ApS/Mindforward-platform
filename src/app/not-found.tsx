import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Siden findes ikke" };

// The app-wide 404 in the platform look: grey page, one white card, one black button.
export default function NotFound() {
  return (
    <main className="grid flex-1 place-items-center bg-[#f4f4f6] px-4 py-16">
      <section className="w-full max-w-[420px] rounded-[10px] bg-white px-8 py-10 text-center shadow-[0_1px_2px_rgba(20,20,22,.06)]">
        <h1 className="text-[22px] font-bold tracking-[-0.01em] text-heading">Siden findes ikke</h1>
        <p className="mt-2 text-[14.5px] leading-relaxed text-heading/65">Linket er måske gammelt, eller siden er flyttet.</p>
        <Link href="/hjem" className="mt-6 inline-flex h-10 items-center rounded-[8px] bg-[var(--pf-201613)] px-5 text-[14px] font-semibold text-white transition hover:bg-[#141416]">
          Til forsiden
        </Link>
      </section>
    </main>
  );
}
