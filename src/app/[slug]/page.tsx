import Link from "next/link";
import { notFound } from "next/navigation";
import { Button, Eyebrow, Note, PageHero, TextLink } from "@/components/ui";
import { TransferExplorer } from "@/components/transfer-explorer";
import { IssuanceTimeline } from "@/components/issuance-timeline";
import { NetworkStatusPanel } from "@/components/network-status";
import {
  CONTENT_REVIEW_DATE,
  BUDGET,
  OVERVIEW_PDF,
  WHITEPAPER_PDF,
  WHITEPAPER_RELEASE,
  sources,
  pages,
  pageMetadata,
  REPOSITORY,
  WEBSITE_REPOSITORY,
  faqs,
} from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = pages[slug as keyof typeof pages];
  return page ? pageMetadata(page[0], page[1], `/${slug}`) : {};
}
export default async function ContentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  switch (slug) {
    case "about":
      return <About />;
    case "rld":
      return <Money />;
    case "how-it-works":
      return <HowItWorks />;
    case "you-need-to-know":
      return <Safety />;
    case "developers":
      return <Developers />;
    case "network":
      return <Network />;
    case "resources":
      return <Resources />;
    case "faq":
      return <FAQ />;
    case "privacy":
      return <Privacy />;
    case "media-sources":
      return <MediaSources />;
    default:
      notFound();
  }
}

