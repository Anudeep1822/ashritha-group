"use client";

import { useId } from "react";
import { PLANNER } from "@/data/chit";
import { planChit } from "@/lib/chit";
import { inr } from "@/lib/format";
import { usePlanner } from "./PlannerProvider";

/* Chart box, in SVG units. */
const WIDTH = 640;
const HEIGHT = 220;
const LEFT = 58;
const RIGHT = 8;
const TOP = 14;
const BOTTOM = 26;
const PLOT_WIDTH = WIDTH - LEFT - RIGHT;
const PLOT_HEIGHT = HEIGHT - TOP - BOTTOM;

/** Chit planner: four sliders, three headline figures, a plain-language verdict and a bar chart. */
export function Planner() {
  const planner = usePlanner();
  const { monthly, members, discountPct, takeMonth } = planner;
  const ids = { monthly: useId(), members: useId(), discount: useId(), month: useId() };

  const plan = planChit(monthly, members, discountPct, takeMonth);
  const difference = plan.prize - plan.totalPaid;

  // The chart's floor sits a little under the smallest instalment, on a round thousand.
  const smallest = Math.min(...plan.months.map((row) => row.net));
  const floor = Math.floor(Math.min(smallest, monthly * 0.8) / 1000) * 1000;
  const y = (value: number) => TOP + PLOT_HEIGHT - ((value - floor) / (monthly - floor || 1)) * PLOT_HEIGHT;
  const barWidth = PLOT_WIDTH / members;

  return (
    <div className="plan">
      <div className="card">
        <div className="field">
          <label htmlFor={ids.monthly}>
            Monthly contribution <b className="num">{inr(monthly)}</b>
          </label>
          <input
            type="range"
            id={ids.monthly}
            min={PLANNER.monthly.min}
            max={PLANNER.monthly.max}
            step={PLANNER.monthly.step}
            value={monthly}
            onChange={(event) => planner.setMonthly(Number(event.target.value))}
          />
        </div>
        <div className="field">
          <label htmlFor={ids.members}>
            Members and months{" "}
            <b className="num">
              {members} members, {members} months
            </b>
          </label>
          <input
            type="range"
            id={ids.members}
            min={PLANNER.members.min}
            max={PLANNER.members.max}
            step={PLANNER.members.step}
            value={members}
            onChange={(event) => planner.setMembers(Number(event.target.value))}
          />
        </div>
        <div className="field">
          <label htmlFor={ids.discount}>
            Opening bid discount <b className="num">{discountPct}%</b>
          </label>
          <input
            type="range"
            id={ids.discount}
            min={PLANNER.discountPct.min}
            max={PLANNER.discountPct.max}
            step={PLANNER.discountPct.step}
            value={discountPct}
            onChange={(event) => planner.setDiscountPct(Number(event.target.value))}
          />
        </div>
        <div className="field">
          <label htmlFor={ids.month}>
            Month you take the pot{" "}
            <b className="num">
              Month {takeMonth} of {members}
            </b>
          </label>
          <input
            type="range"
            id={ids.month}
            min={1}
            max={members}
            step={1}
            value={takeMonth}
            onChange={(event) => planner.setTakeMonth(Number(event.target.value))}
          />
        </div>
        <p className="fine">
          How this is worked out: chit value = contribution × months. The foreman&apos;s commission is taken as 5% of
          the chit value. The bid discount is assumed to fall evenly from the opening figure to 5% in the last month.
          Real auctions vary, and your agreement sets the actual terms.
        </p>
      </div>

      <div className="card">
        <div className="kpis">
          <div>
            <small>Chit value</small>
            <b className="num">{inr(plan.chitValue)}</b>
          </div>
          <div>
            <small>You receive in month {takeMonth}</small>
            <b className="num">{inr(plan.prize)}</b>
          </div>
          <div>
            <small>You pay over the term</small>
            <b className="num">{inr(plan.totalPaid)}</b>
          </div>
        </div>

        <p className="verdict">
          {difference >= 0 ? (
            <>
              Taking the pot in month {takeMonth}, you receive <b>{inr(difference)}</b> more than you pay in. Waiting
              works like saving: the dividends lower your instalments.
            </>
          ) : (
            <>
              Taking the pot in month {takeMonth}, you receive <b>{inr(-difference)}</b> less than you pay in. That is
              the cost of getting the money early, much like interest on a loan.
            </>
          )}
        </p>

        <svg
          className="chart"
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          role="img"
          aria-label="What you pay each month after dividend"
        >
          <line x1={LEFT} x2={WIDTH - RIGHT} y1={y(monthly)} y2={y(monthly)} stroke="#c5c9bf" strokeDasharray="4 4" />
          <line x1={LEFT} x2={WIDTH - RIGHT} y1={y(floor)} y2={y(floor)} stroke="rgba(255,255,255,.25)" />
          <text x={LEFT - 6} y={y(monthly) + 4} textAnchor="end" fill="#c5c9bf" fontSize={11}>
            {inr(monthly)}
          </text>
          <text x={LEFT - 6} y={y(floor) + 4} textAnchor="end" fill="#c5c9bf" fontSize={11}>
            {inr(floor)}
          </text>
          {plan.months.map((row) => {
            const height = Math.max(2, y(floor) - y(row.net));
            return (
              <rect
                key={row.month}
                x={LEFT + (row.month - 1) * barWidth + 1}
                y={y(floor) - height}
                width={Math.max(2, barWidth - 2)}
                height={height}
                rx={2}
                fill={row.month === takeMonth ? "#e2bd6e" : "#8fa3c8"}
              >
                <title>{`Month ${row.month}: pay ${inr(row.net)} after ${inr(row.dividend)} dividend`}</title>
              </rect>
            );
          })}
          <text x={LEFT} y={HEIGHT - 8} fill="#c5c9bf" fontSize={11}>
            Month 1
          </text>
          <text x={WIDTH - RIGHT} y={HEIGHT - 8} textAnchor="end" fill="#c5c9bf" fontSize={11}>
            {`Month ${members}`}
          </text>
        </svg>

        <div className="legend">
          <span>
            <i style={{ background: "#8fa3c8" }} />
            Net instalment each month
          </span>
          <span>
            <i style={{ background: "var(--gold)" }} />
            The month you take the pot
          </span>
          <span>Dashed line: full contribution</span>
        </div>
      </div>
    </div>
  );
}
