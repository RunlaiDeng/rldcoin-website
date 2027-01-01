import type { Metadata } from "next";
import publication from "../../public/documents/rldcoin-whitepaper-release-open-pow.json";
import release from "./release.json";
import { SUPPLY_CAP } from "./issuance";

export const SITE = "https://rldcoin.com";
export const REPOSITORY = "https://github.com/RunlaiDeng/rldcoin";
export const WEBSITE_REPOSITORY =
  "https://github.com/RunlaiDeng/rldcoin-website";
// The paper cites its reviewed build even when newer client packages ship.
export const PROTOCOL_REVISION = publication.reviewed_commit;
export const PROTOCOL_RUN_ID = publication.ci_run.split("/").at(-1)!;
export const PAPER_CLIENT_REVISION = publication.downloadable_client.commit;
export const PAPER_RUN_ID = publication.downloadable_client.ci_run
  .split("/")
  .at(-1)!;
export const COMPARISON_REVISION = publication.comparison_revision;
export const FORUM = "https://forum.rldcoin.com/";
export const CLIENT_REVISION = release.commit;
export const CLIENT_VERSION = release.version;
export const CLIENT_DATE = release.date;
export const RUN_ID = String(release.run);
export const NETWORK_ID =
  "85faf483a864762b553692f2d6ab8f08dcbddbb9eb6f23d882552945d0f3e0eb";
const source = `${REPOSITORY}/blob/${CLIENT_REVISION}`;
export const sources = {
  build: `${source}/README.md`,
  profile: `${source}/spec/OPEN_POW.md`,
  evidence: `${REPOSITORY}/actions/runs/${RUN_ID}`,
  protocolEvidence: `${REPOSITORY}/actions/runs/${PROTOCOL_RUN_ID}`,
  desktop: `${source}/clients/open_node.py`,
  lab: `${source}/docs/OPERATIONS.zh-CN.md`,
  trial: `${source}/tools/network_trial.py`,
  scope: `${source}/spec/OPEN_POW.md#evidence-and-scope`,
  issuance: `${source}/src/mint.rs`,
  mining: `${source}/src/pow.rs`,
  verifier: `${source}/src/branch.rs`,
  applications: `${source}/spec/OPEN_POW.md#independent-applications`,
  replay: `${source}/src/chain.rs`,
  recovery: `${source}/src/chain/disk.rs`,
  archiveSpec: `${source}/spec/ARCHIVE.md`,
  archive: `${source}/src/archive.rs`,
  peer: `${source}/src/peer.rs`,
  wallet: `${source}/src/wallet.rs`,
  payment: `${source}/src/payment.rs`,
  revision: `${REPOSITORY}/commit/${CLIENT_REVISION}`,
  verify: `${source}/README.md#reproduce`,
} as const;
export const WHITEPAPER_PDF = "/documents/rldcoin-whitepaper.pdf";
export const OVERVIEW_PDF = "/documents/rldcoin-overview.pdf";
export const WHITEPAPER_RELEASE =
  "/documents/rldcoin-whitepaper-release-open-pow.json";
export const REVIEWED = publication.reviewed_date;
export const CONTENT_REVIEW_DATE = new Date(REVIEWED).toLocaleDateString(
  "en-GB",
  {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  },
);
export const BUDGET = `${SUPPLY_CAP.toLocaleString("en-US")} RLD`;
export const HOME_TITLE = "A peer-to-peer currency for interstellar payments";
export const INTRO =
  "One currency, one ledger. Explore Rldcoin’s vision for interstellar payments, how it compares with Bitcoin and how trade could help human civilization expand beyond Earth.";

export function pageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  return {
    title: { absolute: `${title} | Rldcoin` },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | Rldcoin`,
      description,
      url: path,
      type: "website",
      images: [
        {
          url: "/opengraph-image.png",
          alt: "Earth viewed from the International Space Station",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Rldcoin`,
      description,
      images: ["/opengraph-image.png"],
    },
  };
}

export const pages = {
  about: [
    "About Rldcoin",
    "How Rldcoin issues money, how full nodes check one shared ledger and how future communications networks could carry RLD payments between stars.",
  ],
  rld: [
    "RLD & issuance",
    `Explore the issuance budget of ${BUDGET}, zero initial allocation and how block rewards differ from the number of open slots.`,
  ],
  "how-it-works": [
    "On-chain transfers",
    "Follow a signed RLD payment from a local wallet to a mined block and see what happens when branches compete.",
  ],
  "you-need-to-know": [
    "Safety & limits",
    "Understand what the software verifies, what to keep when testing a wallet, and why missing history leaves a balance unconfirmed.",
  ],
  developers: [
    "Run a Rldcoin node",
    "Build or download Rldcoin, connect two nodes, enable mining and verify a signed transfer. Learn how to keep a complete archive.",
  ],
  network: [
    "Network status",
    "Review open proof-of-work tests for mining, fees, peer discovery, recovery and chain reorganizations across three operating systems.",
  ],
  resources: [
    "Documents & source",
    "Read the white paper and find the source code, research client, operator guide and test results.",
  ],
  faq: [
    "Frequently asked questions",
    "Answers about mining, the issuance limit, transfers, archive recovery and future payment applications.",
  ],
  privacy: [
    "Privacy",
    "Website requests, hosting, cookies and external services.",
  ],
  "media-sources": [
    "Media sources",
    "Sources and credits for the spacecraft and space-station imagery used on this website.",
  ],
} as const;

