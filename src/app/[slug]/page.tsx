import Link from "next/link";
import { CommandExample } from "@/components/command-example";
import { CI_RESULTS, TRIAL, formatRld } from "@/lib/network";
import { notFound } from "next/navigation";
import { Button, Eyebrow, Note, PageHero, TextLink } from "@/components/ui";
import { TransferExplorer } from "@/components/transfer-explorer";
import { IssuanceTimeline } from "@/components/issuance-timeline";
import { NetworkStatusPanel } from "@/components/network-status";
import {
  CLIENT_REVISION,
  CONTENT_REVIEW_DATE,
  HOME_TITLE,
  NETWORK_ID,
  PROTOCOL_REVISION,
  RUN_ID,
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
        title={HOME_TITLE}
        description="Rldcoin aims to let people on distant worlds pay each other directly. Today, anyone can mine research RLD, run a full node and verify transfers within a single network."
      >
        <TextLink href="/#goals">Explore the eight design goals</TextLink>
      </PageHero>
      <section className="section">
        <div className="container narrow prose">
          <h2>Who can create RLD?</h2>
          <p>
            The base protocol acts as a digital mine and mint. The mine is open
            to anyone who can produce a valid proof of work. The mint is a rule
            every full node checks. When a miner proposes a block, each node
            calculates how much new RLD the block can issue. It rejects a block
            that claims even one extra atom.
          </p>
          <p>
            The ledger starts empty. The lifetime limit is{" "}
            <Link href="/rld">{BUDGET}</Link>. No founder, operator or company
            holds a special key to issue coins.
          </p>
          <h2>How ownership changes hands</h2>
          <p>
            A holder signs a transfer with a private key. Nodes verify the
            ML-DSA-65 signature, the available balance and the next spending
            sequence number. The transfer moves existing RLD to the recipient
            and the fee goes to the miner. Only the block subsidy adds to
            supply.
          </p>
          <h2>What one archive can preserve</h2>
          <p>
            Even if every peer goes offline, a new node can use one complete
            archive to check every stored block and rebuild balances from
            scratch. The archive cannot recover a lost private key or reveal a
            newer block it never saw. See the{" "}
            <Link href="/node-network#full-archive">recovery limits</Link>.
          </p>
          <h2>What an independent app can verify</h2>
          <p>
            A developer can use the{" "}
            <a href={sources.verifier}>read-only verifier</a> without running a
            wallet, a database or a peer service. Given a branch and an
            independently obtained tip ID, the app can replay its history and
            show the issuance and account balances at that tip. A different
            branch may have more work.
          </p>
          <h2 id="future-applications">
            What future payment applications would add
          </h2>
          <p>
            Everyday checkout, digital cash, AI payment agents and interstellar
            transfers belong in separate applications. They would need to show
            how each claim is backed by RLD and how they prevent someone
            spending the same funds twice.
          </p>
          <p>
            For example, a departing ship could carry a copy of Earth’s ledger.
            That copy gives the crew a history to verify. It gives them no
            independent right to spend the balances aboard the ship. Moving
            funds between independent ledgers would require new settlement
            rules. The research client supports transfers on one network only.
          </p>
          <div className="guide-next-links">
            <Button href="/rld">Explore issuance</Button>
            <Button href="/network" secondary>
              Review the evidence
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
        title={`A lifetime limit of ${BUDGET}`}
        description="The ledger starts empty. A new slot opens every second, but a block can use only one. The difference between those two clocks determines how quickly research RLD enters the ledger."
      />
      <section className="section guide-section">
        <div className="container" id="issuance">
          <IssuanceTimeline />
        </div>
      </section>
      <section className="section soft-section">
        <div className="container narrow prose">
          <h2>Why issuance can take longer than the schedule</h2>
          <p>
            A slot is permission for a block to issue one RLD. All slots open in
            about 130 years. At the target of one block every ten seconds, using
            every slot would take about 1,298 years at 365.25 days per year.
            Actual block times vary. Unused slots stay open for later blocks.
          </p>
          <h2 id="mining">What a miner earns</h2>
          <p>
            Miners use Argon2id to search for a block that meets the current
            difficulty. Each node independently checks the work, the payments
            and the resulting balances. If a slot is available at the block’s
            timestamp, its miner receives 1 RLD in newly issued units. Otherwise
            the block earns only its payment fees.
          </p>
          <p>
            When a different branch wins, the node reverses the rewards and
            payments on the displaced branch. Competing histories never add
            their issuance together.
          </p>
          <h2 id="fees">Where a payment fee goes</h2>
          <p>
            One RLD equals 10²⁴ atoms. A sender pays a positive fee of at least
            one atom. The miner of the block that includes the payment receives
            the entire fee. Fees move existing balances and do not count toward
            new issuance.
          </p>
          <p>
            Mining can continue after the last slot is used. Whether fees can
            support miners for that long is an open question. Ordinary nodes
            receive no automatic payment for keeping a copy of the ledger.
          </p>
          <Note title="Research units only">
            The timeline illustrates the rules. No monetary mainnet has
            launched, and test balances have no monetary value.
          </Note>
          <div className="guide-next-links">
            <Button href={sources.issuance}>Inspect the issuance code</Button>
            <Button href="/how-it-works" secondary>
              Trace a payment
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
        eyebrow="On-chain transfers"
        title="Alice sends Bob a quarter of an RLD"
        description="Alice mined 1 research RLD. Follow her 0.25 RLD transfer and its 17-atom fee on one ledger, then see how a competing branch can change both balances."
      />
      <section className="section guide-section" id="payment-states">
        <div className="container">
          <TransferExplorer />
          <div className="guide-next-links">
            <Button href="/developers#payments">
              Try this payment locally
            </Button>
            <Button href={sources.trial} secondary>
              Read the test script
            </Button>
          </div>
        </div>
      </section>
      <section className="section soft-section" id="local-payments">
        <div className="container narrow prose">
          <h2>What Bob can verify</h2>
          <p>
            The signature covers the network, sender, recipient, amount, fee and
            a sequence number called the nonce. Alice’s first payment uses nonce
            1. Her next payment must use 2. Bob’s node checks the signature, the
            next nonce and the funds available at that point in the block.
          </p>
          <p>
            Each block names its parent and commits to the account balances
            after all payments and the miner payout. Bob’s node computes that
            result for itself. It also checks that the sum of all balances
            equals total issuance.
          </p>
          <h2>Why a confirmed payment can disappear</h2>
          <p>
            Two miners can build on the same parent. Nodes compare the sum of
            block difficulties on each valid branch. If the sums match, the
            smaller final block ID wins. A shorter branch can therefore replace
            a longer one.
          </p>
          <p>
            On a switch, the node rechecks payments from the displaced blocks.
            If Alice’s original reward disappears and she has no other funds,
            her payment can no longer go through. Bob should check his own node
            again as more work accumulates.
          </p>
          <h2 id="receiving-capacity">When the link goes down</h2>
          <p>
            Alice can sign offline. Bob still needs to check which branch
            includes her transfer. A node with an unpruned history can export
            its selected branch to a file. Another node on the same network can
            receive the file later, replay the blocks and compare their work
            with its own history. A file cannot transfer spending rights between
            networks.
          </p>
          <TextLink href="/node-network">Explore how nodes reconnect</TextLink>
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
        title="Before you run a node"
        description="Rldcoin is research software. There is no monetary mainnet, token sale or exchange. Test balances have no real value. Never send real funds to a research address."
      />
      <section className="section guide-section">
        <div className="container narrow prose">
          <h2>Check the network and start fresh</h2>
          <p>
            Run <code>rld network</code> and compare its network ID with the{" "}
            <Link href="/developers#install">operator guide</Link>. Use a new
            wallet and a separate, empty directory for each node. Earlier
            committee wallets, keys, balances and data directories are
            incompatible. Keep your old files separately for historical replay.
          </p>
          <h2>Keep spending keys away from the miner</h2>
          <p>
            A full node needs no wallet. A miner needs only a public payout
            address. Keep an encrypted wallet backup outside the node directory
            and protect the password separately. There is no password reset.
            Never send keys, passwords or wallet files to this website, another
            operator or an issue tracker.
          </p>
          <h2>Review a payment before signing</h2>
          <p>
            Confirm the network, recipient, amount, fee and next nonce. The
            command line takes whole atoms. A signed payment file can travel
            without your wallet, and anyone who obtains that file can relay the
            authorization. Research ledger records can reveal amounts, addresses
            and timing.
          </p>
          <h2>Check your own copy of the ledger</h2>
          <p>
            A submission receipt acknowledges delivery to a node. Look for
            inclusion on the selected branch and allow further work to
            accumulate. An isolated node may show a different balance after
            reconnecting. A report from a peer describes only that peer’s view.
          </p>
          <p>
            Use loopback addresses for a local trial. For wider testing, obtain
            several reachable peer addresses independently. A TLS connection
            proves possession of temporary keys. An operator’s reputation and
            whether their node has seen the latest blocks remain unknown.
          </p>
          <h2>Plan for recovery</h2>
          <p>
            Stop the node before opening its directory with another command.
            Back up the directory before upgrading. Opening an older research
            journal with the newer source build migrates it to a database. Never
            reopen a migrated directory with the old client.
          </p>
          <p>
            For full recovery, leave pruning off and keep a separate copy of all
            branches. A branch export contains just one selected history. Back
            up wallet files and pending signed transfers separately.
          </p>
          <Note title="Limits of the evidence">
            Passing local tests does not establish long-term reliability,
            financial safety or an independent assessment of the complete
            system.
          </Note>
          <div className="guide-next-links">
            <Button href="/developers#recovery">Practice recovery</Button>
            <Button href="/network" secondary>
              Check test coverage
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

const chapters = [
  ["install", "Get the client"],
  ["run-a-node", "Connect two nodes"],
  ["mining", "Mine a reward"],
  ["payments", "Sign and confirm"],
  ["recovery", "Replay a history"],
  ["participate", "Reproduce the tests"],
] as const;

function Developers() {
  return (
    <>
      <PageHero
        eyebrow="Operator guide"
        title="Mine and verify your first block"
        description="Connect two local nodes, check how the protocol issues one research RLD, then transfer part of it and replay the ledger offline."
      >
        <div className="hero-actions">
          <Button href="/download">Download the client</Button>
          <Button href={sources.profile} secondary>
            Read the rules
          </Button>
        </div>
      </PageHero>
      <section className="section guide-section">
        <div className="container guide-layout">
          <nav className="guide-contents" aria-label="Operator guide">
            <Eyebrow>In this guide</Eyebrow>
            {chapters.map(([id, title], i) => (
              <a key={id} href={`#${id}`}>
                0{i + 1} &nbsp; {title}
              </a>
            ))}
            <a className="guide-paper-link" href={sources.lab}>
              中文运行手册 ↗
            </a>
          </nav>
          <div className="guide-body prose">
            <Note title="Research only">
              You can run a full node without registering, staking or creating a
              wallet. Stop after step 2 to run a node without mining, or
              continue to test payments. Research RLD has no monetary value.
            </Note>
            <section className="guide-chapter" id="install">
              <h2>01 &nbsp; Get the client</h2>
              <p>
                This exercise uses the default <code>open-research</code>{" "}
                network. Choose the downloadable build{" "}
                <code>{CLIENT_REVISION.slice(0, 8)}</code> or compile the
                reviewed source <code>{PROTOCOL_REVISION.slice(0, 8)}</code>.
                Use the same build throughout. For the optional{" "}
                <a href="#full-recovery">full archive exercise</a>, choose the
                source build and keep pruning off.
              </p>
              <p>
                The commands use Bash on Linux or macOS. Open two terminals in
                the directory containing <code>rld</code>. For the{" "}
                <Link href="/download">downloaded package</Link>, verify the
                checksum, extract it and run <code>chmod +x rld</code>. Windows
                packages include <code>rld.exe</code>. The optional Chinese
                desktop console needs Python 3.10 or later with Tk.
              </p>
              <details>
                <summary style={{ cursor: "pointer" }}>
                  Build from the reviewed Rust source
                </summary>
                <p>
                  Install Git, Rust 1.98.0, CMake and a native C/C++ toolchain.
                  The last command enters the folder containing the binary.
                </p>
                <CommandExample
                  label="Source build"
                  text={`git clone ${REPOSITORY}.git
cd rldcoin
git checkout --detach ${PROTOCOL_REVISION}
cargo build --locked --release --bin rld
cd target/release`}
                />
              </details>
              <CommandExample
                label="Terminal A · Check the client"
                text="./rld network"
              />
              <p>
                Confirm <code>domain</code> is <code>open-research</code> and
                both <code>development</code> and <code>monetary</code> are
                false. Compare the full network ID below before sharing data.
              </p>
              <CommandExample label="Expected network ID" text={NETWORK_ID} />
              <p>
                The examples use a new folder at <code>$HOME/rld-lab</code>. If
                it already exists, choose a different name in both terminals.
                Keep the original windows open so the shell variables persist.
              </p>
            </section>
            <section className="guide-chapter" id="run-a-node">
              <h2>02 &nbsp; Connect two nodes</h2>
              <p>
                Start the first node. Wait for the <code>listening</code> event.
                It has no assigned peers. Loopback keeps the listener on your
                own computer.
              </p>
              <CommandExample
                label="Terminal A · First full node"
                text={`LAB="$HOME/rld-lab"
./rld node --data "$LAB/a" --listen 127.0.0.1:9736`}
              />
              <p>
                Give the second node its own port and directory. The seed is the
                first contact. Each node checks the work and transactions
                itself.
              </p>
              <CommandExample
                label="Terminal B · Second full node"
                text={`LAB="$HOME/rld-lab"
./rld node --data "$LAB/b" --listen 127.0.0.1:9737 --seed 127.0.0.1:9736`}
              />
              <p>
                Once B is listening, use{" "}
                <strong>Ctrl+C in terminal A only</strong>. Query B from A. A
                fresh ledger shows height 0. Leave B running.
              </p>
              <CommandExample
                label="Terminal A · Inspect B"
                text="./rld status --peer 127.0.0.1:9737"
              />
              <h3>Joining an existing network</h3>
              <p>
                Rldcoin has no built-in seed service. Obtain reachable endpoints
                independently and repeat <code>--seed host:port</code> for each.
                Set <code>--listen</code> to a reachable interface if you intend
                to accept incoming connections. For a forwarded port, set{" "}
                <code>--advertise</code> to the public IP and port. The software
                leaves firewall and router configuration to you.
              </p>
              <p>
                The <code>peers</code> list shows neighbors reached by outbound
                connections. Nodes remember contact hints in{" "}
                <code>peers.json</code>. A new node without a reachable peer can
                mine an isolated branch.
              </p>
            </section>
            <section className="guide-chapter" id="mining">
              <h2>03 &nbsp; Mine a reward</h2>
              <p>
                Keep the ledger directories separate from the wallet files.
                These commands use Python 3 to read public addresses from the
                client’s JSON. Enter and confirm a password for each wallet.
                Keep backups and passwords separate. The client cannot reset a
                password.
              </p>
              <CommandExample
                label="Terminal A · Three fresh research wallets"
                text={`new_address() {
  ./rld wallet --wallet "$1" |
    python3 -c 'import json,sys; print(json.load(sys.stdin)["address"])'
}
ALICE=$(new_address "$LAB/alice.wallet")
BOB=$(new_address "$LAB/bob.wallet")
MINER=$(new_address "$LAB/miner.wallet")
printf '%s\\n' "$ALICE" "$BOB" "$MINER"`}
              />
              <p>
                Check that three distinct 64-character addresses appeared. To
                recover Alice’s address later, use{" "}
                <code>./rld address --wallet "$LAB/alice.wallet"</code>. Only
                the public payout address goes to the miner.
              </p>
              <CommandExample
                label="Terminal A · Mine one block and keep serving"
                text={`./rld node --data "$LAB/a" --listen 127.0.0.1:9736 \\
  --seed 127.0.0.1:9737 --mine-to "$ALICE" --blocks 1`}
              />
              <p>
                Wait for the <code>mined</code> event at height 1. The mining
                worker stops after one local win, while A continues serving
                blocks. Allow B to sync, then press{" "}
                <strong>Ctrl+C in terminal A</strong>. Repeat the query below
                until B reports height 1 and Alice’s balance is 1 followed by 24
                zeros. If B missed the block, restart A without the mining flags
                and let the nodes reconnect.
              </p>
              <CommandExample
                label="Terminal A · Verify the reward on B"
                text={`./rld status --peer 127.0.0.1:9737 --address "$ALICE"`}
              />
            </section>
            <section className="guide-chapter" id="payments">
              <h2>04 &nbsp; Sign and confirm a payment</h2>
              <p>
                Alice has never spent from this address, so her first nonce is
                1. Check that her previous nonce and B’s pending count are both
                zero. She will pay Bob {formatRld(TRIAL.amount)} RLD plus a fee
                of {TRIAL.fee.toString()} atoms. Both amounts on the command
                line are whole atoms.
              </p>
              <CommandExample
                label="Terminal A · Sign locally"
                text={`./rld sign --wallet "$LAB/alice.wallet" --to "$BOB" \\
  --amount ${TRIAL.amount} --fee ${TRIAL.fee} --nonce 1 --out "$LAB/tx.json"`}
              />
              <p>
                Compare the returned sender, recipient, amount and fee with your
                intent. Signing can happen offline. Only the signed file needs
                to reach the connected machine.
              </p>
              <CommandExample
                label="Terminal A · Relay to B"
                text={`./rld submit --peer 127.0.0.1:9737 --input "$LAB/tx.json"
./rld status --peer 127.0.0.1:9737 --address "$BOB"`}
              />
              <p>
                Expect <code>confirmed</code> to be false and B to show one
                pending payment.{" "}
                <strong>Stop B with Ctrl+C in terminal B.</strong> Both nodes
                should now be stopped. Mine the second block on B’s stored
                ledger so the payment goes to Bob and the fee goes to a separate
                miner.
              </p>
              <CommandExample
                label="Terminal A · Mine and replay"
                text={`./rld mine --data "$LAB/b" --to "$MINER" --blocks 1
./rld audit --data "$LAB/b" --address "$BOB"`}
              />
              <p>
                At height 2, check that the pending count is zero and Bob’s
                balance is <code>{TRIAL.amount.toString()}</code> atoms. The
                next transaction from Alice would use nonce 2 on this branch.
                Check again after a reorganization.
              </p>
              <TextLink href="/network#payments">
                Compare all three balances
              </TextLink>
            </section>
            <section className="guide-chapter" id="recovery">
              <h2>05 &nbsp; Replay a history offline</h2>
              <p>
                The tip is the ID of the final block on the selected branch.
                Here the sender records it from a local replay before exporting.
                For remote delivery, give the receiver that ID through a
                separate channel. Never take it from the archive itself.
              </p>
              <CommandExample
                label="Terminal A · Export from stopped node B"
                text={`TIP=$(./rld audit --data "$LAB/b" |
  python3 -c 'import json,sys; print(json.load(sys.stdin)["tip"])')
./rld export --data "$LAB/b" --out "$LAB/branch.jsonl"`}
              />
              <CommandExample
                label="Terminal A · Verify in a new directory"
                text={`./rld import --data "$LAB/receiver" \\
  --input "$LAB/branch.jsonl" --expected-tip "$TIP"
./rld audit --data "$LAB/receiver" --address "$BOB"`}
              />
              <p>
                Compare the tip, state root and Bob’s balance with B. An
                existing receiver may keep a stronger branch. Reimporting a file
                never credits the same payment twice. Keep copies of outstanding
                signed payments separately.
              </p>
              <h3 id="verify-branch">Check a branch without importing it</h3>
              <p>
                With the reviewed source build, run this command on the same
                file to verify Bob’s balance without opening a database or
                connecting to peers. It checks one history against the expected
                tip. The report cannot tell you whether a stronger branch exists
                elsewhere.
              </p>
              <CommandExample
                label="Source build · Read-only verification"
                text={`./rld verify-branch --input "$LAB/branch.jsonl" \\
  --expected-tip "$TIP" --address "$BOB"`}
              />
              <p>
                Compare the report’s tip, state root and issued atoms with the
                audit. Look for <code>probabilistic</code> in the finality
                field. Independent programs can call{" "}
                <a href={sources.applications}>rld::branch::verify</a> directly.
              </p>
              <h3 id="full-recovery">Recover every stored branch</h3>
              <p>
                This optional step uses the source build only. The branch export
                above leaves out competing branches. To keep them too, back up
                the stopped, unpruned node B, restore into a new directory and
                compare the result with the tip recorded above. Use a filesystem
                that supports hard links and leave space for a second database
                and the backup.
              </p>
              <CommandExample
                label="Source build · All branches"
                text={`./rld backup --data "$LAB/b" --out "$LAB/history.rlda"
./rld recover --source "$LAB/history.rlda" \\
  --data "$LAB/restored" --expected-tip "$TIP"
./rld audit --data "$LAB/restored" --address "$BOB"`}
              />
              <p>
                Compare the state root and Bob’s balance with the original
                audit. In practice, keep fresh backups on separate media. A
                restored copy can only prove what it contains. See the{" "}
                <a href={sources.archiveSpec}>archive specification</a> for
                direct recovery from a surviving database and the limits of
                local repair.
              </p>
            </section>
            <section className="guide-chapter" id="participate">
              <h2>06 &nbsp; Reproduce the tests</h2>
              <p>
                From the source checkout root, build the release binary first.
                The default process trial uses reduced work costs and tests
                competing branches. The optional second run uses the normal
                research parameters and skips the extra fork scenario.
              </p>
              <details>
                <summary style={{ cursor: "pointer" }}>
                  Build a node without wallet commands
                </summary>
                <p>
                  A mining node can receive a public payout address and relay
                  signed transfers without holding any spending keys. Build it
                  in a separate directory so the standard client can still sign
                  the example transfer.
                </p>
                <CommandExample
                  label="Source checkout · Wallet-free node"
                  text={`cargo build --release --locked --no-default-features \\
  --features node --bin rld --target-dir target/node
python3 -B tools/base_trial.py --node target/node/release/rld`}
                />
              </details>
              <CommandExample
                label="Source checkout · Verification"
                text={`cargo build --locked --release --bin rld
cargo test --locked --release --all-targets
python3 -B -m unittest discover -s clients -v
python3 -B tools/base_trial.py
python3 -B tools/network_trial.py`}
              />
              <CommandExample
                label="Optional · Normal research mining costs"
                text="python3 -B tools/network_trial.py --full-cost"
              />
              <p>
                To report a result, include the revision, operating system,
                toolchain, network ID, steps and expected versus observed
                behavior. Omit credentials, wallet files and private node data.
              </p>
              <div className="guide-next-links">
                <Button href={`${REPOSITORY}/issues`}>Protocol issues</Button>
                <Button href={`${WEBSITE_REPOSITORY}/issues`} secondary>
                  Website issues
                </Button>
              </div>
            </section>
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
        title="Mining and verification tests"
        description="No mainnet has launched. These recorded tests show how nodes check issuance, transfer ownership and choose between competing histories. They ran on local machines."
      >
        <div className="hero-actions">
          <Button href="/download">Download the client</Button>
          <Button href="/developers" secondary>
            Run your own node
          </Button>
        </div>
      </PageHero>
      <section className="section guide-section">
        <div className="container">
          <NetworkStatusPanel />
        </div>
      </section>
      <section className="section soft-section">
        <div className="container narrow prose">
          <h2>What the downloadable build verified</h2>
          <p>
            <a href={sources.evidence}>GitHub Actions run {RUN_ID}</a> tested
            revision{" "}
            <a href={`${REPOSITORY}/commit/${CLIENT_REVISION}`}>
              {CLIENT_REVISION.slice(0, 8)}
            </a>{" "}
            on {new Intl.ListFormat("en-US").format(CI_RESULTS.platforms)}. Each
            x64 runner built the Rust client, ran the test suites and launched
            separate node processes on its own machine. Linux also exercised the
            desktop console in a virtual display.
          </p>
          <p>
            The{" "}
            <a
              href={`${REPOSITORY}/blob/${CLIENT_REVISION}/tools/network_trial.py`}
            >
              network_trial.py script
            </a>{" "}
            used an isolated development network with reduced mining costs. The
            three runners did not form one distributed network.
          </p>
          <h2 id="payments">One payment, checked on three nodes</h2>
          <p>
            Alice mined 1 RLD. Two other nodes joined, and one went offline.
            Alice signed a 0.25 RLD payment to Bob. The second node received the
            payment, stopped and recovered it from disk before mining block two.
            It paid the new miner 1 RLD plus Alice’s 17-atom fee.
          </p>
          <p>
            The third node rejoined using saved contacts. At height 2 all three
            agreed on the same tip, an empty pending pool and these balances.
          </p>
          <dl className="vocabulary-list" aria-label="Balances at height two">
            {[
              ["Alice", TRIAL.alice],
              ["Bob", TRIAL.bob],
              ["Second miner", TRIAL.miner],
              ["Total issued", TRIAL.alice + TRIAL.bob + TRIAL.miner],
            ].map(([label, amount]) => (
              <div key={String(label)}>
                <dt>{String(label)}</dt>
                <dd
                  style={{
                    fontVariantNumeric: "tabular-nums",
                    overflowWrap: "anywhere",
                  }}
                >
                  {formatRld(amount)} RLD
                </dd>
              </div>
            ))}
          </dl>
          <h2 id="recovery">What changed after reconnection</h2>
          <p>
            A fourth node brought a separately mined 12-block history with more
            total work. All four nodes switched to it. Alice’s original reward
            was absent, her spend nonce returned to zero and Bob’s balance fell
            to zero. The unfunded payment stayed out of the pending pool.
          </p>
          <p>
            The test then exported the selected branch and imported it into an
            empty directory. Replaying that file produced the same state root.
            The file can transport a history during an interruption. It cannot
            move funds between separate networks.
          </p>
          <TextLink href="/how-it-works#payment-states">
            Explore the reorganization
          </TextLink>
          <h2>How to check your own node</h2>
          <p>
            If you are running a local node on port 9736, run this command from
            the client directory. Compare the network ID, tip and accumulated
            work with other independent nodes. The peer list includes successful
            outbound contacts only.
          </p>
          <CommandExample
            label="Local status"
            text="./rld status --peer 127.0.0.1:9736"
          />
          <h2>What changed in the reviewed source</h2>
          <p>
            The newer{" "}
            <a href={sources.revision}>
              source revision {PROTOCOL_REVISION.slice(0, 8)}
            </a>{" "}
            includes a separate <code>--testnet</code> profile and stores
            compact blocks in a local database. A normal restart checks the
            local snapshot and last block. A full audit replays every branch
            from an unpruned database. The downloadable build predates these
            changes.
          </p>
          <p>
            A <a href={sources.protocolEvidence}>separate GitHub Actions run</a>{" "}
            passed on Linux, Windows and macOS. It included tests of recovery
            from one complete archive. On Linux, an additional test split eight
            local nodes into two groups, reconnected them and checked the
            resulting history.
          </p>
          <TextLink href="/developers#full-recovery">
            Try an all-branch recovery
          </TextLink>
          <h2 id="next-steps">What remains open</h2>
          <p>
            These trials do not measure sustained public throughput, recovery
            across regions or the cost of keeping years of competing histories.
            The public testnet profile still awaits deployment across multiple
            hosts and a 30-day observation period.
          </p>
          <p>
            Long-term fee funding, agreement with an independently written
            client and an independent assessment of the complete software remain
            open. Cross-network settlement is outside the current protocol.
          </p>
          <div className="guide-next-links">
            <Button href={sources.scope}>Read the test limits</Button>
            <Button href="/developers#participate" secondary>
              Repeat the tests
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
      title: "Use the client",
      items: [
        [
          "Downloads",
          "Find the research client for Linux, Windows or macOS and check its files.",
          "/download",
        ],
        [
          "Operator guide",
          "Run two local nodes, send research RLD and verify a history offline.",
          "/developers",
        ],
        [
          "Safety & limits",
          "Protect your wallet and understand what can change after reconnection.",
          "/you-need-to-know",
        ],
        [
          "Network status",
          "See the recorded build results and inspect the payment trial.",
          "/network",
        ],
        [
          "Chinese operator guide",
          "Read the command reference and recovery instructions in Chinese.",
          sources.lab,
        ],
      ],
    },
    {
      title: "Read the research",
      items: [
        [
          "White paper",
          "Read the eight design goals, how nodes verify RLD today and what interstellar payments would require.",
          "/whitepaper",
        ],
        [
          "White paper PDF",
          "Download the paper for offline reading.",
          WHITEPAPER_PDF,
        ],
        [
          "White paper in Markdown",
          "Read the text in a portable format.",
          "/documents/rldcoin-whitepaper.md",
        ],
        [
          "Publication record",
          "Compare the reviewed revision, dates and file digests.",
          WHITEPAPER_RELEASE,
        ],
        [
          "Overview PDF",
          "Start with the essentials of mining and verification.",
          OVERVIEW_PDF,
        ],
        [
          "Overview in Markdown",
          "Read the short introduction as plain text.",
          "/documents/rldcoin-overview.md",
        ],
        [
          "Implementation status",
          "Check which features work in the research client.",
          "/documents/rldcoin-implementation-status.md",
        ],
      ],
    },
    {
      title: "Explore the protocol",
      items: [
        [
          "RLD & issuance",
          "Compare the rate of slot openings with the target block interval.",
          "/rld",
        ],
        [
          "On-chain transfers",
          "Trace a transfer before and after a competing history wins.",
          "/how-it-works",
        ],
        [
          "Nodes & relays",
          "Explore peer discovery and delayed delivery of block histories.",
          "/node-network",
        ],
        [
          "Consensus rules",
          "Check block validity, difficulty adjustment, commitments and fork choice.",
          sources.profile,
        ],
      ],
    },
    {
      title: "Inspect the code",
      items: [
        [
          "Build instructions",
          "Reproduce the reviewed Rust build with locked dependencies.",
          sources.build,
        ],
        [
          "Network trial",
          "Inspect the local mining, payment, restart and reorganization checks.",
          sources.trial,
        ],
        [
          "Verification commands",
          "Run the code checks and optional full-cost trial.",
          sources.verify,
        ],
        [
          "Wallet",
          "Inspect encrypted key storage and local signing.",
          sources.wallet,
        ],
        [
          "Payments",
          "Check the signing message and account updates.",
          sources.payment,
        ],
        [
          "Chain selection",
          "Follow the undo and replay logic for competing branches.",
          sources.replay,
        ],
        [
          "Peer synchronization",
          "Read the block and pending payment exchange code.",
          sources.peer,
        ],
        [
          "Issuance and balances",
          "Check the subsidy, fee accounting and supply limit.",
          sources.issuance,
        ],
        [
          "Mining",
          "Check the work target and block validity rules.",
          sources.mining,
        ],
        [
          "Independent applications",
          "Verify an exported branch without a wallet, database or network connection.",
          sources.applications,
        ],
        [
          "Ledger storage",
          "See how nodes save blocks and restore local state on restart.",
          sources.recovery,
        ],
        [
          "Single-node recovery",
          "Check what one complete archive can rebuild and which errors it can repair.",
          sources.archiveSpec,
        ],
        [
          "Offline history",
          "Check how nodes export and replay one branch.",
          sources.archive,
        ],
        [
          "Desktop console",
          "Inspect the optional Python interface for the local client.",
          sources.desktop,
        ],
        [
          "Website source",
          "Browse the website code and media credits.",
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
        description="Get the client, read the research or trace a result back to its code and test run."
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
        description="Find out how to mine RLD, verify issuance, recover the ledger and distinguish on-chain transfers from future payment applications."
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
            <Button href="/developers">Run a local test</Button>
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
        title="Your data on this website"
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
            A research node shares public ledger records that can link
            addresses, payments and timing. Use new research identities and
            avoid putting personal information into test data. Read about{" "}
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
            services have their own practices. Copy buttons write the displayed
            command or identifier to your clipboard only when you choose to copy
            it. Fonts are served with the website. Your browser does not need to
            contact a third-party font provider.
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
