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
    "Pay a nearby repair shop. The shop can see your signed payment before a miner includes it in a block.",
    "Confirmation",
    "The shop’s wallet would show the block and later confirmations. A local payment can still be reversed if the network splits.",
  ],
  [
    "Direct interstellar transfers",
    "Use a distant shop’s usual RLD address. The same signed payment could travel by radio, laser or a ship carrying a file.",
    "Delay-tolerant networking",
    "Relays could store messages until a link opens. The recipient checks the transaction in the ledger history it receives.",
  ],
  [
    "Preauthorized payments",
    "Before leaving Earth, sign a payment to a particular supplier for an agreed amount. Send it when the parts arrive.",
    "Delayed broadcast",
    "Whoever holds the signed transaction can broadcast it. The network still checks the balance and spending sequence when it processes the payment.",
  ],
  [
    "AI agent payments",
    "Let an assistant compare offers and prepare an order for your approval.",
    "Independent signing",
    "Your wallet would display the recipient, amount and fee for you to check before signing. The assistant would never need your spending keys.",
  ],
  [
    "Travel funds",
    "Take your wallet on board. During the voyage, see the last balance you verified and which payments are still pending.",
    "Receipts and reconciliation",
    "When contact returns, the wallet would check the new blocks and update the payment history. A delivery receipt alone cannot change a balance.",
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
              Rldcoin aims to help human civilization expand beyond Earth. Our
              goal is to use the same currency and the same payment rules as
              human communication reaches other worlds.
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
              <Orbit size={17} strokeWidth={1.5} /> Follow a payment{" "}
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
              The core protocol is frozen. Every full node checks the same rules
              for mining, issuance and signed transfers. Today, payments work
              within a single research network. Future communication links can
              carry those messages without changing how a node verifies money.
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
            Five ways to use <em>one ledger.</em>
          </h2>
          <p>
            These five proposed payment modes use ordinary RLD transfers.
            Wallets can help people decide when to sign. Communication networks
            can carry what they sign. Only a valid transaction in the selected
            history moves funds. No interstellar payment route is live today.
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
                Follow one RLD from issuance to payment. See what a distant
                recipient can verify when a signal arrives.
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
