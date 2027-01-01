import { ArrowDown, ArrowUpRight } from "lucide-react";
import { REPOSITORY } from "@/lib/site";
import s from "@/app/home.module.css";
import m from "./mission.module.css";

// Keep the measurements tied to the tested build when new downloads ship.
const trialRevision = "d89ac85e4f2f84a06a97760f83254361ec83a701";
const clientSource = `${REPOSITORY}/blob/${trialRevision}`;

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

const directions = [
  {
    feature: "Quantum Resistance",
    stage: "client",
    bitcoin: "ECDSA and Schnorr",
    bitcoinDetail:
      "BIP 361, a proposal to migrate to post-quantum signatures, is still a draft.",
    rld: "Post-quantum signatures",
    detail:
      "The proposed rules support ML-DSA-65 from block 1 and add SLH-DSA-SHA2-192s from block 3.",
    benefit:
      "A crew could use post-quantum keys from launch, avoiding a switch from classical keys mid-voyage. Larger signatures use more bandwidth.",
  },
  {
    feature: "Independent Verification",
    stage: "client",
    bitcoin: "Full node validation",
    bitcoinDetail:
      "Nodes check transactions and track unspent outputs. The block header includes a transaction Merkle root.",
    rld: "A state root in every block",
    detail:
      "An offline verifier replays the ledger and checks balances, spend counters and total issuance against each block.",
    benefit:
      "A ship can pinpoint the first block where its calculations disagree with the record, even without a live link. It may still be missing newer blocks.",
  },
  {
    feature: "Economic Autonomy",
    stage: "goal",
    bitcoin: "One shared chain",
    bitcoinDetail:
      "Isolated miners can keep producing blocks. Local confirmations can be reversed when contact resumes.",
    rld: "Local settlement",
    detail:
      "A station could confirm payments from funds already assigned to it, even during years of silence.",
    benefit:
      "A mechanic could spend today’s wages on supplies without waiting for Earth. The station would need proof that nobody could spend those funds elsewhere.",
  },
  {
    feature: "One Currency Across the Stars",
    stage: "goal",
    bitcoin: "One history of issuance",
    bitcoinDetail:
      "Only the accepted chain’s block subsidies add new BTC. Competing branches do not merge.",
    rld: "One supply across worlds",
    detail:
      "The goal is to enforce a single issuance limit and preserve valid local payments when communities reconnect.",
    benefit:
      "A traveler could divide 100 RLD among Earth, a ship and a distant port. Even if a transfer message arrived twice, the port would credit it only once.",
  },
] as const;

export function Comparison() {
  return (
    <section id="bitcoin" className={s.core} aria-labelledby="comparison-title">
      <div className="shell">
        <p className={s.caps}>02 &nbsp; / &nbsp; Four areas of focus</p>
        <div className={s.split}>
          <h2 id="comparison-title">
            Rldcoin <em>vs. Bitcoin</em>
          </h2>
          <p>
            <strong className={m.motto}>
              One&nbsp;Humanity. Many&nbsp;Worlds. One&nbsp;Currency.
            </strong>
            Could crew members light-years from home earn and spend the same
            currency as their families on Earth?
          </p>
        </div>
        <table className={m.comparison} aria-labelledby="comparison-title">
          <thead>
            <tr>
              <th scope="col">Focus</th>
              <th scope="col">Bitcoin</th>
              <th scope="col">Rldcoin</th>
              <th scope="col">What it means in space</th>
            </tr>
          </thead>
          <tbody>
            {directions.map(
              ({
                feature,
                stage,
                bitcoin,
                bitcoinDetail,
                rld,
                detail,
                benefit,
              }) => (
                <tr key={feature}>
                  <th scope="row">
                    {feature}
                    <span className={m.stage} data-stage={stage}>
                      {stage === "client" ? "In the client" : "Research goal"}
                    </span>
                  </th>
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
          Like Bitcoin’s base layer, Rldcoin’s research client selects one chain
          by cumulative proof of work. Rldcoin has no live mainnet. Local
          settlement during prolonged isolation and transfers between worlds
          remain research goals.
        </p>
        <details className={m.sources}>
          <summary>Test results and sources</summary>
          <p>
            <strong>Research client.</strong> In a{" "}
            <a href="/network#client-trials">four-node trial</a> with{" "}
            <a href={`${REPOSITORY}/commit/${trialRevision}`}>
              build {trialRevision.slice(0, 8)}
            </a>
            , nodes accepted both signature schemes. An{" "}
            <a href={`${clientSource}/tools/mainnet_trial.py`}>
              independent calculation
            </a>{" "}
            matched the{" "}
            <a href={`${clientSource}/spec/V2.md#account-commitment`}>
              state root
            </a>{" "}
            in all nine blocks of the selected chain.
          </p>
          <p>
            <strong>Open questions.</strong> Under the{" "}
            <a href={`${clientSource}/spec/OPEN_POW.md#mining-and-fork-choice`}>
              current fork rules
            </a>
            , a branch with more cumulative work can replace local
            confirmations. The white paper describes how{" "}
            <a href="/whitepaper#13-five-payment-modes">local payments</a> could
            work and what{" "}
            <a href="/whitepaper#14-interstellar-payment-technology">
              interstellar settlement
            </a>{" "}
            would still require. A new instruction from Earth must physically
            reach the recipient before they can act on it.
          </p>
          <p>
            <strong>Bitcoin.</strong> See the{" "}
            <a href="https://bips.dev/340/">signature specification</a>,{" "}
            <a href="https://bips.dev/361/">migration proposal</a>,{" "}
            <a href="https://developer.bitcoin.org/reference/block_chain.html#block-headers">
              block header format
            </a>{" "}
            and{" "}
            <a href="https://developer.bitcoin.org/devguide/block_chain.html">
              chain selection and block rewards
            </a>
            . Bitcoin Core can{" "}
            <a href="https://developer.bitcoin.org/reference/rpc/gettxoutsetinfo.html">
              compute the unspent set hash locally
            </a>
            . This comparison excludes Lightning and other payment layers.
          </p>
          <p>
            <strong>Signature sizes.</strong> Rldcoin’s{" "}
            <a href={`${clientSource}/spec/SPENDING.md`}>spending rules</a> use
            two NIST signature standards,{" "}
            <a href="https://csrc.nist.gov/pubs/fips/204/final">ML-DSA</a> and{" "}
            <a href="https://csrc.nist.gov/pubs/fips/205/final">SLH-DSA</a>. The
            chosen signatures occupy 3,309 and 16,224 bytes respectively. A
            Bitcoin Schnorr signature takes 64 bytes. These figures cover
            signatures alone. Rldcoin still needs independent security review.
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
