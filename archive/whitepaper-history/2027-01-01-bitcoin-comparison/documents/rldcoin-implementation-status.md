# Rldcoin implementation status

1 January 2027 · Editorial revision · A peer-to-peer currency for interstellar payments

**One currency, one ledger.** Rldcoin defines money. Human communications networks carry its messages. The aim is for people on Earth, aboard a ship or on a distant world to use one RLD network and one set of monetary rules. The core protocol is frozen. This editorial revision retains the technical evidence reviewed on 30 December 2026.

**No mainnet has launched. Research balances have no monetary value.** The original review covers [source revision 53ff90af](https://github.com/RunlaiDeng/rldcoin/tree/53ff90af889679ea5487ca0a2b9e775bc4eff420) and its [protocol specification](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/spec/OPEN_POW.md). The Bitcoin comparison below identifies a later client separately. The tests used local processes. They did not establish interstellar operation.

Rldcoin keeps the base protocol small so developers can build applications without requiring every node to run them. The base acts as a digital mine and mint. Its [monetary rules](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/src/mint.rs) define issuance, transfers and supply accounting. A node computes balances from the blocks on its selected branch. The [build options](https://github.com/RunlaiDeng/rldcoin/tree/53ff90af889679ea5487ca0a2b9e775bc4eff420#what-belongs-in-the-base) separate public verification, local signing, storage and live networking. A node built without the wallet can still mine, validate blocks, relay signed transfers and recover an archive.

## Eight design goals and the evidence so far

The [eight design goals](https://rldcoin.com/#goals) set the direction for the project. The current tests cover only part of each goal.

| Design goal | What can be checked today | What remains to be shown |
| --- | --- | --- |
| Radical simplicity | A reader can follow the issuance rule from open slots to the exact subsidy in a block. | An independent implementation should reproduce the same state changes and branch choices. |
| Maximum decentralization | Operators can run full nodes, select peers and mine without a founder’s permission. | Public operation must show how independently run nodes find one another and remain connected. |
| Minimal node costs | Optional pruning limits the history of block bodies retained locally. | Long-running tests on ordinary hardware must measure bandwidth, computation and growth of indexes and account state. |
| Maximum data resilience | One readable, unpruned archive can restore the histories it holds without any peers. | A surviving copy cannot establish its own freshness. Operators need independent backups and recovery drills. |
| A stable economic model | Every node checks the issuance cap and the allocation of fees to miners. | It is unknown whether fees alone can sustain mining after issuance ends. |
| Post-quantum security | The client uses ML-DSA-65 for signatures and hybrid key exchange for peer sessions. | Independent review and a tested way to change algorithms while preserving historical verification remain open. |
| Independence from the founders | Founders have no privileged key to issue RLD or dictate which branch wins. | Independent operators and maintainers must be able to sustain the network and upgrade software without the original team. |
| Freedom to build | Anyone can use public records to verify a branch and build a wallet, relay or other application. | Applications should show whether a payment is signed, delivered or included, and update that status when the selected branch changes. |

## Rldcoin vs. Bitcoin

This comparison covers Bitcoin’s base layer and the Rldcoin research client at revision d89ac85e. Its non-monetary rehearsal uses proposed rules that differ from the original open-research profile. The first three rows compare technical features. The last describes a design principle.

| Focus | Bitcoin | Rldcoin |
| --- | --- | --- |
| Quantum Resistance | Bitcoin uses ECDSA and [Schnorr signatures](https://bips.dev/340/). [BIP 361](https://bips.dev/361/) is a draft migration proposal. | The [rehearsal rules](https://github.com/RunlaiDeng/rldcoin/blob/d89ac85e4f2f84a06a97760f83254361ec83a701/spec/SPENDING.md) accept ML-DSA-65 from block 1 and add SLH-DSA-SHA2-192s at block 3. Owners can start with post-quantum keys. |
| Ledger Survivability | Bitcoin Core can [rebuild chainstate](https://bitcoincore.org/en/releases/0.13.0/#reindexing-changes) from complete, readable block files. | One complete [archive](https://github.com/RunlaiDeng/rldcoin/blob/d89ac85e4f2f84a06a97760f83254361ec83a701/spec/ARCHIVE.md) can restore the branches it holds. With intact framing, digest and parity, it can repair one damaged logical data page per protected stripe. Wider damage or missing records may prevent recovery. |
| Independent Verification | A [block header](https://developer.bitcoin.org/reference/block_chain.html#block-headers) commits to transactions. Full nodes validate blocks and track unspent outputs. Bitcoin Core can compute a [hash of that set](https://developer.bitcoin.org/reference/rpc/gettxoutsetinfo.html) locally. | Every block includes a [state root](https://github.com/RunlaiDeng/rldcoin/blob/d89ac85e4f2f84a06a97760f83254361ec83a701/spec/V2.md#account-commitment). A verifier can identify the first block where its calculation of balances, spend numbers and total issuance disagrees with the record. |
| Radical Simplicity | [Bitcoin Script](https://developer.bitcoin.org/devguide/transactions.html) allows conditions such as requiring multiple signatures to spend an output. | Rldcoin uses one account transfer format. Verifiers need no scripting language. This limits the spending conditions users can specify. The comparison does not measure code size or relative reliability. |

The RLD signatures follow NIST’s [FIPS 204](https://csrc.nist.gov/pubs/fips/204/final) and [FIPS 205](https://csrc.nist.gov/pubs/fips/205/final) and occupy 3,309 and 16,224 bytes respectively. A Bitcoin Schnorr signature occupies 64 bytes. These are raw signature sizes. Larger signatures consume more bandwidth and block space. The standards do not establish the security of the entire implementation.

The [four-node rehearsal](https://rldcoin.com/network#client-trials) used both signature families. A separate calculation reproduced the state root for all nine blocks on the selected branch. An offline replay can check a supplied branch against an expected tip. It cannot establish freshness or finality. When communication resumes, a stronger branch can reverse a payment.

## Research network profiles

For the original review of 53ff90af, the default `rld network` command reports the open-research network identifier

```text
85faf483a864762b553692f2d6ab8f08dcbddbb9eb6f23d882552945d0f3e0eb
```

The separate `--testnet` profile selects open-testnet-1. Its network ID is `17de0fa7768f711175ee0476ba89dd90f68ea5176bb972bcf79666f62a50abc0`. The default profile permits 32 transfers and 400 KiB per block, the testnet profile 64 transfers and 800 KiB. Neither limit measures sustained throughput. The identifiers keep test data from different experiments apart. Each trial uses only one profile.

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
| Storage | The node commits the block, branch changes, accounts, pending pool and tip together. A normal restart checks a local snapshot and the last block. | A snapshot assumes local integrity. Full audit requires unpruned blocks. Pruning leaves indexes and reversible changes on disk. |
| Single-node recovery | A complete, readable, unpruned database or portable RLDBAK01 backup can rebuild all stored branches in a new directory without peers. With intact framing, digest and parity, each protected stripe can recover one damaged logical data page. | Missing records, severe damage and unreadable metadata can prevent recovery. Wallet keys, pending transfers and unseen blocks are excluded. Back up keys and refresh independent copies separately. |
| Offline history | Export one selected branch. Use `verify-branch` with a separately obtained tip to check the entire file without a database or peer service. Import applies the normal fork rule. | A valid history can be stale or displaced. The report describes the balances at the supplied tip. |

## What was exercised

[GitHub Actions run 52852920966](https://github.com/RunlaiDeng/rldcoin/actions/runs/52852920966) covers the [reviewed workflow](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/.github/workflows/build.yml). Each platform builds the same Rust implementation and tests local processes. The [base trial](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/tools/base_trial.py) mines 33 development blocks, restores from a single database and a portable backup, and compares both replays with the original audit. It also checks that read-only verification rejects the wrong network or tip without changing the source files.

The [archive tests](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/tests/archive_storage.rs) cover signed history, a competing branch, limited page repair, database loss and rejection of incomplete data. An [eight-node Linux trial](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/tools/stability_trial.py) separates local processes into two groups, reconnects them and checks that a displaced transfer returns exactly once. See the [internal test record](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/docs/READINESS.zh-CN.md) for the development settings and open questions.

The three [downloadable ZIPs](https://rldcoin.com/download) available at the time of the review came from the earlier [source e9510af1](https://github.com/RunlaiDeng/rldcoin/tree/e9510af1ce155a34cb9f7ba550cf5bd3bd2a76f8) and [GitHub Actions run 52808498258](https://github.com/RunlaiDeng/rldcoin/actions/runs/52808498258). They run the original research client. Use the reviewed source for the separate testnet profile, wallet-free build, read-only verification and all-branch recovery. Back up old directories before migration. Do not reopen a migrated store with an older binary.

The [process trial](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/tools/network_trial.py) starts disposable processes on a single host. Alice receives the first block reward, pays Bob 0.25 RLD and pays a fee of 17 atoms. A second miner receives a new RLD plus the fee. Three nodes compare the exact balances after interruptions and recovery.

| Account | At height two, in atoms |
| --- | ---: |
| Alice | 749999999999999999999983 |
| Bob | 250000000000000000000000 |
| Second miner | 1000000000000000000000017 |
| Total issued | 2000000000000000000000000 |

The automated development trial also introduces a 12-block competing branch, checks that the original payment loses its funding and exports the selected history for offline replay. Its development network uses a reduced work cost and a distinct network identifier. The separate full-cost mode exercises the default research parameters without the extra fork scenario. The automated jobs did not run that mode.

## What independent applications can verify today

An application can use [rld::branch::verify](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/src/branch.rs) to recompute one branch from genesis and display balances at its tip. This interface takes public records only. It cannot decide which of several unseen histories is current. A merchant still needs a policy for accepting the risk of a reorganization.

## Future interstellar applications

As human civilization expands beyond Earth, people may want to use familiar wallets and prices wherever they travel. The five examples below describe optional applications on the same RLD network. The reviewed client provides the underlying signed payments and block checks. It does not provide an interstellar payment service.

### What future communications links could carry

As links mature, developers could adapt transport software outside the core. A relay could hold signed payments and blocks between contact windows, then resume an interrupted transmission. A delivery receipt would tell the sender which message arrived. The recipient would still need a node to check that the payment appears on its selected branch.

Signal travel time can far exceed the ten-second block target. Disconnected nodes can follow competing histories for years. A node that receives a valid branch with greater cumulative proof of work will switch to it, even if that removes a previously observed payment. A wallet should show when it last synchronized and flag any change in confirmation status.

### What users could do

| Proposed function | User experience | What must be available |
| --- | --- | --- |
| Local payments | Pay a nearby shop. | The shop checks the amount and recipient against its invoice and chooses how many confirmations to wait for. |
| Direct interstellar transfers | Address an ordinary RLD payment to someone on a distant world. | Communications links must carry the instruction to miners and return enough history for the recipient to check inclusion. |
| Preauthorized payments | Sign a specific payment to a known supplier in advance. | Anyone holding the signed message can submit it. The protocol enforces the signed terms and checks the balance and spend number at execution. |
| AI agent payments | Let an agent prepare a purchase for review. | A wallet checks the proposed amount and recipient against the owner’s policy before signing. |
| Travel funds | Take one wallet on a voyage and keep using the same account. | The wallet shows the last verified balance and any pending instructions until it can synchronize again. |

## What remains open

The public testnet profile is available. A multi-host launch and a real 30-day observation period remain pending. A separate implementation should reconstruct the same intermediate states from public records. The present trials provide no independent audit, throughput guarantee, interstellar deployment or proof of economic durability after issuance.

The [white paper](https://rldcoin.com/whitepaper) explains the accounting and the limits of local confirmation. The [build instructions](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/README.md) describe how to reproduce the trials. The [publication record](https://rldcoin.com/documents/rldcoin-whitepaper-release-open-pow.json) binds the website documents and figures to their exact file digests.
