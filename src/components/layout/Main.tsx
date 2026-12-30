"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { prefersReducedMotion } from "@/lib/motion";

// False until the first page has finished loading. The fade is for switching, not for arriving.
let siteHasLoaded = false;

/** The page content. It fades in softly each time you switch between the businesses. */
export function Main({ children }: { children: ReactNode }) {
  const main = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!siteHasLoaded) {
      const timer = setTimeout(() => {
        siteHasLoaded = true;
      }, 0);
      return () => clearTimeout(timer);
    }
    if (prefersReducedMotion()) return;
    main.current?.animate(
      [
        { opacity: 0, transform: "translateY(10px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 380, easing: "ease-out" },
    );
  }, []);

  return (
    <main id="top" ref={main}>
      {children}
    </main>
  );
}
