import type { Metadata } from "next";
import { Site } from "@/components/Site";

export const metadata: Metadata = {
  title: "Ashritha Supermarket",
  description:
    "Freshness you can feel. See the store day hour by hour, browse the shelves, build a shopping list from a dish and get directions to a store.",
};

/** Ashritha Supermarket on its own, with no chit fund content. */
export default function SupermarketPage() {
  return <Site mode="market" />;
}
