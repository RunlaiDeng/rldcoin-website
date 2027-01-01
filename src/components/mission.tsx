import {
  ArrowDown,
  ArrowUpRight,
  Binary,
  ChevronDown,
  ShieldCheck,
} from "lucide-react";
import { CLIENT_REVISION, REPOSITORY } from "@/lib/site";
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

export function Comparison() {
  return (
    <section id="bitcoin" className={s.core} aria-labelledby="comparison-title">
      <div className="shell">
        <p className={s.caps}>02 &nbsp; / &nbsp; Payments in deep space</p>
        <div className={s.split + " " + m.heading}>
          <h2 id="comparison-title">
            Rldcoin <em>vs. Bitcoin</em>
          </h2>
          <p className={m.motto}>
            One&nbsp;Humanity. Many&nbsp;Worlds. One&nbsp;Currency.
          </p>
        </div>
        <div className={m.comparison}>
          <article>
            <h3>
              <ShieldCheck aria-hidden /> Post-quantum signatures
            </h3>
            <dl>
              <dt>Rldcoin</dt>
              <dd>
                <strong>2 ways</strong> to sign a payment with a
                quantum-resistant key.
              </dd>
              <dt>Bitcoin</dt>
              <dd>
                Uses traditional signatures today. A post-quantum upgrade is
                still a proposal.
              </dd>
            </dl>
          </article>
          <article>
            <h3>
              <Binary aria-hidden /> Compact binary data
            </h3>
            <dl>
              <dt>Rldcoin</dt>
              <dd>
                <strong>6 bytes</strong> to reuse a 1,952-byte public key in the
                same batch of blocks.
              </dd>
              <dt>Bitcoin</dt>
              <dd>
                Also sends binary data. Its compact blocks can skip transactions
                a node already has.
              </dd>
            </dl>
          </article>
        </div>
        <p className={m.limit}>
          The 6 bytes cover only the key reference. Rldcoin’s signatures are
          larger than Bitcoin’s. Rldcoin has no live mainnet.
        </p>
        <details className={m.sources}>
          <summary>
            How it works and what we tested{" "}
            <ChevronDown aria-hidden size={16} />
          </summary>
          <p>
            <strong>Signing a payment.</strong> In a{" "}
            <a href="/network#client-trials">four-node trial</a> with{" "}
            <a href={`${REPOSITORY}/commit/${CLIENT_REVISION}`}>
              Rldcoin {CLIENT_REVISION.slice(0, 8)}
            </a>
            , the proposed rules allowed{" "}
            <a href="https://csrc.nist.gov/pubs/fips/204/final">ML-DSA-65</a>{" "}
            from block 1 and{" "}
            <a href="https://csrc.nist.gov/pubs/fips/205/final">
              SLH-DSA-SHA2-192s
            </a>{" "}
            from block 3. Their{" "}
            <a href={`${clientSource}/spec/SPENDING.md`}>signatures</a> take
            3,309 and 16,224 bytes respectively. Bitcoin uses ECDSA and{" "}
            <a href="https://bips.dev/340/">64-byte Schnorr signatures</a>. Its{" "}
            <a href="https://bips.dev/361/">post-quantum migration proposal</a>{" "}
            is a draft.
          </p>
          <p>
            <strong>Sending a key once.</strong> When a spacecraft downloads a
            batch of blocks, the first block to include an ML-DSA-65 public key
            sends all 1,952 bytes. A later block in that batch can use a{" "}
            <a href={`${clientSource}/src/peer/wire.rs`}>6-byte reference</a>{" "}
            for that key. Four bytes give its position and two identify the key.
            Each block using references adds one byte to count them. The node{" "}
            <a href={`${clientSource}/spec/OPEN_POW.md#negotiated-relay`}>
              reconstructs each payment
            </a>{" "}
            and verifies every signature. The next batch starts fresh.
          </p>
          <p>
            <strong>What the numbers mean.</strong> Bitcoin also{" "}
            <a href="https://developer.bitcoin.org/reference/transactions.html#raw-transaction-format">
              transmits transactions as bytes
            </a>{" "}
            and supports <a href="https://bips.dev/152/">compact block relay</a>
            . We have no direct comparison of total bandwidth on the same
            workload. The Rldcoin client still needs independent security
            review.
          </p>
          <p>
            <strong>After a long disconnect.</strong> Neither system guarantees
            that a local payment will survive reconnection. A competing chain
            with{" "}
            <a href={`${clientSource}/spec/OPEN_POW.md#mining-and-fork-choice`}>
              more cumulative work
            </a>{" "}
            can replace it.
          </p>
        </details>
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
