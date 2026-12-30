import Link from "next/link";
import {
  ArrowRight,
  Download,
  BookOpenCheck,
  Pickaxe,
  Wallet,
} from "lucide-react";
import { Button, Eyebrow, TextLink } from "@/components/ui";
import { HeroVideo } from "@/components/hero-video";
import {
  BUDGET,
  INTRO,
  WHITEPAPER_PDF,
  pageMetadata,
  SITE,
  sources,
} from "@/lib/site";

export const metadata = pageMetadata(
  "Open mining and peer-to-peer payments",
  INTRO,
  "/",
);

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
          <p className="cinematic-kicker">Rldcoin / Open proof of work</p>
          <h1 id="home-mission-title">
            Anyone can mine.
            <br />
            <span>Every node verifies.</span>
          </h1>
          <p className="cinematic-lead">
            Run a full node and mine research RLD without registration or a
            starting balance. Explore how peer-to-peer payments could work
            across interstellar distances.
          </p>
          <div className="cinematic-actions">
            <Link className="cinematic-button" href="/download">
              Download client <Download size={18} aria-hidden="true" />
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
              <Eyebrow>The first two blocks</Eyebrow>
              <h2 id="home-introduction-title">
                One payment.
                <br />
                Three nodes.
              </h2>
            </div>
            <p>
              In a local test, Alice mined the first block and sent a quarter of
              her reward to Bob. After a restart, all three nodes agreed on who
              owned each of the 2 RLD issued.
            </p>
          </div>
          <div className="home-basics">
            {[
              {
                icon: Pickaxe,
                title: "Alice earns 1 RLD",
                text: "Alice mines a valid block on an empty ledger. Each node checks the proof of work before it credits her address.",
              },
              {
                icon: Wallet,
                title: "Bob receives 0.25 RLD",
                text: "Alice signs a payment offline. Her node relays it to a peer. Once mined, the payment costs Alice 0.25 RLD plus a fee of 17 atoms.",
              },
              {
                icon: BookOpenCheck,
                title: "The miner collects the fee",
                text: "The next miner earns 1 RLD plus those 17 atoms. Only the block reward adds to supply. Any node can replay both blocks to check the totals.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <article key={title}>
                <Icon size={27} strokeWidth={1.4} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <TextLink href={sources.trial}>Inspect the network test</TextLink>
        </div>
      </section>

      <section className="research-band">
        <div className="container research-band-grid">
          <div>
            <Eyebrow light>RLD issuance</Eyebrow>
            <h2>{BUDGET}</h2>
            <p>
              The ledger starts empty. Each block can issue up to 1 RLD. Unused
              slots stay open. Once the last reward is issued, miners can still
              earn transaction fees.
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
              <Eyebrow>From Earth to orbit</Eyebrow>
              <h2>What if contact breaks?</h2>
            </div>
            <p>
              During a long disconnection, miners can build different histories.
              When they reconnect, each node follows the valid branch with the
              most cumulative work. A payment on the other branch can disappear.
            </p>
          </div>
          <div className="progress-grid">
            <article>
              <h3>Competing branches</h3>
              <p>
                See how nodes recovered from a restart and switched branches in
                a controlled test on one machine.
              </p>
              <TextLink href="/network">Review the lab results</TextLink>
            </article>
            <article>
              <h3>Between communities</h3>
              <p>
                Pause a relay in the interactive map to see how a proposed route
                depends on contact between neighbors.
              </p>
              <TextLink href="/node-network#relay-atlas">
                Explore the relay map
              </TextLink>
            </article>
            <article>
              <h3>Post-quantum signatures</h3>
              <p>
                Use ML-DSA-65 to sign a payment offline. Relay the signed file
                from another machine while the spending key stays with you.
              </p>
              <TextLink href="/developers#payments">
                Try a signed payment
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
