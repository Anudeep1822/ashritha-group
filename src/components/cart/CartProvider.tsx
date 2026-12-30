"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { PRODUCTS, PRODUCT_BY_ID, type Product } from "@/data/supermarket";
import { createLocalStore, useLocalStore } from "@/lib/local-store";

type Quantities = Record<string, number>;
export type CartLine = { product: Product; quantity: number; amount: number };

type CartContextValue = {
  /** Product id -> how many are in the cart. */
  quantities: Quantities;
  /** Cart rows in shelf order. */
  lines: CartLine[];
  count: number;
  total: number;
  addOne: (productId: string) => void;
  removeOne: (productId: string) => void;
  clear: () => void;
  isOpen: boolean;
  /** Pass the button that opened the cart so focus can go back to it on close. */
  open: (opener?: HTMLElement | null) => void;
  close: () => void;
};

const EMPTY: Quantities = {};

// The cart stays in this browser only. Nothing is sent anywhere.
const cartStore = createLocalStore<unknown>("ash-cart", EMPTY);

/** Keep only real products with whole, positive quantities, whatever was saved. */
function clean(saved: unknown): Quantities {
  if (!saved || typeof saved !== "object" || Array.isArray(saved)) return EMPTY;
  const quantities: Quantities = {};
  for (const [id, quantity] of Object.entries(saved)) {
    if (PRODUCT_BY_ID[id] && Number.isInteger(quantity) && (quantity as number) > 0) {
      quantities[id] = quantity as number;
    }
  }
  return quantities;
}

const CartContext = createContext<CartContextValue | null>(null);

export function useCart(): CartContextValue {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("useCart must be used inside <CartProvider>");
  return cart;
}

export function CartProvider({ children, drawer }: { children: ReactNode; drawer: ReactNode }) {
  const [saved, save] = useLocalStore(cartStore);
  const quantities = useMemo(() => clean(saved), [saved]);

  const [isOpen, setIsOpen] = useState(false);
  const opener = useRef<HTMLElement | null>(null);
  const wasOpen = useRef(false);

  const change = useCallback(
    (productId: string, by: number) => {
      const next = { ...clean(cartStore.getSnapshot()) };
      const quantity = (next[productId] ?? 0) + by;
      if (quantity > 0) next[productId] = quantity;
      else delete next[productId];
      save(next);
    },
    [save],
  );
  const addOne = useCallback((productId: string) => change(productId, 1), [change]);
  const removeOne = useCallback((productId: string) => change(productId, -1), [change]);
  const clear = useCallback(() => save({}), [save]);

  const open = useCallback((from?: HTMLElement | null) => {
    opener.current = from ?? null;
    setIsOpen(true);
  }, []);
  const close = useCallback(() => setIsOpen(false), []);

  // Once the drawer has closed and the page is usable again, return focus to the cart button.
  useEffect(() => {
    if (wasOpen.current && !isOpen) opener.current?.focus();
    wasOpen.current = isOpen;
  }, [isOpen]);

  const value = useMemo<CartContextValue>(() => {
    const lines = PRODUCTS.filter((product) => quantities[product.id]).map((product) => ({
      product,
      quantity: quantities[product.id],
      amount: quantities[product.id] * product.price,
    }));
    return {
      quantities,
      lines,
      count: lines.reduce((sum, line) => sum + line.quantity, 0),
      total: lines.reduce((sum, line) => sum + line.amount, 0),
      addOne,
      removeOne,
      clear,
      isOpen,
      open,
      close,
    };
  }, [quantities, addOne, removeOne, clear, isOpen, open, close]);

  return (
    <CartContext value={value}>
      {/* While the cart is open the page behind it cannot be clicked or tabbed into. */}
      <div style={{ display: "contents" }} inert={isOpen}>
        {children}
      </div>
      {drawer}
    </CartContext>
  );
}
