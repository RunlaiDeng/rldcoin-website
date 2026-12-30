# Rldcoin technical overview

30 December 2026 · A digital mine and mint

Anyone can mine RLD. Every full node checks what each block may issue and who can spend it. No mainnet has launched. Test balances have no monetary value.

## Open mining and limited issuance

The ledger starts empty. A slot opens each second until all 4,096,000,000 slots are open. A block issues 1 RLD if a slot is available and zero otherwise. Unused slots carry forward. At ten seconds per block, reaching the 4,096,000,000 RLD cap would take about 1,298 years.

## Where the fees go

Alice mines 1 RLD and signs a 0.25 RLD transfer to Bob using ML-DSA-65. In the [local trial](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/tools/network_trial.py), the next miner collects her fee of 17 atoms plus 1 new RLD. Total issuance is exactly 2 RLD. A stronger valid branch can reverse these credits.

## Independent verification and recovery

The public work test uses Argon2id with 65,536 KiB of memory. Peers use TLS 1.3 with X25519MLKEM768. A wallet-free node can mine and verify transfers. One complete, readable [archive](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/spec/ARCHIVE.md) can rebuild all stored branches offline. It cannot recover private keys or unseen blocks.

## What other programs can do

An [independent verifier](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/spec/OPEN_POW.md#independent-applications) can replay one branch without a database or peers. The result describes that history only. Retail checkout, digital cash, AI agents and interstellar payments are future applications. A file cannot transfer funds between networks.

## Source and test evidence

The [reviewed source 53ff90af](https://github.com/RunlaiDeng/rldcoin/tree/53ff90af889679ea5487ca0a2b9e775bc4eff420) has its own [test run 52852920966](https://github.com/RunlaiDeng/rldcoin/actions/runs/52852920966). The [downloadable ZIPs](https://rldcoin.com/download) come from [e9510af1](https://github.com/RunlaiDeng/rldcoin/tree/e9510af1ce155a34cb9f7ba550cf5bd3bd2a76f8) and [run 52808498258](https://github.com/RunlaiDeng/rldcoin/actions/runs/52808498258). Build the reviewed source for read-only branch verification and full archive recovery. See the [white paper](https://rldcoin.com/whitepaper) for the evidence and its limits.
