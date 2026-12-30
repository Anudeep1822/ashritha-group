/** True when the visitor has asked their device for less motion. Call it in the browser only. */
export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Scroll behaviour for script-driven scrolling that respects the reduced-motion setting. */
export const scrollBehavior = (): ScrollBehavior => (prefersReducedMotion() ? "auto" : "smooth");
