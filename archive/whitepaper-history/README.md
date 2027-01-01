# Historical publication artifacts

These files retain superseded public artifacts byte-for-byte. They are outside
`public/`, are not served by the website, and are not current mechanism,
implementation or monetary authority. The canonical current paper and its
publication record remain in `public/documents/`.

`inventory.json` records each former public URL, retained path, exact SHA-256 and
byte length. The old overview and editorial-separation record retain their dates
in their archive filenames. Earlier receipts keep their original bytes and
historical source bindings, even when those bindings describe a superseded
canonical path. Git history retains the original locations and publication order.

The retained `whitepaper_diagrams.py` is a historical generator snapshot, not an
active publishing entry point. The active generator exports only the two figures
bound by the current canonical paper. Historical figures must not be restored to
the website public directory or used as the current mechanism.

Historical failures and limitations remain failures and limitations. Moving the
artifacts changes neither the paper body/PDF nor any protocol, keys, state,
monetary genesis, evidence qualification or network operation.

The 30 December 2026 committee paper, overview, implementation notes, two
figures and original publication record describe the previous network. Its
source code remains in the protocol repository’s Git history.
The succeeding paper covers the open proof-of-work implementation. The two
networks have separate genesis rules, account histories and wallet formats.

The [first open mining paper](2026-12-30-open-pow/documents/rldcoin-whitepaper.md)
and its [publication record](2026-12-30-open-pow/documents/rldcoin-whitepaper-release-open-pow.json)
describe protocol revision `e9510af1`. The directory preserves all six documents
and both figures from [website commit a4004d85](https://github.com/RunlaiDeng/rldcoin-website/tree/a4004d85ff77dde46189c830e103b4953b83d671/public).
To verify this edition, resolve each record path under `2026-12-30-open-pow/`
after removing the leading `public/`.

[A Digital Mine and Mint](2026-12-30-mine-and-mint/documents/rldcoin-whitepaper.md)
covers protocol revision `53ff90af`. Its [publication record](2026-12-30-mine-and-mint/documents/rldcoin-whitepaper-release-open-pow.json)
identifies the earlier downloadable client separately. The six documents and
two figures match [website commit d92bc1b1](https://github.com/RunlaiDeng/rldcoin-website/tree/d92bc1b186da826b710a238237d32cec2ff11edf/public).
To verify these files, replace the `public/` prefix in each record path with
`2026-12-30-mine-and-mint/` and compare the lengths and SHA-256 digests.

The [design goals edition](2026-12-30-design-goals/documents/rldcoin-whitepaper.md)
sets out eight goals for a peer-to-peer currency for interstellar payments.
Its [publication record](2026-12-30-design-goals/documents/rldcoin-whitepaper-release-open-pow.json)
identifies protocol revision `53ff90af`. All six documents and both figures
match [website commit b674a95b](https://github.com/RunlaiDeng/rldcoin-website/tree/b674a95bd60f59138de272bd6fecaf658b8e4fde/public).
For verification, replace the `public/` prefix in the record paths with
`2026-12-30-design-goals/` and compare the lengths and SHA-256 digests.

The [payment modes edition](2026-12-30-payment-modes/documents/rldcoin-whitepaper.md)
and its [publication record](2026-12-30-payment-modes/documents/rldcoin-whitepaper-release-open-pow.json)
preserve the proposal superseded on 1 January 2027. All six documents and
both figures match [website commit 5a8fcd0c](https://github.com/RunlaiDeng/rldcoin-website/tree/5a8fcd0cb6480044890f6594a93d4db5dad728f5/public).
For verification, replace the `public/` prefix in the record paths with
`2026-12-30-payment-modes/` and compare the lengths and SHA-256 digests.

The [one-ledger edition](2027-01-01-one-ledger/documents/rldcoin-whitepaper.md)
describes five applications on one RLD network. Its [publication record](2027-01-01-one-ledger/documents/rldcoin-whitepaper-release-open-pow.json)
dates the editorial revision to 1 January 2027 and the technical review to
30 December 2026. All six documents and both figures match
[website commit dff79465](https://github.com/RunlaiDeng/rldcoin-website/tree/dff794658e2e4075d09280a16b1ef1efde8b93fc/public).
For verification, replace the `public/` prefix in the record paths with
`2027-01-01-one-ledger/` and compare the lengths and SHA-256 digests.

The [Bitcoin comparison edition](2027-01-01-bitcoin-comparison/documents/rldcoin-whitepaper.md)
and its [publication record](2027-01-01-bitcoin-comparison/documents/rldcoin-whitepaper-release-open-pow.json)
identify separate revisions for the implementation review, comparison and client.
All six documents and both figures match
[website commit ec794fab](https://github.com/RunlaiDeng/rldcoin-website/tree/ec794fab9fb5444da956640068dc8252d5e496d7/public).
For verification, replace the `public/` prefix in each record path with
`2027-01-01-bitcoin-comparison/` and compare the lengths and SHA-256 digests.
