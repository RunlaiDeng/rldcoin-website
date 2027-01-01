# Rldcoin website

**A peer-to-peer currency for interstellar payments.**

[The vision](https://rldcoin.com/#vision) · [Rldcoin vs. Bitcoin](https://rldcoin.com/#bitcoin) · [Project goals](https://rldcoin.com/#goals) · [White paper](https://rldcoin.com/whitepaper) · [Forum](https://rldcoin.com/forum)

**One currency, one ledger.** Rldcoin defines money. Human communications networks
carry its messages. The [core protocol](https://github.com/RunlaiDeng/rldcoin)
is frozen. It covers mining, issuance, signed transfers, verification and
chain selection. Future links can carry ordinary transactions and blocks.
Communication delays still apply, and a stronger branch can replace local
confirmations after an interruption.

The homepage explores how trade could support human civilization beyond Earth.
It compares the proposed rules and research client with Bitcoin
on three points. Rldcoin supports post-quantum signatures, repairs limited
archive damage offline and checks the resulting balances in every block.
The examples link to the trial, recovery test and Bitcoin references.
The 6-byte public key reference applies within one sync page. Both networks
use binary data. We have no direct bandwidth comparison. The
[white paper](https://rldcoin.com/whitepaper#rldcoin-vs-bitcoin) also covers
the trade-offs of keeping payment rules simple.

The [five proposed payment modes](https://rldcoin.com/#interstellar) illustrate
how wallets and relays could use the same ledger. The [payment journey](https://rldcoin.com/#voyage)
follows a single 1 RLD payment from Earth to a repair shop near Proxima Centauri.

Anyone can start the [open research client](https://rldcoin.com/download),
run a full node and mine to a public address. Each node validates proof of work
and checks payments locally against the selected history.
No mainnet has launched. Research balances have no monetary value.
The website does not collect wallet details or process payments.

## Development

Use **Node.js 24** and npm. The site uses Next.js App Router, React, TypeScript,
and CSS, with locally bundled Manrope and DM Sans fonts and Lucide icons.
Dependency versions are pinned in [package-lock.json](package-lock.json).

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Checks and production build

```sh
npm test
npm run build
npm run typecheck
npm run start -- --hostname 127.0.0.1 --port 3100
```

With that production server running, use a second terminal:

```sh
node scripts/check-site.mjs http://127.0.0.1:3100
```

The site has fifteen primary content pages, including the research client downloads and the RLD issuance guide.
Previous audience, research and roadmap URLs redirect to the corresponding
consolidated pages.

Unit tests cover amount formatting, issuance timing and document consistency.
The rendered-site audit checks sitemap pages, headings, titles, canonical URLs,
local links, anchors, publication scope, document hashes and a missing-page response. For page changes, also check desktop and mobile
navigation, keyboard operation, reduced motion and browser errors.

### Reproduce the local client trials

The two local trials use the [research client and matching Python tools](https://github.com/RunlaiDeng/rldcoin/tree/69025260d2642c3a0b899b94735929631b00891d).
From the website root on Linux x64, use a checkout of that revision at
`../rldcoin` and its unpacked, verified Linux client at `../client/rld`.
Both trials create temporary wallets on isolated, non-monetary networks.

```sh
PYTHONPATH=../rldcoin/tools python3 -B scripts/receipt_trial.py --binary ../client/rld
python3 -B ../rldcoin/tools/mainnet_trial.py --binary ../client/rld
```

The [receipt trial](scripts/receipt_trial.py) sends 100,000 atoms to one account
and 100 payments of 1,000 atoms to another. Each pays 99,999 atoms plus a
one-atom fee with its first ML-DSA-65 payment. Both payments measure 10,823
bytes in compact JSON. Replay checks that the supplier received 199,998 atoms.
This compares two Rldcoin payments with different deposit histories. It does
not measure network traffic or compare fee rates.

The [four-node trial](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/tools/mainnet_trial.py)
uses both signature families and independently recomputes the state roots of
all nine blocks on the selected branch. Rerun both trials before updating
the comparison and current client release record.

## Repository layout

| Path                                             | Purpose                                                            |
| ------------------------------------------------ | ------------------------------------------------------------------ |
| [src/app](src/app)                               | Pages, shared layout, styles, metadata and sitemap                 |
| [src/components](src/components)                 | Payment journey and white paper figures                            |
| [src/lib](src/lib)                               | Shared content, evidence links and amount formatting               |
| [public](public)                                 | Published documents, diagrams, brand assets, photographs and video |
| [tests](tests)                                   | Focused website tests                                              |
| [scripts/check-site.mjs](scripts/check-site.mjs) | Production-site link and metadata audit                            |

## Content maintenance

The [reviewed source](https://github.com/RunlaiDeng/rldcoin/tree/69025260d2642c3a0b899b94735929631b00891d)
is pinned in the publication record, read by [site.ts](src/lib/site.ts). The reviewed code and its
[workflow](https://github.com/RunlaiDeng/rldcoin/actions/runs/53134103468)
match the downloadable ZIPs at publication. The two records can evolve independently. The [canonical Markdown](public/documents/rldcoin-whitepaper.md)
feeds the reader and the [full PDF](public/documents/rldcoin-whitepaper.pdf).
The [technical overview](public/documents/rldcoin-overview.md) has a separate
[one-page PDF](public/documents/rldcoin-overview.pdf). The [status record](public/documents/rldcoin-implementation-status.md)
identifies the tested scope and the work still open.

After installing the website dependencies, Python packages listed in the builders
Poppler (pdftoppm) and DejaVu Sans for superscript digits, rebuild the current documents with

```sh
python3 scripts/build-whitepaper.py
python3 scripts/build-overview.py
node scripts/paper-preview.mjs
npm test
```

The [publication record](public/documents/rldcoin-whitepaper-release-open-pow.json)
binds the paper, both figures and the accompanying documents to their hashes.
The current paper lives in this repository. Check its claims against
[the protocol rules](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/spec/OPEN_POW.md)
and the corresponding client code.
Earlier editions are preserved outside the public site in
[the archive](archive/whitepaper-history/README.md) and Git.

### Download provenance

The [download page](src/app/download/page.tsx) serves original x64 client ZIPs.
The [client release record](src/lib/release.json) identifies the commit, workflow
run, test counts, publication date and three artifact digests. The white paper
retains the package reference from its original technical review.
Preserve the ZIP bytes. Check the workflow source revision and artifact digests
before updating the client release record, the files in
[public/downloads](public/downloads) and the checksums. The tests compare
the published file lengths and digests with the manifest. The builds are for
research on Windows, Intel macOS and Linux. Do not describe the client as
a release for monetary use.

The network page summarizes the reviewed revision and does not poll nodes.
Keep operational results tied to their exact source and preserve the scope
of any failures. Test balances and keys cannot become mainnet assets or
authority. Keep private keys, node data, backups and logs out of this repository.

See [DEPLOYMENT.md](DEPLOYMENT.md) for release checks and the existing Vercel Git
integration. A push to `main` can trigger a website deployment; DNS is managed
by the owner.

## Contributing

Use [issues](https://github.com/RunlaiDeng/rldcoin-website/issues) for public
website bugs and [pull requests](https://github.com/RunlaiDeng/rldcoin-website/pulls)
for proposed changes. Include the purpose, affected pages and relevant checks.
Protocol implementation work belongs in the
[protocol repository](https://github.com/RunlaiDeng/rldcoin).

## License and media

Website source code is licensed under [Apache-2.0](LICENSE). Bundled fonts use
the SIL Open Font License and Lucide icons use the ISC License; notices are in
[licenses](licenses). Photographs and videos have separate source and usage
details in [MEDIA_SOURCES.md](MEDIA_SOURCES.md). Spacecraft imagery does not
depict a Rldcoin transaction or imply endorsement by the missions involved.
