import { notFound } from "next/navigation";
import { CI_RESULTS, TRIAL, formatRld } from "@/lib/network";
import {
  BUDGET,
  CLIENT_REVISION,
  CONTENT_REVIEW_DATE,
  NETWORK_ID,
  OVERVIEW_PDF,
  PROTOCOL_REVISION,
  PROTOCOL_RUN_ID,
  REPOSITORY,
  RUN_ID,
  WEBSITE_REPOSITORY,
  WHITEPAPER_PDF,
  WHITEPAPER_RELEASE,
  faqs,
  pageMetadata,
  pages,
  sources,
} from "@/lib/site";
import { Facts, Guide, Links, Part } from "./reference";
import { Command, Issuance, Payment, Reward } from "./experiments";
import { OperatorGuide } from "./operator";

const sections = {
  about: About,
  rld: Currency,
  "how-it-works": Transfer,
  "you-need-to-know": Safety,
  developers: OperatorGuide,
  network: Trials,
  resources: Resources,
  faq: Questions,
  privacy: Privacy,
  "media-sources": Credits,
} satisfies Record<keyof typeof pages, () => React.ReactNode>;

type Route = { params: Promise<{ slug: string }> };

async function resolve({ params }: Route) {
  const { slug } = await params;
  if (!Object.hasOwn(sections, slug)) notFound();
  return slug as keyof typeof sections;
}

export const dynamicParams = false;
export const generateStaticParams = () =>
  Object.keys(sections).map((slug) => ({ slug }));

export async function generateMetadata(route: Route) {
  const slug = await resolve(route);
  return pageMetadata(pages[slug][0], pages[slug][1], `/${slug}`);
}
export default async function ReferencePage(route: Route) {
  const Content = sections[await resolve(route)];
  return <Content />;
}

function About() {
  return (
    <Guide
      category="About"
      title="What is Rldcoin?"
      intro="Rldcoin aims to help human civilization expand beyond Earth by enabling trade between distant communities. Today, anyone can mine test RLD and verify transfers within a single network."
      links={[
        ["The vision", "/#vision"],
        ["Rldcoin vs. Bitcoin", "/#bitcoin"],
        ["Eight design goals", "/#goals"],
        ["White paper", "/whitepaper"],
      ]}
    >
      <Part title="Who issues RLD?">
        <p>
          Anyone can propose a block by doing the computational work of mining.
          Each full node checks the proof and calculates the exact reward. A
          block claiming even one extra atom fails that check.
        </p>
        <p>
          The ledger starts empty. The limit is <a href="/rld">{BUDGET}</a>. No
          founder has a special key to issue more.
        </p>
      </Part>
      <Part title="Who checks ownership?">
        <p>
          You can reproduce the balances on a branch by replaying its blocks. A
          node checks each signature, the sender’s available balance and the
          order of transfers. It chooses the valid branch with the most
          accumulated work.
        </p>
        <p>
          With one <a href="/node-network#full-archive">complete archive</a>,
          you can repeat those checks years later, even if every other node is
          offline. You can only recover the blocks that archive received.
        </p>
      </Part>
      <Part id="future-applications" title="What would a ship need?">
        <p>
          Imagine boarding a starship with a copy of Earth’s ledger. You could
          check your balance at departure. Spending that balance aboard the ship
          would require a way to stop anyone spending the same RLD back on
          Earth.
        </p>
        <p>
          The <a href="/#interstellar">five proposed payment modes</a> explore
          that problem. They would run in separate applications. Accepting
          transfer evidence from another ledger could also require new protocol
          rules.
        </p>
      </Part>
    </Guide>
  );
}

