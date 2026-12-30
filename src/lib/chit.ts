import { COMMISSION_PCT } from "@/data/chit";

export type ChitMonth = {
  month: number;
  /** Winning bid discount that month, as a percentage of the chit value. */
  discountPct: number;
  /** Dividend each member receives that month. */
  dividend: number;
  /** What each member pays that month: contribution less dividend. */
  net: number;
};

export type ChitPlan = {
  chitValue: number;
  months: ChitMonth[];
  /** Total paid over the whole term. */
  totalPaid: number;
  /** What you receive in the month you take the pot. */
  prize: number;
};

/**
 * Illustration of a chit, the same sums the planner explains on the page:
 * - chit value = contribution x months (one member per month)
 * - the foreman's commission is 5% of the chit value
 * - the bid discount falls evenly from the opening figure to 5% in the last month
 * - the discount, less commission, is shared equally as a dividend
 *
 * Real auctions vary. This is not a promise of any payout.
 */
export function planChit(monthly: number, members: number, openingDiscountPct: number, takeMonth: number): ChitPlan {
  const chitValue = monthly * members;
  const months: ChitMonth[] = [];
  let totalPaid = 0;

  for (let month = 1; month <= members; month++) {
    const discountPct =
      members > 1
        ? openingDiscountPct - ((openingDiscountPct - COMMISSION_PCT) * (month - 1)) / (members - 1)
        : openingDiscountPct;
    const dividend = (chitValue * (discountPct - COMMISSION_PCT)) / 100 / members;
    const net = monthly - dividend;
    totalPaid += net;
    months.push({ month, discountPct, dividend, net });
  }

  const taken = months[Math.min(Math.max(takeMonth, 1), members) - 1];
  return { chitValue, months, totalPaid, prize: chitValue * (1 - taken.discountPct / 100) };
}
