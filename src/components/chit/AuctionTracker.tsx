"use client";

import { AUCTION_RESULTS, dividendPerMember } from "@/data/chit";
import { SAMPLE_AUCTION } from "@/data/site";
import { inr, twoDigits } from "@/lib/format";
import { nextSampleAuction, useIstClock } from "@/lib/ist-clock";

/** Countdown to the next (sample) auction and a table of recent (sample) results. */
export function AuctionTracker() {
  const now = useIstClock();
  const next = now ? nextSampleAuction(now) : null;

  return (
    <div className="two">
      <div className="card">
        <p className="eyebrow">Next live auction</p>
        <div className="count num">
          {next ? `${Math.floor(next.minutesAway / 60)} h ${twoDigits(next.minutesAway % 60)} min` : "\u00a0"}
        </div>
        <p className="note">
          {next ? `${next.label} · Group ${SAMPLE_AUCTION.group} · open to members` : "\u00a0"}
        </p>
      </div>

      <div className="card tbl">
        <table>
          <thead>
            <tr>
              <th>Group</th>
              <th>Month</th>
              <th>Winning discount</th>
              <th>Dividend per member</th>
            </tr>
          </thead>
          <tbody>
            {AUCTION_RESULTS.map((result) => (
              <tr key={result.group}>
                <td>{result.group}</td>
                <td className="num">{result.month}</td>
                <td className="num">{result.discountPct}%</td>
                <td className="num">{inr(dividendPerMember(result))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
