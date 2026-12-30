"use client";

import { useEffect, useId, useRef, useState } from "react";
import { inr } from "@/lib/format";
import { useCart } from "./CartProvider";
import { Stepper } from "./Stepper";

const DEMO_NOTE = "This is a demo cart. Nothing is ordered or paid for here yet.";

/** The cart panel that slides over the page. It is a demo: it can copy the order as text, nothing more. */
export function CartDrawer() {
  const { lines, total, isOpen, close, clear } = useCart();
  const headingId = useId();
  const closeButton = useRef<HTMLButtonElement>(null);
  const [message, setMessage] = useState(DEMO_NOTE);

  useEffect(() => {
    if (!isOpen) return;
    closeButton.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, close]);

  async function copyOrder() {
    if (lines.length === 0) {
      setMessage("Add something to the cart first.");
      return;
    }
    const text = [
      "Ashritha Supermarket order",
      ...lines.map((line) => `- ${line.product.name} (${line.product.unit}) × ${line.quantity}`),
      `Total: ${inr(total)}`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setMessage("Order copied. Paste it into a message to the store.");
    } catch {
      setMessage("Copying is blocked here. Nothing was sent.");
    }
  }

  return (
    <>
      <div className="scrim" hidden={!isOpen} onClick={close} />
      <aside className="drawer" role="dialog" aria-modal="true" aria-labelledby={headingId} hidden={!isOpen}>
        <div className="drawer-head">
          <h3 id={headingId}>Your cart</h3>
          <button className="btn ghost" type="button" ref={closeButton} onClick={close}>
            Close
          </button>
        </div>

        <div className="lines">
          {lines.length === 0 ? (
            <p className="mute">Your cart is empty. Add items from the shelves.</p>
          ) : (
            lines.map((line) => (
              <div className="line" key={line.product.id}>
                <span>
                  <b>{line.product.name}</b>
                  <br />
                  <small>
                    {line.product.unit} · {inr(line.product.price)}
                  </small>
                </span>
                <Stepper product={line.product} />
                <small />
                <b className="num line-amount">{inr(line.amount)}</b>
              </div>
            ))
          )}
        </div>

        <div className="tot">
          <span>
            Total <span className="sample">sample prices</span>
          </span>
          <span className="num">{inr(total)}</span>
        </div>
        <div className="drawer-actions">
          <button className="btn" type="button" onClick={copyOrder}>
            Copy order
          </button>
          <button className="btn ghost" type="button" onClick={clear}>
            Empty cart
          </button>
        </div>
        <p className="fine" role="status">
          {message}
        </p>
      </aside>
    </>
  );
}
