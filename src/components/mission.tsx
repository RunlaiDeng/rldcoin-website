import { ArrowDown, ArrowUpRight } from "lucide-react";
import { CLIENT_REVISION, REPOSITORY, sources } from "@/lib/site";
import s from "@/app/home.module.css";
import m from "./mission.module.css";

const clientSource = `${REPOSITORY}/blob/${CLIENT_REVISION}`;

export function Vision() {
  return (
    <section
      id="vision"
      aria-labelledby="vision-title"
      className={"shell " + m.vision}
    >
      <div>
        <p className={s.caps}>01 &nbsp; / &nbsp; The vision</p>
        <h2 id="vision-title">
          Payday near <em>Proxima Centauri.</em>
        </h2>
        <p>
          Imagine you repair a ship and want to buy dinner with your wages.
          Earth is{" "}
          <a href="https://science.nasa.gov/sun/facts/">
            4.24 light-years away
          </a>
          . Even at light speed, a request for payment approval and the reply
          would take nearly eight and a half years.
        </p>
        <p>
          What if the ship sent its repair budget ahead? Under Rldcoin’s
          proposal, a local ledger could pay you that afternoon. A new transfer
          from Earth would still take years to arrive. The local network would
          need proof that the same funds could no longer be spent on Earth.
        </p>
        <a href="#interstellar" className={s.inline}>
          Explore five ways to pay <ArrowDown size={16} />
        </a>
      </div>
      <img
        className={m.earth}
        src="/images/earth-iss-day.jpg"
        width="1280"
        height="720"
        alt="Earth’s horizon seen from the International Space Station"
        loading="lazy"
      />
    </section>
  );
}

const differences = [
  {
    feature: "Native post-quantum signatures",
    bitcoin: "ECDSA and Schnorr",
    bitcoinDetail:
      "The post-quantum migration proposal, BIP 361, is still a draft.",
    rld: "ML-DSA-65 from block 1",
    detail:
      "ML-DSA uses lattices. Block 3 adds a hash-based option, SLH-DSA-SHA2-192s.",
    benefit:
      "NIST has standardized both signature algorithms. Using them from the outset avoids a later mass migration of balances from traditional keys.",
  },
  {
    feature: "A minimal core for interstellar payments",
    bitcoin: "Bitcoin Script",
    bitcoinDetail:
      "Each output carries a script that sets the rules for spending it.",
    rld: "Simple signed transfers",
    detail:
      "Nodes check issuance, signatures and balances. Developers can build payment apps separately.",
    benefit:
      "A distant port could build an app that pays for cargo on arrival from a preapproved local budget, without waiting years for a reply from Earth.",
  },
] as const;

export function Comparison() {
  return (
    <section id="bitcoin" className={s.core} aria-labelledby="comparison-title">
      <div className="shell">
        <p className={s.caps}>02 &nbsp; / &nbsp; Two design advantages</p>
        <div className={s.split}>
          <h2 id="comparison-title">
            Rldcoin <em>vs. Bitcoin</em>
          </h2>
          <p>
            A mint doesn’t need a map of the stars. Rldcoin keeps the rules for
            money simple so future generations can build payment systems for
            worlds we have yet to reach.
          </p>
        </div>
        <table className={m.comparison} aria-labelledby="comparison-title">
          <thead>
            <tr>
              <th scope="col">Design choice</th>
              <th scope="col">Bitcoin</th>
              <th scope="col">Rldcoin</th>
              <th scope="col">Why it matters</th>
            </tr>
          </thead>
          <tbody>
            {differences.map(
              ({ feature, bitcoin, bitcoinDetail, rld, detail, benefit }) => (
                <tr key={feature}>
                  <th scope="row">{feature}</th>
                  <td>
                    <span aria-hidden="true">Bitcoin</span>
                    {bitcoin}
                    <small>{bitcoinDetail}</small>
                  </td>
                  <td>
                    <span aria-hidden="true">Rldcoin</span>
                    {rld}
                    <small>{detail}</small>
                  </td>
                  <td>{benefit}</td>
                </tr>
              ),
            )}
          </tbody>
        </table>
        <p className={m.limit}>
          This comparison covers Bitcoin’s base layer and Rldcoin’s proposed
          mainnet rules. Rldcoin has no live mainnet. Interstellar payments
          remain a research goal.
        </p>
        <details className={m.sources}>
          <summary>Sources and scope</summary>
          <p>
            Rldcoin ·{" "}
            <a href={`${clientSource}/spec/SPENDING.md`}>Spending keys</a>,{" "}
            <a href={sources.applications}>independent applications</a> and{" "}
            <a href="/whitepaper#14-interstellar-payment-technology">
              interstellar settlement research
            </a>
            . The candidate rules have run in an{" "}
            <a href="/network#client-trials">isolated trial</a>. Moving funds
            between worlds would require proof that the same money cannot be
            spent twice.
          </p>
          <p>
            Bitcoin · <a href="https://bips.dev/340/">Signature schemes</a>,{" "}
            <a href="https://bips.dev/361/">migration proposal</a> and{" "}
            <a href="https://developer.bitcoin.org/devguide/transactions.html">
              spending conditions
            </a>
            . The comparison excludes Lightning and other payment layers.
          </p>
          <p>
            NIST signature standards ·{" "}
            <a href="https://csrc.nist.gov/pubs/fips/204/final">ML-DSA</a> and{" "}
            <a href="https://csrc.nist.gov/pubs/fips/205/final">SLH-DSA</a>.
            These standards cover the signature algorithms. The security of the
            full system still needs independent review.
          </p>
        </details>
        <div className={s.row}>
          <a className={s.inline} href="#goals">
            Explore the eight goals <ArrowDown size={16} />
          </a>
          <a className={s.inline} href="/whitepaper">
            Read the white paper <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
