# Rldcoin technical overview

30 December 2026 · [Reviewed source 01d3da4](https://github.com/RunlaiDeng/rldcoin/tree/01d3da4ed868b327ae468978a5e3dbf23baeb3d5)

How can a crew pay the ship’s workshop while Earth is out of reach? In a Rldcoin research domain, owners sign payments and local validators record them. No mainnet has launched. Test balances have no monetary value.

## How RLD enters circulation

The [issuance schedule](https://github.com/RunlaiDeng/rldcoin/blob/01d3da4ed868b327ae468978a5e3dbf23baeb3d5/tools/economics/ISSUANCE.zh-CN.md) starts with zero allocation. Each of 4,096 roots holds 1,000,000 slots, giving a lifetime budget of 4,096,000,000 RLD. One slot opens each second across all roots until the last opens. A miner submits Argon2id work. Only a certified Mint consumes a slot and issues 1 RLD. The ledger records RLD to 24 decimal places.

## Following one RLD through 30 payments

In the [payment trial](https://github.com/RunlaiDeng/rldcoin/blob/01d3da4ed868b327ae468978a5e3dbf23baeb3d5/tools/soak/WRITES.zh-CN.md), A mined 1 RLD and paid B 0.6 RLD. B paid C 0.4 RLD. In each of 14 rounds, A sent B 0.001 RLD and C did the same. The three wallets held all but 60 atomic units. Service outputs held 30 and archive reserves held 30. A’s balance included all 30 work-author fees.

## How the ledger survives a change of validators

A committee of one or four validators has 65,536 signing positions. The last is reserved for [handoff](https://github.com/RunlaiDeng/rldcoin/blob/01d3da4ed868b327ae468978a5e3dbf23baeb3d5/docs/operations/EPOCHS.zh-CN.md). A quorum of each committee must approve the change, which can happen earlier. The successor signs at the next height. Verifiers replay the history from genesis in segments of up to 16 steps using each committee’s public key inventory.

## Signatures and wallet setup

Wallets and validators sign with ML-DSA-65. Peer connections require TLS 1.3, X25519MLKEM768 hybrid key exchange and a pinned ML-DSA-65 certificate. The [desktop app](https://github.com/RunlaiDeng/rldcoin/blob/01d3da4ed868b327ae468978a5e3dbf23baeb3d5/desktop/README.md) defaults to an offline preview. A new research domain requires fresh keys.

## What the trial established

After two handoffs and a [restart](https://github.com/RunlaiDeng/rldcoin/blob/01d3da4ed868b327ae468978a5e3dbf23baeb3d5/tools/soak/RECOVERY.zh-CN.md), four validators and one observer on a single host confirmed the same checkpoint at height 20. Two interruptions left gaps in write timings. Sustained payment throughput remains unmeasured. Cross-domain settlement and an independent security assessment remain open.
