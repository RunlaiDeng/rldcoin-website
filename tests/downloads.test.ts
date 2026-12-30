import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { downloads } from "../src/lib/downloads";
import { PROTOCOL_REVISION, RUN_ID, sources } from "../src/lib/site";

test("the three client ZIPs match the artifact digests for the reviewed source", () => {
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
    const name = `rldcoin-${platform}-x64-${PROTOCOL_REVISION.slice(0, 8)}.zip`;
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
