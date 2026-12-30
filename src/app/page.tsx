import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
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
  "Interstellar peer-to-peer payments",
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
          <p className="cinematic-kicker">Rldcoin / Payment research</p>
          <h1 id="home-mission-title">
            Interstellar payments
            <br />
            <span>start locally.</span>
          </h1>
          <p className="cinematic-lead">
            How could a crew pay for supplies while Earth is out of reach?
            Rldcoin explores a shared currency that each community can verify on
            its own ledger.
          </p>
          <div className="cinematic-actions">
            <Link className="cinematic-button" href="/whitepaper">
              Read the white paper <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <Link className="cinematic-text-link" href="/how-it-works">
              Follow a payment <ArrowRight size={17} aria-hidden="true" />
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
              <Eyebrow>Inside the lab</Eyebrow>
              <h2 id="home-introduction-title">
                One reward.
                <br />
                Two local payments.
              </h2>
            </div>
            <p>
              The lab began with an empty ledger. Follow the first reward
              through two payments between three wallets. Imagine a miner buying
              supplies and the supplier paying a courier.
            </p>
          </div>
          <div className="home-basics">
            {[
              {
                icon: Pickaxe,
                title: "Alice earns 1 RLD",
                text: "Alice submits work for an open issuance slot. Once the validators certify the Mint, her wallet can verify the reward.",
              },
              {
                icon: Wallet,
                title: "Bob receives 0.6 RLD",
                text: "Alice pays Bob for supplies. The ledger records his payment, deducts fees and returns the change to Alice.",
              },
              {
                icon: BookOpenCheck,
                title: "Carol receives 0.4 RLD",
                text: "Bob spends the output he just received to pay Carol for delivery. Another node can replay all three steps and check the balances.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <article key={title}>
                <Icon size={27} strokeWidth={1.4} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <TextLink href={sources.settlement}>
            Inspect the settlement exercise
          </TextLink>
        </div>
      </section>

      <section className="research-band">
        <div className="container research-band-grid">
          <div>
            <Eyebrow light>RLD issuance</Eyebrow>
            <h2>{BUDGET}</h2>
            <p>
              The lifetime budget comes from 4,096 groups of one million slots.
              All communities share the same schedule. Unused slots can wait
              until a miner claims them.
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
              <strong>1</strong>
              <span>RLD issued per certified Mint</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section home-progress">
        <div className="container">
          <div className="section-heading">
            <div>
              <Eyebrow>Open development</Eyebrow>
              <h2>What can a node verify?</h2>
            </div>
            <p>
              The same ledger went on to record 30 payments in total and two
              changes of validators. Five processes on one machine agreed on all
              three wallet balances after a restart.
            </p>
          </div>
          <div className="progress-grid">
            <article>
              <h3>Local verification</h3>
              <p>
                See how the ledger keeps its history when validators change and
                how an offline verifier checks each handoff.
              </p>
              <TextLink href="/network">Review the lab results</TextLink>
            </article>
            <article>
              <h3>Between communities</h3>
              <p>
                Pause a relay in the interactive map to see how a proposed route
                depends on contact between neighbors.
              </p>
              <TextLink href="/node-network">Explore the relay map</TextLink>
            </article>
            <article>
              <h3>Research client</h3>
              <p>
                Start with the offline preview or set up a fresh, isolated
                domain to examine the evidence behind a payment.
              </p>
              <TextLink href="/developers">Open the developer guide</TextLink>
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
