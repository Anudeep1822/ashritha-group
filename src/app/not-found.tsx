import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found | Ashritha Group" };

export default function NotFound() {
  return (
    <main className="notfound">
      <p className="eyebrow">Ashritha Group</p>
      <h1>This page is not on the shelf.</h1>
      <p className="mute">The address may be mistyped, or the page may have moved.</p>
      <p className="notfound-links">
        <Link className="btn" href="/">
          Go to Ashritha Group
        </Link>
        <Link className="btn ghost" href="/supermarket">
          Supermarket
        </Link>
        <Link className="btn ghost" href="/chit-funds">
          Chit Funds
        </Link>
      </p>
    </main>
  );
}
