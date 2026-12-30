import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import {
  BUDGET,
  PROTOCOL_REVISION,
  CONTENT_REVIEW_DATE,
  sources,
  WHITEPAPER_RELEASE,
} from "../src/lib/site";

test("V5 overview and status agree with the reviewed revision and issuance budget", () => {
  for (const file of [
    "rldcoin-overview.md",
    "rldcoin-implementation-status.md",
  ]) {
    const document = readFileSync("public/documents/" + file, "utf8");
    for (const term of [
      BUDGET,
      PROTOCOL_REVISION,
      CONTENT_REVIEW_DATE,
      "65,536",
      "ML-DSA-65",
      "X25519MLKEM768",
      "No mainnet",
    ]) {
      assert.ok(document.includes(term), `${file} is missing ${term}`);
    }
    assert.doesNotMatch(
      document,
      /21,000,000 RLD|21 million RLD|0\.005126953125/,
    );
    for (const link of document.matchAll(
      /\]\((https:\/\/github\.com\/RunlaiDeng\/rldcoin\/[^)]+)\)/g,
    )) {
      assert.ok(link[1].includes(PROTOCOL_REVISION), link[1]);
    }
  }
  for (const link of Object.values(sources))
    assert.ok(link.includes(PROTOCOL_REVISION));
});

test("the archived publication matches its original receipt", () => {
  const receipt = JSON.parse(
    readFileSync("public" + WHITEPAPER_RELEASE, "utf8"),
  );
  for (const entry of [
    receipt.canonical_markdown,
    receipt.pdf,
    ...receipt.figures,
  ]) {
    const bytes = readFileSync(entry.path);
    assert.equal(bytes.length, entry.bytes);
    assert.equal(
      createHash("sha256").update(bytes).digest("hex"),
      entry.sha256,
    );
  }
});
