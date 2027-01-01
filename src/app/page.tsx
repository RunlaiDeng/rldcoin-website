import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  GitCommitHorizontal,
  FileDown,
  CircleCheck,
  ShieldCheck,
  DatabaseBackup,
  Coins,
  Timer,
  ScanLine,
} from "lucide-react";
import {
  HOME_TITLE,
  INTRO,
  SITE,
  WHITEPAPER_PDF,
  BUDGET,
  CLIENT_REVISION,
  CLIENT_VERSION,
  FORUM,
  REPOSITORY,
  sources,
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
          src="/images/probe.webp"
          className={s.sky}
          width="1921"
          height="819"
          fetchPriority="high"
          alt="Illustration of a communications spacecraft over the sunlit edge of Earth"
        />
        <div className={"shell " + s.heroInner}>
          <div className={s.pitch}>
            <a href="/network" className={s.caps}>
              <span className={s.beacon} /> Research network{" "}
              <span className={s.version}>rld {CLIENT_VERSION}</span>
              <ArrowUpRight size={14} />
            </a>
            <h1 id="mission">
              A peer-to-peer <br />
              currency for <br />
              <em>interstellar payments.</em>
            </h1>
            <p>
              Rldcoin aims to help human civilization expand beyond Earth.
              Wherever we travel, we should be able to pay each other using the
              same currency.
            </p>
            <div className={s.actions}>
              <a href="/whitepaper" className={s.primary}>
                <BookOpen size={18} />
                Read the white paper
              </a>
              <a href="#voyage" className={s.secondary}>
                Follow a payment <ArrowRight size={17} />
              </a>
            </div>
          </div>
          <div className={s.horizon}>
            <a href="#vision">
              <ArrowDown size={17} /> Explore the vision
            </a>
            <span>
              Research only. No mainnet. Test RLD has no monetary value.
            </span>
          </div>
        </div>
      </section>

      <section
        id="protocol"
        className={"shell " + s.block}
        aria-labelledby="core-title"
      >
        <div id="what-is-rldcoin" className={s.split}>
          <div>
            <p className={s.caps}>The node today</p>
            <h2 id="core-title">
              What can you <em>verify?</em>
            </h2>
          </div>
          <p>
            The core protocol is frozen. You can mine, send and verify test RLD
            within a single research network. Every full node checks the same
            rules, from the first reward to the latest payment.
          </p>
        </div>
        <div className={s.facts}>
          {(
            [
              [
                Coins,
                "Lifetime issuance limit",
                BUDGET,
                "The ledger starts empty. Miners can earn up to 1 RLD per accepted block.",
                "/rld",
              ],
              [
                ShieldCheck,
                "Payment signatures",
                "ML-DSA-65",
                "The default client uses a post-quantum signature to authorize each payment.",
                "/how-it-works",
              ],
              [
                Timer,
                "Target block interval",
                "10 seconds",
                "Mining time varies. A payment can still be reversed if a stronger branch replaces it.",
                "/node-network",
              ],
            ] as const
          ).map(([Icon, label, value, detail, url]) => (
            <a key={url} href={url}>
              <div>
                <Icon size={23} strokeWidth={1.6} />
                <ArrowUpRight size={18} />
              </div>
              <span>{label}</span>
              <strong>{value}</strong>
              <p>{detail}</p>
            </a>
          ))}
        </div>
        <div className={s.build}>
          <a href={sources.revision}>
            <GitCommitHorizontal size={20} />
            {CLIENT_REVISION.slice(0, 8)}
          </a>
          <a href={sources.evidence}>
            <CircleCheck size={17} />
            Tests on Linux, macOS and Windows
          </a>
          <a href="/network#client-trials" className={s.inline}>
            View test results <ArrowRight size={17} />
          </a>
        </div>
      </section>
      <Comparison />
      <Vision />
      <section
        className={"shell " + s.future}
        id="interstellar"
        aria-labelledby="future-title"
      >
        <div className={s.split}>
          <div>
            <p className={s.caps}>A thought experiment</p>
            <h2 id="future-title">
              A payment to <em>Proxima Centauri.</em>
            </h2>
          </div>
          <p>
            Imagine ordering a replacement part from a shop near another star.
            What would the shop see, and when would you hear back? No
            interstellar payment route is live today.
          </p>
        </div>
        <Voyage />
        <div className={s.modes}>
          <div>
            <p className={s.caps}>Future applications</p>
            <h2>
              Five ways to use <em>one ledger.</em>
            </h2>
            <p>
              These five proposed payment modes all use ordinary RLD transfers.
              The wallet helps decide when to sign. The network carries the
              message.
            </p>
            <a className={s.inline} href="/whitepaper#13-five-payment-modes">
              Read the proposal <ArrowUpRight size={17} />
            </a>
          </div>
          <div className={s.modeList}>
            {modes.map(([title, feature, tech, description], index) => (
              <details key={title} open={index === 0} name="use-cases">
                <summary>
                  <span>0{index + 1}</span>
                  <h3>{title}</h3>
                  <ChevronDown size={21} />
                </summary>
                <p>{feature}</p>
                <p>
                  <strong>{tech}.</strong> {description}
                </p>
              </details>
            ))}
          </div>
        </div>
        <div className={s.row}>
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
      <section id="goals" aria-labelledby="goal-title" className={s.goals}>
        <div className={"shell " + s.block}>
          <div className={s.split}>
            <div>
              <p className={s.caps}>Design principles</p>
              <h2 id="goal-title">Eight goals for Rldcoin.</h2>
            </div>
            <p>
              Generations after the first ship lands, people born on another
              world should be able to verify the money they inherit without
              depending on the founders.
            </p>
          </div>
          <ol className={s.goalList}>
            {principles.map(([title, body], index) => (
              <li key={title}>
                <span aria-hidden>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
          <a className={s.inline} href="/whitepaper#eight-design-goals">
            Read all eight design goals <ArrowRight size={16} />
          </a>
        </div>
      </section>
      <section
        id="community"
        className={s.community}
        aria-labelledby="community-title"
      >
        <div className={"shell " + s.block}>
          <p className={s.caps}>Community</p>
          <h2 id="community-title">
            Join the <em>conversation.</em>
          </h2>
          <p>
            Bring a question, share your node results or propose a change. If
            the forum is offline, use GitHub Issues.
          </p>
          <div className={s.actions}>
            <a href={FORUM} className={s.primary}>
              Open forum <ArrowUpRight size={18} />
            </a>
            <a href={REPOSITORY + "/issues"} className={s.secondary}>
              GitHub Issues <ArrowUpRight size={17} />
            </a>
          </div>
          <div className={s.resources}>
            <a href={WHITEPAPER_PDF}>
              <FileDown />
              White paper PDF
              <ArrowUpRight size={17} />
            </a>
            <a href="/developers">
              <ScanLine />
              Run a node
              <ArrowUpRight size={17} />
            </a>
            <a href="/node-network#full-archive">
              <DatabaseBackup />
              Recover a ledger
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
