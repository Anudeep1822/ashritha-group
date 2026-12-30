"use client";

import { VISIT_CHECKLIST } from "@/data/chit";
import { createLocalStore, useLocalStore } from "@/lib/local-store";

type Ticks = Record<string, boolean>;
const NO_TICKS: Ticks = {};

// Ticks are kept in this browser only.
const tickStore = createLocalStore<unknown>("ash-visit", NO_TICKS);

const asTicks = (saved: unknown): Ticks =>
  saved && typeof saved === "object" && !Array.isArray(saved) ? (saved as Ticks) : NO_TICKS;

/** "Before you visit a branch" checklist. */
export function VisitChecklist() {
  const [saved, save] = useLocalStore(tickStore);
  const ticks = asTicks(saved);

  return (
    <div className="card check">
      {VISIT_CHECKLIST.map((item, index) => (
        <label key={item}>
          <input
            type="checkbox"
            checked={ticks[index] === true}
            onChange={(event) => save({ ...asTicks(tickStore.getSnapshot()), [index]: event.target.checked })}
          />
          <span>{item}</span>
        </label>
      ))}
    </div>
  );
}