function Currency() {
  return (
    <Guide
      category="Issuance"
      title="The supply of RLD"
      intro={
        <>
          The lifetime limit is {BUDGET}. The ledger starts at zero. Each second
          opens one slot for issuance until all slots are open. Each accepted
          block can use at most one.
        </>
      }
    >
      <Part title="Two clocks" id="issuance">
        <p>
          Move the timeline to compare available issuance with actual block
          rewards in a model with one block every ten seconds and 365 days per
          year.
        </p>
        <Issuance />
        <p>
          At this pace all slots open in about 130 years. Using the last one
          would take almost 1,300 years. Actual block times vary.
        </p>
      </Part>
      <Part id="mining" title="The block reward">
        <p>
          Miners search for an Argon2id result that meets the work requirement.
          The research and test networks adjust difficulty every 32 blocks. The
          V2 rehearsal starts at difficulty 4, adjusts every eight blocks and
          halves the difficulty for each full minute between block timestamps,
          down to 1. All three target ten seconds between blocks.
        </p>
        <p>
          When a slot is available, the block issues exactly 1 RLD to its miner.
          Unused slots carry forward. If another branch wins, the node reverses
          payouts on the displaced branch.
        </p>
        <Reward />
        <p>
          <a href={sources.issuance}>Check the issuance rules in Rust</a>
        </p>
      </Part>
      <Part title="Fees after issuance" id="fees">
        <p>
          One RLD contains 10²⁴ atoms. A transfer pays at least one atom. The
          miner receives the entire fee, which moves existing RLD between
          accounts.
        </p>
        <p>
          After the final subsidy, miners can still earn fees. Whether those
          fees will support the network over time remains an open question.
        </p>
        <a href="/how-it-works">Follow a 17-atom fee</a>
      </Part>
    </Guide>
  );
}

function Transfer() {
  return (
    <Guide
      category="On-chain transfers"
      title="A quarter of a coin"
      intro="Alice mined 1 research RLD. She sends Bob 0.25 RLD and pays the miner 17 atoms. When can Bob spend the money?"
    >
      <Part id="payment-states" title="From signature to balance">
        <Payment />
        <p>
          This example follows a{" "}
          <a href="/network#payments">local development trial</a>. The last step
          introduces a competing history to show why confirmations can change.
        </p>
      </Part>
      <Part id="local-payments" title="What Bob can check">
        <p>
          Alice signs the network, sender, recipient, amount, fee and next
          spending number, or nonce. Bob’s node checks the ML-DSA-65 signature,
          the nonce and Alice’s funds at that point in the block.
        </p>
        <p>
          The node recomputes balances including the miner’s payout. It compares
          the result with the commitment in the block and checks that all
          balances add up to the amount issued.
        </p>
        <a href="/developers#payments">Repeat the transfer locally</a>
      </Part>
      <Part id="receiving-capacity" title="After a long silence">
        <p>
          Alice can sign while offline. Her signature alone cannot tell Bob
          whether she already spent those funds on another branch. A
          disconnected node must compare histories after it reconnects.
        </p>
        <a href="/node-network#offline-history">Compare two branches</a>
      </Part>
    </Guide>
  );
}

function Safety() {
  return (
    <Guide
      category="Safety"
      title="Before you start"
      intro="No mainnet has launched. Research balances have no monetary value or conversion rights. Never send real funds to a test address."
    >
      <Part title="Identify the network">
        <p>
          Check the <a href="/download">package checksum</a> before extracting.
          Then run <code>rld network</code> and compare the ID with the{" "}
          <a href="/developers#install">guide</a>. Keep each network and
          software build in a separate directory. Older committee wallets and
          ledgers are incompatible.
        </p>
        <p>
          Use loopback addresses for local tests. To join other nodes, get
          contacts from independent sources. A protected connection alone cannot
          tell you if a peer’s ledger is up to date.
        </p>
      </Part>
      <Part title="Separate keys and data">
        <p>
          A full node needs no wallet. Mining needs only your public payout
          address. Keep encrypted wallet backups outside the node directory and
          store passwords separately. No one can reset a lost password.
        </p>
        <p>
          Before signing, check the network, recipient, amount, fee and nonce.
          The command line takes whole atoms. Anyone with a signed file can
          relay it. Addresses, amounts and transaction timing may become public.
        </p>
      </Part>
      <Part title="Check the selected branch">
        <p>
          A relay receipt confirms a node received your transaction. Check
          inclusion yourself and allow more work to accumulate. A new branch can
          still reverse the transfer. See the{" "}
          <a href="/network#recovery">reconnection trial</a>.
        </p>
      </Part>
      <Part title="Rehearse recovery">
        <p>
          Stop the node and back up its directory before an upgrade. The newer
          software migrates an older open-research journal on first use. Never
          reopen migrated data with the older binary.
        </p>
        <p>
          Keep one readable, unpruned archive and a separate backup on another
          device. Store pending transfers and wallet files separately.{" "}
          <a href="/developers#full-recovery">
            Test recovery in an empty directory
          </a>
          .
        </p>
      </Part>
    </Guide>
  );
}

