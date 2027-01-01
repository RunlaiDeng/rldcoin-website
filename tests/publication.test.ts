import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import {
  BUDGET,
  CLIENT_REVISION,
  COMPARISON_REVISION,
  HOME_TITLE,
  NETWORK_ID,
  PROTOCOL_REVISION,
  PAPER_CLIENT_REVISION,
  PROTOCOL_RUN_ID,
  PAPER_RUN_ID,
  REPOSITORY,
  CONTENT_REVIEW_DATE,
  sources,
  WHITEPAPER_RELEASE,
} from "../src/lib/site";

// This snapshot stays verifiable after a new client ships.
const publicationRun = `${REPOSITORY}/actions/runs/${PAPER_RUN_ID}`;

const comparisonSources = [
  "spec/SPENDING.md",
  "spec/ARCHIVE.md",
  "spec/V2.md#account-commitment",
].map((path) => `${REPOSITORY}/blob/${COMPARISON_REVISION}/${path}`);

test("Paper, overview and status agree with the reviewed revision and issuance budget", () => {
  for (const file of [
    "rldcoin-whitepaper.md",
    "rldcoin-overview.md",
    "rldcoin-implementation-status.md",
  ]) {
    const document = readFileSync("public/documents/" + file, "utf8");
    assert.ok(document.toLowerCase().includes(HOME_TITLE.toLowerCase()), file);
    for (const term of [
      BUDGET,
      PROTOCOL_REVISION,
      CONTENT_REVIEW_DATE,
      "1 January 2027",
      "One currency, one ledger.",
      "Rldcoin defines money. Human communications networks carry its messages.",
      "The core protocol is frozen.",
      "65,536 KiB",
      "Argon2id",
      "17 atoms",
      "0.25 RLD",
      PROTOCOL_RUN_ID,
      PAPER_RUN_ID,
      PAPER_CLIENT_REVISION,
      "digital mine and mint",
      "interstellar",
      "archive",
      "ML-DSA-65",
      "X25519MLKEM768",
      "No mainnet",
    ]) {
      assert.ok(document.includes(term), `${file} is missing ${term}`);
    }
    assert.doesNotMatch(
      document,
      /21,000,000 RLD|21 million RLD|0\.005126953125|\bv5\b/i,
    );
    assert.doesNotMatch(
      document,
      /certified Mint|30 payments|validator handoff/i,
    );
    assert.doesNotMatch(
      document,
      /source locks and finality|verify a final lock|child[- ]chains?|cross[- ]chain|credit each transfer ID/i,
      file,
    );
    for (const link of document.matchAll(
      /\]\((https:\/\/github\.com\/RunlaiDeng\/rldcoin\/[^)]+)\)/g,
    )) {
      assert.ok(
        link[1].includes(PROTOCOL_REVISION) ||
          comparisonSources.includes(link[1]) ||
          link[1] === sources.protocolEvidence ||
          link[1] === publicationRun ||
          link[1] === `${REPOSITORY}/tree/${PAPER_CLIENT_REVISION}`,
        link[1],
      );
    }
  }
  for (const link of Object.values(sources))
    assert.ok(
      link.includes(CLIENT_REVISION) ||
        link === sources.protocolEvidence ||
        link === sources.evidence,
    );
  assert.equal(
    sources.protocolEvidence,
    `${REPOSITORY}/actions/runs/${PROTOCOL_RUN_ID}`,
  );
  assert.ok(sources.issuance.endsWith("/src/mint.rs"));
  assert.ok(sources.verifier.endsWith("/src/branch.rs"));
});

