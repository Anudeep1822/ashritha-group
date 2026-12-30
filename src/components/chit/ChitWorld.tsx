import { Locations } from "@/components/Locations";
import { AuctionTracker } from "./AuctionTracker";
import { Faq } from "./Faq";
import { Planner } from "./Planner";
import { SchemesRail } from "./SchemesRail";
import { StepDeck } from "./StepDeck";
import { VisitChecklist } from "./VisitChecklist";

/** Everything below the hero on the chit funds side. */
export function ChitWorld() {
  return (
    <section className="world c" id="chit-world">
      <div className="wrap">
        <p className="eyebrow">Ashritha Chit Funds</p>
        <h2>See every rupee before you sign.</h2>
        <p className="lead">
          A chit is a group of people who each pay a fixed sum every month. Each month one member takes the pot at
          auction, and the discount they accept is shared among everyone as a dividend. Move the sliders to see how that
          works for you.
        </p>

        <div className="block first" id="explain">
          <StepDeck />
        </div>

        <div className="block" id="planner">
          <h3>
            Chit planner <span className="sample">illustration only</span>
          </h3>
          <p>
            Set your contribution, the group size, how hard the early bidding is, and the month you expect to take the
            pot.
          </p>
          <Planner />
        </div>

        <div className="block" id="schemes">
          <SchemesRail />
        </div>

        <div className="block" id="auctions">
          <h3>
            Auction tracker <span className="sample">sample data</span>
          </h3>
          <p>Auctions are held in the open, and every result is written into the record members can inspect.</p>
          <AuctionTracker />
        </div>

        <div className="block" id="visit">
          <h3>Before you visit a branch</h3>
          <p>Tick what you have ready. Your ticks are kept in this browser only.</p>
          <div className="two">
            <VisitChecklist />
            <Faq />
          </div>
        </div>

        <div className="block" id="branches">
          <h3>
            Branches and directions <span className="sample">sample branches</span>
          </h3>
          <p>Open Monday to Saturday, 10:00 AM to 6:00 PM. Directions open in Google Maps.</p>
          <Locations kind="branches" />
        </div>
      </div>
    </section>
  );
}
