"use client";

import { useEffect, useState } from "react";
import { HUB_STEPS } from "@/data/chit";
import { inr } from "@/lib/format";
import { prefersReducedMotion } from "@/lib/motion";
import { usePlanner } from "./PlannerProvider";

/* Six buttons on a circle, the first at one o'clock. Rounded so every browser places them identically. */
const POSITIONS = HUB_STEPS.map((_, index) => {
  const angle = (index / HUB_STEPS.length) * 2 * Math.PI + Math.PI / 6;
  return {
    left: `${(50 + 36.5 * Math.sin(angle)).toFixed(3)}%`,
    top: `${(50 - 36.5 * Math.cos(angle)).toFixed(3)}%`,
  };
});

/* The little coin stacks under the wheel: stack k holds k + 1 coins. */
const COINS = HUB_STEPS.flatMap((_, stack) => Array.from({ length: stack + 1 }, (_, coin) => ({ stack, coin })));

/**
 * "How a chit fund works" wheel in the hero. It walks through the six steps by itself
 * until the visitor picks one, and its captions use the numbers set in the calculator.
 */
export function HubWheel() {
  const { monthly, members } = usePlanner();
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || prefersReducedMotion()) return;
    const timer = setInterval(() => setActive((step) => (step + 1) % HUB_STEPS.length), 2600);
    return () => clearInterval(timer);
  }, [auto]);

  const pot = inr(monthly * members);
  const captions = [
    `${members} people join one group and agree the same terms.`,
    `Each member pays ${inr(monthly)} every month, making a pot of ${pot}.`,
    "Members who need the money bid by offering a discount on the pot.",
    "The highest discount wins. With no bids, a lucky draw picks the member.",
    "The discount, less the foreman's commission, is shared among all members as a dividend.",
    `This repeats for ${members} months, until every member has had a turn.`,
  ];

  return (
    <figure className="wheel">
      <div className="hub">
        <div className="hub-c">
          <small>How a</small>
          <b>chit fund</b>
          <small>works</small>
          <span className="num">{pot}</span>
        </div>
        {HUB_STEPS.map((label, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={index === active}
            style={POSITIONS[index]}
            onClick={() => {
              setActive(index);
              setAuto(false);
            }}
          >
            <i>0{index + 1}</i>
            {label}
          </button>
        ))}
      </div>

      <svg className="stacks" viewBox="0 0 300 62" aria-hidden="true">
        {COINS.map(({ stack, coin }) => (
          <rect
            key={`${stack}-${coin}`}
            x={28 + stack * 43}
            y={52 - coin * 9}
            width={30}
            height={7}
            rx={3.5}
            fill={stack <= active ? "#e2bd6e" : "none"}
            stroke="#e2bd6e"
            strokeOpacity={stack <= active ? 1 : 0.45}
          />
        ))}
      </svg>

      {/* Only announced to screen readers once the visitor is choosing steps, not while it plays by itself. */}
      <figcaption aria-live={auto ? "off" : "polite"}>{captions[active]}</figcaption>
    </figure>
  );
}
