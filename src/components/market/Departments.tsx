"use client";

import { DEFAULT_DEPARTMENT, DEPARTMENTS } from "@/data/supermarket";
import { createLocalStore, useLocalStore } from "@/lib/local-store";

// Remembers the last department the visitor looked at.
const departmentStore = createLocalStore<unknown>("ash-dept", DEFAULT_DEPARTMENT);

/** Department tabs with what is on each department's shelves. */
export function Departments() {
  const [saved, save] = useLocalStore(departmentStore);
  const active = DEPARTMENTS.find((department) => department.name === saved) ?? DEPARTMENTS[0];

  return (
    <>
      <div className="tabs" role="tablist" aria-label="Departments">
        {DEPARTMENTS.map((department) => (
          <button
            key={department.name}
            type="button"
            role="tab"
            aria-selected={department === active}
            onClick={() => save(department.name)}
          >
            {department.name}
          </button>
        ))}
      </div>
      <div className="card">
        <div className="dept">
          {active.shelves.map(([item, note]) => (
            <div key={item}>
              <b>{item}</b>
              <small>{note}</small>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
