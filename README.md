# Rldcoin website

The English public information website for [rldcoin.com](https://rldcoin.com).

## What is this repository?

This repository contains the website, concise design explanations, interactive relay and
transfer illustrations, and the [Rldcoin white paper](https://rldcoin.com/whitepaper).
Rldcoin is being developed as a peer-to-peer payment system across delayed
regions. The [protocol and node code](https://github.com/RunlaiDeng/rldcoin)
is maintained in a separate repository.

No mainnet has launched. The software runs in isolated research domains. Test balances
have no monetary value. Two-domain trials run separately from the native ledger. The website implements no wallet connection or transactions.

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

The site has thirteen primary content pages, including the RLD & issuance guide.
Previous audience, research and roadmap URLs redirect to the corresponding
consolidated pages.

Unit tests cover amount formatting, issuance timing and document consistency.
The rendered-site audit checks sitemap pages, headings, titles, canonical URLs,
local links, anchors, publication scope, document hashes and a missing-page response. For page changes, also check desktop and mobile
navigation, keyboard operation, reduced motion and browser errors.

## Repository layout

| Path                                             | Purpose                                                            |
| ------------------------------------------------ | ------------------------------------------------------------------ |
| [src/app](src/app)                               | Pages, shared layout, styles, metadata and sitemap                 |
| [src/components](src/components)                 | Navigation, media, educational figures and interactive explorers   |
| [src/lib](src/lib)                               | Shared content, evidence links and amount formatting               |
| [public](public)                                 | Published documents, diagrams, brand assets, photographs and video |
| [tests](tests)                                   | Focused website tests                                              |
| [scripts/check-site.mjs](scripts/check-site.mjs) | Production-site link and metadata audit                            |

## Content maintenance

The [reviewed source](https://github.com/RunlaiDeng/rldcoin/tree/01d3da4ed868b327ae468978a5e3dbf23baeb3d5)
is pinned in [site.ts](src/lib/site.ts). The [canonical Markdown](public/documents/rldcoin-whitepaper.md)
feeds the reader and the [full PDF](public/documents/rldcoin-whitepaper.pdf).
The [technical overview](public/documents/rldcoin-overview.md) has a separate
[one-page PDF](public/documents/rldcoin-overview.pdf). The [status record](public/documents/rldcoin-implementation-status.md)
identifies the tested scope and the work still open.

After installing the website dependencies, Python packages listed in the builders
and DejaVu Sans for superscript digits, rebuild the current documents with

```sh
python3 scripts/build-whitepaper.py
python3 scripts/build-overview.py
npm test
```

The [publication record](public/documents/rldcoin-whitepaper-release-2026-12-30.json)
binds the paper, both figures and the accompanying documents to their hashes.
Keep the paper and receipt byte-identical to their copies in the protocol repository.
The [historical reader](https://rldcoin.com/whitepaper/2026-10-20) links to the
October publication at its original commit. Original bytes are preserved in
[the archive](archive/whitepaper-history/README.md) and Git.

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
