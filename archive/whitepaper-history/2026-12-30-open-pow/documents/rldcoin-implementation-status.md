# Rldcoin implementation status

30 December 2026 · Open proof-of-work research network

**No mainnet has launched. Research balances have no monetary value.** This report describes [source revision e9510af1](https://github.com/RunlaiDeng/rldcoin/tree/e9510af1ce155a34cb9f7ba550cf5bd3bd2a76f8) and the [protocol specification](https://github.com/RunlaiDeng/rldcoin/blob/e9510af1ce155a34cb9f7ba550cf5bd3bd2a76f8/spec/OPEN_POW.md). Earlier committee records describe a separate network. The current client cannot import those wallets, account balances or data directories.

The default `rld network` command reports the open-research network identifier

```text
85faf483a864762b553692f2d6ab8f08dcbddbb9eb6f23d882552945d0f3e0eb
```

## What a node does today

| Area | Implemented behavior | Boundary |
| --- | --- | --- |
| Entry | Anyone can initialize a full node. A miner can supply a public payout address. There is no approval list or administrative key. | To join an existing network, an operator must obtain at least one reachable contact. There is no built-in bootstrap service. |
| Accounts | ML-DSA-65 signatures bind the network, sender, recipient, amount, fee and next spend number. Amounts use integer atoms. | A signed instruction can become unfunded or out of sequence after a reorganization. Local relay acceptance is provisional. |
| Work | The default Argon2id check uses 65,536 KiB, three iterations and one lane. Difficulty starts at 64 and adjusts every 32 blocks. | The ten-second target is an objective. Actual block times and the number of confirmations vary. |
| Branches | Nodes follow the greatest validated cumulative work. An equal total goes to the smaller tip identifier. A branch switch reverses earlier changes and rechecks displaced payments. | A disconnected node can hold a valid but outdated history. Confirmations can be reversed. |
| Issuance | Zero initial allocation. One slot opens per second. A block can consume one slot for 1 RLD up to a total of 4,096,000,000 RLD. One RLD equals 10²⁴ atoms. | An open slot carries no balance. At a sustained ten seconds per block, exhausting all slots would take roughly 1,298 years. No completion date is guaranteed. |
| Fees | The minimum is one atom. The miner receives all included fees, including when no subsidy is available. | There is no mandatory operating fund. Fee income, archival continuity and long-term participation are unproven. |
| Connections | TLS 1.3 with X25519MLKEM768 and ephemeral ML-DSA-65 peer keys protects exchanges. Nodes check received blocks locally. | A session key gives no permanent identity or mining authority. This design does not establish an indefinite security lifetime. |
| Storage | The local journal records blocks and pending payments. A restart checks and replays its committed history. | The node retains accounts and block histories in memory. Long-term storage and replay costs require measurement. |
| Offline exchange | Export one selected branch to a file and import it with an independently obtained tip identifier. Recheck every block from genesis and compare work normally. | Same-network only. No bridge, cross-domain credit, remote refund or instant interstellar settlement. |

## What was exercised

[GitHub Actions run 52808498258](https://github.com/RunlaiDeng/rldcoin/actions/runs/52808498258) passed on three x64 runners, Ubuntu 24.04, Windows Server 2022 and Intel macOS 26. The [workflow](https://github.com/RunlaiDeng/rldcoin/blob/e9510af1ce155a34cb9f7ba550cf5bd3bd2a76f8/.github/workflows/build.yml) ran formatting and lint checks, Rust release tests, a release build, Python client tests, the local process trial and client packaging. The graphical console launch, stop and replay test ran only on Linux. These jobs use one Rust implementation.

The [process trial](https://github.com/RunlaiDeng/rldcoin/blob/e9510af1ce155a34cb9f7ba550cf5bd3bd2a76f8/tools/network_trial.py) starts disposable processes on a single host. Alice receives the first block reward, pays Bob 0.25 RLD and pays a fee of 17 atoms. A second miner receives a new RLD plus the fee. Three nodes compare the exact balances after interruptions and recovery.

| Account | At height two, in atoms |
| --- | ---: |
| Alice | 749999999999999999999983 |
| Bob | 250000000000000000000000 |
| Second miner | 1000000000000000000000017 |
| Total issued | 2000000000000000000000000 |

The automated development trial also introduces a 12-block competing branch, checks that the original payment loses its funding and exports the selected history for offline replay. Its development network uses a reduced work cost and a distinct network identifier. The separate full-cost mode exercises the default research parameters without the extra fork scenario. The automated jobs did not run that mode.

The [account tests](https://github.com/RunlaiDeng/rldcoin/blob/e9510af1ce155a34cb9f7ba550cf5bd3bd2a76f8/src/payment.rs) check authorization, exact atom values and spend ordering. The [work tests](https://github.com/RunlaiDeng/rldcoin/blob/e9510af1ce155a34cb9f7ba550cf5bd3bd2a76f8/src/pow/tests.rs) exercise issuance boundaries and a synthetic fee-only state. The [archive tests](https://github.com/RunlaiDeng/rldcoin/blob/e9510af1ce155a34cb9f7ba550cf5bd3bd2a76f8/src/archive.rs) check interrupted input, wrong networks, repeated import, weaker branches and reopening a journal.

## What remains open

Independent operators would need to demonstrate recovery across locations, prolonged disconnection, high sustained load and permanent media loss. A separate implementation should reconstruct the same intermediate states from public records. The present trials provide no independent audit, throughput guarantee, interstellar deployment or proof of economic durability after issuance.

The [white paper](https://rldcoin.com/whitepaper) explains the accounting and the limits of local confirmation. The [build instructions](https://github.com/RunlaiDeng/rldcoin/blob/e9510af1ce155a34cb9f7ba550cf5bd3bd2a76f8/README.md) describe how to reproduce the trials. The [publication record](https://rldcoin.com/documents/rldcoin-whitepaper-release-open-pow.json) binds the website documents and figures to their exact file digests.