test("the paper and supporting documents follow the three Bitcoin comparison topics", () => {
  const topics = [
    "Built-in post-quantum signatures",
    "Offline ledger repair",
    "Block-by-block balance checks",
  ];
  for (const file of ["whitepaper", "overview", "implementation-status"]) {
    const source = readFileSync(`public/documents/rldcoin-${file}.md`, "utf8");
    const section = source
      .split(/^#{2,3} Rldcoin vs\. Bitcoin$/m)[1]
      ?.split(/^#{2,3} /m)[0];
    assert.ok(section, file);
    let position = -1;
    for (const topic of topics) {
      const next = section.indexOf(topic);
      assert.ok(next > position, `${file} missing or out of order: ${topic}`);
      position = next;
    }
    if (file === "whitepaper") {
      assert.deepEqual(
        section
          .split("\n")
          .filter((row) => row.startsWith("| "))
          .slice(2)
          .map((row) => row.split("|")[1].trim()),
        topics,
      );
      for (const link of comparisonSources)
        assert.ok(section.includes(link), link);
      for (const term of [
        "design principle",
        "3,309",
        "16,224",
        "64 bytes",
        "BIP 361",
        "state root",
        "one damaged logical data page",
      ])
        assert.ok(section.includes(term), term);
    }
  }
});

test("the publication matches its source, PDF, figures and related documents", () => {
  const receipt = JSON.parse(
    readFileSync("public" + WHITEPAPER_RELEASE, "utf8"),
  );
  assert.equal(
    receipt.reviewed_commit,
    "69025260d2642c3a0b899b94735929631b00891d",
  );
  assert.equal(receipt.reviewed_date, "2027-01-01");
  assert.equal(PROTOCOL_RUN_ID, "53134103468");
  assert.equal(PAPER_CLIENT_REVISION, PROTOCOL_REVISION);
  assert.equal(PAPER_RUN_ID, PROTOCOL_RUN_ID);
  assert.equal(COMPARISON_REVISION, PROTOCOL_REVISION);
  assert.equal(receipt.reviewed_commit, PROTOCOL_REVISION);
  assert.equal(receipt.comparison_revision, COMPARISON_REVISION);
  assert.equal(receipt.publication_version_label, null);
  const source = readFileSync(receipt.canonical_markdown.path, "utf8");
  assert.equal(receipt.measured_commit, PROTOCOL_REVISION);
  assert.equal(receipt.ci_run, sources.protocolEvidence);
  assert.equal(receipt.downloadable_client.commit, PAPER_CLIENT_REVISION);
  assert.equal(receipt.downloadable_client.ci_run, publicationRun);
  assert.equal(
    receipt.title,
    "Rldcoin: A Peer-to-Peer Currency for Interstellar Payments",
  );
  assert.ok(receipt.scope.startsWith(HOME_TITLE));
  const goalSection = source
    .split("## Eight design goals")[1]
    ?.split("## 1. ")[0];
  assert.ok(goalSection, "Design goals must precede the numbered chapters");
  const goals = goalSection
    .split("\n")
    .filter((row) => row.startsWith("| "))
    .slice(2);
  assert.equal(goals.length, 8);
  const status = readFileSync(
    "public/documents/rldcoin-implementation-status.md",
    "utf8",
  );
  const home = readFileSync("src/app/page.tsx", "utf8");
  for (const row of goals) {
    const goal = row.split("|")[1].trim();
    assert.ok(status.includes("| " + goal + " |"), goal);
    assert.ok(home.includes('"' + goal + '"'), goal);
  }
  const modes = [
    "Local payments",
    "Direct interstellar transfers",
    "Preauthorized payments",
    "AI agent payments",
    "Travel funds",
  ];
  const proposed = source
    .split("## 13. Five payment modes")[1]
    ?.split("## 14. Interstellar payment technology")[0];
  assert.ok(proposed);
  assert.deepEqual(
    proposed
      .split("\n")
      .filter((row) => row.startsWith("| "))
      .slice(2)
      .map((row) => row.split("|")[1].trim()),
    modes,
  );
  for (const mode of modes)
    assert.ok(status.includes("| " + mode + " |"), mode);
  assert.ok(source.includes("## 14. Interstellar payment technology"));
  assert.ok(source.includes("Proof of work across distance"));
  assert.ok(source.includes("Duplicate prevention"));
  assert.ok(source.includes("Receipts and reconciliation"));
  assert.ok(source.startsWith(`# ${receipt.title}\n`));
  for (const term of [
    "verify-branch",
    "wallet-free node",
    "RLDBAK01",
    "probabilistic",
    "Digital cash",
    "AI agent",
  ]) {
    assert.ok(source.includes(term), term);
  }
  assert.equal(receipt.network_id, NETWORK_ID);
  assert.ok(source.includes(receipt.measured_commit));
  assert.equal(source.match(/^## \d+\. /gm)?.length, 14);
  assert.equal(source.match(/^!\[/gm)?.length, receipt.figures.length);
  assert.equal(receipt.pdf.pages, 16);
  for (const entry of [
    receipt.canonical_markdown,
    receipt.pdf,
    ...receipt.figures,
    ...receipt.supporting_documents,
  ]) {
    const bytes = readFileSync(entry.path);
    assert.equal(bytes.length, entry.bytes);
    assert.equal(
      createHash("sha256").update(bytes).digest("hex"),
      entry.sha256,
    );
  }
});

test("historical publications match the archived byte inventory", () => {
  const receipt = JSON.parse(
    readFileSync("public" + WHITEPAPER_RELEASE, "utf8"),
  );
  const inventory = JSON.parse(
    readFileSync("archive/whitepaper-history/inventory.json", "utf8"),
  );
  const old = receipt.predecessor;
  assert.equal(
    createHash("sha256").update(readFileSync(old.receipt)).digest("hex"),
    old.sha256,
  );
  const previous = JSON.parse(readFileSync(old.receipt, "utf8"));
  assert.equal(
    previous.canonical_markdown.sha256,
    old.canonical_markdown_sha256,
  );
  assert.equal(previous.pdf.sha256, old.pdf_sha256);
  for (const { archive_path, bytes, sha256 } of inventory.retained) {
    const data = readFileSync(archive_path);
    assert.equal(data.length, bytes, archive_path);
    assert.equal(
      createHash("sha256").update(data).digest("hex"),
      sha256,
      archive_path,
    );
  }
});
