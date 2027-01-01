// Audit rendered pages, canonical metadata and all local navigation targets.
// Usage: node scripts/check-site.mjs http://127.0.0.1:3100
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";

const base = new URL(process.argv[2] || "http://127.0.0.1:3100");
const canonicalOrigin = "https://rldcoin.com";
const publication = JSON.parse(
  readFileSync(
    new URL(
      "../public/documents/rldcoin-whitepaper-release-open-pow.json",
      import.meta.url,
    ),
    "utf8",
  ),
);
const client = JSON.parse(
  readFileSync(new URL("../src/lib/release.json", import.meta.url), "utf8"),
);
const clientRun = `https://github.com/RunlaiDeng/rldcoin/actions/runs/${client.run}`;
const documents = new Map();
const failures = [];
const comparisons = [
  {
    heading: "Built-in post-quantum signatures",
    terms: [
      "first block",
      "quantum computers",
      "traditional signatures",
      "proposal",
    ],
  },
  {
    heading: "Offline ledger repair",
    terms: [
      "limited damage",
      "complete copy",
      "intact block files",
      "another copy",
    ],
  },
  {
    heading: "Block-by-block balance checks",
    terms: [
      "summary of all balances",
      "first mismatch",
      "transactions",
      "unspent funds",
    ],
  },
];
const paperTopics = comparisons.map(({ heading }) => heading);
async function read(path) {
  if (!documents.has(path)) {
    documents.set(
      path,
      (async () => {
        const response = await fetch(new URL(path, base), {
          signal: AbortSignal.timeout(20000),
        });
        const bytes = Buffer.from(await response.arrayBuffer());
        return {
          digest: createHash("sha256").update(bytes).digest("hex"),
          indexing: response.headers.get("x-robots-tag"),
          status: response.status,
          type: response.headers.get("content-type") || "",
          text: /\.(pdf|zip)$/.test(path) ? "" : bytes.toString("utf8"),
        };
      })(),
    );
  }
  return documents.get(path);
}
const sitemap = await read("/sitemap.xml");
assert.equal(sitemap.status, 200, "sitemap must be available");
const urls = [...sitemap.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  (match) => new URL(match[1]),
);
const links = new Set();
const titles = new Set();
const retired =
  /21,000,000 RLD|21 million RLD|0\.005126953125|EARTH_FRESH_TESTNET|api\.rldcoin\.com|v54 · ORDINARY CYCLE|certified Mint|admitted committee|committee handoff|30 payments|01d3da4ed868b327ae468978a5e3dbf23baeb3d5/i;
