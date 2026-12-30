"use client";

import { useRouter } from "next/navigation";
import { isBranchOpen, isStoreOpen, MODE_PATH, type Mode } from "@/data/site";
import { useIstClock } from "@/lib/ist-clock";

/**
 * The floating switcher at the bottom of every page.
 * Press a business to open it on its own; press it again to go back to both.
 */
export function Dock({ mode }: { mode: Mode }) {
  const router = useRouter();
  const now = useIstClock();

  const toggle = (target: Mode) => router.push(MODE_PATH[mode === target ? "split" : target]);

  const storeOpen = now ? isStoreOpen(now.minutes) : null;
  const branchOpen = now ? isBranchOpen(now.day, now.minutes) : null;

  return (
    <div className="dock" role="group" aria-label="Switch business">
      <button type="button" aria-pressed={mode === "market"} onClick={() => toggle("market")}>
        Ashritha Supermarket
        <Status on={storeOpen} onText="Open" />
      </button>
      <button type="button" aria-pressed={mode === "chit"} onClick={() => toggle("chit")}>
        Ashritha Chit Funds
        <Status on={branchOpen} onText="Active" />
      </button>
    </div>
  );
}

/** " · Open" or " · Closed". Empty until the clock is known. */
function Status({ on, onText }: { on: boolean | null; onText: string }) {
  if (on === null) return <small />;
  return <small className={on ? "on" : "off"}>{` · ${on ? onText : "Closed"}`}</small>;
}
