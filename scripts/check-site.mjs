// Audit rendered pages, canonical metadata and all local navigation targets.
// Usage: node scripts/check-site.mjs http://127.0.0.1:3100
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";

const base = new URL(process.argv[2] || "http://127.0.0.1:3100");
const canonicalOrigin = "https://rldcoin.com";
const documents = new Map();
const failures = [];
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
          text: bytes.toString("utf8"),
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
const archive = "/whitepaper/2026-10-20";
const retired =
  /21,000,000 RLD|21 million RLD|0\.005126953125|EARTH_FRESH_TESTNET|api\.rldcoin\.com|forum\.rldcoin\.com|v54 · ORDINARY CYCLE/i;
assert(
  !urls.some((url) => url.pathname === archive),
  "archive in main sitemap",
);
for (const expected of ["/", "/rld", "/whitepaper", "/network", "/faq"]) {
  assert(
    urls.some((url) => url.pathname === expected),
    `missing from sitemap: ${expected}`,
  );
}
for (const url of [...urls, new URL(archive, canonicalOrigin)]) {
  const page = await read(url.pathname);
  const visible = page.text.replace(
    /<(script|svg|style)\b[^>]*>[\s\S]*?<\/\1>/gi,
    "",
  );
  if (/\bv5\b/i.test(visible))
    failures.push(url.pathname + ": retired version label");
  if (
    url.pathname === "/whitepaper" &&
    ((visible.match(/<h2 id="\d+-/g) || []).length !== 12 ||
      (visible.match(/<table\b/g) || []).length !== 6 ||
      !visible.includes("385999999999999999999985") ||
      !visible.includes("10²⁴") ||
      !visible.includes("21,193") ||
      page.indexing?.includes("noindex"))
  )
    failures.push("White paper is incomplete or hidden from search");
  if (url.pathname === archive) {
    if (
      page.indexing !== "noindex" ||
      !page.text.includes("Historical publication")
    )
      failures.push("Archive labeling or search exclusion missing");
  } else {
    if (retired.test(page.text))
      failures.push(`${url.pathname}: retired content`);
    if (
      ["/", "/rld", "/whitepaper", "/faq"].includes(url.pathname) &&
      !page.text.includes("4,096,000,000 RLD")
    )
      failures.push(`${url.pathname}: missing issuance budget`);
    if (
      url.pathname === "/network" &&
      (!page.text.includes("8,925") ||
        !page.text.includes("65,537") ||
        page.text.includes("Ledger step limit"))
    )
      failures.push(
        "Network: expected the reviewed handoff and recovery results",
      );
    if (!page.text.includes("No mainnet"))
      failures.push(`${url.pathname}: missing research status`);
  }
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
  "documents/rldcoin-overview.md",
  "documents/rldcoin-implementation-status.md",
  "documents/rldcoin-overview.pdf",
  "documents/rldcoin-whitepaper.md",
  "documents/rldcoin-whitepaper.pdf",
  "documents/rldcoin-whitepaper-release-2026-12-30.json",
  "diagrams/committee-handoff.svg",
  "diagrams/slot-schedule.svg",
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
