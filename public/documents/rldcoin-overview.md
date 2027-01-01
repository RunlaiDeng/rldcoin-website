# Rldcoin technical overview

1 January 2027 · Editorial revision · A peer-to-peer currency for interstellar payments

One currency, one ledger. Rldcoin defines money. Human communications networks carry its messages. The core protocol is frozen. Every node on the RLD network checks the same rules. No mainnet has launched. Test balances have no monetary value.

## Eight design goals

The [design goals](https://rldcoin.com/#goals) for nodes are radical simplicity, maximum decentralization, minimal node costs and maximum data resilience. The wider goals are a stable economic model, post-quantum security, independence from the founders and freedom to build on RLD.

## How issuance and transfers work today

The protocol acts as a digital mine and mint. The ledger starts empty. One slot opens per second up to the 4,096,000,000 RLD cap. A block issues 1 RLD if a slot is available and zero otherwise. Unused slots carry over. At ten seconds per block, full issuance would take about 1,298 years. In a [local trial](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/tools/network_trial.py), Alice mines 1 RLD and signs a 0.25 RLD transfer to Bob with ML-DSA-65. The next miner earns 17 atoms in fees and 1 new RLD. Total issuance is 2 RLD. A valid branch with more cumulative work can reverse these credits.

## What a node can verify independently

The public profiles use Argon2id with 65,536 KiB of memory and TLS 1.3 with X25519MLKEM768. A wallet-free node can mine and check transfers. One complete, readable [archive](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/spec/ARCHIVE.md) can restore every stored branch offline. It cannot recover keys or unseen blocks. An [independent verifier](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/spec/OPEN_POW.md#independent-applications) can replay one branch without a database or peers.

## Future interstellar applications

As human civilization expands beyond Earth, travelers could use one wallet throughout a voyage. Developers could adapt relays outside the core as links mature. A traveler can sign offline. A node checks for the payment on its selected branch. During an outage it cannot rule out a stronger branch that reverses the payment.

## Source and test evidence

The 30 December 2026 review covers [source 53ff90af](https://github.com/RunlaiDeng/rldcoin/tree/53ff90af889679ea5487ca0a2b9e775bc4eff420) and [run 52852920966](https://github.com/RunlaiDeng/rldcoin/actions/runs/52852920966). The [downloadable ZIPs](https://rldcoin.com/download) at that date came from [e9510af1](https://github.com/RunlaiDeng/rldcoin/tree/e9510af1ce155a34cb9f7ba550cf5bd3bd2a76f8) and [run 52808498258](https://github.com/RunlaiDeng/rldcoin/actions/runs/52808498258). The [white paper](https://rldcoin.com/whitepaper) explores five ways to use one ledger.
