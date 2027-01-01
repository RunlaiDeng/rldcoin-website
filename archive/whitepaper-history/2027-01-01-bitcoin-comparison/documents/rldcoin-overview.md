# Rldcoin technical overview

1 January 2027 · Editorial revision · A peer-to-peer currency for interstellar payments

One currency, one ledger. Rldcoin defines money. Human communications networks carry its messages. The core protocol is frozen. No mainnet has launched. Test balances have no monetary value.

## Eight design goals

The [design goals](https://rldcoin.com/#goals) are radical simplicity, maximum decentralization, minimal node costs, maximum data resilience, a stable economic model, post-quantum security, independence from the founders and freedom to build.

## Rldcoin vs. Bitcoin

For **Quantum Resistance**, the [d89ac85e rehearsal](https://github.com/RunlaiDeng/rldcoin/blob/d89ac85e4f2f84a06a97760f83254361ec83a701/spec/SPENDING.md) supports post-quantum signatures of 3,309 or 16,224 bytes. Bitcoin’s [Schnorr signature](https://bips.dev/340/) takes 64 bytes. For **Ledger Survivability**, Rldcoin adds limited repair to recovery from block files. Both support **Independent Verification**. Bitcoin headers commit to transactions. RLD blocks also commit to account state. **Radical Simplicity** is the design principle behind one RLD transfer format.

## How issuance and transfers work today

The protocol acts as a digital mine and mint. One slot opens per second up to the 4,096,000,000 RLD cap. Each block consumes one available slot for 1 RLD or issues zero if none is available. In a [local trial](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/tools/network_trial.py), Alice mines 1 RLD and signs a 0.25 RLD payment to Bob with ML-DSA-65. The next miner earns 17 atoms in fees and 1 new RLD.

## What a node can verify independently

The reviewed profiles use Argon2id with 65,536 KiB of memory and TLS 1.3 with X25519MLKEM768. One complete [archive](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/spec/ARCHIVE.md) can restore all stored branches. Intact framing, digest and parity allow repair of one damaged logical data page per protected stripe. [Offline replay](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/spec/OPEN_POW.md#independent-applications) checks one branch and cannot prove freshness or finality.

## Future interstellar applications

As civilization expands beyond Earth, travelers could use one wallet throughout a voyage. Relays could carry ordinary RLD payments as links mature. After an outage, a stronger branch can reverse a payment.

## Source and test evidence

The 30 December 2026 review covers [source 53ff90af](https://github.com/RunlaiDeng/rldcoin/tree/53ff90af889679ea5487ca0a2b9e775bc4eff420) and [run 52852920966](https://github.com/RunlaiDeng/rldcoin/actions/runs/52852920966). The [downloadable ZIPs](https://rldcoin.com/download) then came from [e9510af1](https://github.com/RunlaiDeng/rldcoin/tree/e9510af1ce155a34cb9f7ba550cf5bd3bd2a76f8) and [run 52808498258](https://github.com/RunlaiDeng/rldcoin/actions/runs/52808498258). The [white paper](https://rldcoin.com/whitepaper) compares the later client with Bitcoin in section 12.