for (const expected of [
  "/",
  "/rld",
  "/whitepaper",
  "/network",
  "/about",
  "/node-network",
  "/faq",
  "/developers",
  "/download",
  "/forum",
]) {
  assert(
    urls.some((url) => url.pathname === expected),
    `missing from sitemap: ${expected}`,
  );
}
// Fetch a small batch at a time, keeping a single response for each path.
async function preload(paths) {
  for (let i = 0; i < paths.length; i += 4)
    await Promise.all(paths.slice(i, i + 4).map(read));
}
await preload(urls.map((url) => url.pathname));
for (const url of urls) {
  const page = await read(url.pathname);
  const visible = page.text.replace(
    /<(script|svg|style)\b[^>]*>[\s\S]*?<\/\1>/gi,
    "",
  );
  // Pinned source links may contain a historical file name.
  const pageText = visible.replace(/<[^>]*>/g, " ");
  if (/\bv5\b/i.test(visible) || /\bv2\b/i.test(pageText))
    failures.push(url.pathname + ": retired version label");
  if (
    url.pathname === "/whitepaper" &&
    ((visible.match(/<h2 id="\d+-/g) || []).length !== 14 ||
      (visible.match(/<table\b/g) || []).length !== 10 ||
      !visible.includes(
        '<h2 id="eight-design-goals">Eight design goals</h2>',
      ) ||
      !visible.includes('href="#eight-design-goals"') ||
      !visible.includes('id="13-five-payment-modes"') ||
      !visible.includes('id="14-interstellar-payment-technology"') ||
      !visible.includes("Delay-tolerant networking") ||
      !visible.includes("Proof of work across distance") ||
      !visible.includes("One currency, one ledger.") ||
      !visible.includes("The core protocol is frozen.") ||
      !visible.includes("749999999999999999999983") ||
      !visible.includes("10²⁴") ||
      !visible.includes("Argon2id") ||
      !visible.includes(publication.downloadable_client.ci_run) ||
      !visible.includes(client.commit.slice(0, 8)) ||
      !visible.includes(publication.ci_run) ||
      visible
        .match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1]
        .replace(/<[^>]+>/g, "") !== publication.title ||
      !visible.includes("rld verify-branch") ||
      !visible.includes("Recovery from one surviving archive") ||
      page.indexing?.includes("noindex"))
  )
    failures.push("White paper is incomplete or hidden from search");
  if (url.pathname === "/whitepaper") {
    const comparison =
      visible
        .split('<h3 id="rldcoin-vs-bitcoin">Rldcoin vs. Bitcoin</h3>')[1]
        ?.split("</table>")[0] ?? "";
    const headings = [
      ...comparison.matchAll(/<th scope="row">([^<]+)<\/th>/g),
    ].map((match) => match[1]);
    if (
      !visible.includes('href="#rldcoin-vs-bitcoin"') ||
      !visible.includes('src="/images/whitepaper-cover.webp"') ||
      !visible.includes('href="#abstract"') ||
      visible.includes("Package reviewed on 30 December 2026") ||
      !comparison.includes('aria-label="Focus, Bitcoin, Rldcoin"') ||
      headings.length !== paperTopics.length ||
      paperTopics.some((heading, i) => heading !== headings[i])
    )
      failures.push("White paper: missing or misordered Bitcoin comparison");
  }
  if (
    /source locks and finality|credit it only once|funds already assigned|reserve 50 RLD|transfers between networks still need|child[- ]chains?|cross[- ]chain/i.test(
      pageText,
    )
  )
    failures.push(`${url.pathname}: retired payment model`);
  if (
    url.pathname === "/about" &&
    !visible.includes("One currency, one ledger.")
  )
    failures.push("About: missing the one-ledger principle");
  if (
    url.pathname === "/node-network" &&
    (!visible.includes("Return signal") || !visible.includes('href="/#voyage"'))
  )
    failures.push("Node network: missing the message round trip");
  if (retired.test(page.text))
    failures.push(`${url.pathname}: retired content`);
  if (
    ["/", "/rld", "/whitepaper", "/faq"].includes(url.pathname) &&
    !page.text.includes("4,096,000,000 RLD")
  )
    failures.push(`${url.pathname}: missing issuance budget`);
  if (
    url.pathname === "/network" &&
    (!visible.includes(clientRun) ||
      !visible.includes("rld-pow/3") ||
      !visible.includes(client.commit) ||
      !visible.includes("archive network mismatch") ||
      !visible.includes("17-atom fee"))
  )
    failures.push("Network: missing the reviewed source, trial amount or run");
  const mast = visible.match(/<header\b[^>]*>([\s\S]*?)<\/header>/)?.[1] ?? "";
  for (const entry of ["/#goals", "/whitepaper", "/forum"])
    if (!mast.includes('href="' + entry + '"'))
      failures.push(url.pathname + ": missing main navigation to " + entry);
  if (["/", "/forum"].includes(url.pathname)) {
    for (const entry of [
      "https://forum.rldcoin.com/",
      "https://github.com/RunlaiDeng/rldcoin/issues",
    ])
      if (!visible.includes('href="' + entry + '"'))
        failures.push(url.pathname + ": missing community link " + entry);
  }
  if (url.pathname === "/") {
    const mission = "A peer-to-peer currency for interstellar payments";
    const headline = visible
      .match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1]
      .replace(/<[^>]*>/g, "")
      .replace(/\s+/g, " ")
      .trim();
    if (
      headline !== mission + "." ||
      !visible.includes("<title>" + mission + " | Rldcoin</title>") ||
      !["og:title", "twitter:title"].every((property) =>
        visible.includes(property + '" content="' + mission + ' | Rldcoin"'),
      )
    )
      failures.push(
        "Homepage: the headline and sharing titles must match the mission",
      );
    const hero = visible.split('id="mission"')[1]?.split("</section>")[0] ?? "";
    if (
      !visible.includes('src="/images/probe.webp"') ||
      !hero.includes('href="/whitepaper"') ||
      !hero.includes('href="#voyage"') ||
      !hero.includes("Test RLD has no monetary value.") ||
      !visible.includes(client.version) ||
      !visible.includes(clientRun) ||
      !visible.includes('href="/#bitcoin"')
    )
      failures.push(
        "Homepage: missing mission artwork, test status, research build or shortcuts",
      );
    const vision =
      visible.split('id="vision"')[1]?.split("</section>")[0] ?? "";
    const comparison =
      visible.split('id="bitcoin"')[1]?.split("</section>")[0] ?? "";
    if (
      !visible.includes('href="#vision"') ||
      !visible.includes("human civilization expand beyond Earth") ||
      !vision.includes("4.24 light-years") ||
      !vision.includes("One currency, <em>one ledger.</em>") ||
      !vision.includes("Human communications networks") ||
      !vision.includes('src="/images/earth-iss-day.jpg"') ||
      vision.includes("<blockquote") ||
      !vision.includes('href="#interstellar"')
    )
      failures.push("Homepage: missing interstellar vision or its links");
    const highlights = comparison.split("<details")[0];
    const cards = [
      ...highlights.matchAll(/<article>([\s\S]*?)<\/article>/g),
    ].map((m) => m[1]);
    if (
      cards.length !== comparisons.length ||
      cards.some((card, i) => {
        const heading = card
          .match(/<h3>([\s\S]*?)<\/h3>/)?.[1]
          .replace(/<[^>]+>/g, "")
          .trim();
        const words = card
          .replace(/<[^>]*>/g, " ")
          .replace(/\s+/g, " ")
          .trim()
          .toLowerCase();
        return (
          heading !== comparisons[i].heading ||
          card.includes("<strong>") ||
          !card.includes("<dt>Rldcoin</dt>") ||
          !card.includes("<dt>Bitcoin</dt>") ||
          comparisons[i].terms.some((term) => !words.includes(term)) ||
          words.split(" ").length > 50
        );
      }) ||
      /<table|<aside|[0-9]%|ML-DSA|SLH-DSA|6[ -]bytes?/.test(highlights)
    )
      failures.push(
        "Homepage: name each benefit in its heading and keep the comparisons brief",
      );
    if (
      !visible.includes('href="/#bitcoin"') ||
      !highlights
        .replaceAll("\u00a0", " ")
        .includes("One Humanity. Many Worlds. One Currency.") ||
      !highlights.includes("proposed rules") ||
      !highlights.includes("research client") ||
      !highlights.includes("no live mainnet") ||
      ![
        "/spec/OPEN_POW.md#negotiated-relay",
        "/src/peer/wire.rs",
        `/commit/${client.commit}`,
        "four-node trial",
        "/spec/SPENDING.md",
        "ML-DSA-65",
        "SLH-DSA-SHA2-192s",
        "from block 1",
        "from block 3",
        "one damaged data page per group",
        "balances and both branches offline",
        "all nine blocks",
        "larger than Bitcoin’s",
        "6-byte reference",
        "1,952-byte ML-DSA-65 public key",
        "only the reference",
        "/tests/archive_storage.rs",
        "/spec/ARCHIVE.md#local-protection-rldxor01",
        "/spec/V2.md#account-commitment",
        "/tools/mainnet_trial.py",
        "https://developer.bitcoin.org/reference/block_chain.html#block-headers",
        "https://bitcoincore.org/en/doc/31.0.0/rpc/blockchain/gettxoutsetinfo/",
        "https://github.com/bitcoin/bitcoin/blob/v32.1/src/init.cpp#L544-L545",
        "no direct comparison of total bandwidth",
        "/whitepaper#rldcoin-vs-bitcoin",
        "/spec/OPEN_POW.md#mining-and-fork-choice",
        "https://bips.dev/340/",
        "https://bips.dev/361/",
        "https://bips.dev/152/",
        "https://developer.bitcoin.org/reference/transactions.html#raw-transaction-format",
      ].every((term) => comparison.includes(term))
    )
      failures.push("Homepage: missing comparison scope or sources");
    const goals =
      visible.match(
        /<section\b[^>]*id="goals"[^>]*>([\s\S]*?)<\/section>/,
      )?.[1] ?? "";
    const headings = [...goals.matchAll(/<h3>([^<]+)<\/h3>/g)].map((m) => m[1]);
    const expected = [
      "Radical simplicity",
      "Maximum decentralization",
      "Minimal node costs",
      "Maximum data resilience",
      "A stable economic model",
      "Post-quantum security",
      "Independence from the founders",
      "Freedom to build",
    ];
    if (
      !visible.includes('href="#goals"') ||
      headings.length !== expected.length ||
      expected.some((title, index) => headings[index] !== title) ||
      !goals.includes("cryptographic algorithms to evolve") ||
      !goals.includes("new payment systems on RLD")
    )
      failures.push("Homepage: missing a design goal or the link to the goals");
    const proposal =
      visible.split('id="interstellar"')[1]?.split('id="community"')[0] ?? "";
    const modes = [
      "Local payments",
      "Direct interstellar transfers",
      "Preauthorized payments",
      "AI agent payments",
      "Travel funds",
    ];
    if (
      !proposal.includes("five proposed payment modes") ||
      !proposal.includes("Delay-tolerant networking") ||
      !proposal.includes(
        'href="/whitepaper#14-interstellar-payment-technology"',
      ) ||
      modes.some((mode) => !proposal.includes("<h3>" + mode + "</h3>"))
    )
      failures.push(
        "Homepage: check the proposed payment modes and technologies",
      );
    if (
      !visible.includes("within a single research network") ||
      !visible.includes("Lifetime issuance limit") ||
      !visible.includes("The core protocol is frozen.") ||
      !proposal.includes("Payment journey") ||
      !proposal.includes("Pay a repair shop near Proxima") ||
      !proposal.includes("No interstellar payment route is live today.")
    )
      failures.push(
        "Homepage: missing research, issuance or application scope",
      );
  }
  if (
    url.pathname === "/developers" &&
    (!visible.includes("rld-pow/3") ||
      !visible.includes("rld verify-branch") ||
      !visible.includes("rld recover") ||
      !visible.includes("--testnet verify-branch") ||
      !visible.includes("tools/rotation_trial.py") ||
      !visible.includes("tools/mainnet_trial.py") ||
      !visible.includes("--example slh_capacity") ||
      !visible.includes("tools/autonomy_trial.py"))
  )
    failures.push("Developer guide: missing verifier or archive exercise");
  if (url.pathname === "/download") {
    if (
      !visible.includes(clientRun) ||
      !visible.includes("rld-pow/3") ||
      !visible.includes(client.version) ||
      !visible.includes("--rotation") ||
      !visible.includes("--mainnet-candidate") ||
      !visible.includes("SLH-DSA-SHA2-192s") ||
      !visible.includes("does not convert unsupported databases") ||
      !visible.includes("cannot start a monetary mainnet") ||
      !visible.includes(client.commit.slice(0, 8))
    )
      failures.push(
        "Download: check client source, transport and recovery guidance",
      );
    for (const { sha256 } of Object.values(client.files)) {
      if (!visible.includes(sha256))
        failures.push("Download: missing client SHA-256 " + sha256);
    }
    for (const name of readdirSync(
      new URL("../public/downloads/", import.meta.url),
    )) {
      if (!visible.includes("/downloads/" + name))
        failures.push("Download link missing for " + name);
    }
  }
  if (!page.text.includes("No mainnet"))
    failures.push(`${url.pathname}: missing research status`);
  if (page.status !== 200)
    failures.push(`${url.pathname}: HTTP ${page.status}`);
  if ([...page.text.matchAll(/<h1(?:\s|>)/g)].length !== 1)
    failures.push(`${url.pathname}: expected one h1`);
  const title = page.text.match(/<title>([^<]+)<\/title>/)?.[1];
  if (!title || titles.has(title))
    failures.push(`${url.pathname}: missing or duplicate title`);
  titles.add(title);
  const canonical = page.text.match(
    /<link[^>]+rel="canonical"[^>]+href="([^"]+)"/,
  )?.[1];
  if (
    !canonical ||
    new URL(canonical).href !== new URL(url.pathname, canonicalOrigin).href
  )
    failures.push(`${url.pathname}: wrong canonical ${canonical}`);
  for (const match of page.text.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
    const target = new URL(
      match[1].replaceAll("&amp;", "&"),
      new URL(url.pathname, base),
    );
    if (target.origin === base.origin || target.origin === canonicalOrigin)
      links.add(target.pathname + target.search + target.hash);
  }
}
let anchors = 0;
await preload([
  ...new Set(
    [...links].map((link) => {
      const target = new URL(link, base);
      return target.pathname + target.search;
    }),
  ),
]);
for (const link of links) {
  const target = new URL(link, base);
  const page = await read(target.pathname + target.search);
  if (page.status !== 200) failures.push(`${link}: HTTP ${page.status}`);
  if (target.hash) {
    anchors++;
    const id = decodeURIComponent(target.hash.slice(1));
    if (!page.text.includes(`id="${id}"`))
      failures.push(`${link}: missing anchor`);
  }
}
// Compare the served bytes with the reviewed checkout, including all current publications.
const publicPaths = [
  "images/probe.webp",
  "images/rings.webp",
  "images/whitepaper-cover.webp",
  "documents/rldcoin-overview.md",
  "documents/rldcoin-implementation-status.md",
  "documents/rldcoin-overview.pdf",
  "documents/rldcoin-whitepaper.md",
  "documents/rldcoin-whitepaper.pdf",
  "documents/rldcoin-whitepaper-release-open-pow.json",
  "diagrams/branch-selection.svg",
  "diagrams/slot-schedule.svg",
  ...readdirSync(new URL("../public/downloads/", import.meta.url)).map(
    (name) => "downloads/" + name,
  ),
];
for (const path of publicPaths) {
  const file = await read("/" + path);
  const expected = createHash("sha256")
    .update(readFileSync(new URL("../public/" + path, import.meta.url)))
    .digest("hex");
  if (file.status !== 200 || file.digest !== expected)
    failures.push(`${path}: unexpected file`);
  if (file.indexing?.includes("noindex"))
    failures.push(`${path}: wrong indexing`);
}
for (const retired of [
  "/whitepaper/2026-10-20",
  "/documents/rldcoin-v5-overview.pdf",
  "/diagrams/committee-handoff.svg",
  "/documents/rldcoin-whitepaper-release-2026-12-30.json",
]) {
  if ((await read(retired)).status !== 404)
    failures.push(retired + ": retired file is still live");
}
const missing = await read("/__missing_review_page__");
if (missing.status !== 404)
  failures.push(`missing page: expected 404, got ${missing.status}`);
const report = {
  base: base.origin,
  pages: urls.length,
  localLinks: links.size,
  anchors,
  resourcesFetched: documents.size,
  failures,
};
console.log(JSON.stringify(report, null, 2));
if (failures.length) process.exitCode = 1;
