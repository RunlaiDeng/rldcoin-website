import type { Metadata } from "next";
import { SUPPLY_CAP } from "./issuance";

export const SITE = "https://rldcoin.com";
export const REPOSITORY = "https://github.com/RunlaiDeng/rldcoin";
export const WEBSITE_REPOSITORY =
  "https://github.com/RunlaiDeng/rldcoin-website";
export const PROTOCOL_REVISION = "e9510af1ce155a34cb9f7ba550cf5bd3bd2a76f8";
export const NETWORK_ID =
  "85faf483a864762b553692f2d6ab8f08dcbddbb9eb6f23d882552945d0f3e0eb";
export const RUN_ID = "52808498258";
const source = `${REPOSITORY}/blob/${PROTOCOL_REVISION}`;
export const sources = {
  build: `${source}/README.md`,
  profile: `${source}/spec/OPEN_POW.md`,
  evidence: `${REPOSITORY}/actions/runs/${RUN_ID}`,
  desktop: `${source}/clients/open_node.py`,
  lab: `${source}/docs/OPERATIONS.zh-CN.md`,
  trial: `${source}/tools/network_trial.py`,
  scope: `${source}/spec/OPEN_POW.md#evidence-and-scope`,
  issuance: `${source}/src/pow.rs`,
  replay: `${source}/src/chain.rs`,
  recovery: `${source}/src/chain/journal.rs`,
  archive: `${source}/src/archive.rs`,
  peer: `${source}/src/peer.rs`,
  wallet: `${source}/src/wallet.rs`,
  payment: `${source}/src/payment.rs`,
  revision: `${REPOSITORY}/commit/${PROTOCOL_REVISION}`,
  verify: `${source}/README.md#verification`,
} as const;
export const WHITEPAPER_PDF = "/documents/rldcoin-whitepaper.pdf";
export const OVERVIEW_PDF = "/documents/rldcoin-overview.pdf";
export const WHITEPAPER_RELEASE =
  "/documents/rldcoin-whitepaper-release-open-pow.json";
export const REVIEWED = "2026-12-30";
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
export const INTRO =
  "Run a Rldcoin full node, mine research RLD with proof of work and verify payments independently. Explore the research behind interstellar payments.";

export const navigation = [
  {
    name: "Learn",
    links: [
      ["About Rldcoin", "/about"],
      ["How payments work", "/how-it-works"],
      ["RLD & issuance", "/rld"],
      ["Nodes & relays", "/node-network"],
      ["Safety & limits", "/you-need-to-know"],
    ],
  },
  {
    name: "Resources",
    links: [
      ["Documents & source", "/resources"],
      ["Protocol on GitHub", REPOSITORY],
      ["FAQ", "/faq"],
    ],
  },
] as const;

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
    "How open mining and independent verification work today, and what long communication delays mean for interstellar payments.",
  ],
  rld: [
    "RLD & issuance",
    `Explore the issuance budget of ${BUDGET}, zero initial allocation and how block rewards differ from the number of open slots.`,
  ],
  "how-it-works": [
    "How payments work",
    "Follow a signed RLD payment from a local wallet to a mined block and see what happens when branches compete.",
  ],
  "you-need-to-know": [
    "Safety & limits",
    "Understand what the software verifies, what to keep when testing a wallet, and why missing history leaves a balance unconfirmed.",
  ],
  developers: [
    "Run a Rldcoin node",
    "Build or download Rldcoin, connect two nodes, enable mining and check a signed research payment.",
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
    "Answers about the research network, RLD issuance, wallets, payments and communication delays.",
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
    "What can I do with Rldcoin today?",
    "Run a full node, create an encrypted wallet, mine research RLD and send signed payments to another account on the same network. Every full node checks the ledger independently. Interstellar settlement remains a research goal.",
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
    "Can I reuse an earlier research wallet?",
    "Create new keys and use a fresh directory for this network. The account model, wallet format and starting state have changed. Keep old files separate for historical verification. There is no balance migration or password reset service.",
  ],
  [
    "Where does Rldcoin use post-quantum cryptography?",
    "ML-DSA-65 signatures authorize payments and authenticate temporary peer keys. TLS 1.3 uses the hybrid X25519MLKEM768 key exchange. These choices address specific risks. The full system still needs independent review.",
  ],
  [
    "What happens during a long disconnection?",
    "Disconnected miners can build competing branches. When contact returns, nodes compare valid histories and may reverse payments on a losing branch. A branch can also travel as a file. A receiving node replays it from the beginning and applies the same rules.",
  ],
  [
    "Can a payment cross between domains today?",
    "No. An exported history belongs to one network. It cannot create spending rights on another network. A future payment between distant communities would still need a physical path for new information.",
  ],
  [
    "What has been tested?",
    "In the multi-process trial, three nodes agreed on a signed payment, the miner’s fee and the resulting balances after a restart. A fourth node introduced a competing branch in a separate low-cost test. All processes ran on one host. Large-scale public operation remains unverified.",
  ],
] as const;
