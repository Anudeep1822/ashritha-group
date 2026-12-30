"use client";

import { useCallback, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

const MIN = 30;
const MAX = 70;
const CENTRE = 50;

/**
 * The gold divider between the two halves of the split screen.
 * Drag it, or focus it and use the left and right arrow keys, to give one side more room.
 * It sets the `--split` CSS variable on the hero, which is its parent element.
 */
export function Seam() {
  const seam = useRef<HTMLButtonElement>(null);
  const dragging = useRef(false);
  const split = useRef(CENTRE);
  const [value, setValue] = useState(CENTRE);

  const hero = () => seam.current?.parentElement ?? null;

  const moveTo = useCallback((next: number) => {
    const clamped = Math.max(MIN, Math.min(MAX, next));
    split.current = clamped;
    seam.current?.parentElement?.style.setProperty("--split", String(clamped));
    setValue(Math.round(clamped));
  }, []);

  // Back to the middle whenever the visitor leaves the split view.
  useLayoutEffect(() => () => moveTo(CENTRE), [moveTo]);

  function onPointerDown(event: PointerEvent<HTMLButtonElement>) {
    dragging.current = true;
    hero()?.classList.add("drag");
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: PointerEvent<HTMLButtonElement>) {
    const box = dragging.current ? hero()?.getBoundingClientRect() : null;
    if (box) moveTo(((event.clientX - box.left) / box.width) * 100);
  }

  function endDrag() {
    dragging.current = false;
    hero()?.classList.remove("drag");
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    moveTo(split.current + (event.key === "ArrowLeft" ? -4 : 4));
  }

  return (
    <button
      ref={seam}
      className="seam"
      type="button"
      role="slider"
      aria-label="Drag to resize the two sides"
      aria-orientation="horizontal"
      aria-valuemin={MIN}
      aria-valuemax={MAX}
      aria-valuenow={value}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onKeyDown={onKeyDown}
    >
      <span>◀ DRAG OR CLICK A SIDE ▶</span>
    </button>
  );
}
