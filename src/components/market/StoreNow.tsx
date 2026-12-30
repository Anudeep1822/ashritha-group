"use client";

import { isStoreOpen } from "@/data/site";
import { twoDigits } from "@/lib/format";
import { useIstClock } from "@/lib/ist-clock";

/** "Store is open now · 14:05 IST" in the hero. */
export function StoreNow() {
  const now = useIstClock();
  return (
    <p className="num">
      {now
        ? `Store is ${isStoreOpen(now.minutes) ? "open now" : "closed now"} · ${twoDigits(now.hour)}:${twoDigits(now.minute)} IST`
        : "\u00a0"}
    </p>
  );
}
