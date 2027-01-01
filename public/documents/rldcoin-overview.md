# Rldcoin technical overview

1 January 2027 · rld 0.3.0 · A peer-to-peer currency for interstellar payments

One currency, one ledger. Rldcoin defines money. Human communications networks carry its messages. The core protocol is frozen. No mainnet has launched. Test balances have no monetary value.

## Eight design goals

The [goals](https://rldcoin.com/#goals) are radical simplicity, maximum decentralization, minimal node costs, maximum data resilience, a stable economic model, post-quantum security, independence from the founders and freedom to build.

## Rldcoin vs. Bitcoin

**Built-in post-quantum signatures** give users a choice of [ML-DSA-65 or SLH-DSA-SHA2-192s](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/spec/SPENDING.md) from block 3 in the rehearsal. Bitcoin uses ECDSA and [Schnorr](https://bips.dev/340/). **Offline ledger repair** adds limited error correction to replay from block files. **Block-by-block balance checks** use each RLD block’s [state root](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/spec/V2.md#account-commitment) to locate the first mismatch. Bitcoin headers commit to transactions.

## Issuance and transfers

Rldcoin acts as a digital mine and mint. One slot opens each second up to 4,096,000,000 RLD. A block uses one available slot for 1 RLD, or issues zero if none is open. In a [local trial](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/tools/network_trial.py), Alice mines 1 RLD, sends Bob 0.25 RLD and pays the next miner 17 atoms.

## What a node checks

The rehearsal uses Argon2id with 65,536 KiB. Peers negotiate rld-pow/3 over TLS 1.3 with X25519MLKEM768. Binary relay can reuse public keys. A complete [archive](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/spec/ARCHIVE.md) can rebuild all stored branches. With intact framing, digest and parity, each protected stripe can recover one damaged data page.

## Future interstellar payments

Travelers could carry one wallet beyond Earth. [Offline replay](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/src/branch.rs) checks the last known balance. A stronger branch may reverse a payment when contact resumes.

## Source and test evidence

[Source 69025260](https://github.com/RunlaiDeng/rldcoin/tree/69025260d2642c3a0b899b94735929631b00891d) passed [run 53134103468](https://github.com/RunlaiDeng/rldcoin/actions/runs/53134103468) on Linux, macOS and Windows. The [white paper](https://rldcoin.com/whitepaper) follows a four-node trial with nine blocks and four payments.
