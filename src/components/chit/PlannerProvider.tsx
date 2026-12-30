"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { PLANNER } from "@/data/chit";

type PlannerState = {
  /** Monthly contribution in rupees. */
  monthly: number;
  /** Members in the group, which is also the number of months. */
  members: number;
  /** Opening bid discount, as a percentage of the chit value. */
  discountPct: number;
  /** The month you expect to take the pot. */
  takeMonth: number;
};

type PlannerContextValue = PlannerState & {
  setMonthly: (value: number) => void;
  setMembers: (value: number) => void;
  setDiscountPct: (value: number) => void;
  setTakeMonth: (value: number) => void;
  /** Load a scheme's contribution and group size. */
  loadScheme: (monthly: number, members: number) => void;
};

const PlannerContext = createContext<PlannerContextValue | null>(null);

/**
 * Shared numbers behind the hero calculator, the wheel and the chit planner,
 * so moving a slider in one place updates the others.
 */
export function usePlanner(): PlannerContextValue {
  const planner = useContext(PlannerContext);
  if (!planner) throw new Error("usePlanner must be used inside <PlannerProvider>");
  return planner;
}

export function PlannerProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PlannerState>({
    monthly: PLANNER.monthly.start,
    members: PLANNER.members.start,
    discountPct: PLANNER.discountPct.start,
    takeMonth: PLANNER.takeMonth.start,
  });

  const value = useMemo<PlannerContextValue>(
    () => ({
      ...state,
      setMonthly: (monthly) => setState((s) => ({ ...s, monthly })),
      // You cannot take the pot later than the last month, so pull that slider back if needed.
      setMembers: (members) => setState((s) => ({ ...s, members, takeMonth: Math.min(s.takeMonth, members) })),
      setDiscountPct: (discountPct) => setState((s) => ({ ...s, discountPct })),
      setTakeMonth: (takeMonth) => setState((s) => ({ ...s, takeMonth: Math.min(Math.max(takeMonth, 1), s.members) })),
      loadScheme: (monthly, members) =>
        setState((s) => ({ ...s, monthly, members, takeMonth: Math.min(s.takeMonth, members) })),
    }),
    [state],
  );

  return <PlannerContext value={value}>{children}</PlannerContext>;
}
