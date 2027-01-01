import { ArrowDown, ArrowUpRight } from "lucide-react";
import { REPOSITORY, WEBSITE_REPOSITORY } from "@/lib/site";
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

const differences = [
  {
    feature: "Native post-quantum signatures",
    bitcoin: "ECDSA and Schnorr",
    bitcoinDetail:
      "BIP 361, a proposal to migrate to post-quantum signatures, is still a draft.",
    rld: "ML-DSA-65 from block 1",
    detail: "Block 3 adds a hash-based alternative, SLH-DSA-SHA2-192s.",
    benefit:
      "The port can protect its reserves with post-quantum keys from day one. That avoids a future switch from classical keys, at the cost of larger signatures.",
  },
  {
    feature: "Spending 100 deposits",
    bitcoin: "100 inputs",
    bitcoinDetail:
      "One transaction can spend all 100 separate unspent outputs. It must reference each one.",
    rld: "One account debit",
    detail:
      "The port collects all 100 fees at one address and signs one payment from that balance.",
    benefit:
      "Extra deposits add no bytes to the supplier payment. The wallet skips coin selection and change outputs, but must number outgoing payments in order.",
  },
  {
    feature: "Checking the ledger after a delay",
    bitcoin: "Transaction Merkle root",
    bitcoinDetail:
      "Nodes track unspent outputs. The block header has no separate hash of the resulting set.",
    rld: "A state root in every block",
    detail:
      "Each block records a hash of all resulting balances, spend counters and total issuance.",
    benefit:
      "After an outage, the port can pinpoint the first block where its calculations diverge from the recorded balances. It still needs to verify each transaction.",
  },
] as const;

export function Comparison() {
  return (
    <section id="bitcoin" className={s.core} aria-labelledby="comparison-title">
      <div className="shell">
        <p className={s.caps}>02 &nbsp; / &nbsp; Three design advantages</p>
        <div className={s.split}>
          <h2 id="comparison-title">
            Rldcoin <em>vs. Bitcoin</em>
          </h2>
          <p>
            Imagine a spaceport that keeps reserves for years, collects 100
            docking fees and occasionally loses contact with the network. What
            changes if it uses Rldcoin?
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
          <summary>Test results and sources</summary>
          <p>
            <strong>One deposit vs. 100.</strong> In an{" "}
            <a
              href={`${WEBSITE_REPOSITORY}/blob/main/scripts/receipt_trial.py`}
            >
              isolated trial
            </a>{" "}
            with{" "}
            <a href={`${REPOSITORY}/commit/${trialRevision}`}>
              build {trialRevision.slice(0, 8)}
            </a>
            , two accounts received the same total. Both then paid the same
            supplier with ML-DSA-65. We held the amount, fee and spend number
            constant. Both signed payments measured 10,823 bytes in compact
            JSON. This tests how the{" "}
            <a href={`${clientSource}/src/payment.rs`}>payment format</a>{" "}
            handles repeated deposits. It does not establish lower fees or
            smaller transactions than Bitcoin.
          </p>
          <p>
            <strong>Four local nodes.</strong> A separate{" "}
            <a href="/network#client-trials">trial</a> exercised both signature
            schemes. An{" "}
            <a href={`${clientSource}/tools/mainnet_trial.py`}>
              independent calculation
            </a>{" "}
            matched the{" "}
            <a href={`${clientSource}/spec/V2.md#account-commitment`}>
              state root
            </a>{" "}
            in all nine blocks of the selected chain. A node could still be
            missing newer blocks.{" "}
            <a
              href={`${WEBSITE_REPOSITORY}/blob/main/README.md#reproduce-the-bitcoin-comparison`}
            >
              Reproduce both trials
            </a>
            .
          </p>
          <p>
            Bitcoin · <a href="https://bips.dev/340/">Signature schemes</a>,{" "}
            <a href="https://bips.dev/361/">migration proposal</a>,{" "}
            <a href="https://developer.bitcoin.org/reference/transactions.html#outpoint-the-specific-part-of-a-specific-output">
              transaction inputs
            </a>{" "}
            and{" "}
            <a href="https://developer.bitcoin.org/reference/block_chain.html#block-headers">
              block headers
            </a>
            . Bitcoin Core can{" "}
            <a href="https://developer.bitcoin.org/reference/rpc/gettxoutsetinfo.html">
              compute the unspent set hash locally
            </a>
            . The comparison excludes Lightning and other payment layers.
          </p>
          <p>
            Rldcoin’s{" "}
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
