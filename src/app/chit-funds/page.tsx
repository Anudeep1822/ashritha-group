import type { Metadata } from "next";
import { Site } from "@/components/Site";

export const metadata: Metadata = {
  title: "Ashritha Chit Funds",
  description:
    "Disciplined saving. See how a chit works step by step, try the chit planner, compare sample schemes and get directions to a branch.",
};

/** Ashritha Chit Funds on its own, with no supermarket content. */
export default function ChitFundsPage() {
  return <Site mode="chit" />;
}
