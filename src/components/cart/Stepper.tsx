"use client";

import { useEffect, useRef } from "react";
import type { Product } from "@/data/supermarket";
import { useCart } from "./CartProvider";

/** "Add" button that turns into a − 1 + control once the product is in the cart. */
export function Stepper({ product }: { product: Product }) {
  const { quantities, addOne, removeOne } = useCart();
  const quantity = quantities[product.id] ?? 0;
  const inCart = quantity > 0;

  const addButton = useRef<HTMLButtonElement>(null);
  const plusButton = useRef<HTMLButtonElement>(null);
  const keepFocus = useRef(false);

  // "Add" and the − 1 + control replace each other, so hand keyboard focus across.
  useEffect(() => {
    if (!keepFocus.current) return;
    keepFocus.current = false;
    (inCart ? plusButton : addButton).current?.focus();
  }, [inCart]);

  if (!inCart) {
    return (
      <button
        ref={addButton}
        className="btn add"
        type="button"
        aria-label={`Add ${product.name} to cart`}
        onClick={() => {
          keepFocus.current = true;
          addOne(product.id);
        }}
      >
        Add
      </button>
    );
  }

  return (
    <span className="qty">
      <button
        type="button"
        aria-label={`Remove one ${product.name}`}
        onClick={() => {
          keepFocus.current = quantity === 1;
          removeOne(product.id);
        }}
      >
        −
      </button>
      <span className="num">{quantity}</span>
      <button ref={plusButton} type="button" aria-label={`Add one ${product.name}`} onClick={() => addOne(product.id)}>
        +
      </button>
    </span>
  );
}
