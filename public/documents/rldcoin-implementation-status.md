# Rldcoin V5 implementation status

Reviewed 30 December 2026 against [protocol revision a792cbf](https://github.com/RunlaiDeng/rldcoin/tree/a792cbf6094b4c629df56ed8e09244d0ec43688a). No mainnet has launched. Research balances have no monetary value.

## Native ledger

The Rust workspace builds the protocol, node and command-line tools. The [executable profile](https://github.com/RunlaiDeng/rldcoin/blob/a792cbf6094b4c629df56ed8e09244d0ec43688a/spec/EXECUTABLE_PROFILE.json) binds the source and locked dependencies to segmented full replay. The default distribution no longer uses RISC Zero. Verification requires all preceding segments and each committee’s public inventory. A segment holds up to 16 steps.

Each committee of one or four validators has 65,536 signing positions. The final position is reserved for a [signed handoff](https://github.com/RunlaiDeng/rldcoin/blob/a792cbf6094b4c629df56ed8e09244d0ec43688a/docs/operations/EPOCHS.zh-CN.md). Both committees must approve the change. Once the outgoing committee records it, the next height uses the new committee’s keys. Ledger height continues across these changes. Without a timely handoff, ordinary work pauses.

The ledger admits certified Mint operations, local payments and selected services. Its research budget starts with zero allocation and allows up to 4,096,000,000 RLD. One slot opens each second across the network until all slots are open. Each certified Mint consumes one eligible slot and issues 1 RLD.

## Identity and migration

V5 uses ML-DSA-65 signatures for wallet authorization, admission, consensus and node messages. Peers require TLS 1.3, X25519MLKEM768 hybrid key exchange and pinned ML-DSA-65 certificates. Use fresh keys and a separate directory for a new research domain. The desktop preview defaults to offline mode. V4 wallets, signed operations, balances and checkpoints cannot migrate.

## How to interpret a run

Loopback connection tests stop at height zero. Separate payment and restart tests use synthetic balances. The [settlement exercise](https://github.com/RunlaiDeng/rldcoin/blob/a792cbf6094b4c629df56ed8e09244d0ec43688a/tools/settlement/README.zh-CN.md) describes the evidence needed to verify a certified Mint and two linked payments from a validator and observer. Agreement between two endpoints alone cannot establish that independent operators run them.

The [recovery trial](https://github.com/RunlaiDeng/rldcoin/blob/a792cbf6094b4c629df56ed8e09244d0ec43688a/tools/soak/RECOVERY.zh-CN.md) followed two early handoffs. Four validators and an observer shared one machine. Of 9,000 status requests, 8,925 returned verifiable results and 75 received HTTP 503. After all processes restarted, the five nodes resynchronized in 4.898 seconds. The ledger was idle at height 2, with zero issuance. This trial measured reads and process recovery only.

[Two-domain experiments](https://github.com/RunlaiDeng/rldcoin/blob/a792cbf6094b4c629df56ed8e09244d0ec43688a/tools/v5/V5-ROOTS.zh-CN.md) use fixed examples and separate verification rules. Their proofs cannot authorize a cross-domain transfer on the native ledger.

## Open work

Long-running handoffs across independent operators, compact proofs for arbitrary histories, operational cross-domain settlement, independent load and recovery tests, and a full [independent security assessment](https://github.com/RunlaiDeng/rldcoin/blob/a792cbf6094b4c629df56ed8e09244d0ec43688a/docs/operations/V5_AUDIT_SCOPE.zh-CN.md) remain open. A monetary launch would require a separate signed genesis with zero initial issuance.

[Read the V5 overview](https://rldcoin.com/whitepaper) · [Developer guide](https://rldcoin.com/developers) · [Network status](https://rldcoin.com/network)
