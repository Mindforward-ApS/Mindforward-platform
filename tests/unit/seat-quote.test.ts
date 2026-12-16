import { describe, expect, it } from "vitest";
import { decideSeatChange, periodNetOre, seatQuote } from "@/lib/billing/seat-quote";

// Indstillinger › Abonnement: licence changes (docs/07 § 4.3, Marco 2026-12-16).

describe("decideSeatChange", () => {
  it("never allows fewer than 5 licences", () => {
    expect(decideSeatChange({ seats: 4, current: 6, used: 2 })).toBe("MIN_SEATS");
    expect(decideSeatChange({ seats: 5, current: 6, used: 2 })).toBeNull();
  });

  it("never allows fewer licences than people in the company (members + open invitations)", () => {
    expect(decideSeatChange({ seats: 7, current: 10, used: 8 })).toBe("BELOW_USED");
    expect(decideSeatChange({ seats: 8, current: 10, used: 8 })).toBeNull();
  });

  it("sends more than the online maximum to sales, and rejects no-ops and fractions", () => {
    expect(decideSeatChange({ seats: 26, current: 10, used: 1 })).toBe("CONTACT_SALES");
    expect(decideSeatChange({ seats: 10, current: 10, used: 1 })).toBe("UNCHANGED");
    expect(decideSeatChange({ seats: 7.5, current: 10, used: 1 })).toBe("INVALID");
  });
});

describe("seatQuote", () => {
  const unit = 8900; // 89 kr per licence per month, excl. VAT
  const periodStart = new Date("2026-12-01T00:00:00Z");
  const periodEnd = new Date("2027-01-01T00:00:00Z");

  it("uses the volume tier price for every licence", () => {
    expect(periodNetOre(unit, 5)).toBe(5 * 8900);
    expect(periodNetOre(unit, 10)).toBe(10 * 8010); // 10 % from 10 licences
  });

  it("up: charges the difference for the rest of the period on the next invoice, with 25 % VAT", () => {
    const halfway = new Date("2026-12-16T12:00:00Z");
    const q = seatQuote({ unitAmountOre: unit, current: 5, next: 7, periodStart, periodEnd, now: halfway });
    expect(q.direction).toBe("up");
    expect(q.periodNetOre).toBe(7 * 8900);
    expect(q.periodGrossOre).toBe(Math.round(7 * 8900 * 1.25));
    expect(q.deltaNetOre).toBe(2 * 8900);
    expect(q.prorationNetOre).toBe(Math.round(2 * 8900 * 0.5));
    expect(q.prorationGrossOre).toBe(q.prorationNetOre + Math.round(q.prorationNetOre * 0.25));
  });

  it("down: no credit now; the lower price applies from the next period", () => {
    const q = seatQuote({ unitAmountOre: unit, current: 8, next: 6, periodStart, periodEnd, now: new Date("2026-12-10T00:00:00Z") });
    expect(q.direction).toBe("down");
    expect(q.prorationNetOre).toBe(0);
    expect(q.deltaNetOre).toBe(-2 * 8900);
  });
});

describe("yearly company plan (Marco 2026-12-16)", () => {
  it("costs 10 months: 2 months free, also with the volume discount", () => {
    for (const seats of [5, 12, 25]) {
      expect(periodNetOre(8900, seats) * 12 - periodNetOre(89000, seats)).toBe(periodNetOre(8900, seats) * 2);
    }
  });
});
