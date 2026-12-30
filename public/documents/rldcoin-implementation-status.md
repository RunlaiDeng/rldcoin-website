# Rldcoin implementation status

Reviewed 30 December 2026 against [source 01d3da4](https://github.com/RunlaiDeng/rldcoin/tree/01d3da4ed868b327ae468978a5e3dbf23baeb3d5). No mainnet has launched. Research balances have no monetary value.

## What the ledger accepts

The Rust protocol, node and command-line tools support isolated research domains. Each spendable output belongs to one domain. The [execution rules](https://github.com/RunlaiDeng/rldcoin/blob/01d3da4ed868b327ae468978a5e3dbf23baeb3d5/crates/protocol/src/replay.rs) admit certified Mint operations, local payments, selected service operations and validator handoffs. A payment must account for every input through recipient outputs, change and fees under the same acceptance policies.

RLD is the sole currency for payments and fees. The [issuance schedule](https://github.com/RunlaiDeng/rldcoin/blob/01d3da4ed868b327ae468978a5e3dbf23baeb3d5/tools/economics/ISSUANCE.zh-CN.md) starts with zero allocation and allows up to 4,096,000,000 RLD. One slot opens per second across 4,096 roots until all slots are open. An open slot carries no balance. A certified Mint consumes one eligible slot and creates a 1 RLD output.

## Agreement and verification

A committee consists of one or four validators. A decision requires one vote or three distinct votes, respectively. Each committee has 65,536 signing positions. The final position is reserved for [handoff](https://github.com/RunlaiDeng/rldcoin/blob/01d3da4ed868b327ae468978a5e3dbf23baeb3d5/docs/operations/EPOCHS.zh-CN.md). The committees can arrange an earlier change. A quorum of each must approve, the outgoing committee must record the handoff and the incoming committee must use fresh keys at the next height. Ordinary work pauses if the successor is unavailable when the signing positions for ordinary batches run out.

The [executable profile](https://github.com/RunlaiDeng/rldcoin/blob/01d3da4ed868b327ae468978a5e3dbf23baeb3d5/spec/EXECUTABLE_PROFILE.json) binds the source and locked dependencies to full replay from genesis. A history segment holds up to 16 steps. Verifiers need the preceding segments, each committee’s public key inventory and the target certificate. The offline verifier shares the Rust protocol code with the nodes.

## Identity and wallet setup

Wallet authorization, admission, consensus votes and contact messages use ML-DSA-65 signatures. Peer connections require TLS 1.3, X25519MLKEM768 hybrid key exchange and a pinned ML-DSA-65 certificate. The [desktop client](https://github.com/RunlaiDeng/rldcoin/blob/01d3da4ed868b327ae468978a5e3dbf23baeb3d5/desktop/README.md) defaults to an offline preview. Use fresh keys and a separate directory for a new research domain. Keep the encrypted wallet and its matching latest head together. Wallets, signed operations, balances and checkpoints from incompatible domains cannot migrate.

## One RLD, 30 payments and two handoffs

Four validators and one observer ran on a single Linux host. The [experiment records](https://github.com/RunlaiDeng/rldcoin/tree/01d3da4ed868b327ae468978a5e3dbf23baeb3d5/docs/roadmap/evidence) identify the measured build as a792cbf. The reviewed source adds the records and supporting tools while retaining the same executable source digest.

| Ledger height | Confirmed result |
| --- | --- |
| 1 | A certified Mint issued 1 RLD to A. |
| 2 and 3 | A paid B 0.6 RLD. B spent that output to pay C 0.4 RLD. |
| 4 through 18 | In each of 14 rounds, A sent B 0.001 RLD and C did the same. These 28 payments brought the total to 30. |
| 19 and 20 | Two successive handoffs changed the committee. After restart, all five processes agreed on the checkpoint and wallet outputs. |

The [settlement checker](https://github.com/RunlaiDeng/rldcoin/blob/01d3da4ed868b327ae468978a5e3dbf23baeb3d5/tools/settlement/README.zh-CN.md) replayed the first three heights from records collected at two endpoints. The [paired payment trial](https://github.com/RunlaiDeng/rldcoin/blob/01d3da4ed868b327ae468978a5e3dbf23baeb3d5/tools/soak/WRITES.zh-CN.md) then followed the payments through the first history segment boundary. Rounds 3 and 7 stopped before confirmation. After restart the queued payments committed without resubmission. The missing timings prevent a sustained throughput estimate.

One RLD is 10²⁴ atomic units. Each payment in this trial allocated one atomic unit to the service provider, one to the work author and one to the archive reserve. At height 20 the three wallets held 10²⁴ minus 60 units across 61 outputs. A’s balance already included all 30 work-author shares. Another 30 units in service outputs and 30 locked in archive reserves account for the rest.

## Status reads and recovery

The [recovery trials](https://github.com/RunlaiDeng/rldcoin/blob/01d3da4ed868b327ae468978a5e3dbf23baeb3d5/tools/soak/RECOVERY.zh-CN.md) measured status requests at fixed checkpoints. Each restart reused local storage. Recovery time runs from the restart of all five processes until all five reported the expected checkpoint.

| Ledger state | Status reads | Verified | HTTP 503 | Recovery time |
| --- | ---: | ---: | ---: | ---: |
| Height 2, zero issuance in a separate domain | 9,000 | 8,925 | 75 | 4.898 s |
| Height 3, two payments | 3,600 | 3,585 | 15 | 2.936 s |
| Height 20, 30 payments and two handoffs | 9,000 | 8,683 | 317 | 7.238 s |

The test sent no retries for the 407 requests that returned HTTP 503. These measurements cover local reads and recovery with retained data. A separate [boundary test](https://github.com/RunlaiDeng/rldcoin/blob/01d3da4ed868b327ae468978a5e3dbf23baeb3d5/crates/protocol/tests/epoch_replay.rs) started from a constructed state at height 65,535 and checked two further heights. It did not run 65,537 consecutive batches from genesis.

## Open work

The [two-domain experiments](https://github.com/RunlaiDeng/rldcoin/tree/01d3da4ed868b327ae468978a5e3dbf23baeb3d5/tools) use fixed examples and separate verification rules. Their proofs cannot authorize transfers on the native ledger. Operational cross-domain settlement, compact proofs for arbitrary histories, long-running trials across independent operators, recovery after permanent data loss and an independent security assessment remain open.

A monetary launch would require a separate decision, fresh keys and a signed genesis with zero initial issuance. Research balances and signing authority would stay in their original domains.

[White paper](https://rldcoin.com/whitepaper) · [Technical overview](https://rldcoin.com/documents/rldcoin-overview.pdf) · [Developer guide](https://rldcoin.com/developers) · [Network status](https://rldcoin.com/network)
