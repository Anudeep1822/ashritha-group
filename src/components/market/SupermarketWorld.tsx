import { Locations } from "@/components/Locations";
import { Departments } from "./Departments";
import { QuickBasket } from "./QuickBasket";
import { Shop } from "./Shop";
import { StoreDay } from "./StoreDay";

/** Everything below the hero on the supermarket side. */
export function SupermarketWorld() {
  return (
    <section className="world m" id="supermarket-world">
      <div className="wrap">
        <p className="eyebrow">Ashritha Supermarket</p>
        <h2>A market you can read like a clock.</h2>
        <p className="lead">
          Produce is checked when it arrives, set out in small amounts and checked again through the day. Here is what
          happens on the floor, and what to cook with it.
        </p>

        <div className="block first" id="market-day">
          <h3>
            The store day <span className="sample">sample timings</span>
          </h3>
          <p>The highlighted card follows the clock in India, so you always see what is happening now.</p>
          <StoreDay />
        </div>

        <div className="block" id="departments">
          <h3>Six departments under one roof</h3>
          <p>Choose a department to see what is on its shelves.</p>
          <Departments />
        </div>

        <div className="block" id="shop">
          <h3>
            Shop the shelves <span className="sample">sample prices</span>
          </h3>
          <p>Add items to your cart. Your cart stays in this browser while you look around.</p>
          <Shop />
        </div>

        <div className="block" id="basket">
          <h3>Quick basket: from dish to shopping list</h3>
          <p>
            Choose tonight&apos;s dish and how many people are eating. The list scales for you, ready to carry into the
            store.
          </p>
          <QuickBasket />
        </div>

        <div className="block" id="stores">
          <h3>
            Find a store <span className="sample">sample stores</span>
          </h3>
          <p>
            Each store has a Directions button that opens the route in Google Maps. Exact addresses will be added once
            they are confirmed.
          </p>
          <Locations kind="stores" />
        </div>
      </div>
    </section>
  );
}
