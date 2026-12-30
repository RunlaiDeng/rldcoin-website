import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { Button, Eyebrow, TextLink } from "@/components/ui";
import { MintExample } from "@/components/mint-example";
import { HeroVideo } from "@/components/hero-video";
import {
  BUDGET,
  INTRO,
  WHITEPAPER_PDF,
  pageMetadata,
  SITE,
  sources,
} from "@/lib/site";

export const metadata = pageMetadata("A digital mine and mint", INTRO, "/");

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
          <p className="cinematic-kicker">Rldcoin / Proof of work</p>
          <h1 id="home-mission-title">
            A digital mine.
            <br />
            <span>An open mint.</span>
          </h1>
          <p className="cinematic-lead">
            Anyone can mine RLD. Every full node checks how much a block can
            issue, who can spend it and whether the balances add up.
          </p>
          <div className="cinematic-actions">
            <Link className="cinematic-button" href="/download">
              Get the test client <Download size={18} aria-hidden="true" />
            </Link>
            <Link className="cinematic-text-link" href="/whitepaper">
              Read the white paper <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <p className="home-reality">
            No mainnet has launched. Research balances have no monetary value.
          </p>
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
              <Eyebrow>Mining and issuance</Eyebrow>
              <h2 id="home-introduction-title">How much can one block mint?</h2>
            </div>
            <p>
              One issuance slot opens every second until the limit is reached. A
              block uses one available slot to mint 1 RLD. Every full node
              rejects a block that claims even one atom too much.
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
                Retail payments, digital cash, AI agents and interstellar
                payments belong in separate applications. The current ledger
                supports transfers within one network only.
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
