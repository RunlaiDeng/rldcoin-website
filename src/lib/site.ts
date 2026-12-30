import type { Metadata } from "next";
import { SUPPLY_CAP } from "./issuance";

export const SITE = "https://rldcoin.com";
export const REPOSITORY = "https://github.com/RunlaiDeng/rldcoin";
export const WEBSITE_REPOSITORY =
  "https://github.com/RunlaiDeng/rldcoin-website";
export const PROTOCOL_REVISION = "01d3da4ed868b327ae468978a5e3dbf23baeb3d5";
const source = `${REPOSITORY}/blob/${PROTOCOL_REVISION}`;
export const sources = {
  build: `${source}/README.md`,
  profile: `${source}/spec/EXECUTABLE_PROFILE.json`,
  evidence: `${source}/README.md#build-and-verify`,
  desktop: `${source}/desktop/README.md`,
  lab: `${source}/tools/research-vm/README.zh-CN.md`,
  settlement: `${source}/tools/settlement/README.zh-CN.md`,
  scope: `${source}/README.md#scope`,
  issuance: `${source}/tools/economics/ISSUANCE.zh-CN.md`,
  replay: `${source}/crates/protocol/src/replay.rs`,
  epochs: `${source}/docs/operations/EPOCHS.zh-CN.md`,
  recovery: `${source}/tools/soak/RECOVERY.zh-CN.md`,
  writes: `${source}/tools/soak/WRITES.zh-CN.md`,
  quorum: `${source}/tools/soak/QUORUM.zh-CN.md`,
  boundary: `${source}/crates/protocol/tests/epoch_replay.rs`,
} as const;
export const WHITEPAPER_PDF = "/documents/rldcoin-whitepaper.pdf";
export const OVERVIEW_PDF = "/documents/rldcoin-overview.pdf";
export const WHITEPAPER_RELEASE =
  "/documents/rldcoin-whitepaper-release-2026-12-30.json";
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
  "Rldcoin explores interstellar peer-to-peer payments. Follow a local transfer, explore RLD issuance and see how the software verifies a local ledger.";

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
    "How communities could use one currency when they cannot stay in contact, and what Rldcoin has tested on Earth.",
  ],
  rld: [
    "RLD & issuance",
    `Explore the issuance budget of ${BUDGET}, zero initial allocation and the difference between open slots and certified Mint rewards.`,
  ],
  "how-it-works": [
    "How payments work",
    "Trace a 1 RLD research reward through two local payments. Explore how a proposed transfer between distant communities would differ.",
  ],
  "you-need-to-know": [
    "Safety & limits",
    "Understand what the software verifies, what to keep when testing a wallet, and why missing history leaves a balance unconfirmed.",
  ],
  developers: [
    "Develop Rldcoin",
    "Build Rldcoin, set up an isolated research domain and verify local payments against recorded checkpoints.",
  ],
  network: [
    "Network status",
    "See how one local ledger recorded 30 payments and two validator handoffs. Review the scope and limits of single-host recovery tests.",
  ],
  resources: [
    "Documents & source",
    "Read the white paper and find the source code, research client, lab instructions and settlement checks.",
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
    "What is Rldcoin?",
    "Rldcoin is an open-source project exploring payments between communities separated by long communication delays. Each balance belongs to one local ledger. Local validators can confirm payments there while a distant link is down.",
  ],
  [
    "Is there a mainnet or token sale?",
    "No. Rldcoin runs in isolated research domains. Test balances have no monetary value and will never convert into mainnet funds. This site offers no sale, exchange or wallet connection.",
  ],
  [
    "How much RLD can be issued?",
    `The lifetime budget is ${BUDGET}. Each RLD contains 10²⁴ atomic units. The ledger starts at zero, with no founder, investor, treasury or validator allocation.`,
  ],
  [
    "Does one new RLD appear every second?",
    "One slot opens each second across the whole schedule. Each certified Mint consumes one eligible slot and issues 1 RLD. Slots can sit unused, so actual issuance may lag behind the schedule. A later batch can use several previously opened slots.",
  ],
  [
    "Can I mine with the desktop client?",
    "The default preview stays offline with mining disabled. A configured research client can submit CPU work to its isolated domain. A queue receipt only acknowledges submission. The client must verify the output before it can show a confirmed reward.",
  ],
  [
    "Why can a balance be unconfirmed?",
    "The verifier needs the public key inventory for each committee and all earlier ledger segments to verify a balance. If those records are missing, the balance is unknown. Keep the data and restore the matching history before checking again.",
  ],
  [
    "Can I import an earlier wallet?",
    "Start a fresh research domain with new keys. The software cannot import wallets, balances, signed transactions or checkpoints from the previous protocol. Keep older files in a separate directory.",
  ],
  [
    "Does the ledger stop at 65,536 steps?",
    "A committee has 65,536 signing positions. The final position is reserved for a handoff, which can happen earlier. Once the outgoing and incoming committees approve the change and the old committee records it, the ledger continues at the next height. A missing handoff pauses progress.",
  ],
  [
    "Can a single short proof establish a balance?",
    "No. A verifier replays the history in segments of up to 16 steps. Compact proofs for selected two-domain examples remain a separate experiment.",
  ],
  [
    "Where does Rldcoin use post-quantum signatures?",
    "Wallets, admission records, consensus votes and node messages use ML-DSA-65. Connections combine TLS 1.3, hybrid key exchange and a pinned certificate. The complete system still needs independent review.",
  ],
  [
    "Could a ship keep trading if it loses contact with Earth?",
    "In the design, a ship can use funds already assigned to its own ledger while enough local validators and data remain available. A new instruction from Earth must wait for a physical communication path.",
  ],
  [
    "Can a payment cross between domains today?",
    "The project has tested fixed examples separately. The native ledger handles payments within one domain. No operational interstellar route exists.",
  ],
  [
    "How far did the payment trial go?",
    "A miner earned 1 research RLD from an empty ledger. Three wallets then made 30 payments in total. After two changes of validators and a restart, four validators and one observer agreed on the balances. All five processes ran on one machine.",
  ],
  [
    "Where can I check a result?",
    "The network page summarizes the lab results and links to the reviewed source. The developer guide explains how to check a mined reward, follow payments and replay the ledger across a change of validators.",
  ],
] as const;
