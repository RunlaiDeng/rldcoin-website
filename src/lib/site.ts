import type { Metadata } from "next";
import { SUPPLY_CAP } from "./issuance";

export const SITE = "https://rldcoin.com";
export const REPOSITORY = "https://github.com/RunlaiDeng/rldcoin";
export const WEBSITE_REPOSITORY =
  "https://github.com/RunlaiDeng/rldcoin-website";
export const PROTOCOL_REVISION = "a792cbf6094b4c629df56ed8e09244d0ec43688a";
const source = `${REPOSITORY}/blob/${PROTOCOL_REVISION}`;
export const sources = {
  build: `${source}/README.md`,
  profile: `${source}/spec/EXECUTABLE_PROFILE.json`,
  native: `${source}/docs/operations/NATIVE_V5.zh-CN.md`,
  desktop: `${source}/desktop/README.md`,
  lab: `${source}/tools/research-vm/README.zh-CN.md`,
  settlement: `${source}/tools/settlement/README.zh-CN.md`,
  trials: `${source}/tools/v5/V5-ROOTS.zh-CN.md`,
  issuance: `${source}/tools/economics/ISSUANCE.zh-CN.md`,
  replay: `${source}/crates/protocol/src/replay.rs`,
  epochs: `${source}/docs/operations/EPOCHS.zh-CN.md`,
  recovery: `${source}/tools/soak/RECOVERY.zh-CN.md`,
  audit: `${source}/docs/operations/V5_AUDIT_SCOPE.zh-CN.md`,
  cold: `${source}/docs/roadmap/evidence/v5-epochs/four-cold.json`,
} as const;
export const OVERVIEW_PDF = "/documents/rldcoin-v5-overview.pdf";
export const WHITEPAPER_RELEASE =
  "/documents/rldcoin-whitepaper-release-2026-10-20-prefix.json";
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
  "Rldcoin explores interstellar peer-to-peer payments. Follow a local transfer, explore RLD issuance and see what the V5 research build can verify.";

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
      ["V5 technical overview", "/whitepaper"],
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
    "How communities could use one currency when they cannot stay in contact, and what Rldcoin V5 can test today.",
  ],
  rld: [
    "RLD & issuance",
    `Explore the V5 research budget of ${BUDGET}, zero initial allocation and the difference between open slots and certified Mint rewards.`,
  ],
  "how-it-works": [
    "How payments work",
    "Trace a 1 RLD research reward through two local payments. Explore how a proposed transfer between distant communities would differ.",
  ],
  "you-need-to-know": [
    "Safety & limits",
    "Understand what V5 verifies, what to keep when testing a wallet, and why missing history leaves a balance unconfirmed.",
  ],
  developers: [
    "Develop Rldcoin",
    "Build native V5, set up an isolated research domain and verify local payments against recorded checkpoints.",
  ],
  network: [
    "V5 network status",
    "Explore the native V5 research build, validator handoffs, the single-host recovery trial and remaining work before mainnet.",
  ],
  resources: [
    "Documents & source",
    "Read the V5 technical overview and find the source code, research client, lab instructions and settlement checks.",
  ],
  faq: [
    "Frequently asked questions",
    "Answers about the V5 research build, RLD issuance, wallets, payments and communication delays.",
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
    "No. V5 runs in isolated research domains. Test balances have no monetary value and will never convert into mainnet funds. This site offers no sale, exchange or wallet connection.",
  ],
  [
    "What is the V5 issuance budget?",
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
    "V5 needs the public key inventory for each committee and all earlier ledger segments to verify a balance. If those records are missing, the balance is unknown. Keep the data and restore the matching history before checking again.",
  ],
  [
    "Can I import an earlier wallet?",
    "V5 needs a fresh research domain and new keys. It cannot import V4 wallets, balances, signed transactions or checkpoints. Keep older files in a separate directory.",
  ],
  [
    "Does the ledger stop at 65,536 steps?",
    "A committee has 65,536 signing positions. The final position is reserved for a handoff, which can happen earlier. Once the outgoing and incoming committees approve the change and the old committee records it, the ledger continues at the next height. A missing handoff pauses progress.",
  ],
  [
    "Can V5 verify the ledger from a single short proof?",
    "No. A verifier replays the history in segments of up to 16 steps. Compact proofs for selected two-domain examples remain a separate experiment.",
  ],
  [
    "Where does V5 use post-quantum signatures?",
    "Wallets, admission records, consensus votes and node messages use ML-DSA-65. Connections combine TLS 1.3, hybrid key exchange and a pinned certificate. The complete system still needs independent review.",
  ],
  [
    "Could a ship keep trading if it loses contact with Earth?",
    "In the design, a ship can use funds already assigned to its own ledger while enough local validators and data remain available. A new instruction from Earth must wait for a physical communication path.",
  ],
  [
    "Can a payment cross between domains today?",
    "The project has tested fixed examples separately. The native V5 ledger handles local payments only. No operational interstellar route exists.",
  ],
  [
    "Where can I check a result?",
    "The network page links to the reviewed protocol revision. The developer guide distinguishes connection checks, synthetic payment tests and the evidence required to verify a mined reward and two payments.",
  ],
] as const;
