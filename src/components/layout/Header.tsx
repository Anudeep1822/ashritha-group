import Image from "next/image";
import Link from "next/link";
import { CartButton } from "@/components/cart/CartButton";
import { BRAND, MODE_PATH, type Mode } from "@/data/site";

const SWITCH: readonly (readonly [mode: Mode, label: string])[] = [
  ["market", "Supermarket"],
  ["split", "Both"],
  ["chit", "Chit Funds"],
];

export function Header({ mode }: { mode: Mode }) {
  const [name, line] = BRAND[mode];
  const showMarket = mode !== "chit";
  const showChit = mode !== "market";

  return (
    <header className="top">
      <div className="wrap">
        <a className="brand" href="#top">
          <Image className="lg-g" src="/img/logo.jpg" alt="Ashritha Group logo" width={46} height={46} />
          <span>
            <strong>{name}</strong>
            <small>{line}</small>
          </span>
        </a>

        <nav className="mode" aria-label="Choose what to show">
          {SWITCH.map(([target, label]) => (
            <Link key={target} href={MODE_PATH[target]} aria-current={target === mode ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>

        <nav className="links" aria-label="Sections">
          {showMarket && (
            <>
              <a href="#market-day">Store day</a>
              <a href="#shop">Shop</a>
              <a href="#stores">Stores</a>
            </>
          )}
          {showChit && (
            <>
              <a href="#explain">How a chit works</a>
              <a href="#planner">Planner</a>
              <a href="#branches">Branches</a>
            </>
          )}
        </nav>

        {showMarket && <CartButton />}

        <span className="wallet num" title="Sample figures">
          Wallet ₹18,450 · 2,450 pts <span className="wallet-note">(sample)</span>
        </span>
      </div>
    </header>
  );
}
