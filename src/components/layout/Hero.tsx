import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { HubWheel } from "@/components/chit/HubWheel";
import { QuickCalculator } from "@/components/chit/QuickCalculator";
import { StoreNow } from "@/components/market/StoreNow";
import { MODE_PATH, type Mode } from "@/data/site";
import { Seam } from "./Seam";

/**
 * The top of every page.
 * Split view: green supermarket on the left, navy chit funds on the right, a draggable
 * gold seam between them. On a single-business page only that side is shown, full width.
 */
export function Hero({ mode }: { mode: Mode }) {
  const split = mode === "split";
  return (
    <section
      className="hero"
      aria-label={
        split
          ? "Ashritha Supermarket and Ashritha Chit Funds"
          : mode === "market"
            ? "Ashritha Supermarket"
            : "Ashritha Chit Funds"
      }
      style={{ "--split": 50 } as CSSProperties}
    >
      {mode !== "chit" && <MarketPane split={split} />}
      {mode !== "market" && <ChitPane split={split} />}
      {split && <Seam />}
      {split && <LoopBar />}
    </section>
  );
}

function MarketPane({ split }: { split: boolean }) {
  return (
    <div className="pane m">
      <div className="pane-in">
        <div className="txt">
          <p className="eyebrow">Ashritha Supermarket</p>
          <h1>Ashritha Supermarket</h1>
          <p className="tag">Freshness you can feel. Warmth you&apos;ll come back for.</p>
          <p className="d">
            A sunlit produce court, spotless wide aisles and people who help. The neighbourhood market, made into a
            place families enjoy visiting.
          </p>
          {split && (
            <Link className="btn" href={MODE_PATH.market}>
              Open the supermarket →
            </Link>
          )}
        </div>

        <div className="arch">
          <Image
            src="/img/market.jpg"
            alt="Produce court with baskets of fruit and vegetables under brass lamps"
            width={675}
            height={830}
            sizes="(max-width: 860px) 50vw, 420px"
          />
        </div>

        <div className="chips">
          <span>Sunrise restock</span>
          <span>6 hubs</span>
          <span>365 days</span>
          <span>Hand-checked daily</span>
        </div>

        <div className="mini">
          <div className="card">
            <h3>Sensory food court</h3>
            <div className="thumbs">
              <figure>
                <Image src="/img/food1.jpg" alt="" width={160} height={138} />
                Harvest Court
              </figure>
              <figure>
                <Image src="/img/food2.jpg" alt="" width={160} height={132} />
                Spice Atelier
              </figure>
              <figure>
                <Image src="/img/food3.jpg" alt="" width={160} height={129} />
                Artisan Bakery
              </figure>
            </div>
          </div>

          <div className="card">
            <h3>Quick basket</h3>
            <p>Add everyday items to your cart, or build a list from a dish.</p>
            <a className="btn snug" href="#shop">
              Start shopping →
            </a>
          </div>

          <div className="card">
            <h3>Daily store specials</h3>
            <p>Fresh harvest arrives at</p>
            <div className="clock">5:30 AM</div>
            <StoreNow />
          </div>
        </div>
      </div>
    </div>
  );
}

function ChitPane({ split }: { split: boolean }) {
  return (
    <div className="pane c">
      <div className="pane-in">
        <HubWheel />

        <div className="txt">
          <Image className="chit-logo" src="/img/logo.jpg" alt="Ashritha Group logo" width={64} height={64} />
          <p className="eyebrow">Ashritha Chit Funds</p>
          <h1>Ashritha Chit Funds</h1>
          <p className="tag">Disciplined saving. Steadfast trust.</p>
          <p className="d">
            Clear terms, written records and long-standing community relationships, so families and businesses can plan
            their milestones with confidence.
          </p>
          {split && (
            <Link className="btn" href={MODE_PATH.chit}>
              Open chit funds →
            </Link>
          )}
        </div>

        <div className="chips">
          <span>Documented governance</span>
          <span>Open-book auctions</span>
          <span>Trusted since 1994</span>
        </div>

        <div className="mini">
          <QuickCalculator />

          <div className="card">
            <h3>Dedicated 4-step process</h3>
            <div className="steps4">
              <span>
                <i>1</i>Group formation
              </span>
              <span>
                <i>2</i>Monthly contribution
              </span>
              <span>
                <i>3</i>Transparent auction
              </span>
              <span>
                <i>4</i>Disbursement
              </span>
            </div>
            <a className="btn wide" href="#explain">
              See it step by step →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Strip under the split hero that links the two businesses. */
function LoopBar() {
  return (
    <div className="loopbar">
      <div className="card">
        <p className="eyebrow">
          Ashritha Life Loop · save with chit funds, earn 5% bonus shopping points{" "}
          <span className="sample">proposed</span>
        </p>
        <a href="#market-day">
          <b>Supermarket today</b>
          <small>What is fresh, hour by hour</small>
        </a>
        <a href="#loop">
          <b>Connected account</b>
          <small>Estimate your yearly points</small>
        </a>
        <a href="#auctions">
          <b>Chit auction tracker</b>
          <small>Next auction and recent results</small>
        </a>
      </div>
    </div>
  );
}
