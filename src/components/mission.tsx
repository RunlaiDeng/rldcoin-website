import { ArrowDown, ArrowUpRight } from "lucide-react";
import { CLIENT_REVISION, REPOSITORY, sources } from "@/lib/site";
import s from "@/app/home.module.css";
import m from "./mission.module.css";

// The inscription was added after the downloadable research build.
const inscription =
  REPOSITORY +
  "/blob/e78f2b08b8822bc868e372204bc75df987a0698f/spec/V2.md#genesis-inscription";
const candidate = `${REPOSITORY}/blob/${CLIENT_REVISION}/spec/V2.md`;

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
      <figure className={m.inscription}>
        <img
          src="/images/earth-iss-day.jpg"
          width="1280"
          height="720"
          alt=""
          loading="lazy"
        />
        <blockquote cite={inscription} lang="zh-Hans">
          铸造于地球
          <br />
          愿有一天，地球二字不再多余
        </blockquote>
        <figcaption>
          <p>
            Minted on Earth.
            <br />
            May we one day need to say which world.
          </p>
          <a href={inscription}>
            Proposed genesis inscription <ArrowUpRight size={15} />
          </a>
        </figcaption>
      </figure>
    </section>
  );
}

const differences = [
  {
    feature: "Target block interval",
    bitcoin: "10 minutes",
    rld: "10 seconds",
    benefit:
      "A shorter target gives local payments more chances to enter a block. Neither network guarantees a confirmation time.",
  },
  {
    feature: "Difficulty adjustment",
    bitcoin: "Every 2,016 blocks",
    rld: "Every 32 blocks",
    detail: "Every 8 blocks in the trial",
    benefit:
      "A small network can respond sooner when miners leave. In the trial, difficulty can also fall after a 60-second gap between block timestamps.",
  },
  {
    feature: "Payment signatures",
    bitcoin: "ECDSA and Schnorr",
    rld: "ML-DSA-65",
    detail: "The trial adds SLH-DSA from block 3",
    benefit:
      "Rldcoin uses signatures designed to resist attacks by future quantum computers. Larger signatures leave less room in each block.",
  },
  {
    feature: "Divisibility",
    bitcoin: "10⁸ satoshis per BTC",
    rld: "10²⁴ atoms per RLD",
    benefit:
      "More decimal places let a station price tiny units of power or data with less rounding. Fees still affect which payments make economic sense.",
  },
];

export function Comparison() {
  return (
    <section id="bitcoin" className={s.core} aria-labelledby="comparison-title">
      <div className="shell">
        <p className={s.caps}>02 &nbsp; / &nbsp; Design advantages</p>
        <div className={s.split}>
          <h2 id="comparison-title">
            Rldcoin <em>vs. Bitcoin</em>
          </h2>
          <p>
            Both use proof of work. These four design choices could benefit
            communities far from Earth. We compare Bitcoin’s base layer with
            Rldcoin’s research network and isolated trial. Lightning and
            other payment layers are outside this comparison.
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
            {differences.map(({ feature, bitcoin, rld, detail, benefit }) => (
              <tr key={feature}>
                <th scope="row">{feature}</th>
                <td>
                  <span aria-hidden="true">Bitcoin</span>
                  {bitcoin}
                </td>
                <td>
                  <span aria-hidden="true">Rldcoin</span>
                  {rld}
                  {detail && <small>{detail}</small>}
                </td>
                <td>{benefit}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className={m.limit}>
          Bitcoin has years of public operation. Rldcoin has no live mainnet.
          Shorter block targets alone cannot establish equivalent security or
          settle a payment between star systems.
        </p>
        <details className={m.sources}>
          <summary>Sources and scope</summary>
          <p>
            Bitcoin mainnet ·{" "}
            <a href="https://bitcoin.org/en/you-need-to-know">
              Confirmation times
            </a>
            ,{" "}
            <a href="https://developer.bitcoin.org/devguide/block_chain.html">
              difficulty adjustment
            </a>
            , <a href="https://bips.dev/340/">signature schemes</a> and{" "}
            <a href="https://bitcoin.org/en/faq">satoshis</a>.
          </p>
          <p>
            Rldcoin · <a href={sources.profile}>Research rules</a>,{" "}
            <a href={sources.mining}>block target</a> and{" "}
            <a href={candidate}>candidate rules</a>. The{" "}
            <a href="/network#client-trials">client tests</a> ran locally.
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
