"use client";

import { useEffect, type MouseEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { MODE_PATH, type Mode } from "@/data/site";

// The first, single-file version of the site used these hashes instead of pages.
const OLD_HASH: Record<string, Mode> = { "#supermarket": "market", "#chit-funds": "chit" };

/**
 * Outer wrapper of every page. `data-mode` drives the green / navy / split styling.
 */
export function SiteShell({ mode, children }: { mode: Mode; children: ReactNode }) {
  const router = useRouter();

  // Lets the page background behind the content match the business being shown.
  useEffect(() => {
    document.body.dataset.mode = mode;
    return () => {
      delete document.body.dataset.mode;
    };
  }, [mode]);

  // Old links such as /#chit-funds still land on the right page.
  useEffect(() => {
    if (mode !== "split") return;
    const old = OLD_HASH[window.location.hash];
    if (old) router.replace(MODE_PATH[old]);
  }, [mode, router]);

  /*
   * In-page links such as #planner.
   * Next.js keeps recently visited pages in the document, hidden, so that going back is
   * instant. Those hidden pages contain sections with the same ids, and the browser would
   * jump to the first one it finds. When that first match is not on this page, scroll to
   * this page's own section instead.
   */
  function onClick(event: MouseEvent<HTMLDivElement>) {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const href = (event.target as Element).closest("a")?.getAttribute("href");
    if (!href || !href.startsWith("#") || href.length < 2) return;

    const id = href.slice(1);
    const target = event.currentTarget.querySelector(`[id="${CSS.escape(id)}"]`);
    if (!target || document.getElementById(id) === target) return; // the browser will get it right

    event.preventDefault();
    target.scrollIntoView();
    if (window.location.hash !== href) window.history.pushState(null, "", href);
  }

  return (
    <div className="site" data-mode={mode} onClick={onClick}>
      {children}
    </div>
  );
}
