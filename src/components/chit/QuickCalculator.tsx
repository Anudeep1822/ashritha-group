"use client";

import { useId } from "react";
import { PLANNER } from "@/data/chit";
import { inr } from "@/lib/format";
import { nextSampleAuction, useIstClock } from "@/lib/ist-clock";
import { usePlanner } from "./PlannerProvider";

/** The small calculator card in the chit funds hero. It shares its numbers with the full planner. */
export function QuickCalculator() {
  const { monthly, members, setMonthly, setMembers } = usePlanner();
  const now = useIstClock();
  const monthlyId = useId();
  const membersId = useId();

  return (
    <div className="card">
      <h3>Interactive chit calculator</h3>

      <div className="row">
        <label htmlFor={monthlyId}>Monthly contribution</label>
        <b className="num">{inr(monthly)}</b>
      </div>
      <input
        type="range"
        id={monthlyId}
        min={PLANNER.monthly.min}
        max={PLANNER.monthly.max}
        step={PLANNER.monthly.step}
        value={monthly}
        onChange={(event) => setMonthly(Number(event.target.value))}
      />

      <div className="row">
        <label htmlFor={membersId}>Tenure</label>
        <b className="num">{members} months</b>
      </div>
      <input
        type="range"
        id={membersId}
        min={PLANNER.members.min}
        max={PLANNER.members.max}
        step={PLANNER.members.step}
        value={members}
        onChange={(event) => setMembers(Number(event.target.value))}
      />

      <div className="row totals">
        <span>
          Total chit value
          <br />
          <b className="num">{inr(monthly * members)}</b>
        </span>
        <span className="right">
          Next live auction <span className="sample">sample</span>
          <br />
          <b>{now ? nextSampleAuction(now).label : "\u00a0"}</b>
        </span>
      </div>

      <a className="btn wide" href="#planner">
        Calculate dividends →
      </a>
    </div>
  );
}
