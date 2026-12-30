"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { EXAMPLE } from "@/data/chit";
import { inr } from "@/lib/format";
import { scrollBehavior } from "@/lib/motion";

const STEPS = 6;
const GAP = 14; // space between cards, the same as the CSS gap on .deck

/**
 * "How a chit works, step by step": six cards you slide through, following one example
 * group of 20 people paying ₹5,000 a month. Step 5 has a slider for the winning bid.
 */
export function StepDeck() {
  const rangeId = useId();
  const bidId = useId();
  const deck = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const stepNow = useRef(1);

  const [step, setStep] = useState(1);
  const [rangeValue, setRangeValue] = useState(1);
  const [bid, setBid] = useState(EXAMPLE.bid.start);

  const cardWidth = () => (deck.current?.clientWidth ?? 0) + GAP;
  const currentStep = () => (deck.current ? Math.round(deck.current.scrollLeft / cardWidth()) + 1 : 1);

  function goTo(target: number) {
    const clamped = Math.min(STEPS, Math.max(1, target));
    deck.current?.scrollTo({ left: (clamped - 1) * cardWidth(), behavior: scrollBehavior() });
  }

  function onScroll() {
    const current = currentStep();
    stepNow.current = current;
    setStep(current);
    // While the visitor is dragging the step slider, leave it under their thumb.
    if (document.activeElement !== range.current) setRangeValue(current);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    // Arrow keys on the bid slider must move that slider, not the deck.
    if ((event.target as Element).closest("input, select, textarea")) return;
    event.preventDefault();
    goTo(currentStep() + (event.key === "ArrowRight" ? 1 : -1));
  }

  // Coming back to this page, put the deck back on the step it was showing.
  useEffect(() => {
    const element = deck.current;
    if (element) element.scrollLeft = (stepNow.current - 1) * (element.clientWidth + GAP);
  }, []);

  const discount = EXAMPLE.chitValue - bid;
  const shared = Math.max(0, discount - EXAMPLE.commission);
  const dividend = shared / EXAMPLE.members;

  return (
    <>
      <div className="rail-head">
        <div>
          <h3>How a chit works, step by step</h3>
          <p className="mute">
            One example group, followed from the first payment to the last. Slide through the six steps.
          </p>
        </div>
        <div className="deck-ctl">
          <button type="button" aria-label="Previous step" onClick={() => goTo(currentStep() - 1)}>
            ←
          </button>
          <label htmlFor={rangeId} className="num">
            Step {step} of {STEPS}
          </label>
          <input
            ref={range}
            type="range"
            id={rangeId}
            min={1}
            max={STEPS}
            value={rangeValue}
            aria-label="Go to step"
            onChange={(event) => {
              const target = Number(event.target.value);
              setRangeValue(target);
              goTo(target);
            }}
          />
          <button type="button" aria-label="Next step" onClick={() => goTo(currentStep() + 1)}>
            →
          </button>
        </div>
      </div>

      <div
        className="deck"
        ref={deck}
        tabIndex={0}
        role="group"
        aria-label="Chit fund example in six steps"
        onScroll={onScroll}
        onKeyDown={onKeyDown}
      >
        <div className="card">
          <div>
            <p className="eyebrow">Step 1 · The idea</p>
            <h4>Savings, borrowing and a group, in one plan.</h4>
            <p>
              A chit fund is a group savings and borrowing system used across India. A fixed group of people each pay a
              fixed amount every month. Each month, one member receives the collected money, chosen by auction or by
              lottery.
            </p>
          </div>
          <div className="trio">
            <span>Monthly savings</span>
            <b>+</b>
            <span>Borrowing</span>
            <b>+</b>
            <span>Group participation</span>
          </div>
        </div>

        <div className="card">
          <div>
            <p className="eyebrow">Step 2 · The group</p>
            <h4>Twenty people from one community join.</h4>
            <p>
              Everyone agrees the same terms before the first month. Over the 20 months, the whole group pays in
              ₹20,00,000 between them.
            </p>
          </div>
          <div>
            <div className="facts">
              <div>
                <b>20</b>
                <small>Members</small>
              </div>
              <div>
                <b>₹5,000</b>
                <small>Monthly contribution each</small>
              </div>
              <div>
                <b>₹1,00,000</b>
                <small>Monthly collection (the chit value)</small>
              </div>
              <div>
                <b>20 months</b>
                <small>Chit duration</small>
              </div>
            </div>
            <div className="dots" aria-hidden="true">
              {Array.from({ length: EXAMPLE.members }, (_, index) => (
                <i key={index} />
              ))}
            </div>
          </div>
        </div>

        <div className="card">
          <div>
            <p className="eyebrow">Step 3 · Every month</p>
            <h4>All 20 members pay ₹5,000.</h4>
            <p>
              The organiser, called the foreman, collects ₹1,00,000 from the group. That pot is what one member will
              take home this month.
            </p>
          </div>
          <div className="sum">
            <span>20 × ₹5,000</span>
            <b>₹1,00,000</b>
            <small>collected this month</small>
          </div>
        </div>

        <div className="card">
          <div>
            <p className="eyebrow">Step 4 · Method A, the auction</p>
            <h4>Whoever accepts the biggest discount wins.</h4>
            <p>
              Members who need money now bid by agreeing to take less than the full ₹1,00,000. Member B offers the
              highest discount, ₹25,000, so Member B wins this month.
            </p>
          </div>
          <div className="bids">
            <div>
              <span>Member A takes ₹80,000</span>
              <i style={{ width: "80%" }} />
              <small>Discount ₹20,000</small>
            </div>
            <div className="win">
              <span>Member B takes ₹75,000 · wins</span>
              <i style={{ width: "75%" }} />
              <small>Discount ₹25,000</small>
            </div>
            <div>
              <span>Member C takes ₹85,000</span>
              <i style={{ width: "85%" }} />
              <small>Discount ₹15,000</small>
            </div>
          </div>
        </div>

        <div className="card">
          <div>
            <p className="eyebrow">Step 5 · Where the discount goes</p>
            <h4>It comes back to every member.</h4>
            <p>
              The discount, less the foreman&apos;s commission, is shared equally as a dividend. Move the slider to
              change the winning bid and see what each member pays that month.
            </p>
            <p className="fine">Commission taken as 5% of the chit value, ₹5,000.</p>
          </div>
          <div>
            <div className="field">
              <label htmlFor={bidId}>
                Winner agrees to take <b className="num">{inr(bid)}</b>
              </label>
              <input
                type="range"
                id={bidId}
                min={EXAMPLE.bid.min}
                max={EXAMPLE.bid.max}
                step={EXAMPLE.bid.step}
                value={bid}
                onChange={(event) => setBid(Number(event.target.value))}
              />
            </div>
            <div className="facts">
              <div>
                <b className="num">{inr(discount)}</b>
                <small>Discount</small>
              </div>
              <div>
                <b className="num">{inr(shared)}</b>
                <small>Shared after commission</small>
              </div>
              <div>
                <b className="num">{inr(dividend)}</b>
                <small>Dividend per member</small>
              </div>
              <div>
                <b className="num">{inr(EXAMPLE.monthly - dividend)}</b>
                <small>Each member pays this month</small>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div>
            <p className="eyebrow">Step 6 · Method B and the finish</p>
            <h4>No bids? A lottery decides. Everyone gets one turn.</h4>
            <p>
              When nobody wants the money that month, a name is drawn from the members who have not yet received it.
              Every member takes the pot once, and every member keeps paying until month 20, including those who have
              already had their turn.
            </p>
          </div>
          <div className="sum">
            <span>Need money early?</span>
            <b>Bid</b>
            <small>You get it sooner, for less.</small>
            <span className="gap">Happy to wait?</span>
            <b>Save</b>
            <small>Dividends lower what you pay.</small>
          </div>
        </div>
      </div>
    </>
  );
}
