/**
 * Whole number with Indian digit grouping: 1250000 -> "12,50,000".
 * Written by hand, not with toLocaleString, so the server and every browser print the same text.
 */
export function groupIndian(value: number): string {
  const rounded = Math.round(value);
  const digits = String(Math.abs(rounded));
  const lastThree = digits.slice(-3);
  const rest = digits.slice(0, -3);
  const grouped = rest ? `${rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",")},${lastThree}` : lastThree;
  return rounded < 0 ? `-${grouped}` : grouped;
}

/** Rupees, rounded to the nearest rupee: 18450 -> "₹18,450". */
export const inr = (value: number) => `₹${groupIndian(value)}`;

/** "07", "30": two digits for clock times. */
export const twoDigits = (value: number) => String(value).padStart(2, "0");
