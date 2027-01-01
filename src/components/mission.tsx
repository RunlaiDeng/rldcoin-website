import { ArrowDown, ArrowUpRight } from "lucide-react";
import { archive, traffic } from "@/lib/benchmarks";
import { COMPARISON_REVISION, REPOSITORY } from "@/lib/site";
import s from "@/app/home.module.css";
import m from "./mission.module.css";

const clientSource = `${REPOSITORY}/blob/${COMPARISON_REVISION}`;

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
          One currency, <em>one ledger.</em>
        </h2>
        <p>
          Rldcoin defines the rules of money. Human communications networks
          carry its messages. A payment can cross an ocean today without the
          currency knowing which cable carried it. We want the same simplicity
          when a signal crosses the space between stars.
        </p>
        <p>
          Imagine paying a repair shop near Proxima Centauri,{" "}
          <a href="https://science.nasa.gov/sun/facts/">
            4.24 light-years away
          </a>
          . You could sign an ordinary RLD payment on Earth. Even at light
          speed, the shop would wait over four years to see the transaction and
          you would wait as long again for its reply.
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
      "A crew could use post-quantum keys from departure and avoid changing key types mid-voyage. The larger signatures take more data to send.",
  },
  {
    feature: "Ledger Survivability",
    stage: "client",
    bitcoin: "Rebuild from block files",
    bitcoinDetail:
      "Bitcoin Core can reconstruct unspent outputs from a complete set of intact block files.",
    rld: "Built-in archive repair",
    detail:
      "A single complete archive can rebuild every branch it stored. Built-in error correction can repair limited damage offline.",
    benefit:
      "Repairing a damaged page on board could save years of waiting for a reply from Earth. A missing block still needs another copy.",
  },
  {
    feature: "Independent Verification",
    stage: "client",
    bitcoin: "Transaction Merkle root",
    bitcoinDetail:
      "Full nodes check each spend and track unspent outputs. The block header commits to the transactions.",
    rld: "A state root in every block",
    detail:
      "An offline verifier replays the ledger and checks balances, spend counters and total issuance against each block.",
    benefit:
      "Generations later, engineers rebuilding the software can pinpoint the first block where their calculated balances differ from the recorded state.",
  },
  {
    feature: "Radical Simplicity",
    stage: "principle",
    bitcoin: "Programmable spending",
    bitcoinDetail:
      "Bitcoin Script lets users set conditions on a payment, such as requiring signatures from multiple people.",
    rld: "One transfer type",
    detail:
      "The frozen core checks signed transfers between accounts. Wallets and communication links can evolve independently.",
    benefit:
      "A future settlement could build a verifier without implementing a scripting language. The trade-off is fewer ways to set spending conditions.",
  },
] as const;

function ClientBenchmarks() {
  return (
    <aside
      id="benchmarks"
      className={m.results}
      aria-labelledby="results-title"
    >
      <h3 id="results-title">How much data can a node save?</h3>
      <p>
        These local tests compare two versions of Rldcoin. Both verified the
        same signed payments and kept the full history.
      </p>
      <dl className={m.metrics}>
        <div>
          <dt>Less data transferred</dt>
          <dd>
            <strong>{traffic[0].batch.difference}</strong>
            In a four-node test, the sender batched payments and nodes reused
            transactions they already had. This includes three nodes syncing
            from scratch.
          </dd>
        </div>
        <div>
          <dt>Less space on disk</dt>
          <dd>
            <strong>{archive.repeated.difference}</strong>
            Across 130 blocks, 16 senders made 2,048 payments. The archive
            stored repeated public keys once and kept every signature. Short
            histories can take more space.
          </dd>
        </div>
        <div>
          <dt>Successful recovery checks</dt>
          <dd>
            <strong>
              12 <em>of</em> 12
            </strong>
            Both versions rebuilt the ledger offline from a single complete
            archive or a portable backup. Every restored chain tip and state
            root matched.
          </dd>
        </div>
      </dl>
      <a href="/network#relay-benchmarks" className={s.inline}>
        See the measurements and limits <ArrowUpRight size={16} aria-hidden />
      </a>
    </aside>
  );
}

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
            What would a crew need to keep using its money decades after leaving
            Earth?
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
                      {stage === "client"
                        ? "In the client"
                        : "Design principle"}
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
          by cumulative proof of work. Rldcoin has no live mainnet. Neither
          system guarantees that payments recorded during isolation will survive
          reconnection.
        </p>
        <details className={m.sources}>
          <summary>Test results and sources</summary>
          <p>
            <strong>Research client.</strong> In a{" "}
            <a href="/network#client-trials">four-node trial</a> with{" "}
            <a href={`${REPOSITORY}/commit/${COMPARISON_REVISION}`}>
              build {COMPARISON_REVISION.slice(0, 8)}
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
            <strong>Archive repair.</strong> Bitcoin Core can{" "}
            <a href="https://github.com/bitcoin/bitcoin/blob/v32.1/src/init.cpp#L544-L545">
              rebuild its chain state
            </a>{" "}
            from block files. Rldcoin groups the data in each block into sets of
            pages called stripes. Its{" "}
            <a
              href={`${clientSource}/spec/ARCHIVE.md#local-protection-rldxor01`}
            >
              archive format
            </a>{" "}
            can recover one damaged data page per stripe if the framing, digest
            and parity data remain intact. See the{" "}
            <a href="/whitepaper#9-recovery-from-one-surviving-archive">
              recovery procedure
            </a>
            .
          </p>
          <p>
            <strong>Design principle.</strong> Rldcoin uses{" "}
            <a href={`${clientSource}/spec/OPEN_POW.md#payments-and-issuance`}>
              a fixed set of payment fields
            </a>
            . Bitcoin uses{" "}
            <a href="https://developer.bitcoin.org/devguide/transactions.html">
              scripts to express spending conditions
            </a>
            . Both systems can use new communication links. A smaller set of
            payment rules alone cannot establish security.
          </p>
          <p>
            <strong>Limits of verification.</strong> Under the{" "}
            <a href={`${clientSource}/spec/OPEN_POW.md#mining-and-fork-choice`}>
              current fork rules
            </a>
            , a branch with more cumulative work can replace local
            confirmations. A valid archive can still be out of date. The white
            paper explains how{" "}
            <a href="/whitepaper#13-five-payment-modes">wallets</a> could show
            what they know and how{" "}
            <a href="/whitepaper#14-interstellar-payment-technology">
              communication networks
            </a>{" "}
            could deliver updates after a long interruption.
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
            . Bitcoin also supports{" "}
            <a href="https://bips.dev/152/">compact block relay</a> to avoid
            resending transactions. This comparison excludes Lightning and other
            payment layers.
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
        <ClientBenchmarks />
        <div className={s.row}>
          <a className={s.inline} href="#goals">
            Explore the eight goals <ArrowDown size={16} />
          </a>
          <a className={s.inline} href="/whitepaper#rldcoin-vs-bitcoin">
            White paper · Section 12 <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
