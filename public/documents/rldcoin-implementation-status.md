# Rldcoin implementation status

1 January 2027 · rld 0.3.0 · A peer-to-peer currency for interstellar payments

**One currency, one ledger.** Rldcoin defines money. Human communications networks carry its messages. The aim is for people on Earth, aboard a ship or on a distant world to use one RLD network and one set of monetary rules. The core protocol is frozen.

**No mainnet has launched. Test balances have no monetary value.** This review covers [source 69025260](https://github.com/RunlaiDeng/rldcoin/tree/69025260d2642c3a0b899b94735929631b00891d), its [network specification](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/spec/OPEN_POW.md), the [proposed rules](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/spec/V2.md) and the [downloadable research builds](https://rldcoin.com/download). A rehearsal exercises the proposed rules on an isolated network. Interstellar operation remains untested.

Rldcoin keeps the base protocol small so developers can build applications without requiring every node to run them. The base acts as a digital mine and mint. Its [monetary rules](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/src/mint.rs) define issuance, transfers and supply accounting. A node computes balances from the blocks on its selected branch. The [build options](https://github.com/RunlaiDeng/rldcoin/tree/69025260d2642c3a0b899b94735929631b00891d#what-belongs-in-the-base) separate public verification, local signing, storage and live networking. A node built without the wallet can still mine, validate blocks, relay signed transfers and recover an archive.

## Eight design goals and the evidence so far

The [eight design goals](https://rldcoin.com/#goals) set the direction for the project. The current tests cover only part of each goal.

| Design goal | What can be checked today | What remains to be shown |
| --- | --- | --- |
| Radical simplicity | A reader can follow the issuance rule from open slots to the exact subsidy in a block. | An independent implementation should reproduce the same state changes and branch choices. |
| Maximum decentralization | Operators can run full nodes, select peers and mine without a founder’s permission. | Public operation must show how independently run nodes find one another and remain connected. |
| Minimal node costs | Optional pruning limits the history of block bodies retained locally. | Long-running tests on ordinary hardware must measure bandwidth, computation and growth of indexes and account state. |
| Maximum data resilience | One readable, unpruned archive can restore the histories it holds without any peers. | A surviving copy cannot establish its own freshness. Operators need independent backups and recovery drills. |
| A stable economic model | Every node checks the issuance cap and the allocation of fees to miners. | It is unknown whether fees alone can sustain mining after issuance ends. |
| Post-quantum security | Payments use ML-DSA-65. The rehearsal also accepts SLH-DSA-SHA2-192s from block 3. Peer sessions use hybrid key exchange. | Independent review of the implementation and procedures for changing keys at scale remain open. |
| Independence from the founders | Founders have no privileged key to issue RLD or dictate which branch wins. | Independent operators and maintainers must be able to sustain the network and upgrade software without the original team. |
| Freedom to build | Anyone can use public records to verify a branch and build a wallet, relay or other application. | Applications should show whether a payment is signed, delivered or included, and update that status when the selected branch changes. |

## Rldcoin vs. Bitcoin

The table compares Bitcoin’s base layer with the Rldcoin rehearsal. Both let a full node verify payments independently.

| Focus | Bitcoin | Rldcoin |
| --- | --- | --- |
| Built-in post-quantum signatures | Bitcoin uses ECDSA and [Schnorr](https://bips.dev/340/). [BIP 361](https://bips.dev/361/) proposes a transition to post-quantum signatures. It remains a draft. | The [rehearsal](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/spec/SPENDING.md) accepts ML-DSA-65 from block 1. From block 3 it also accepts SLH-DSA-SHA2-192s. |
| Offline ledger repair | Bitcoin Core can [rebuild the set of unspent outputs](https://github.com/bitcoin/bitcoin/blob/v32.1/src/init.cpp#L544-L545) from readable block files. A damaged block may require another copy. | A single complete [archive](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/spec/ARCHIVE.md) can also repair one damaged logical data page per protected stripe when framing, digest and parity survive. |
| Block-by-block balance checks | A block [header](https://developer.bitcoin.org/reference/block_chain.html#block-headers) commits to transactions. Bitcoin Core can calculate a [digest of unspent outputs](https://bitcoincore.org/en/doc/31.0.0/rpc/blockchain/gettxoutsetinfo/) locally. | Each block records a [state root](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/spec/V2.md#account-commitment). A crew can find the first block where its balances, spend numbers or total issuance disagree with that record. |

The lattice-based ML-DSA-65 and hash-based SLH-DSA-SHA2-192s follow [FIPS 204](https://csrc.nist.gov/pubs/fips/204/final) and [FIPS 205](https://csrc.nist.gov/pubs/fips/205/final). Their signatures alone take 3,309 and 16,224 bytes respectively. A Bitcoin Schnorr signature takes 64 bytes. Both networks send binary data. Bitcoin also supports [compact block relay](https://bips.dev/152/). No test here compares their total bandwidth under the same load.

Simplicity is a design principle. RLD uses one transfer format with fewer spending conditions than [Bitcoin Script](https://developer.bitcoin.org/devguide/transactions.html).

## Research network profiles

The default `rld network` command reports open-research. Check the network ID and use separate data directories for different profiles. Both the count and the normalized compact JSON byte limit apply to each block.

| Network | Select with | Block limits | Difficulty |
| --- | --- | --- | --- |
| open-research | `rld network` | 32 transfers, 400 KiB | Starts at 64, adjusts every 32 blocks. |
| open-testnet-1 | `rld --testnet network` | 64 transfers, 800 KiB | Starts at 64, adjusts every 32 blocks. |
| mainnet-rehearsal-2 | `rld --mainnet-candidate "$START" network` | 64 transfers, 800 KiB | Starts at 4, adjusts every 8 blocks with additional reductions for long gaps. |

The open-research ID is `85faf483a864762b553692f2d6ab8f08dcbddbb9eb6f23d882552945d0f3e0eb`. The open-testnet-1 ID is `17de0fa7768f711175ee0476ba89dd90f68ea5176bb972bcf79666f62a50abc0`. The [candidate rehearsal](https://github.com/RunlaiDeng/rldcoin/tree/69025260d2642c3a0b899b94735929631b00891d#public-rehearsal) requires a shared start time and an independently checked rehearsal ID. Each trial begins with an empty ledger. No monetary launch date has been set.

The separate [key rotation exercise](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/spec/OPEN_POW.md#spending-key-upgrade-rehearsal) uses `--rotation` to test ML-DSA-87. The rehearsal described in the table uses ML-DSA-65 and SLH-DSA-SHA2-192s. The two exercises have distinct ledgers.

## What a node does today

| Area | Implemented behavior | Boundary |
| --- | --- | --- |
| Entry | Anyone can initialize a full node. A miner can supply a public payout address. There is no approval list or administrative key. | To join an existing network, an operator must obtain at least one reachable contact. There is no built-in bootstrap service. |
| Accounts | Payment signatures bind the network, sender, recipient, amount, fee and next spend number. Amounts use integer atoms. | A signed instruction can become unfunded or out of sequence after a reorganization. Local relay acceptance is provisional. |
| Work | The default Argon2id check uses 65,536 KiB, three iterations and one lane. In the [candidate rehearsal](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/spec/V2.md#work-and-timestamp), each full minute of timestamp gap halves the required difficulty down to one. A block earns only its required work. | The ten-second target is an objective. Actual block times and the number of confirmations vary. |
| Branches | Nodes follow the greatest validated cumulative work. An equal total goes to the smaller tip identifier. A branch switch reverses earlier changes and rechecks displaced payments. | A disconnected node can hold a valid but outdated history. Confirmations can be reversed. |
| Issuance | Zero initial allocation. One slot opens per second. A block can consume one slot for 1 RLD up to a total of 4,096,000,000 RLD. One RLD equals 10²⁴ atoms. | An open slot carries no balance. At a sustained ten seconds per block, exhausting all slots would take roughly 1,298 years. No completion date is guaranteed. |
| Fees | The minimum is one atom. The miner receives all included fees, including when no subsidy is available. | There is no mandatory operating fund. Fee income, archival continuity and long-term participation are unproven. |
| Connections | TLS 1.3 sessions use X25519MLKEM768 and temporary ML-DSA-65 keys. Only `rld-pow/3` is accepted. Nodes check received blocks locally. | A session key gives no permanent identity or mining authority. This design does not establish an indefinite security lifetime. |
| Storage | The node commits the block, branch changes, accounts, pending pool and tip together. A normal restart checks a local snapshot and the last block. | A snapshot assumes local integrity. Full audit requires unpruned blocks. Pruning leaves indexes and reversible changes on disk. |
| Single-node recovery | A complete, readable, unpruned database or portable RLDBAK01 backup can rebuild all stored branches in a new directory without peers. With intact framing, digest and parity, each protected stripe can recover one damaged logical data page. | Missing records, severe damage and unreadable metadata can prevent recovery. Wallet keys, pending transfers and unseen blocks are excluded. Back up keys and refresh independent copies separately. |
| Offline history | Export one selected branch. Use `verify-branch` with a separately obtained tip to check the entire file without a database or peer service. Import applies the normal fork rule. | A valid history can be stale or displaced. The report describes the balances at the supplied tip. |

## Relay, storage and verification

**Across a connection.** [Peer messages](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/spec/OPEN_POW.md#negotiated-relay) combine JSON control headers with binary payment and block data. Peers exchange inventories before sending records. A payment already advertised by the receiver can be represented by a 32-byte ID and one byte for its position. An earlier block within the same page can supply a 1,952-byte ML-DSA-65 key. Each such reference takes six bytes, plus one count byte per referencing block. Pages hold at most 64 blocks. Encoded and reconstructed block data must each fit within 3,276,800 bytes per page. The node rebuilds the original records, checks the IDs and verifies the work, signatures and state transitions.

**Submitting payments.** A sender can submit up to 64 payments in one request. The receiver applies them individually and stops at the first error. Earlier accepted payments stay accepted. An acknowledgment reports receipt. A wallet needs evidence of inclusion to show a confirmed payment.

**On disk.** For an eligible repeat spend, a [local block](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/spec/ARCHIVE.md#local-public-key-references-rldref01) can reference a separately protected ML-DSA key shared within 1,024 consecutive heights. A 36-byte reference replaces the raw key, plus a nine-byte header per referencing block. All original signatures remain. A key used just once in the group can cost more space. Loss of a shared key can affect several blocks, so keep an independent portable backup. The backup has self-contained blocks and requires no local key table.

**What to measure.** The [benchmark procedure](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/docs/RELAY_BENCHMARK.md) distinguishes traffic, database allocation and backup size. Savings depend on repeated keys and payments the receiving peer already knows. A serialized transaction’s length alone cannot establish total network traffic or disk use. Neither the protocol limits nor local examples establish a sustained payment rate.

## What was exercised

[GitHub Actions run 53134103468](https://github.com/RunlaiDeng/rldcoin/actions/runs/53134103468) passed the [build workflow](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/.github/workflows/build.yml). On each of Linux, macOS and Windows, the default Rust suite passed 93 tests, the client passed 23 and the monitor passed 12. These are local checks of the same Rust implementation.

The [four-node rehearsal](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/tools/mainnet_trial.py) used the full Argon2id work parameters. The selected branch held nine blocks and four transfers. Both signature families appeared in block 3. A heavier branch displaced the payment in block 4. It returned to the pending queue and appeared once in block 8. The initial contact shut down. A fresh node synchronized from a surviving peer and verified block 9. A separate Python calculation matched all nine state roots. Recovery from one archive and recovery from a portable backup matched a cold audit and a read-only replay on network ID, tip, height, state root, issued amount and total work.

The [archive test](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/tests/archive_storage.rs#L80-L154) flipped one bit in a signed block and another in a shared public key. It also removed local index entries. Recovery reproduced the balances and both competing histories. Missing key data can prevent restoration. The [base trial](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/tools/base_trial.py) exercises 33 development blocks. The [eight-node Linux trial](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/tools/stability_trial.py) separates local processes into two groups, reconnects them and checks that a displaced payment returns once.

The [capacity example](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/examples/slh_capacity.rs) fits 24 SLH-DSA payments and one ML-DSA-65 payment in a single block. One more SLH-DSA payment must wait for the next block. The 800 KiB limit binds before the count reaches 64.

The [process trial](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/tools/network_trial.py) starts disposable processes on a single host. Alice receives the first block reward, pays Bob 0.25 RLD and pays a fee of 17 atoms. A second miner receives a new RLD plus the fee. Three nodes compare the exact balances after interruptions and recovery.

| Account | At height two, in atoms |
| --- | ---: |
| Alice | 749999999999999999999983 |
| Bob | 250000000000000000000000 |
| Second miner | 1000000000000000000000017 |
| Total issued | 2000000000000000000000000 |

The automated development trial also introduces a 12-block competing branch, checks that the original payment loses its funding and exports the selected history for offline replay. Its development network uses a reduced work cost and a distinct network identifier.

## What independent applications can verify today

An application can use [rld::branch::verify](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/src/branch.rs) to recompute one branch from genesis and display balances at its tip. This interface takes public records only. It cannot decide which of several unseen histories is current. A merchant still needs a policy for accepting the risk of a reorganization.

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

The public testnet profile is available. A multi-host launch and a real 30-day observation period remain pending. A second full implementation should agree on valid blocks, invalid blocks and competing branches. The present trials provide no independent audit, throughput guarantee, interstellar deployment or proof of economic durability after issuance.

The [white paper](https://rldcoin.com/whitepaper) explains the accounting and the limits of local confirmation. The [build instructions](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/README.md) describe how to reproduce the trials. The [publication record](https://rldcoin.com/documents/rldcoin-whitepaper-release-open-pow.json) binds the website documents and figures to their exact file digests.
