import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import release from "../src/lib/release.json";
import { CI_RESULTS } from "../src/lib/network";
import { downloads } from "../src/lib/downloads";
import {
  CLIENT_REVISION,
  CLIENT_VERSION,
  RUN_ID,
  sources,
} from "../src/lib/site";

test("the visible build details come from one client release record", () => {
  assert.match(CLIENT_REVISION, /^[0-9a-f]{40}$/);
  assert.equal(release.commit, CLIENT_REVISION);
  assert.match(CLIENT_VERSION, /^\d+\.\d+\.\d+$/);
  assert.equal(String(release.run), RUN_ID);
  assert.match(release.date, /^\d{4}-\d{2}-\d{2}$/);
  assert.deepEqual(Object.keys(release.files).sort(), [
    "linux",
    "macos",
    "windows",
  ]);
  assert.equal(new Set(downloads.map((d) => d.artifact)).size, 3);
  assert.equal(new Set(downloads.map((d) => d.sha256)).size, 3);
  for (const n of [
    release.run,
    CI_RESULTS.rustTests,
    CI_RESULTS.clientTests,
    CI_RESULTS.monitorTests,
    ...downloads.map((d) => d.artifact),
  ])
    assert.ok(Number.isSafeInteger(n) && n > 0);
  assert.equal(CI_RESULTS.rustTests, release.rustTests);
  assert.equal(CI_RESULTS.clientTests, release.clientTests);
  assert.equal(CI_RESULTS.monitorTests, release.monitorTests);
});

test("the three client ZIPs match the artifact digests for their own build", () => {
  const root = "public/downloads/";
  const manifest = readFileSync(root + "SHA256SUMS", "utf8")
    .trim()
    .split("\n");
  assert.equal(manifest.length, 3);
  assert.equal(
    sources.evidence,
    `https://github.com/RunlaiDeng/rldcoin/actions/runs/${RUN_ID}`,
  );
  assert.deepEqual(downloads.map((d) => d.platform).sort(), [
    "linux",
    "macos",
    "windows",
  ]);
  const names = ["SHA256SUMS"];
  for (const { platform, bytes, sha256, path } of downloads) {
    const name = `rldcoin-${platform}-x64-${CLIENT_REVISION.slice(0, 8)}.zip`;
    names.push(name);
    assert.equal(path, "/downloads/" + name);
    const file = readFileSync("public" + path);
    assert.equal(file.length, bytes);
    assert.equal(file.readUInt32LE(0), 0x04034b50);
    assert.equal(createHash("sha256").update(file).digest("hex"), sha256);
    assert.ok(manifest.includes(sha256 + "  " + name));
  }
  assert.deepEqual(readdirSync(root).sort(), names.sort());
});
