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
    feature: "Ledger recovery",
    bitcoin: "Rebuild from block files",
    bitcoinDetail:
      "Bitcoin Core can reconstruct the ledger from a complete set of intact blocks.",
    rld: "Compressed archives with built-in error correction",
    detail:
      "Operators can restore and verify all stored history offline from one complete archive node or a separate backup.",
    benefit:
      "A settlement could repair one damaged data page per stripe without contacting Earth. The block framing, digest and parity must remain intact.",
  },
  {
    feature: "Recovery after a drop in mining power",
    bitcoin: "Difficulty review every 2,016 blocks",
    bitcoinDetail: "Slower blocks can delay the next difficulty adjustment.",
    rld: "Difficulty review every 8 blocks",
    detail:
      "Difficulty also halves for every full minute between block timestamps, down to a minimum of 1.",
    benefit:
      "If a settlement lost 99% of its mining power, the remaining miners could keep producing blocks at lower difficulty. Stability and security still need testing at that scale.",
  },
  {
    feature: "Miner subsidy duration",
    bitcoin: "About 132 years",
    bitcoinDetail:
      "The subsidy halves every 210,000 blocks. The target interval is 10 minutes.",
    rld: "About 1,300 years",
    detail:
      "Assumes 1 RLD per accepted block at the 10-second target until the supply cap is reached.",
    benefit:
      "Miners could earn subsidies for many more generations before relying on fees alone. New coins would also enter circulation for longer.",
  },
  {
    feature: "Payment precision",
    bitcoin: "10⁻⁸ BTC",
    bitcoinDetail: "One satoshi",
    rld: "10⁻²⁴ RLD",
    detail: "One atom",
    benefit:
      "One RLD divides into 10¹⁶ times as many units as one BTC. An AI agent could pay a relay by the byte. Fees and network costs still determine whether such small payments are practical.",
  },
] as const;

export function Comparison() {
  return (
    <section id="bitcoin" className={s.core} aria-labelledby="comparison-title">
      <div className="shell">
        <p className={s.caps}>02 &nbsp; / &nbsp; Five design advantages</p>
        <div className={s.split}>
          <h2 id="comparison-title">
            Rldcoin <em>vs. Bitcoin</em>
          </h2>
          <p>
            How could a settlement light-years from Earth protect savings and
            keep trading through a crisis? We compare Rldcoin’s proposed mainnet
            rules and archive tools with Bitcoin’s base layer and Bitcoin Core.
            This comparison excludes Lightning and other payment layers.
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
          Rldcoin has no live mainnet. Its candidate rules have run in an
          isolated trial. Standardized signatures alone cannot establish the
          security of the whole system.
        </p>
        <details className={m.sources}>
          <summary>Sources and scope</summary>
          <p>
            Rldcoin ·{" "}
            <a href={`${clientSource}/spec/SPENDING.md`}>Spending keys</a>,{" "}
            <a href={sources.archiveSpec}>archive recovery</a>,{" "}
            <a href={`${clientSource}/spec/V2.md#work-and-timestamp`}>
              candidate difficulty rules
            </a>
            , <a href={sources.issuance}>issuance and units</a> and{" "}
            <a href="/rld">issuance simulator</a>. The{" "}
            <a href={sources.profile}>research network</a> still adjusts every
            32 blocks. The eight-block rule applies to the{" "}
            <a href="/network#client-trials">candidate trial</a>.
          </p>
          <p>
            Bitcoin · <a href="https://bips.dev/340/">Signature schemes</a>,{" "}
            <a href="https://bips.dev/361/">migration proposal</a>,{" "}
            <a href="https://github.com/bitcoin/bitcoin/blob/v32.1/src/init.cpp#L544-L545">
              reindexing
            </a>
            ,{" "}
            <a href="https://developer.bitcoin.org/devguide/block_chain.html">
              difficulty adjustment
            </a>
            ,{" "}
            <a href="https://developer.bitcoin.org/reference/block_chain.html#serialized-blocks">
              block subsidy
            </a>{" "}
            and <a href="https://bitcoin.org/en/faq">satoshis</a>.
          </p>
          <p>
            Subsidy estimates assume both chains sustain their target block
            intervals. Bitcoin allows a subsidy for the first 6,930,000 blocks.
            Rldcoin allows up to 4,096,000,000 one-RLD subsidies. Actual timing
            depends on block production.
          </p>
          <p>
            NIST signature standards ·{" "}
            <a href="https://csrc.nist.gov/pubs/fips/204/final">ML-DSA</a> and{" "}
            <a href="https://csrc.nist.gov/pubs/fips/205/final">SLH-DSA</a>.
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