function About() {
  return (
    <>
      <PageHero
        eyebrow="About Rldcoin"
        title="What happens to money when contact breaks?"
        description="Rldcoin is an open-source project exploring peer-to-peer payments across long distances. It starts with a problem that can be tested on Earth."
      />
      <section className="section">
        <div className="container narrow prose">
          <h2>Buying supplies in isolation</h2>
          <p>
            Imagine a ship that can only exchange messages with Earth during
            occasional contact windows. The crew still needs to buy meals and
            pay for repairs between those windows. Asking Earth to confirm each
            purchase would leave everyone waiting.
          </p>
          <h2>One home for each balance</h2>
          <p>
            In the Rldcoin design, a community maintains its own ledger, called
            a domain. A ship could take funds assigned to its domain before
            departure. As long as enough local validators can communicate and
            verify the records, those funds can change hands aboard the ship.
          </p>
          <p>
            Each unit of RLD can be spent in only one domain at a time. A copy
            of an Earth wallet cannot give the crew a second place to spend the
            same balance. Moving funds between domains requires a verified
            transfer of that right.
          </p>
          <h2>What the research build covers</h2>
          <p>
            Rldcoin runs on a local research ledger. It lets developers study
            issuance, signed payments and the history a second node needs to
            verify them. Separate experiments test transfers between two
            domains. There is no operational interstellar payment route.
          </p>
          <div className="guide-next-links">
            <Button href="/how-it-works">Follow a payment</Button>
            <Button href="/network" secondary>
              See network status
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

function Money() {
  return (
    <>
      <PageHero
        eyebrow="RLD & issuance"
        title={`A lifetime budget of ${BUDGET}`}
        description="The ledger starts with zero allocation. RLD is the only unit for payments and fees in the research ledger. Each RLD divides into 10²⁴ atomic units."
      />
      <section className="section guide-section">
        <div className="container" id="issuance">
          <IssuanceTimeline />
        </div>
      </section>
      <section className="section soft-section">
        <div className="container narrow prose">
          <h2>Where the limit comes from</h2>
          <p>
            Rldcoin divides the budget into 4,096 groups called roots. Each root
            contains one million unique slots. All roots share a single clock
            and each slot can be used only once. The design sets aside no RLD
            for founders, investors, validators or a treasury.
          </p>
          <h2 id="mining">How work becomes a reward</h2>
          <p>
            A miner submits Argon2id work for an eligible slot. Validators check
            the work and the slot against the ledger. When they certify a Mint,
            the ledger consumes the slot and credits the worker with 1 RLD. A
            solution waiting in a queue earns nothing on its own.
          </p>
          <p>
            If no miners claim today’s slots, they can remain open for later.
            Several earlier slots may be used in one second. The schedule
            therefore sets a cumulative limit, while the timing of actual
            rewards depends on valid work and confirmation.
          </p>
          <h2 id="fees">Where payment fees go</h2>
          <p>
            The local payment exercise tracks a service fee, a share for an
            earlier work author and a reserve for archiving. The sender funds
            them from existing RLD. Paying fees does not open another slot.
          </p>
          <Note title="Research units only">
            No mainnet has launched. The timeline models the issuance rules. It
            does not measure circulating balances or predict mining income.
          </Note>
          <div className="guide-next-links">
            <Button href={sources.issuance}>Check the calculations</Button>
            <Button href="/how-it-works" secondary>
              Trace a reward
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

function HowItWorks() {
  return (
    <>
      <PageHero
        eyebrow="How payments work"
        title="Follow 1 RLD through a local ledger"
        description="The first three checkpoints of a lab run show how a node verifies a mining reward and two local payments."
      />
      <section className="section" id="local-payments">
        <div className="container narrow prose">
          <h2>Three checkpoints in one domain</h2>
          <p>
            The trial began with zero allocation. Alice, Bob and Carol represent
            the three research wallets. The amounts below are the recorded
            payments, with fees charged separately.
          </p>
          <div className="step-list">
            {[
              [
                "Alice earns 1 RLD",
                "Alice submits work. The first checkpoint records a certified Mint. The verifier checks that it consumes one eligible slot and credits Alice exactly once.",
              ],
              [
                "Alice pays Bob 0.6 RLD",
                "Alice signs a payment using the reward. The second checkpoint records Bob’s output, the fees and Alice’s change. Her original reward can no longer be spent.",
              ],
              [
                "Bob pays Carol 0.4 RLD",
                "Bob uses the exact output from the second checkpoint. The verifier checks Carol’s output, Bob’s change and the fees. It also checks that Bob’s previous output is gone.",
              ],
            ].map(([title, text], i) => (
              <div className="step-item" key={title}>
                <span className="step-number">0{i + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
          <h2>How another node checks the result</h2>
          <p>
            The verifier starts from the signed initial record and public
            inventory. It replays the history from each endpoint and compares
            the three checkpoints. Missing records leave the result unconfirmed.
            In this run, the validator and observer agreed on all three
            checkpoints.
          </p>
          <p>
            Each payment included one atomic unit for service, one for the
            original miner and one for archiving. Alice received both miner
            shares. The three wallet balances plus four atomic units for
            services and archiving add up to the original 1 RLD.
          </p>
          <TextLink href={sources.settlement}>
            Read the verification procedure
          </TextLink>
          <h2>What happened to the same 1 RLD?</h2>
          <p>
            Alice and Carol each paid Bob 0.001 RLD in 14 rounds. Those 28
            additional payments brought the total to 30. After two validator
            handoffs and a restart, five processes on one host agreed on the
            balances. Total issuance stayed at 1 RLD.
          </p>
          <TextLink href="/network#payments">
            See the trial results and interruptions
          </TextLink>
        </div>
      </section>
      <section className="section soft-section" id="payment-states">
        <div className="container">
          <div className="section-heading" id="receiving-capacity">
            <div>
              <Eyebrow>Research proposal</Eyebrow>
              <h2>What if Carol is on another ledger?</h2>
            </div>
            <p>
              The destination would first reserve capacity for a payment.
              Explore how a sender could give up local spending rights and how
              the destination could accept or reject the transfer. This path
              remains outside the native ledger.
            </p>
          </div>
          <TransferExplorer />
          <div className="guide-next-links">
            <Button href="/node-network">Explore the relay map</Button>
            <Button href={sources.scope} secondary>
              Check the scope of the trials
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

function Safety() {
  return (
    <>
      <PageHero
        eyebrow="Safety & limits"
        title="What to know before testing Rldcoin"
        description="Rldcoin runs in isolated research domains. There is no mainnet, token sale or exchange on this site. All test balances have zero monetary value."
      />
      <section className="section">
        <div className="container narrow prose">
          <h2>Start with fresh keys</h2>
          <p>
            Use a separate data directory for each experiment. The client cannot
            import wallets, receipts, checkpoints or balances from the previous
            protocol. Keep old files separate. Never share a wallet file,
            password, private key or backup in a support request.
          </p>
          <h2>Know what the wallet has checked</h2>
          <p>
            The desktop client opens in offline preview by default. A research
            configuration needs matching software, signed initial records,
            public inventory and certificate details. If verification fails,
            stop and check those records. A submission receipt only means a node
            received the request.
          </p>
          <h2>Keep the full history</h2>
          <p>
            The verifier needs all earlier ledger segments and the public key
            inventory for each group of validators. The desktop package does not
            synchronize these files. If a balance cannot be confirmed, restore
            the matching records before checking again. The amount remains
            unknown until verification succeeds.
          </p>
          <h2>Understand the limits of signatures</h2>
          <p>
            ML-DSA-65 signatures identify the keys that authorized messages.
            Ledger checks still depend on correct execution, available data and
            enough responsive validators. Independent review of the complete
            system remains open.
          </p>
          <h2>Allow for communication failures</h2>
          <p>
            In the proposed cross-domain design, an interrupted relay can leave
            a released payment pending. A missing reply cannot safely trigger a
            refund because the destination may already have accepted the funds.
          </p>
          <div className="guide-next-links">
            <Button href={sources.desktop}>Read the client guide</Button>
            <Button href="/network" secondary>
              Check research limits
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

function Developers() {
  return (
    <>
      <PageHero
        eyebrow="Developers"
        title="Build and verify Rldcoin"
        description="Run the Rust protocol, node and command-line tools in an isolated domain. Use new keys and a new data directory for every research network."
      >
        <div className="hero-actions">
          <Button href={sources.build}>Build instructions</Button>
          <Button href={sources.lab} secondary>
            Linux lab guide
          </Button>
        </div>
      </PageHero>
      <section className="section">
        <div className="container narrow prose">
          <h2>Check the build first</h2>
          <p>
            Use the toolchain and locked dependencies in the reviewed revision.
            The <a href={sources.profile}>executable profile</a> binds the
            source and dependency versions to the verifier. All participants
            need the same profile. The default workspace and distribution use
            native replay without an external prover.
          </p>
          <h2>Choose the right test</h2>
          <ul>
            <li>
              <strong>Connection checks.</strong> Start one or four validators
              on loopback. Check admissions, signed contacts, certificate pins
              and TLS negotiation at ledger height zero.
            </li>
            <li>
              <strong>Payment and restart tests.</strong> Use synthetic balances
              to test the local execution path and reopening the ledger from
              disk.
            </li>
            <li>
              <strong>Settlement exercise.</strong> Capture a certified Mint and
              two linked payments from a validator and an observer. Verify the
              outputs, fees and checkpoints at both endpoints.
            </li>
          </ul>
          <TextLink href={sources.settlement}>
            Check a settlement capture
          </TextLink>
          <h2>Verify a change of validators</h2>
          <p>
            The <a href={sources.epochs}>handoff guide</a> explains how to get
            both committees’ approvals and prepare the next public inventory.
            Run <code>verify_ledger</code> in a clean directory with the
            complete history, committee inventories and independently retained
            identifiers. Compare the output with the checkpoint you retained
            from the same ledger at the same height.
          </p>
          <h2>Repeat the payment and recovery trials</h2>
          <p>
            The <a href={sources.writes}>concurrent payment exercise</a> follows
            two senders through 14 rounds. Compare each new payment with its
            original signed request, then check all three wallets after the
            handoffs. For a separate test of a validator rejoining the group,
            follow the <a href={sources.quorum}>catch-up procedure</a>.
          </p>
          <h2>Trying the desktop client</h2>
          <p>
            The default <a href={sources.desktop}>desktop preview</a> starts
            offline with wallet and mining actions disabled. A research package
            must pass its initial ledger checks. Keep each committee’s public
            inventory and all preceding segments available for balance
            verification.
          </p>
          <h2 id="participate">Share a reproducible result</h2>
          <p>
            Include the commit, toolchain, domain configuration, test inputs,
            expected outcome and the result you observed. State whether the
            starting balances were synthetic. Leave private keys, wallet files,
            credentials and private node data out of reports.
          </p>
          <div className="guide-next-links">
            <Button href={`${REPOSITORY}/issues`}>Protocol issues</Button>
            <Button href={`${WEBSITE_REPOSITORY}/issues`} secondary>
              Website issues
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

function Network() {
  return (
    <>
      <PageHero
        eyebrow="Network status"
        title="Rldcoin runs in research domains"
        description="No mainnet has launched. The software verifies local payments in isolated domains. Test balances have no monetary value and cannot migrate to a future mainnet."
      />
      <section className="section guide-section">
        <div className="container">
          <NetworkStatusPanel />
        </div>
      </section>
      <section className="section soft-section">
        <div className="container narrow prose">
          <h2>What a node can verify</h2>
          <p>
            The <a href={sources.replay}>native verifier</a> checks certified
            issuance, local payments, committee changes and selected service
            operations. It replays every segment from the initial state using
            each committee’s public inventory. The latest segment alone cannot
            establish a balance. The default build performs these checks locally
            without an external prover.
          </p>
          <h2 id="handoffs">How the ledger continues after a handoff</h2>
          <p>
            Each committee has 65,536 signing positions. The final one is
            reserved for a handoff. Operators can arrange the change earlier.
            Both committees must approve it, and the outgoing validators must
            record it on the ledger. Without the handoff, the ledger pauses when
            ordinary positions run out.
          </p>
          <p>
            A <a href={sources.boundary}>boundary test</a> started with a
            simulated ledger at height 65,535. The outgoing committee signed a
            handoff at 65,536 and its successor signed the next one at 65,537. A
            separate run started from zero and completed 17 handoffs with one
            validator per committee. Its offline verifier had to read the
            archived first 16 blocks to confirm block 17.
          </p>
          <TextLink href={sources.epochs}>Read the handoff procedure</TextLink>
          <h2 id="payments">One mining reward and 30 payments</h2>
          <p>
            A miner earned 1 research RLD through CPU work on a ledger with no
            initial allocation. Two payments moved 0.6 and 0.4 RLD in turn. Two
            senders then made another 28 payments in 14 rounds. The ledger
            reached height 18. The next two blocks recorded handoffs at heights
            19 and 20.
          </p>
          <p>
            The write trial stopped twice. The cause of the first alert remains
            unknown. In the second case a replica reported a vote before it had
            the full proposal. The pending payments cleared after restart
            without resubmission. The interruptions prevent a sustained
            throughput estimate.
          </p>
          <p>
            After the handoffs and recovery, four validators and one observer
            agreed on all three wallet balances. The wallets held 61 spendable
            outputs. Their combined balances plus 30 atomic units in service
            fees and 30 reserved for archiving accounted for the full 1 RLD.
          </p>
          <TextLink href={sources.writes}>
            Inspect the payment and balance checks
          </TextLink>
          <h2 id="recovery">What the recovery tests measured</h2>
          <p>
            The tests used five processes on one Linux host. Across three
            trials, 21,193 of 21,600 status requests returned verified results.
            The remaining 407 returned a busy response (HTTP 503).
          </p>
          <ul>
            <li>
              <strong>Height 2, separate ledger.</strong> After two handoffs on
              an empty ledger, 8,925 of 9,000 reads succeeded. All five
              processes resynchronized in 4.898 seconds after a restart.
            </li>
            <li>
              <strong>Height 3.</strong> After the mining reward and first two
              payments, 3,585 of 3,600 reads succeeded. Recovery took 2.936
              seconds.
            </li>
            <li>
              <strong>Height 20.</strong> After all 30 payments and two
              handoffs, 8,683 of 9,000 reads succeeded. Recovery took 7.238
              seconds.
            </li>
          </ul>
          <p>
            All three trials kept the ledger height fixed during reads and left
            the operating system and disks running. Each recovery time measures
            how long it took all five processes to agree on the expected
            checkpoint after restarting together.
          </p>
          <TextLink href={sources.evidence}>
            Find the published trial records
          </TextLink>
          <h2>Post-quantum signatures and peer connections</h2>
          <p>
            Wallet authorizations, admissions, consensus votes and node messages
            use ML-DSA-65 signatures. Peer connections require TLS 1.3, hybrid
            X25519MLKEM768 key exchange and a pinned ML-DSA-65 certificate.
            Independent assessment of the complete system remains open.
          </p>
          <h2>What the two-domain trials show</h2>
          <p>
            A fixed experiment checks seven ledger states across two domains.
            The recipient still needs the underlying histories to verify
            signatures, work and execution. A separate trial with four
            validators on each side uses full replay. Neither trial enables
            transfers between native ledgers.
          </p>
          <TextLink href={sources.scope}>Review the protocol scope</TextLink>
          <h2 id="next-steps">What remains before mainnet</h2>
          <ul>
            <li>
              Test repeated handoffs over long runs with independent operators
              and realistic network interruptions.
            </li>
            <li>
              Verify arbitrary ledger histories with compact proofs and
              integrate cross-domain settlement.
            </li>
            <li>
              Measure sustained write capacity and verify recovery across
              multiple machines and regions.
            </li>
            <li>
              Complete an independent security audit and separately authorize a
              fresh genesis with zero initial issuance.
            </li>
          </ul>
          <div className="guide-next-links">
            <Button href="/developers">Explore the lab</Button>
            <Button href={sources.profile} secondary>
              Inspect the build profile
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

function Resources() {
  const groups = [
    {
      title: "Start here",
      items: [
        [
          "White paper",
          "Read how Rldcoin issues funds, verifies payments and transfers authority between committees.",
          "/whitepaper",
        ],
        [
          "White paper PDF",
          "Download the complete paper with figures and references.",
          WHITEPAPER_PDF,
        ],
        [
          "White paper in Markdown",
          "Read the source text for the web and PDF editions.",
          "/documents/rldcoin-whitepaper.md",
        ],
        [
          "Publication record",
          "Check the publication date and file hashes.",
          WHITEPAPER_RELEASE,
        ],
        [
          "One-page overview",
          "Download a short introduction to issuance, local payments and verification.",
          OVERVIEW_PDF,
        ],
        [
          "Overview in Markdown",
          "Read the short introduction as plain text.",
          "/documents/rldcoin-overview.md",
        ],
        [
          "Implementation status",
          "What the software checks and what remains open before mainnet.",
          "/documents/rldcoin-implementation-status.md",
        ],
      ],
    },
    {
      title: "Explore the protocol",
      items: [
        [
          "RLD & issuance",
          "Explore the slot schedule and see how miners earn a reward.",
          "/rld",
        ],
        [
          "Local payments",
          "Trace one certified Mint through two payments on a single ledger.",
          "/how-it-works",
        ],
        [
          "Nodes & relays",
          "Explore an illustrated route through intermittent contacts.",
          "/node-network",
        ],
        [
          "Safety & limits",
          "Understand what can leave a payment or a balance unconfirmed.",
          "/you-need-to-know",
        ],
      ],
    },
    {
      title: "Reproduce the research",
      items: [
        [
          "Build Rldcoin",
          "Toolchain, locked dependencies and verification commands.",
          sources.build,
        ],
        [
          "Desktop client",
          "Offline preview, research profiles and wallet checks. In Chinese.",
          sources.desktop,
        ],
        [
          "Linux lab",
          "Create an isolated research domain with fresh keys. In Chinese.",
          sources.lab,
        ],
        [
          "Settlement exercise",
          "Inspect local outputs and fees from two endpoints. In Chinese.",
          sources.settlement,
        ],
        [
          "Validator handoffs",
          "Check a change of committee and replay the full ledger offline. In Chinese.",
          sources.epochs,
        ],
        [
          "Concurrent payments",
          "Follow the two-sender trial and check wallet balances after a restart. In Chinese.",
          sources.writes,
        ],
        [
          "Validator catch-up",
          "Inspect a handoff with one validator offline. In Chinese.",
          sources.quorum,
        ],
        [
          "Recovery trial",
          "Read the results of a five-process test on one host, including busy responses. In Chinese.",
          sources.recovery,
        ],
        [
          "Protocol scope",
          "See which operations the native ledger supports and find the separate two-domain experiments.",
          sources.scope,
        ],
        [
          "Website source",
          "Browse the website code, media credits and review history.",
          WEBSITE_REPOSITORY,
        ],
      ],
    },
  ];
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Documents and source code"
        description="Read the white paper, download the one-page overview or follow the lab instructions to check a result."
      />
      <section className="section">
        <div className="container">
          {groups.map((group) => (
            <section className="resource-section" key={group.title}>
              <div>
                <Eyebrow>RLDCOIN</Eyebrow>
                <h2>{group.title}</h2>
              </div>
              <div className="resource-list">
                {group.items.map(([title, text, href]) => (
                  <Link href={href} key={title}>
                    <div>
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                    <span aria-hidden="true">↗</span>
                  </Link>
                ))}
              </div>
            </section>
          ))}
          <div className="container narrow prose">
            <p>Website content reviewed {CONTENT_REVIEW_DATE}.</p>
          </div>
        </div>
      </section>
    </>
  );
}

function FAQ() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Frequently asked questions"
        description="Research access, RLD issuance, wallet verification and the limits of long-distance payments."
      />
      <section className="section">
        <div className="container narrow">
          <div className="faq-list">
            {faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
          <div className="guide-next-links">
            <Button href="/whitepaper" secondary>
              Read the white paper
            </Button>
            <Button href="/you-need-to-know" secondary>
              Safety &amp; limits
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
function Privacy() {
  return (
    <>
      <PageHero
        eyebrow="Privacy"
        title="A simple, public website."
        description="What this website requests, what it stores, and where its links take you."
      />
      <section className="section">
        <div className="container narrow prose">
          <p className="updated-label">
            LAST REVIEWED / {CONTENT_REVIEW_DATE.toUpperCase()}
          </p>
          <h2>No account or wallet connection</h2>
          <p>
            This website has no account registration, payment form, wallet
            connection, or private-key input. It does not use advertising
            trackers or analytics scripts, and it does not set application
            cookies or store preferences in browser storage.
          </p>
          <h2>Public ledger privacy is a separate question</h2>
          <p>
            Test ledgers expose records that can link participants, payments and
            timing. Use new research identities and avoid putting personal
            information into test data. Read about{" "}
            <Link href="/you-need-to-know">wallet and ledger safety</Link>.
          </p>
          <h2>Hosting and network status</h2>
          <p>
            Vercel hosts the website and processes standard web requests, which
            can include an IP address, browser information, requested URL, and
            operational logs. See{" "}
            <a href="https://vercel.com/legal/privacy-policy">
              Vercel’s privacy policy
            </a>{" "}
            for its practices.
          </p>
          <p>
            The network page shows a dated summary of the reviewed software. It
            does not request a wallet balance, contact a node or poll a live
            network.
          </p>
          <h2>External services</h2>
          <p>
            Links to GitHub and other external pages leave this website. Those
            services have their own practices. Fonts are served with the
            website. Your browser does not need to contact a third-party font
            provider.
          </p>
          <h2>Questions or corrections</h2>
          <p>
            For website questions, use the{" "}
            <a href={`${WEBSITE_REPOSITORY}/issues`}>website issue tracker</a>.
            Please do not include passwords, private keys, or other sensitive
            material in a public issue.
          </p>
        </div>
      </section>
    </>
  );
}

function MediaSources() {
  return (
    <>
      <PageHero
        eyebrow="Media sources"
        title="The images behind the journey."
        description="Sources and credits for the real spacecraft, space-station, and rover imagery on the homepage."
      />
      <section className="section">
        <div className="container narrow prose">
          <h2>Earth from the International Space Station</h2>
          <p>
            The Earth footage and photographs come from the{" "}
            <a href="https://commons.wikimedia.org/wiki/File:Earth_Views_from_the_International_Space_Station.webm">
              NASA HDEV camera recording
            </a>
            . The homepage uses a short excerpt cropped to fit the screen.
          </p>
          <h2>Jupiter</h2>
          <p>
            The color-enhanced JunoCam photograph is{" "}
            <a href="https://science.nasa.gov/photojournal/jupiters-colorful-cloud-belts/">
              Jupiter’s Colorful Cloud Belts
            </a>
            . Image processing by Kevin M. Gill ({" "}
            <a href="https://creativecommons.org/licenses/by/">CC BY</a>) using
            images courtesy of NASA/JPL-Caltech/SwRI/MSSS. The homepage displays
            it as a still photograph.
          </p>
          <h2>Earth aurora</h2>
          <p>
            The aurora time lapse is an excerpt from{" "}
            <a href="https://commons.wikimedia.org/wiki/File:Earth_Illuminated-_ISS_Time-lapse_Photography.webm">
              Earth Illuminated: ISS Time-lapse Photography
            </a>
            , assembled from NASA ISS photographs.
          </p>
          <h2>Mars</h2>
          <p>
            The rover camera footage is from{" "}
            <a href="https://commons.wikimedia.org/wiki/File:Perseverance%27s_Mastcam-Z_Video_of_Ingenuity_Hovering.webm">
              Perseverance’s Mastcam-Z Video of Ingenuity Hovering
            </a>
            , NASA/JPL-Caltech/ASU.
          </p>
          <h2>Context</h2>
          <p>
            These records show places and missions in our Solar System. They do
            not depict an Rldcoin payment. NASA and its mission partners are not
            affiliated with Rldcoin and do not endorse it.
          </p>
        </div>
      </section>
    </>
  );
}
