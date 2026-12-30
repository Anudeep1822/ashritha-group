"use client";

import { useId, useState } from "react";
import { groupIndian, inr } from "@/lib/format";

/* Sample rules of the proposed programme. */
const POINTS_PER_100_RUPEES = 1;
const MEMBER_BONUS = 0.05;

/** "The Ashritha loop": estimate a year of shopping points, with the bonus for chit members. */
export function LoyaltyLoop() {
  const spendId = useId();
  const memberId = useId();
  const [spend, setSpend] = useState(12000);
  const [member, setMember] = useState(true);

  const base = (spend / 100) * POINTS_PER_100_RUPEES * 12;
  const bonus = groupIndian(base * MEMBER_BONUS);
  const points = Math.round(base * (member ? 1 + MEMBER_BONUS : 1));

  return (
    <section className="loop" id="loop">
      <div className="wrap">
        <p className="eyebrow">
          The Ashritha loop <span className="sample">proposed programme, sample rules</span>
        </p>
        <h2>One account. Save on one side, earn on the other.</h2>

        <div className="two">
          <div className="card">
            <div className="field">
              <label htmlFor={spendId}>
                Monthly grocery spend <b className="num">{inr(spend)}</b>
              </label>
              <input
                type="range"
                id={spendId}
                min={2000}
                max={40000}
                step={1000}
                value={spend}
                onChange={(event) => setSpend(Number(event.target.value))}
              />
            </div>
            <div className="field">
              <label htmlFor={memberId}>Are you a chit member?</label>
              <select id={memberId} value={member ? "1" : "0"} onChange={(event) => setMember(event.target.value === "1")}>
                <option value="1">Yes, I hold a chit</option>
                <option value="0">No, shopping only</option>
              </select>
            </div>
            <p className="fine">
              Sample rules: 1 point for every ₹100 spent at the supermarket, and chit members earn 5% more points. 1
              point is taken as ₹1 off a later bill.
            </p>
          </div>

          <div className="card">
            <p className="mute">Points in a year</p>
            <div className="big num">{groupIndian(points)} pts</div>
            <p className="mute big-note">
              {member
                ? `That includes ${bonus} bonus points for being a chit member, worth about ${inr(points)} off your bills.`
                : `Worth about ${inr(points)} off your bills. A chit member would earn ${bonus} more.`}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
