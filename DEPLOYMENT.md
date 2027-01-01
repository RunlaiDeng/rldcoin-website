# Website deployment and maintenance

The production site is [rldcoin.com](https://rldcoin.com). The
[rldcoin-website Vercel project](https://vercel.com/tradergalaxs-projects/rldcoin-website)
is connected to this repository through Vercel's GitHub integration, with `main`
as its production branch. A push to `main` can trigger an automatic deployment,
including a documentation-only push. Use the existing integration for releases;
do not upload local scratch files through a manual deployment.

The project uses Next.js and Node.js 24. The owner manages external DNS;
`www.rldcoin.com` redirects to the apex domain. Website maintenance does not
require changing DNS, the separate forum, or protocol/node services.

The [forum directory](https://rldcoin.com/forum) and homepage both link to the
[original forum](https://forum.rldcoin.com/) and the
[GitHub Issues fallback](https://github.com/RunlaiDeng/rldcoin/issues).
Check both links independently of the site deployment.

## Verify a release

From a Node.js 24 environment, install dependencies with `npm ci`, then run:

```sh
npm test
npm run build
npm run typecheck
npm run start -- --hostname 127.0.0.1 --port 3100
```

In a second terminal:

```sh
node scripts/check-site.mjs http://127.0.0.1:3100
```

The audit checks every sitemap page, a single main heading, distinct titles,
canonical URLs, local navigation targets, anchors and a genuine 404. For page
changes, also inspect desktop and mobile navigation, changed-page rendering,
table-of-contents anchors, relay/transfer interactions, keyboard operation,
reduced motion and browser errors.

Review the exact files in the commit before pushing. Exclude local instructions,
scratch output, development logs, keys, backups and node/operator data. Preserve
the media sources and bundled license notices.

After a website release, verify the deployment's exact commit and ready state,
then repeat the rendered audit against `https://rldcoin.com`. Compare the served
white paper Markdown and PDF with the approved hashes in the publication receipt.
A build or deployment status alone does not prove that the production alias
serves the intended content. Check the complete public document/figure inventory,
including direct URLs outside navigation. Keep superseded editions, diagrams,
receipts and client packages outside the served tree.

## Publication revisions and history

The white paper has no numbered publication label. Keep the reader and PDF
synchronized with the canonical Markdown. Store superseded documents, diagrams
and receipts in `archive/whitepaper-history/` before changing the public files.
Record their paths, lengths and digests in the inventory. Keep old receipts
unchanged and link the [new record](public/documents/rldcoin-whitepaper-release-open-pow.json)
to its predecessor. Distinguish the measured executable commit from the source
revision publishing its evidence.

Build the PDF with `scripts/build-whitepaper.py`. Pass `--source`, `--output`
and `--skip-svg-export` to test a separate candidate without replacing public
figures. The two current figures use the same drawings in the reader and PDF.
Run `node scripts/paper-preview.mjs` with Poppler installed to render the first page for the online reader.
Check text extraction, tables, links, geometry and rendered pages before release.
Verify all references against the pinned protocol source and GitHub Actions
run. The active protocol reference is `spec/OPEN_POW.md`. The website maintains
the current paper independently of the archived committee publication.

For client updates, download the original x64 ZIP archives from the verified
main workflow and compare both the ZIP digests and every internal SHA256SUMS
entry. Check that network.json identifies the expected network ID,
`open-research` and `monetary: false`. Verify `alpn` is `rld-pow/3` on every
platform. Retain the binary archives without modification. Update the CLI
version, commit, workflow run, date, test totals, artifact IDs, lengths and
digests in `src/lib/release.json`. Replace the three ZIPs and
`public/downloads/SHA256SUMS` together. Run the site audit after publication
to compare the served ZIPs with the reviewed bytes.

## Public claims

Present Rldcoin’s vision as a peer-to-peer currency for interstellar payments.
Keep the eight design goals separate from demonstrated capabilities.
Keep the core protocol frozen. Explain how communications networks could
carry ordinary payments and blocks for a single ledger. Use the current
release for source-build instructions, client links and test results. Keep
the downloadable client commit and test run independent of the publication
snapshot. The default research network differs from the optional testnet
profile. Label retail, offline cash, AI and interstellar payment programs as
future applications.

Distinguish the all-branch recovery backup from a single-branch export.
Read-only verification proves consistency with an expected tip, without
establishing freshness or finality.

Describe the pinned source revision and verified trials. Distinguish
low-cost development tests from the default research parameters. A block
reward uses at most one open slot. Relay acknowledgments are provisional,
and a competing valid history can reverse a prior payment.

A same-network branch archive can travel offline. The recipient verifies
blocks from genesis and compares cumulative work. The Earth to Proxima
Centauri example shows a payment followed by a reply. No operational
interstellar payment route exists.

Diagrams show conceptual local networks joined by adjacent relays, including
stationary habitats and mobile carriers. Circles do not assert radio ranges or
physical overlap, and geometry/animation is not a distance or travel-time scale.
General diagrams use near-white surfaces and muted blue lines; white paper
figures use white backgrounds, black text and lines, and solid/dashed series.

The website has no mainnet feed or `/api/network` handler. The network page links
to the reviewed source and has no telemetry feed. English
is the only implemented language. No account, wallet connection, transactions,
analytics or tracking cookies are implemented; fonts are bundled locally.

A website release cannot initialize a ledger, authorize a mainnet, migrate test
balances or keys, change signing custody, or qualify a physical interstellar
route. The open research network starts with no allocation
and uses no privileged signing authority.
