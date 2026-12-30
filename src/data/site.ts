/** The three ways the site can be shown. */
export type Mode = "split" | "market" | "chit";

/** URL of each mode. */
export const MODE_PATH: Record<Mode, string> = {
  split: "/",
  market: "/supermarket",
  chit: "/chit-funds",
};

/** Brand name and small line under it in the header, per mode. */
export const BRAND: Record<Mode, readonly [name: string, line: string]> = {
  split: ["ASHRITHA GROUP", "Supermarket & Chit Funds"],
  market: ["ASHRITHA SUPERMARKET", "Part of Ashritha Group"],
  chit: ["ASHRITHA CHIT FUNDS", "Part of Ashritha Group"],
};

/*
 * Opening hours, in minutes after midnight, India time.
 * These drive the "Open now" labels, the dock and the store-day highlight.
 */
export const STORE_HOURS = { open: 7 * 60, close: 22 * 60 }; // 7:00 AM to 10:00 PM, every day
export const BRANCH_HOURS = { open: 10 * 60, close: 18 * 60 }; // 10:00 AM to 6:00 PM, Monday to Saturday

/** Sample auction time used by the countdown: every working day at 11:30 AM. */
export const SAMPLE_AUCTION = { minute: 11 * 60 + 30, timeLabel: "11:30 AM", group: "AG-250" };

export const isStoreOpen = (minutes: number) =>
  minutes >= STORE_HOURS.open && minutes < STORE_HOURS.close;

/** day: 0 is Sunday. */
export const isBranchOpen = (day: number, minutes: number) =>
  day !== 0 && minutes >= BRANCH_HOURS.open && minutes < BRANCH_HOURS.close;
