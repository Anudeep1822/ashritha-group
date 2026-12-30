import { useSyncExternalStore } from "react";
import { SAMPLE_AUCTION } from "@/data/site";

/** The time in India right now. `day` 0 is Sunday. `minutes` counts from midnight. */
export type IstNow = { day: number; hour: number; minute: number; minutes: number };

// India Standard Time is UTC+5:30 all year, so a fixed shift is exact.
const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;

function readIst(): IstNow {
  const shifted = new Date(Date.now() + IST_OFFSET_MS);
  const hour = shifted.getUTCHours();
  const minute = shifted.getUTCMinutes();
  return { day: shifted.getUTCDay(), hour, minute, minutes: hour * 60 + minute };
}

/* One shared clock for the whole page. It ticks at the start of each minute. */
const listeners = new Set<() => void>();
let current: IstNow | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;

function refresh(notify: boolean) {
  const next = readIst();
  if (current && next.day === current.day && next.minutes === current.minutes) return;
  current = next;
  if (notify) listeners.forEach((listener) => listener());
}

function scheduleNextMinute() {
  const untilNextMinute = 60_000 - (Date.now() % 60_000);
  timer = setTimeout(() => {
    refresh(true);
    scheduleNextMinute();
  }, untilNextMinute + 50);
}

// Browsers slow timers in background tabs, so catch up when the tab is shown again.
function onVisibilityChange() {
  if (document.visibilityState === "visible") refresh(true);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) {
    refresh(false);
    scheduleNextMinute();
    document.addEventListener("visibilitychange", onVisibilityChange);
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    }
  };
}

function getSnapshot(): IstNow | null {
  if (!current) refresh(false);
  return current;
}

/**
 * India time, updated every minute.
 * It is `null` while the page is rendered on the server and for the first paint in the
 * browser, so anything that depends on the clock should show a neutral state until it arrives.
 */
export function useIstClock(): IstNow | null {
  return useSyncExternalStore(subscribe, getSnapshot, () => null);
}

/** When the next sample auction is: the next working day (Monday to Saturday) at 11:30 AM. */
export function nextSampleAuction(now: IstNow): { minutesAway: number; label: string } {
  let minutesAway = SAMPLE_AUCTION.minute - now.minutes;
  let label = `Today, ${SAMPLE_AUCTION.timeLabel}`;
  if (now.day === 0) {
    minutesAway += 1440;
    label = `Tomorrow, ${SAMPLE_AUCTION.timeLabel}`;
  } else if (minutesAway <= 0) {
    minutesAway += 1440;
    label = `Tomorrow, ${SAMPLE_AUCTION.timeLabel}`;
    if (now.day === 6) {
      minutesAway += 1440;
      label = `Monday, ${SAMPLE_AUCTION.timeLabel}`;
    }
  }
  return { minutesAway, label };
}
