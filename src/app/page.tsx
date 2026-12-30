import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Button, Eyebrow, TextLink } from "@/components/ui";
import { MintExample } from "@/components/mint-example";
import { HeroVideo } from "@/components/hero-video";
import {
  BUDGET,
  HOME_TITLE,
  INTRO,
  WHITEPAPER_PDF,
  pageMetadata,
  SITE,
  sources,
} from "@/lib/site";

export const metadata = pageMetadata(HOME_TITLE, INTRO, "/");

const goals = [
  [
    "Radical simplicity",
    "Keep the rules simple enough for anyone to understand, implement and verify.",
  ],
  [
    "Maximum decentralization",
    "Let anyone mine, run a node and check the ledger without a central authority’s permission.",
  ],
  [
    "Minimal node costs",
    "Keep storage, bandwidth and computing needs low enough to run a full node on everyday hardware.",
  ],
  [
    "Maximum data resilience",
    "Rebuild the ledger and balances offline even if only one complete archive survives.",
  ],
  [
    "A stable economic model",
    "Keep issuance predictable over the long term and sustain mining incentives even after the last RLD is issued.",
  ],
  [
    "Post-quantum security",
    "Resist quantum attacks and allow cryptographic algorithms to evolve while keeping past transactions verifiable.",
  ],
  [
    "Independence from the founders",
    "Keep the network running on its own even if the founders stop maintaining the software.",
  ],
  [
    "Freedom to build",
    "Let anyone create new payment systems on RLD without asking for permission.",
  ],
] as const;

export default function Home() {
  return (
    <>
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
      <section
        className="cinematic-hero home-horizon"
        aria-labelledby="home-mission-title"
      >
        <HeroVideo />
        <div className="cinematic-shade" aria-hidden="true" />
        <div className="container cinematic-hero-content">
          <p className="cinematic-kicker">Rldcoin / Our vision</p>
          <h1 id="home-mission-title">
            A peer-to-peer currency <span>for interstellar payments.</span>
          </h1>
          <p className="cinematic-lead">
            People on distant worlds should be able to send RLD directly to one
            another and verify each payment for themselves.
          </p>
          <div className="cinematic-actions">
            <a className="cinematic-button" href="#goals">
              Explore our goals <ArrowDown size={18} aria-hidden="true" />
            </a>
            <Link className="cinematic-text-link" href="/whitepaper">
              Read the white paper <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <p className="home-reality">
            Today, transfers work only within a single research network. No
            mainnet has launched. Test RLD has no monetary value.
          </p>
        </div>
      </section>

      <section
        id="goals"
        className="section home-goals soft-section"
        aria-labelledby="home-goals-title"
      >
        <div className="container">
          <h2 id="home-goals-title">Eight design goals</h2>
          <ol>
            {goals.map(([title, description], index) => (
              <li key={title}>
                <span aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="section home-introduction"
        id="what-is-rldcoin"
        aria-labelledby="home-introduction-title"
      >
        <div className="container">
          <div className="section-heading">
            <div>
              <Eyebrow>The base protocol</Eyebrow>
              <h2 id="home-introduction-title">How much can one block mint?</h2>
            </div>
            <p>
              The base protocol acts as a digital mine and mint. Anyone can
              mine. One issuance slot opens every second until the limit is
              reached. A block can use one open slot to mint 1 RLD. Every full
              node checks that amount.
            </p>
          </div>
          <MintExample>
            <TextLink href={sources.issuance}>
              Check the issuance rule in code
            </TextLink>
          </MintExample>
        </div>
      </section>

      <section className="research-band">
        <div className="container research-band-grid">
          <div>
            <Eyebrow light>Lifetime issuance limit</Eyebrow>
            <h2>{BUDGET}</h2>
            <p>
              The ledger starts empty. No RLD is set aside for a founder,
              investor or treasury. At the target pace of one block every ten
              seconds, issuing the full supply would take about 1,298 years.
            </p>
            <Button href="/rld" light>
              Explore the schedule
            </Button>
          </div>
          <div className="research-facts">
            <div>
              <strong>0</strong>
              <span>RLD allocated at the start</span>
            </div>
            <div>
              <strong>1</strong>
              <span>
                new slot opens per second across the network until all slots are
                open
              </span>
            </div>
            <div>
              <strong>10 s</strong>
              <span>
                target time between blocks, with difficulty reviewed every 32
                blocks
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section home-progress">
        <div className="container">
          <div className="section-heading">
            <div>
              <Eyebrow>After issuance</Eyebrow>
              <h2>Who owns each RLD?</h2>
            </div>
            <p>
              A full node follows the valid history with the most cumulative
              work. Anyone can replay it to check which transfers count and what
              each address holds. A stronger branch can change the result.
            </p>
          </div>
          <div className="progress-grid">
            <article>
              <h3>Signed transfers</h3>
              <p>
                Owners sign transfers with ML-DSA-65, a post-quantum signature
                scheme. Follow a quarter of a research RLD from Alice’s mining
                reward to Bob’s account.
              </p>
              <TextLink href="/how-it-works">Follow the transfer</TextLink>
            </article>
            <article>
              <h3>One surviving archive</h3>
              <p>
                One complete, readable archive can rebuild every branch it
                stored and recover balances offline. It cannot recover wallet
                keys or blocks the node never received.
              </p>
              <TextLink href="/node-network#full-archive">
                See how recovery works
              </TextLink>
            </article>
            <article>
              <h3>Future payment systems</h3>
              <p>
                Anyone can build on RLD. Retail payments, digital cash, AI
                agents and interstellar payments would each need their own
                applications. The current ledger supports transfers within one
                network only.
              </p>
              <TextLink href="/about#future-applications">
                Explore future applications
              </TextLink>
            </article>
          </div>
        </div>
      </section>
      <section className="home-further-reading soft-section">
        <div className="container">
          <p>Rldcoin white paper</p>
          <div>
            <TextLink href="/whitepaper">Read online</TextLink>
            <TextLink href={WHITEPAPER_PDF}>Download PDF</TextLink>
          </div>
        </div>
      </section>
    </>
  );
}
