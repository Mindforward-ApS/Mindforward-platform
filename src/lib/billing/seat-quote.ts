import { b2bDiscountPct, billingRules } from "@/lib/config/plans";

// Pure price maths for changing the number of company licences (Indstillinger › Abonnement). Shared by the server
// (validation) and the stepper in the browser (live price). All amounts in øre, excl. VAT unless named gross.

export type SeatChangeError = "MIN_SEATS" | "BELOW_USED" | "CONTACT_SALES" | "UNCHANGED" | "INVALID";

/** The rules for a new licence count: whole number, at least 5, at most the online maximum, never below seats in use. */
export function decideSeatChange(args: { seats: number; current: number; used: number; min?: number; max?: number }): SeatChangeError | null {
  const min = Math.max(args.min ?? billingRules.b2bMinSeats, billingRules.b2bMinSeats);
  const max = args.max ?? billingRules.b2bMaxSeats;
  if (!Number.isInteger(args.seats)) return "INVALID";
  if (args.seats < min) return "MIN_SEATS";
  if (args.seats > max) return "CONTACT_SALES";
  if (args.seats < args.used) return "BELOW_USED";
  if (args.seats === args.current) return "UNCHANGED";
  return null;
}

/** Net price for a number of licences for one period: every licence gets the volume tier's price. */
export function periodNetOre(unitAmountOre: number, seats: number): number {
  return Math.round((unitAmountOre * (100 - b2bDiscountPct(seats))) / 100) * seats;
}

export interface SeatQuote {
  direction: "up" | "down" | "same";
  /** Price per licence after the change (tier price), net. */
  perSeatNetOre: number;
  /** The full period price after the change, net / incl. VAT. */
  periodNetOre: number;
  periodGrossOre: number;
  /** Change of the period price (positive = more expensive), net. */
  deltaNetOre: number;
  /** Up only: the extra licences for the rest of the running period, added to the next invoice (net / gross). */
  prorationNetOre: number;
  prorationGrossOre: number;
}

/**
 * What a change from `current` to `next` licences costs. Up: the difference for the rest of the period is charged on
 * the next invoice (Stripe proration). Down: no credit; the lower price applies from the next period.
 */
export function seatQuote(args: {
  unitAmountOre: number;
  current: number;
  next: number;
  periodStart?: Date | null;
  periodEnd?: Date | null;
  now?: Date;
  vatRate?: number;
}): SeatQuote {
  const rate = args.vatRate ?? billingRules.vatRate;
  const before = periodNetOre(args.unitAmountOre, args.current);
  const after = periodNetOre(args.unitAmountOre, args.next);
  const direction = args.next > args.current ? "up" : args.next < args.current ? "down" : "same";
  let fraction = 1;
  if (args.periodStart && args.periodEnd) {
    const total = args.periodEnd.getTime() - args.periodStart.getTime();
    const left = args.periodEnd.getTime() - (args.now ?? new Date()).getTime();
    fraction = total > 0 ? Math.min(1, Math.max(0, left / total)) : 0;
  }
  const prorationNetOre = direction === "up" ? Math.round((after - before) * fraction) : 0;
  return {
    direction,
    perSeatNetOre: args.next > 0 ? Math.round(after / args.next) : 0,
    periodNetOre: after,
    periodGrossOre: after + Math.round(after * rate),
    deltaNetOre: after - before,
    prorationNetOre,
    prorationGrossOre: prorationNetOre + Math.round(prorationNetOre * rate),
  };
}
