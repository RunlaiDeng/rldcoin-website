# Rldcoin technical overview

30 December 2026 · A peer-to-peer currency for interstellar payments

Rldcoin aims to let people on distant worlds send RLD directly to one another and verify each transfer. Today, transfers stay within one research network. No mainnet has launched. Test balances have no monetary value.

## Eight design goals

The [design goals](https://rldcoin.com/#goals) for nodes are radical simplicity, maximum decentralization, minimal node costs and maximum data resilience. The wider goals are a stable economic model, post-quantum security, independence from the founders and freedom to build on RLD.

## How the base protocol issues RLD

The base protocol acts as a digital mine and mint. Anyone can mine. Every full node checks the 4,096,000,000 RLD cap. The ledger starts empty. One slot opens each second until all slots are open. A block issues 1 RLD if a slot is available and zero otherwise. Unused slots carry forward. At ten seconds per block, full issuance would take about 1,298 years.

## How a transfer changes balances

In a [local trial](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/tools/network_trial.py), Alice mines 1 RLD and signs a 0.25 RLD transfer to Bob with ML-DSA-65. The next miner receives her fee of 17 atoms and 1 new RLD. Total issuance is 2 RLD. A valid branch with more work can reverse these credits.

## What a distant node can verify

The public profiles use Argon2id with 65,536 KiB of memory and TLS 1.3 with X25519MLKEM768. A wallet-free node can mine and check transfers. One complete, readable [archive](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/spec/ARCHIVE.md) can restore every stored branch offline. It cannot recover keys or unseen blocks. An [independent verifier](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/spec/OPEN_POW.md#independent-applications) can replay one branch without a database or peers. A future interstellar payment application would also need to prove that funds credited on one network can no longer be spent on the other.

## Source and test evidence

Build the [reviewed source 53ff90af](https://github.com/RunlaiDeng/rldcoin/tree/53ff90af889679ea5487ca0a2b9e775bc4eff420) for offline checks and recovery. See [run 52852920966](https://github.com/RunlaiDeng/rldcoin/actions/runs/52852920966). The [downloadable ZIPs](https://rldcoin.com/download) come from [e9510af1](https://github.com/RunlaiDeng/rldcoin/tree/e9510af1ce155a34cb9f7ba550cf5bd3bd2a76f8) and [run 52808498258](https://github.com/RunlaiDeng/rldcoin/actions/runs/52808498258). The [white paper](https://rldcoin.com/whitepaper) explains what future payment applications would need.
