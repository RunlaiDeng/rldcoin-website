import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  FileText,
  MessagesSquare,
  Orbit,
  Radio,
} from "lucide-react";
import {
  HOME_TITLE,
  INTRO,
  SITE,
  WHITEPAPER_PDF,
  BUDGET,
  REPOSITORY,
  pageMetadata,
} from "@/lib/site";
import { Voyage } from "@/components/voyage";
import { Comparison, Vision } from "@/components/mission";
import s from "./home.module.css";

export const metadata = pageMetadata(HOME_TITLE, INTRO, "/");
const principles = [
  [
    "Radical simplicity",
    "Keep the rules simple enough for independent teams to understand, implement and verify.",
  ],
  [
    "Maximum decentralization",
    "Let anyone mine, run a node and check the ledger without needing permission.",
  ],
  [
    "Minimal node costs",
    "Keep storage, bandwidth and computing needs low enough for ordinary hardware.",
  ],
  [
    "Maximum data resilience",
    "Recover every stored branch and its balances offline from one surviving complete archive.",
  ],
  [
    "A stable economic model",
    "Keep issuance predictable over the long term and sustain mining incentives after the last subsidy.",
  ],
  [
    "Post-quantum security",
    "Use post-quantum signatures and allow cryptographic algorithms to evolve while preserving historical verification.",
  ],
  [
    "Independence from the founders",
    "Keep the network running even if the founders stop maintaining the software.",
  ],
  [
    "Freedom to build",
    "Let anyone create new payment systems on RLD and verify the history they rely on.",
  ],
] as const;

const modes = [
  [
    "Local payments",
    "Pay a repair shop aboard a ship. The shop could buy parts with the proceeds while Earth is out of contact.",
    "Local settlement",
    "A functioning local ledger would confirm payments from funds already allocated to the ship.",
  ],
  [
    "Direct interstellar transfers",
    "Choose a distant recipient and follow a transfer from reservation to confirmation. Every new instruction takes time to reach the destination.",
    "Delay-tolerant networking",
    "Relays could store, forward and resume signed messages. The destination would verify a final lock at the source, then credit each transfer ID only once.",
  ],
  [
    "Preauthorized payments",
    "Arrange for a supplier to be paid locally after a delivery passes inspection, even if the link to Earth goes down.",
    "Conditional authorization",
    "The destination needs the budget in advance. A local verifier would check the payee, amount, delivery evidence and remaining allowance.",
  ],
  [
    "AI agent payments",
    "Let a destination agent compare offers and book a room before you arrive. Give it a spending limit and keep a record of every order.",
    "Independent signing",
    "A separate signer would enforce the budget and merchant restrictions across restarts. The AI model would never hold the spending keys.",
  ],
  [
    "Travel funds",
    "Divide a budget between home, a vessel and a destination. See exactly which part is available in each place.",
    "Receipts and reconciliation",
    "A wallet would distinguish message delivery from a ledger credit, reconcile receipts and keep disputed funds unavailable. A missing reply alone would never trigger a refund.",
  ],
] as const;

