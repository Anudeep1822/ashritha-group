"use client";

import { useRef, type KeyboardEvent, type MouseEvent } from "react";
import { COMMISSION_PCT, SCHEMES, type Scheme } from "@/data/chit";
import { inr } from "@/lib/format";
import { scrollBehavior } from "@/lib/motion";
import { usePlanner } from "./PlannerProvider";

const CARD_STEP = 304; // one card (290px) plus the gap (14px)

/** Sample schemes in a sideways rail. "Load in planner" sends a scheme's numbers to the planner. */
export function SchemesRail() {
  const { loadScheme } = usePlanner();
  const rail = useRef<HTMLDivElement>(null);

  const slide = (direction: 1 | -1) =>
    rail.current?.scrollBy({ left: direction * CARD_STEP, behavior: scrollBehavior() });

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    slide(event.key === "ArrowRight" ? 1 : -1);
  }

  function load(scheme: Scheme, event: MouseEvent<HTMLButtonElement>) {
    loadScheme(scheme.monthly, scheme.members);
    // The planner on this page (other pages may be kept in the document, hidden).
    event.currentTarget
      .closest(".site")
      ?.querySelector('[id="planner"]')
      ?.scrollIntoView({ behavior: scrollBehavior() });
  }

  return (
    <>
      <div className="rail-head">
        <div>
          <h3>
            Schemes to compare <span className="sample">sample schemes</span>
          </h3>
          <p className="mute">Slide through and load any one into the planner.</p>
        </div>
        <div>
          <button type="button" aria-label="Previous schemes" onClick={() => slide(-1)}>
            ←
          </button>{" "}
          <button type="button" aria-label="Next schemes" onClick={() => slide(1)}>
            →
          </button>
        </div>
      </div>

      <div className="rail" ref={rail} tabIndex={0} role="group" aria-label="Chit schemes" onKeyDown={onKeyDown}>
        {SCHEMES.map((scheme) => (
          <div className="card" key={scheme.name}>
            <p className="eyebrow">{scheme.name}</p>
            <h4 className="num">{inr(scheme.monthly * scheme.members)}</h4>
            <p className="purpose">{scheme.purpose}</p>
            <dl>
              <dt>Monthly contribution</dt>
              <dd className="num">{inr(scheme.monthly)}</dd>
              <dt>Members and months</dt>
              <dd className="num">{scheme.members}</dd>
              <dt>Foreman&apos;s commission</dt>
              <dd>{COMMISSION_PCT}%</dd>
            </dl>
            <button className="btn ghost" type="button" onClick={(event) => load(scheme, event)}>
              Load in planner
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