function Trials() {
  return (
    <Guide
      category="Network status"
      title="What the tests show"
      intro={
        <>
          Results reviewed {CONTENT_REVIEW_DATE}. The tests ran on individual
          machines. This page does not poll live nodes.
        </>
      }
      links={[
        ["Repeat the tests", "/developers#participate"],
        [
          "Status at publication",
          "/documents/rldcoin-implementation-status.md",
        ],
      ]}
    >
      <Part title="White paper reference build">
        <p>
          <a href={sources.revision}>
            Revision {PROTOCOL_REVISION.slice(0, 8)}
          </a>{" "}
          passed <a href={sources.protocolEvidence}>run {PROTOCOL_RUN_ID}</a> on
          Linux, Windows and macOS. A local test replayed 33 development blocks
          from a single archive and from a portable backup. On Linux, eight
          local nodes split into two groups and reconnected.
        </p>
        <p>
          The default profile allows 32 transfers and 400 KiB per block. The
          separate <code>--testnet</code> profile allows 64 and 800 KiB. These
          limits say nothing about sustained throughput.
        </p>
      </Part>
      <Part title="Downloadable build" id="client-trials">
        <p>
          The <a href="/download">three ZIPs</a> come from{" "}
          <a href={`${REPOSITORY}/commit/${CLIENT_REVISION}`}>
            revision {CLIENT_REVISION.slice(0, 8)}
          </a>
          . In <a href={sources.evidence}>run {RUN_ID}</a>, each platform ran
          four local V2 nodes with the proposed mainnet mining costs. A separate
          build tested fixed genesis parameters. Only research packages are
          available for download.
        </p>
        <Facts
          items={[
            [
              "Platforms",
              new Intl.ListFormat("en-US").format(CI_RESULTS.platforms),
            ],
            ["Default Rust tests per platform", CI_RESULTS.rustTests],
            ["Client tests per platform", CI_RESULTS.clientTests],
          ]}
        />
        <p>
          The nodes confirmed four transfers across nine blocks using ML-DSA-65
          and SLH-DSA-SHA2-192s. When a heavier branch replaced a block, the
          displaced transfer appeared once on the winning branch. A new node
          synchronized after the first peer left. Recovery from one complete
          archive and from a separate backup produced the same tip and balances.
        </p>
        <p>
          With one million synthetic accounts and 64 changes, the median time to
          update the V2 state root was 4.85 ms. Recomputing it from a fresh
          sorted table took 134.10 ms. Memory use after loading rose by 8.8%
          compared with the previous build. These timings cover only the root
          calculation.
        </p>
        <p>
          The same 64 blocks with 63 signed transfers took 347,241 bytes in
          compact form, down from 707,517 bytes in JSON. This comparison
          excludes transport overhead. A new node still verifies the history
          from genesis.
        </p>
        <Links
          items={[
            [
              "Account measurements",
              `${REPOSITORY}/blob/${CLIENT_REVISION}/docs/RESOURCES.zh-CN.md`,
            ],
            [
              "Sync and storage measurements",
              `${REPOSITORY}/blob/${CLIENT_REVISION}/docs/HISTORY.zh-CN.md`,
            ],
            [
              "V2 rehearsal and recovery",
              `${REPOSITORY}/blob/${CLIENT_REVISION}/docs/READINESS.zh-CN.md`,
            ],
            [
              "Issuance scenarios",
              `${REPOSITORY}/blob/${CLIENT_REVISION}/docs/ECONOMY.zh-CN.md`,
            ],
            ["Reproduce the trials", "/developers#participate"],
          ]}
        />
      </Part>
      <Part title="Two blocks, three nodes" id="payments">
        <p>
          Alice sent Bob 0.25 RLD with a 17-atom fee. One node restarted before
          mining the second block. A disconnected peer then rejoined. All three
          matched at height two.
        </p>
        <Facts
          items={[
            ["Alice", formatRld(TRIAL.alice) + " RLD"],
            ["Bob", formatRld(TRIAL.bob) + " RLD"],
            ["Second miner", formatRld(TRIAL.miner) + " RLD"],
            [
              "Total issued",
              formatRld(TRIAL.alice + TRIAL.bob + TRIAL.miner) + " RLD",
            ],
          ]}
        />
      </Part>
      <Part title="A competing history" id="recovery">
        <p>
          A fourth node supplied a 12-block branch with more work. It lacked
          Alice’s original reward. All four nodes switched, Bob’s balance
          returned to zero and the now-unfunded transfer left the pending pool.
          Replaying the exported branch into an empty directory reproduced the
          same state root.
        </p>
        <Command
          label="Check your local node"
          text="./rld status --peer 127.0.0.1:9736"
        />
      </Part>
      <Part title="Still to verify" id="next-steps">
        <p>
          Public operation across independent hosts, a 30-day observation,
          agreement with a separately written client and an independent audit
          remain open. These trials establish no cross-network settlement route.
        </p>
        <a href={sources.scope}>Read the evidence and limits</a>
      </Part>
    </Guide>
  );
}

