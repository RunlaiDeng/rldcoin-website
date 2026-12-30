# Rldcoin V5 technical overview

30 December 2026 · [Protocol revision a792cbf](https://github.com/RunlaiDeng/rldcoin/tree/a792cbf6094b4c629df56ed8e09244d0ec43688a)

Rldcoin explores how people on a spacecraft could pay each other while out of contact with Earth. V5 tests local payments in isolated networks called research domains. No mainnet has launched and test balances have no monetary value.

## How RLD enters circulation

RLD is the sole currency for payments and fees. The [issuance schedule](https://github.com/RunlaiDeng/rldcoin/blob/a792cbf6094b4c629df56ed8e09244d0ec43688a/tools/economics/ISSUANCE.zh-CN.md) starts with zero allocation and a lifetime budget of 4,096,000,000 RLD. Each of 4,096 roots holds 1,000,000 unique slots. One slot opens each second across the network until all are open. A miner submits Argon2id work. Only a certified Mint consumes a slot and credits 1 RLD. Unused slots carry no balance.

## Following a local payment

The [settlement exercise](https://github.com/RunlaiDeng/rldcoin/blob/a792cbf6094b4c629df56ed8e09244d0ec43688a/tools/settlement/README.zh-CN.md) traces a 1 RLD reward. Alice pays Bob 0.6 RLD. Bob spends that output to pay Carol 0.4 RLD. Fees apply separately. The verifier checks both payments, the change, the fees and the removal of spent outputs at three consecutive checkpoints.

## How nodes verify history

Each committee of one or four validators has 65,536 signing positions. The last is reserved for [handoff](https://github.com/RunlaiDeng/rldcoin/blob/a792cbf6094b4c629df56ed8e09244d0ec43688a/docs/operations/EPOCHS.zh-CN.md), which can happen earlier. The next committee uses fresh keys and the ledger height keeps advancing. Offline verification replays the full history from genesis using every committee’s public key inventory. Each history segment holds up to 16 steps.

## Signatures and wallet setup

V5 uses ML-DSA-65 post-quantum signatures for wallets, admission, consensus and node messages. Peers require TLS 1.3, X25519MLKEM768 hybrid key exchange and a pinned ML-DSA-65 certificate. The [desktop client](https://github.com/RunlaiDeng/rldcoin/blob/a792cbf6094b4c629df56ed8e09244d0ec43688a/desktop/README.md) defaults to an offline preview. Start a new research domain with fresh keys. V4 wallets and balances cannot migrate.

## What remains experimental

A [single-host trial](https://github.com/RunlaiDeng/rldcoin/blob/a792cbf6094b4c629df56ed8e09244d0ec43688a/tools/soak/RECOVERY.zh-CN.md) tested five processes after two handoffs. All five recovered the same checkpoint after a restart. On an idle ledger, 8,925 of 9,000 reads succeeded and 75 returned HTTP 503. [Two-domain trials](https://github.com/RunlaiDeng/rldcoin/blob/a792cbf6094b4c629df56ed8e09244d0ec43688a/tools/v5/V5-ROOTS.zh-CN.md) run separately. Live cross-domain settlement, general compact ledger proofs, testing across independent operators and an external security audit remain open.
