"use client";

import {
  BRANCH_HOURS_TEXT,
  BRANCHES,
  directionsUrl,
  STORE_HOURS_TEXT,
  STORES,
} from "@/data/locations";
import { isBranchOpen, isStoreOpen } from "@/data/site";
import { useIstClock } from "@/lib/ist-clock";

/** Cards for the supermarket stores or the chit fund branches, each with a Directions button. */
export function Locations({ kind }: { kind: "stores" | "branches" }) {
  const now = useIstClock();
  const places = kind === "stores" ? STORES : BRANCHES;
  const hours = kind === "stores" ? STORE_HOURS_TEXT : BRANCH_HOURS_TEXT;
  const open = now ? (kind === "stores" ? isStoreOpen(now.minutes) : isBranchOpen(now.day, now.minutes)) : null;

  return (
    <div className="stores">
      {places.map((place) => (
        <div className="card" key={place.name}>
          <b>{place.name}</b>{" "}
          {open !== null && <span className={open ? "pill ok" : "pill off"}>{open ? "Open now" : "Closed now"}</span>}
          <p>{place.address}</p>
          <p>{hours}</p>
          <a className="btn ghost directions" target="_blank" rel="noopener" href={directionsUrl(place)}>
            Directions →
          </a>
        </div>
      ))}
    </div>
  );
}