export default function Home() {
  return (
    <div className="landing">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Rldcoin",
            url: SITE,
            inLanguage: "en",
            description: INTRO,
          }),
        }}
      />
      <section className={s.hero} aria-labelledby="mission">
        <img
          src="/images/rings.webp"
          className={s.sky}
          width={1672}
          height={941}
          fetchPriority="high"
          alt=""
        />
        <div className={"shell " + s.heroInner}>
          <div className={s.pitch}>
            <p className={s.caps}>
              <span className={s.beacon} /> RLD &nbsp; / &nbsp; Open research
            </p>
            <h1 id="mission">
              A peer-to-peer <br />
              currency for <br />
              <em>interstellar payments.</em>
            </h1>
            <p className={s.lead}>
              Rldcoin aims to help human civilization expand beyond Earth. We’re
              exploring how people could trade locally and send money between
              worlds, even when messages take years to arrive.
            </p>
            <div className={s.actions}>
              <a href="#vision" className={s.primary}>
                Explore the vision <ArrowDown size={17} />
              </a>
              <a href="#bitcoin" className={s.secondary}>
                Compare with Bitcoin
              </a>
            </div>
          </div>
          <div className={s.horizon}>
            <p>
              Research network only. No mainnet. Test RLD has no monetary value.
            </p>
            <a href="#voyage">
              <Orbit size={17} strokeWidth={1.5} /> Simulate a voyage{" "}
              <ArrowDownRight size={16} />
            </a>
          </div>
        </div>
      </section>

      <Vision />
      <Comparison />

      <section
        id="goals"
        aria-labelledby="goal-title"
        className={"shell " + s.goals}
      >
        <div className={s.intro}>
          <p className={s.caps}>03 &nbsp; / &nbsp; Project goals</p>
          <h2 id="goal-title">Eight design goals</h2>
          <p>
            Generations after the first ship lands, people born on another world
            should be able to verify the money they inherit, run their own nodes
            and build payment systems without depending on the founders.
          </p>
          <a className={s.inline} href="/whitepaper#eight-design-goals">
            Read the design goals <ArrowUpRight size={16} />
          </a>
        </div>
        <ol className={s.goalList}>
          {principles.map(([title, body], index) => (
            <li key={title}>
              <span aria-hidden="true">0{index + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="protocol" className={s.core} aria-labelledby="core-title">
        <div className="shell" id="what-is-rldcoin">
          <p className={s.caps}>04 &nbsp; / &nbsp; The protocol today</p>
          <div className={s.split}>
            <h2 id="core-title">
              Why keep the <em>core small?</em>
            </h2>
            <p>
              Every full node checks the same rules for mining, issuance and
              signed transfers. A developer can verify the ledger without a
              wallet and build an application without requiring everyone else to
              install it. Today, transfers work within a single research
              network.
            </p>
          </div>
          <div className={s.facts}>
            <a href="/rld">
              <span>
                Lifetime issuance limit <ArrowUpRight size={18} />
              </span>
              <strong>{BUDGET}</strong>
              <p>
                The ledger starts empty. Anyone can mine, and every full node
                checks how much each block may issue.
              </p>
            </a>
            <a href="/how-it-works">
              <span>
                Payment signatures <ArrowUpRight size={18} />
              </span>
              <strong>ML-DSA-65</strong>
              <p>
                Owners authorize transfers with post-quantum signatures. Nodes
                verify the amount, spending sequence and balance.
              </p>
            </a>
            <a href="/node-network#full-archive">
              <span>
                Offline recovery <ArrowUpRight size={18} />
              </span>
              <strong>One archive</strong>
              <p>
                A complete, readable archive can rebuild the history it holds.
                It cannot recover lost spending keys or unseen blocks.
              </p>
            </a>
          </div>
          <div className={s.row}>
            <a className={s.inline} href="/developers">
              Run a node <ArrowUpRight size={16} />
            </a>
            <a className={s.inline} href="/network">
              Review the tests <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>

      <section
        className={"shell " + s.future}
        id="interstellar"
        aria-labelledby="future-title"
      >
        <p className={s.caps}>05 &nbsp; / &nbsp; Future applications</p>
        <div className={s.split}>
          <h2 id="future-title">
            Five ways to pay <em>across worlds.</em>
          </h2>
          <p>
            A settlement that once bought parts from Earth might one day supply
            the next ship. These five proposed payment modes explore how that
            trade could work. Transfers between networks still need compatible
            settlement rules. No interstellar payment route is live today.
          </p>
        </div>
        <Voyage />
        <div className={s.modeList}>
          {modes.map(([title, feature, tech, description], index) => (
            <article key={title}>
              <div>
                <span className={s.serial}>0{index + 1}</span>
                <h3>{title}</h3>
              </div>
              <p>{feature}</p>
              <p>
                <strong>{tech}</strong>
                {description}
              </p>
            </article>
          ))}
        </div>
        <div className={s.row}>
          <a className={s.inline} href="/whitepaper#13-five-payment-modes">
            Five payment modes <ArrowUpRight size={16} />
          </a>
          <a
            className={s.inline}
            href="/whitepaper#14-interstellar-payment-technology"
          >
            Interstellar payment technology <ArrowUpRight size={16} />
          </a>
          <a className={s.inline} href="/node-network#relay-atlas">
            Relay routes <ArrowUpRight size={16} />
          </a>
        </div>
      </section>

      <section
        id="community"
        className={s.community}
        aria-labelledby="community-title"
      >
        <div className="shell">
          <p className={s.caps}>06 &nbsp; / &nbsp; Participate</p>
          <h2 id="community-title">
            Read, test, <em>discuss.</em>
          </h2>
          <div className={s.shelf}>
            <div>
              <FileText />
              <h3>White paper</h3>
              <p>
                Follow one RLD from issuance to payment. Explore what a future
                interstellar network would have to prove.
              </p>
              <a href="/whitepaper">
                Read online <ArrowUpRight size={17} />
              </a>
              <a href={WHITEPAPER_PDF}>
                PDF · 16 pages <ArrowDown size={17} />
              </a>
            </div>
            <div>
              <Radio />
              <h3>Research client</h3>
              <p>
                Run a node on your computer, verify balances and rehearse a
                transfer with test RLD.
              </p>
              <a href="/download">
                Get the client <ArrowUpRight size={17} />
              </a>
              <a href={REPOSITORY}>
                GitHub <ArrowUpRight size={17} />
              </a>
            </div>
            <div>
              <MessagesSquare />
              <h3>Forum</h3>
              <p>
                Discuss the protocol, ask about running a node or propose a new
                use for RLD. GitHub is available if the forum is offline.
              </p>
              <a href="https://forum.rldcoin.com/">
                Open forum <ArrowUpRight size={17} />
              </a>
              <a href={REPOSITORY + "/issues"}>
                GitHub Issues <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