function Resources() {
  return (
    <Guide
      category="Reference"
      title="Documents and source"
      intro={
        <>
          Read the research, run the client or check a claim against the source.
          Reviewed {CONTENT_REVIEW_DATE}.
        </>
      }
    >
      <Part title="Publications">
        <Links
          items={[
            ["Read the white paper", "/whitepaper"],
            ["White paper · PDF", WHITEPAPER_PDF],
            ["White paper · Markdown", "/documents/rldcoin-whitepaper.md"],
            ["One-page overview · PDF", OVERVIEW_PDF],
            ["Overview · Markdown", "/documents/rldcoin-overview.md"],
            [
              "Implementation status · Markdown",
              "/documents/rldcoin-implementation-status.md",
            ],
            ["Publication record · JSON", WHITEPAPER_RELEASE],
          ]}
        />
      </Part>
      <Part title="Run a node">
        <Links
          items={[
            ["Download the research client", "/download"],
            ["Safety and limits", "/you-need-to-know"],
            ["Build and run locally", "/developers"],
            ["Node manual · 中文", sources.lab],
            ["Network tests", "/network"],
            ["Reproduce the results", sources.verify],
          ]}
        />
      </Part>
      <Part title="Learn the protocol">
        <Links
          items={[
            ["Issuance timeline", "/rld"],
            ["Transfer walkthrough", "/how-it-works"],
            ["Branch selection and relays", "/node-network"],
            ["Five proposed payment modes", "/#interstellar"],
            ["Consensus rules", sources.profile],
            ["Complete archive recovery", sources.archiveSpec],
            ["Independent applications", sources.applications],
          ]}
        />
      </Part>
      <Part title="Source files">
        <Links
          items={[
            ["Build instructions", sources.build],
            ["Proof of work", sources.mining],
            ["Issuance and accounting", sources.issuance],
            ["Local signing", sources.wallet],
            ["Transfer validation", sources.payment],
            ["Peer discovery", sources.peer],
            ["Chain selection", sources.replay],
            ["Local storage", sources.recovery],
            ["Branch export", sources.archive],
            ["Read-only verification", sources.verifier],
            ["Desktop console", sources.desktop],
            ["Network trial", sources.trial],
            ["Website", WEBSITE_REPOSITORY],
          ]}
        />
      </Part>
    </Guide>
  );
}

