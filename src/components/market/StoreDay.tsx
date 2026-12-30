"use client";

import { currentDayMoment, STORE_DAY } from "@/data/supermarket";
import { useIstClock } from "@/lib/ist-clock";

/** Six cards for the store day. The one happening now, by the clock in India, is highlighted. */
export function StoreDay() {
  const now = useIstClock();
  const current = now ? currentDayMoment(now.minutes) : -1;

  return (
    <div className="day">
      {STORE_DAY.map((moment, index) => (
        <div className={index === current ? "card now" : "card"} key={moment.time}>
          <time>{moment.time}</time>
          <b>{moment.title}</b>
          <p>{moment.text}</p>
        </div>
      ))}
    </div>
  );
}
