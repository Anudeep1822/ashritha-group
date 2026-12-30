"use client";

import type { ReactNode } from "react";
import { CartDrawer } from "./cart/CartDrawer";
import { CartProvider } from "./cart/CartProvider";
import { PlannerProvider } from "./chit/PlannerProvider";

/** State shared by every page: the cart and the chit planner numbers. */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <PlannerProvider>
      <CartProvider drawer={<CartDrawer />}>{children}</CartProvider>
    </PlannerProvider>
  );
}