function Questions() {
  const groups = [
    ["Getting started", [1, 2, 3, 4, 10]],
    ["Money and mining", [0, 5, 6, 7, 8, 9]],
    ["Trust and recovery", [11, 12, 13, 14, 15]],
    ["Future applications", [16, 17, 18]],
  ] as const;
  return (
    <Guide
      category="FAQ"
      title="Questions and answers"
      intro="A quick reference for miners, node operators and anyone interested in where RLD could go next."
    >
      {groups.map(([title, ids]) => (
        <Part key={title} title={title}>
          {ids.map((i) => {
            const [question, answer] = faqs[i];
            return (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            );
          })}
        </Part>
      ))}
    </Guide>
  );
}

function Privacy() {
  return (
    <Guide
      category="Privacy"
      title="Your data"
      intro={
        <>
          How this website handles visits, downloads and links. Reviewed{" "}
          {CONTENT_REVIEW_DATE}.
        </>
      }
    >
      <Part title="Browsing the site">
        <p>
          You can read and download the documents without an account or wallet.
          This site uses locally served fonts and no advertising trackers,
          analytics scripts, preference storage or application cookies. Choosing
          Copy writes the displayed text to your clipboard.
        </p>
        <p>
          Vercel handles requests and may log your IP address, browser
          information and the URL you requested. See{" "}
          <a href="https://vercel.com/legal/privacy-policy">
            Vercel’s privacy policy
          </a>
          . External services such as GitHub and the forum have their own
          policies.
        </p>
      </Part>
      <Part title="Running a node">
        <p>
          Reading this site does not connect you to a node. Running the software
          can make addresses, transfer amounts and timing visible to other
          participants. Use fresh{" "}
          <a href="/you-need-to-know">research identities</a>.
        </p>
      </Part>
      <Part title="Contact">
        <p>
          Use the public{" "}
          <a href={`${WEBSITE_REPOSITORY}/issues`}>website issue tracker</a> for
          corrections. Never include passwords, private keys, wallet files or
          other sensitive information.
        </p>
      </Part>
    </Guide>
  );
}

function Credits() {
  return (
    <Guide
      category="Credits"
      title="Media sources"
      intro="The homepage features an AI-generated artist’s impression. It does not show an astronomical observation or a working payment route."
    >
      <Part title="Earth from orbit">
        <p>
          The genesis inscription panel, the social preview and the Earth marker
          in the voyage illustration use a frame from{" "}
          <a href="https://commons.wikimedia.org/wiki/File:Earth_Views_from_the_International_Space_Station.webm">
            NASA’s Earth Views from the International Space Station
          </a>
          . The HDEV camera supplied the original footage.
        </p>
      </Part>
      <Part title="Earlier site imagery">
        <p>
          <a href="https://science.nasa.gov/photojournal/jupiters-colorful-cloud-belts/">
            Jupiter’s Colorful Cloud Belts
          </a>{" "}
          uses JunoCam data from NASA/JPL-Caltech/SwRI/MSSS. Image processing by
          Kevin M. Gill (
          <a href="https://creativecommons.org/licenses/by/">CC BY</a>).
        </p>
        <p>
          <a href="https://commons.wikimedia.org/wiki/File:Earth_Illuminated-_ISS_Time-lapse_Photography.webm">
            Earth Illuminated
          </a>{" "}
          combines NASA photographs taken aboard the International Space Station
          into a time lapse.
        </p>
        <p>
          <a href="https://commons.wikimedia.org/wiki/File:Perseverance%27s_Mastcam-Z_Video_of_Ingenuity_Hovering.webm">
            Ingenuity hovering on Mars
          </a>{" "}
          was recorded by Perseverance’s Mastcam-Z camera. Credit to
          NASA/JPL-Caltech/ASU.
        </p>
        <p>
          NASA and its mission partners have no affiliation with Rldcoin and do
          not endorse the project.
        </p>
      </Part>
    </Guide>
  );
}
