"use client";

import { useCart } from "./CartProvider";

/** Header button that opens the cart drawer and shows how many items are in it. */
export function CartButton() {
  const { count, open } = useCart();
  return (
    <button className="cartbtn" type="button" aria-haspopup="dialog" onClick={(event) => open(event.currentTarget)}>
      Cart <b className="num">{count}</b>
    </button>
  );
}