export const faqs = [
  [
    "How does the base protocol act as a digital mine and mint?",
    "The mine is open to anyone willing to do the computational work of proposing a block. The mint is the issuance rule that every full node applies. No person or institution can authorize an extra reward.",
  ],
  [
    "What can I do with Rldcoin today?",
    "Run a full node, create an encrypted wallet, mine research RLD and transfer it to another address on the same network. You can check the issuance and balances yourself. The source also supports offline recovery from a complete archive.",
  ],
  [
    "Is there a mainnet or token sale?",
    "No. The open-research network has no monetary value. No mainnet has launched and there is no conversion of test balances into real funds. This website never asks you to connect a wallet or enter a password.",
  ],
  [
    "Who can run a node or mine?",
    "Anyone with compatible hardware and the client. You need no registration, stake or prior balance. A full node can run without a wallet. Mining only requires a public address for rewards. Keep the spending key elsewhere.",
  ],
  [
    "How do I find other nodes?",
    "Start with the address of a reachable peer on the same network. You can supply several addresses from independent sources. The client learns more contacts through its peers and saves them for later. A new node without any contacts starts in isolation.",
  ],
  [
    "Who decides which blocks count?",
    "Each full node checks the work, timestamp, payments, rewards and resulting balances. Among valid branches it follows the one with the most cumulative work. If two branches tie, the smaller tip ID wins. A change of branch can reverse earlier payments.",
  ],
  [
    "Can a developer force an upgrade or issue coins?",
    "The protocol gives no special powers to a founder or software publisher. Anyone may propose a rule change. Operators choose which software to run, and incompatible choices may split the network. The client has no remote switch for changing the rules.",
  ],
  [
    "How much RLD can be issued?",
    `The lifetime limit is ${BUDGET}. The ledger starts empty. Each RLD contains 10²⁴ atomic units, also called atoms. No balances are reserved for founders, investors or a treasury.`,
  ],
  [
    "Does one new RLD appear every second?",
    "One slot opens per second until all slots are open. Each accepted block uses at most one available slot for a reward of 1 RLD. With one block every ten seconds, issuance would take about 1,298 years. Unused slots remain available.",
  ],
  [
    "Who earns the fees?",
    "The miner of the block that includes the payment receives its entire fee. After the last reward, miners can continue earning fees. Running a full node without mining is voluntary. The protocol guarantees no future level of fee income.",
  ],
  [
    "How do I check that two nodes can connect?",
    "Run rld network on each machine. Compare the full network ID and check that both report rld-pow/3 in the alpn field. Keep each ledger in a separate directory and use a reachable peer address.",
  ],
  [
    "Where does Rldcoin use post-quantum cryptography?",
    "ML-DSA-65 signatures authorize payments and authenticate temporary peer keys. The isolated rehearsal also accepts SLH-DSA-SHA2-192s for spending from block 3. TLS 1.3 uses the hybrid X25519MLKEM768 key exchange. The full system still needs independent review.",
  ],
  [
    "What happens during a long disconnection?",
    "Disconnected miners can build competing branches. When contact returns, nodes compare valid histories and may reverse payments on a losing branch. A branch can also travel as a file. A receiving node replays it from the beginning and applies the same rules.",
  ],
  [
    "Can one surviving node recover the ledger?",
    "Yes, if it has a complete, readable, unpruned archive. The recovery tool can rebuild balances and every accepted branch that the node stored, even without peers. It cannot recreate missing blocks or wallet keys, or tell you if someone else has a newer branch. Keep a separate backup and record the expected tip.",
  ],
  [
    "Can another program check a balance without a wallet?",
    "Yes. A program can verify an exported branch against the intended network and an independently obtained tip ID. The read-only verifier checks the work, signatures and issuance from the beginning without a database or peers. Its report describes that branch only. Another branch may have more work.",
  ],
  [
    "Does signing a payment offline change a balance?",
    "No. A signature authorizes the instruction. The recipient needs to check that a valid block on the selected branch includes the payment. An isolated node can miss a competing branch with more work.",
  ],
  [
    "Can I send RLD between star systems today?",
    "No. Interstellar payments remain a long-term goal. People on Earth and near Proxima Centauri would use one ledger. A message would take years to reach the other star system, and the reply would face the same delay. Each full node would verify the blocks it received for the same network.",
  ],
  [
    "Would a new communications link change the rules for RLD?",
    "The core protocol is frozen. Software outside the core could adapt to new links as needed. Wallets and other applications could use those links to carry signed instructions and blocks. Every full node would still check the same rules for issuance, ownership and transfers.",
  ],
  [
    "What has been tested?",
    "In an isolated four-node trial, nodes checked four payments with two signature types. A second implementation checked the balance summaries for all nine blocks. We rebuilt the ledger offline from one complete archive and again from an independent backup. Nodes also exchanged a branch file on the same network. The verifier rejected it under a different network ID. Long-term public operation and independent review remain open.",
  ],
] as const;
