import {
  ArrowDown,
  ArrowUpRight,
  ChevronDown,
  DatabaseBackup,
  ListChecks,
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
              <ShieldCheck aria-hidden /> Post-quantum keys
            </h3>
            <dl>
              <dt>Rldcoin</dt>
              <dd>
                <strong>2 options</strong> Both signature types are designed to
                resist quantum attacks. One works from the first block.
              </dd>
              <dt>Bitcoin</dt>
              <dd>
                Uses traditional signatures. A move to post-quantum keys is
                still a proposal.
              </dd>
            </dl>
          </article>
          <article>
            <h3>
              <DatabaseBackup aria-hidden /> Offline repair
            </h3>
            <dl>
              <dt>Rldcoin</dt>
              <dd>
                <strong>1 archive</strong> Built-in error correction lets a crew
                repair limited damage without waiting years for a new copy from
                Earth.
              </dd>
              <dt>Bitcoin</dt>
              <dd>
                Bitcoin Core can rebuild from intact block files. Damaged blocks
                may need another copy.
              </dd>
            </dl>
          </article>
          <article>
            <h3>
              <ListChecks aria-hidden /> Balance checks
            </h3>
            <dl>
              <dt>Rldcoin</dt>
              <dd>
                <strong>Every block</strong> A fingerprint of all balances helps
                you find the first mismatch when you replay the ledger years
                later.
              </dd>
              <dt>Bitcoin</dt>
              <dd>
                The block header summarizes transactions. Each node checks
                spending and tracks unspent funds locally.
              </dd>
            </dl>
          </article>
        </div>
        <p className={m.limit}>
          Rldcoin has no live mainnet. This comparison covers its proposed rules
          and research client alongside Bitcoin’s base layer and Bitcoin Core.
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
            , we verified payments using both{" "}
            <a href={`${clientSource}/spec/SPENDING.md`}>signature types</a>.
            The proposed rules allow lattice-based{" "}
            <a href="https://csrc.nist.gov/pubs/fips/204/final">ML-DSA-65</a>{" "}
            from block 1 and hash-based{" "}
            <a href="https://csrc.nist.gov/pubs/fips/205/final">
              SLH-DSA-SHA2-192s
            </a>{" "}
            from block 3. Bitcoin uses ECDSA and{" "}
            <a href="https://bips.dev/340/">Schnorr</a>. Its{" "}
            <a href="https://bips.dev/361/">post-quantum migration proposal</a>{" "}
            is a draft. Rldcoin still needs independent security review.
          </p>
          <p>
            <strong>Repairing a damaged archive.</strong> In a{" "}
            <a href={`${clientSource}/tests/archive_storage.rs#L80-L154`}>
              local test
            </a>
            , we damaged a signed block and a public key. One complete, readable
            archive restored the balances and both branches offline. Rldcoin’s{" "}
            <a
              href={`${clientSource}/spec/ARCHIVE.md#local-protection-rldxor01`}
            >
              built-in error correction
            </a>{" "}
            can repair one damaged data page per group when the record header,
            checksum and recovery data are intact. Missing records may still
            require a backup. Bitcoin Core can{" "}
            <a href="https://github.com/bitcoin/bitcoin/blob/v32.1/src/init.cpp#L544-L545">
              rebuild from local block files
            </a>
            .
          </p>
          <p>
            <strong>Checking the ledger years later.</strong> Rldcoin’s{" "}
            <a href={`${clientSource}/spec/V2.md#account-commitment`}>
              state root
            </a>{" "}
            covers balances, spending counters and total issuance. An
            independent{" "}
            <a href={`${clientSource}/tools/mainnet_trial.py#L20-L75`}>
              calculation
            </a>{" "}
            matched the state roots of all nine blocks in our trial. Bitcoin’s{" "}
            <a href="https://developer.bitcoin.org/reference/block_chain.html#block-headers">
              block header
            </a>{" "}
            commits to transactions. Bitcoin Core can calculate a{" "}
            <a href="https://bitcoincore.org/en/doc/31.0.0/rpc/blockchain/gettxoutsetinfo/">
              local hash of unspent outputs
            </a>
            .
          </p>
          <p>
            <strong>Sending large keys over a slow link.</strong> Rldcoin’s
            post-quantum signatures are larger than Bitcoin’s. Within one{" "}
            <a href={`${clientSource}/spec/OPEN_POW.md#negotiated-relay`}>
              batch of blocks
            </a>
            , a later block can reuse a 1,952-byte ML-DSA-65 public key through
            a <a href={`${clientSource}/src/peer/wire.rs`}>6-byte reference</a>.
            That figure covers only the reference. Both systems send{" "}
            <a href="https://developer.bitcoin.org/reference/transactions.html#raw-transaction-format">
              binary data
            </a>
            . Bitcoin also supports{" "}
            <a href="https://bips.dev/152/">compact block relay</a>. We have no
            direct comparison of total bandwidth on the same workload.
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
