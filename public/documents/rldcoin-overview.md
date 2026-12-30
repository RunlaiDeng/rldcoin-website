# Rldcoin technical overview

30 December 2026 · A peer-to-peer currency for interstellar payments

Rldcoin keeps its base protocol small so separate applications can extend it to interstellar payments in the future. Today, transfers stay within one research network. No mainnet has launched. Test balances have no monetary value.

## Eight design goals

The [design goals](https://rldcoin.com/#goals) for nodes are radical simplicity, maximum decentralization, minimal node costs and maximum data resilience. The wider goals are a stable economic model, post-quantum security, independence from the founders and freedom to build on RLD.

## How issuance and transfers work today

The base acts as a digital mine and mint. The ledger starts empty. One slot opens per second up to the 4,096,000,000 RLD cap. Unused slots carry over. A block issues 1 RLD if a slot is available and zero otherwise. At ten seconds per block, full issuance would take about 1,298 years. In a [local trial](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/tools/network_trial.py), Alice mines 1 RLD and signs a 0.25 RLD transfer to Bob with ML-DSA-65. The next miner earns 17 atoms in fees and 1 new RLD. Total issuance is 2 RLD. A valid branch with more work can reverse these credits.

## What a node can verify independently

The public profiles use Argon2id with 65,536 KiB of memory and TLS 1.3 with X25519MLKEM768. A wallet-free node can mine and check transfers. One complete, readable [archive](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/spec/ARCHIVE.md) can restore every stored branch offline. It cannot recover keys or unseen blocks. An [independent verifier](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/spec/OPEN_POW.md#independent-applications) can replay one branch without a database or peers.

## Future interstellar applications

Separate applications could support local payments, direct interstellar transfers, preauthorized payments with conditions, AI agent payments within a budget and travel funds split among Earth, ship and destination. Relays could store and forward messages, resuming after outages. Each destination would need to verify a final lock at the source and credit each transfer only once. New instructions still take time to arrive.

## Source and test evidence

Build the [reviewed source 53ff90af](https://github.com/RunlaiDeng/rldcoin/tree/53ff90af889679ea5487ca0a2b9e775bc4eff420) for offline checks and recovery. See [run 52852920966](https://github.com/RunlaiDeng/rldcoin/actions/runs/52852920966). The [downloadable ZIPs](https://rldcoin.com/download) come from [e9510af1](https://github.com/RunlaiDeng/rldcoin/tree/e9510af1ce155a34cb9f7ba550cf5bd3bd2a76f8) and [run 52808498258](https://github.com/RunlaiDeng/rldcoin/actions/runs/52808498258). The [white paper](https://rldcoin.com/whitepaper) explains what future payment applications would need.
