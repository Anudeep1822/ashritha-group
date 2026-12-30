import Image from "next/image";
import type { Mode } from "@/data/site";

export function Footer({ mode }: { mode: Mode }) {
  return (
    <footer>
      <div className="wrap">
        <p className="foot-brand">
          <Image className="foot-logo" src="/img/logo.jpg" alt="" width={56} height={56} />
          <span>
            <b>Ashritha Group</b> · Ashritha Supermarket and Ashritha Chit Funds.
          </span>
        </p>
        <p>
          This is a design build. Store details, schemes, auction results, wallet balances, the loyalty programme and
          the &quot;since 1994&quot; line are samples waiting for approval. Photographs show planned designs.
        </p>
        {mode !== "market" && (
          <p>
            Chit fund figures on this page are illustrations for education. They are not an offer or a promised payout.
            Chit funds in India are governed by the Chit Funds Act, 1982 and state rules. Read the chit agreement before
            you subscribe.
          </p>
        )}
      </div>
    </footer>
  );
}
