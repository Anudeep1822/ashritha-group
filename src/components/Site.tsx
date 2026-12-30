import { ChitWorld } from "@/components/chit/ChitWorld";
import { Dock } from "@/components/layout/Dock";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/layout/Hero";
import { Main } from "@/components/layout/Main";
import { SiteShell } from "@/components/layout/SiteShell";
import { LoyaltyLoop } from "@/components/LoyaltyLoop";
import { SupermarketWorld } from "@/components/market/SupermarketWorld";
import type { Mode } from "@/data/site";

/**
 * One page of the site.
 *   split  -> both businesses side by side (the home page)
 *   market -> Ashritha Supermarket on its own
 *   chit   -> Ashritha Chit Funds on its own
 */
export function Site({ mode }: { mode: Mode }) {
  return (
    <SiteShell mode={mode}>
      <Header mode={mode} />
      <Main>
        <Hero mode={mode} />
        {mode !== "chit" && <SupermarketWorld />}
        {mode !== "market" && <ChitWorld />}
        {mode === "split" && <LoyaltyLoop />}
      </Main>
      <Footer mode={mode} />
      <Dock mode={mode} />
    </SiteShell>
  );
}
