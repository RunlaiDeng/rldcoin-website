# Rldcoin: A Peer-to-Peer Currency for Interstellar Payments

Runlai Deng

dengrunlai@gmail.com · rldcoin.com

1 January 2027

**Abstract.** One currency, one ledger. Rldcoin defines money. Human communications networks carry its messages. As human civilization expands beyond Earth, the aim is for people on distant worlds to use one RLD network and one set of rules for issuing, transferring and verifying RLD.

Anyone can mine. Each full node independently checks the lifetime limit of 4,096,000,000 RLD. We trace a payment of 0.25 RLD and show how a competing history can reverse it. Section 12 compares Rldcoin with Bitcoin.

The core protocol is frozen. Sections 13 and 14 follow a traveler who takes one wallet aboard a ship. As communications links mature, developers could adapt wallets and relays outside the core. Even a complete archive cannot show a passenger what happened after the last transmission.

**Research status.** Digital cash for interstellar use remains a long-term goal. No mainnet has launched. Test balances have no monetary value. Sections 1 to 11 retain the review of 30 December 2026. Section 12 identifies the later research client used for comparison.

## Eight design goals

A payment system intended to outlive its original developers must let a new community verify old balances and write its own software. The following [design goals](https://rldcoin.com/#goals) guide that work. Section 10 describes what the current tests establish.

| Design goal | What success would look like |
| --- | --- |
| Radical simplicity | A new team can implement the rules from a public specification and reproduce the same decisions on valid and invalid blocks. |
| Maximum decentralization | Anyone can mine, run a node and verify transfers without approval from a central authority. |
| Minimal node costs | People can run a full node on ordinary hardware. Operators can measure storage, bandwidth, memory and processing time as the ledger grows. |
| Maximum data resilience | One complete, readable archive lets a new node reconstruct every stored branch and its balances offline. |
| A stable economic model | Issuance remains predictable over the long term. Fees give miners an incentive to continue after the last subsidy. |
| Post-quantum security | Spending uses post-quantum signatures. Future operators can still verify earlier records from the published rules and test examples. |
| Independence from the founders | If the founders leave, participants can keep producing and checking blocks, recover the ledger and maintain compatible software themselves. |
| Freedom to build | Anyone can develop wallets, relays or other applications and independently verify the same RLD ledger. |

### A trade-off every operator faces

Keeping every block makes recovery possible. Discarding old block bodies reduces local storage. An operator can choose a smaller working node while another preserves a complete archive. A community that keeps only pruned copies loses the ability to replay its entire history from those copies.

### What distance changes

Two communities can follow the same rules and still see different histories for years. A wallet should show the last block it checked, when it last heard from peers and which payments still await confirmation.

## 1. Who can issue RLD?

The base protocol acts as a digital mine and mint. Mining is the work of proposing a block. Issuance is the amount of new RLD that the rules allow in an accepted block. A miner can do valid work and earn only fees when no issuance slot is available.

### The mine is open

Anyone can propose a block by doing the required computation. A miner selects transfers, names a public reward address and searches for a proof of work. There is no registration, stake or starting balance requirement. The miner’s spending key can remain on a separate machine.

### The mint is a rule

Each node calculates the number of issuance slots opened by the block timestamp and subtracts the number already used on the parent branch. If any slot remains, the subsidy is one RLD. If none remains, the subsidy is zero. The node verifies the resulting balances even when a miner has supplied valid work.

Suppose eleven slots have opened and one has been used. The next valid block must issue exactly one RLD. Nine slots remain unused. A miner cannot claim them all in that block. No founder, operator or software publisher holds an exception to the rule.

### The ledger records who can spend

A transfer changes account balances when a node applies the block that includes it. Its fee moves to the miner. Only the subsidy increases the sum of balances on that branch. This gives a reader a direct test of the history, expressed here in atomic units.

```text
sum(balances after block) = prior issuance + block subsidy
```

The [mint module](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/src/mint.rs) enforces this equality as it validates the chain. A shop can build a checkout application around these transfers. It cannot grant itself an extra issuance allowance or turn a copy of the ledger into a second supply of spendable RLD.

## 2. The network and its participants

The initial ledger has no balances. Its network identifier also serves as the parent of the first block. A node can derive this identifier from public rules before it has contacted a peer. No founder key is necessary to start a local copy.

| Participant | What the participant does |
| --- | --- |
| Wallet owner | Creates a spending key, chooses a recipient and signs a payment with an amount, fee and spend number. |
| Full node | Replays blocks, tracks competing histories and computes balances for its selected branch. |
| Miner | Chooses payments, constructs a block and searches for work that satisfies the branch's current difficulty. |
| Peer | Offers contact information, pending payments and records that other nodes can check independently. |

### One network identifier

The [network definition](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/src/pow.rs) commits to a protocol tag, network name, development flag, start time, work parameters, timing rules, size limits, issuance ceiling and atom scale. A development network has a different identifier even if its name and start time match the public research settings.

The default open-research profile counts issuance slots from Unix second 1798588800. This parameter sets the schedule. It does not establish a launch date. The network ID is

```text
85faf483a864762b553692f2d6ab8f08dcbddbb9eb6f23d882552945d0f3e0eb
```

The reviewed source also offers the open-testnet-1 profile with the --testnet option. Its [genesis ID](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/spec/OPEN_POW.md#public-profiles-and-upgrade-procedure) differs from open-research to keep test data from different experiments apart. Software for the same network must agree on every state transition, including which inputs to reject.

### Participation without a roster

A node can verify the ledger without holding RLD or a wallet. A miner needs a public payout address. An operator needs a reachable contact to join an existing group of peers. With no contact, the operator can start in isolation and may later learn of a stronger branch.

Operators can build a [wallet-free node](https://github.com/RunlaiDeng/rldcoin/tree/53ff90af889679ea5487ca0a2b9e775bc4eff420#what-belongs-in-the-base) to mine, check blocks, relay signed transfers and recover records. The optional wallet adds local signing commands. Both builds apply identical issuance and transfer rules.

## 3. When a slot becomes a balance

Each slot allows one block to issue one RLD. An unused slot has no owner or balance. The limit is **4,096,000,000 RLD**. The account ledger stores integer atoms, with 10²⁴ atoms per RLD. At genesis every balance is zero.

### A schedule and a separate act of issuance

Let T be the network start in Unix seconds. For a block with timestamp t at or after T, the number of slots available since the start, including previously used slots, is

```text
open(t) = min(4,096,000,000, t - T + 1)
```

Before T, no slot is open. If previous issuance on this branch is below the open count in RLD, the next accepted block issues one RLD. Otherwise it issues zero. A block cannot claim a batch of unused slots.

![Figure 1. Three blocks arrive at the start, ten seconds later and twenty seconds later. Eighteen slots remain unused after the third block.](https://rldcoin.com/diagrams/slot-schedule.svg)

### Two time horizons

The last slot opens 4,095,999,999 seconds after the start, about 130 years. At a steady ten seconds per block, using all slots would take about 1,298 years. These estimates use 365.25 days per year. Actual issuance follows the timestamps and blocks of the selected branch.

After the limit, miners can still collect fees. The [subsidy rule](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/src/mint.rs) makes no promise about demand for transactions or the income required to keep mining.

## 4. Proof of work and block validity

A miner starts from a particular parent. It chooses an ordered list of payments, applies them to a working copy of the accounts and credits the miner's payout last. It then computes a digest of the resulting state. Changing a payment changes the candidate that must satisfy the work requirement.

### The work test

The block identifier is a SHA-256 digest of the block fields, ordered payment identifiers and a 64-bit nonce. The default research network runs Argon2id on those digest bytes with 65,536 KiB of memory, three iterations and one lane. The output has 32 bytes. The node interprets the first eight as an unsigned big-endian integer x.

```text
accept work if x <= floor((2^64 - 1) / difficulty)
```

Difficulty starts at 64 and stays a power of two between 1 and 2^48. A block adds its required difficulty to a branch's work total. Finding a particularly low value of x earns no extra weight.

### Independent checks on every block

| Check | Rule applied by the receiving node |
| --- | --- |
| Lineage | Match the network, direct parent and next height. Derive the required difficulty from the parent. |
| Time | Require a timestamp at least as large as the parent's and at most 30 seconds ahead of the local clock at admission. |
| Size | Enforce both limits. Open-research allows 32 transfers and 400 KiB of compact JSON per block. Open-testnet-1 allows 64 transfers and 800 KiB. |
| Execution | Verify the work and each authorized debit. Recompute the payout, issuance, account total and final state digest. |

The [block verifier](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/src/pow.rs) derives the next difficulty only after these checks. A clock that is behind can delay admission of a block. Once admitted, the block timestamp drives its issuance calculation.

## 5. Which history counts

A node can hold several valid branches. It follows the tip with the greatest sum of required difficulties from genesis. If two totals are equal, it chooses the lexicographically smaller tip identifier. Once nodes know the same valid alternatives, the comparison gives the same answer regardless of arrival order.

![Figure 2. From a common parent, the lower branch adds twelve units of work and the upper branch adds eight. Only the selected branch contributes to the current balance.](https://rldcoin.com/diagrams/branch-selection.svg)

### Why a shorter branch can win

Each branch adjusts its own difficulty every 32 blocks. The reference span is 310 seconds across 31 intervals. If the elapsed time is below 232 seconds, the next difficulty doubles. Above 465 seconds it halves. Otherwise it stays unchanged. Both changes stop at the allowed bounds.

Fewer blocks at a higher difficulty can outweigh more blocks at a lower difficulty. A height alone cannot establish which history to use. Confirmation is probabilistic. Even after several confirmations, a node may discover a stronger branch that omits the transfer.

### What happens to a displaced payment

The [branch manager](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/src/chain.rs) rolls back the losing account changes and applies the winning ones. It rechecks displaced payments and their dependencies before previously pending entries. A valid payment can return to the queue. A payment with no remaining funding cannot. Operators should retain signed copies because the queue holds at most 1,024 payments.

## 6. Ownership and signed transfers

A wallet creates a local ML-DSA-65 key pair for post-quantum signatures. Its address is a domain-separated SHA-256 commitment to the full verification key. The payment carries that public key and a signature. The recipient can check that the key matches the sender address and that the signature covers the exact instruction.

### The instruction the owner approves

The signed message binds the network, sender, recipient, amount, fee and spend number in that order. Each sender's first spend number is one. Every later payment must use the previous accepted number plus one. Receiving a credit leaves the recipient's spend number unchanged.

A transfer needs a distinct recipient, a positive amount and a fee of at least one atom. A node checks that the sender has enough for both. Payments execute in order, so an earlier credit can fund a later debit in the same block. The miner receives the block payout only after that sequence finishes.

### Keeping custody separate

The [wallet implementation](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/src/wallet.rs) encrypts a fresh seed with XChaCha20-Poly1305. Argon2id derives the encryption key from the password and a random salt. A public address is sufficient to direct mining proceeds. The mining process has no need for the seed or password.

An owner can sign offline and carry the instruction to a connected node. Another spend may already have used that sequence number. A change of branch can also remove the funds. A recipient needs evidence of inclusion on the selected branch before treating the amount as a confirmed balance. A signature alone cannot provide offline cash settlement.

### Recovery responsibilities

Keep the encrypted wallet and its passphrase recoverable independently of the node's chain directory. A public history can reconstruct balances. It cannot recreate a spending secret. The [payment checks](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/src/payment.rs) contain no operator override or administrative password reset.

## 7. Following a quarter of one RLD

The [process trial](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/tools/network_trial.py) creates three disposable wallets. Alice receives the subsidy for the first block. She signs her first payment to Bob for 0.25 RLD, with a fee of 17 atoms. A third address receives the payout for the second block.

### Balances in atoms

| Address | After block one | After block two |
| --- | ---: | ---: |
| Alice | 1000000000000000000000000 | 749999999999999999999983 |
| Bob | 0 | 250000000000000000000000 |
| Second miner | 0 | 1000000000000000000000017 |
| Total | 1000000000000000000000000 | 2000000000000000000000000 |

Alice's debit is exactly Bob's credit plus the fee. The second miner gets one new RLD and the same 17 atoms Alice paid. The difference between the two total balances is exactly one RLD. Adding the fee to issuance would count the same atoms twice.

### A stop between relay and mining

The trial stops one node before the payment is sent. A second node receives the pending instruction and is then forcibly stopped. On reopening its data directory, the process mines the second block using the recovered instruction. The disconnected node rejoins using contacts saved before its interruption.

All three nodes must agree on the second block's identifier and the balances above. Each must also report that its pending queue is empty. Agreement at this point is a check of recovery and accounting at a specific tip.

### The later reversal

In the development trial a fourth process supplies a competing history. The original funding disappears from the chosen branch. Bob's balance returns to zero, Alice's spend number resets and the unfunded payment stays out of the pending queue. Both the earlier and later balance reports describe the branches selected at the respective times.

## 8. What a full node keeps

A new node needs a reachable contact to join existing peers. Contacts introduce possible neighbors. Each full node checks the blocks it receives. A peer cannot make its preferred history authoritative by sending a snapshot or announcing a high work total.

### Network sessions and spending keys

The [peer transport](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/src/peer/tls.rs) uses TLS 1.3 with hybrid X25519MLKEM768 key exchange. Both endpoints prove possession of temporary ML-DSA-65 keys. Those keys authenticate the session. They give the peer no power to spend from a wallet or to approve a block on behalf of another node.

### Restart, audit and recovery

In the reviewed source, a [database transaction](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/src/chain/disk.rs) commits a block body, branch information, account changes, the pending pool and the selected tip together. A node can resume without reading every old block on each start.

| Condition | How the node responds |
| --- | --- |
| Normal restart | Load the local snapshot. Check its network, tip, account commitment, total balances, pending signatures and last block. This assumes the local store is intact. |
| Full audit | Replay the selected chain and competing branches from genesis. Compare the result with the snapshot. This requires unpruned history. |
| Recovery | Use a readable, complete database or portable backup to reconstruct all retained branches in a new directory. Recompute the selected tip and balances. |
| Pruning enabled | Retain work totals, indexes and reversible changes while discarding old signed block bodies. A deep reorganization remains possible. |

### Choosing what to keep

Pruning can reduce storage costs. It also removes the evidence needed for full replay and export. The remaining indexes continue to grow. Operators who need to reconstruct the entire ledger without peers must keep an unpruned archive, refresh a separate backup and test restoration while other copies still exist.

## 9. Recovery from one surviving archive

Suppose the last reachable node shuts down and its complete database survives. An operator can rebuild the history it accepted without asking a peer to choose the winning branch. Two different file formats serve different purposes.

### Back up every branch

With the archival node stopped, the backup command writes a portable RLDBAK01 file. It includes the network, selected tip, block count and protected blocks from all stored branches. The [recovery procedure](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/spec/ARCHIVE.md) accepts this file or the stopped, unpruned database. It rechecks the work, original signatures and state transitions, then rebuilds balances and indexes in a fresh directory.

A tip recorded separately lets the operator compare the result with a prior observation. If only the stored tip survives, the client can check internal consistency. Neither check proves that this was the newest history anywhere. Even a matching tip identifies only the selected branch.

### Repair limited damage

Compact blocks retain the original signatures and reuse repeated public keys within a block. The client groups logical data pages into stripes. With intact framing, digest and parity, it can repair one damaged data page per stripe. Missing records, an unreadable database catalog or wider damage can defeat recovery. A second copy on separate media still matters.

Wallet secrets, pending transfers and blocks that never reached the node are outside this backup. Losing the spending key can leave a balance visible but unusable.

### Carry one branch to another node

A [branch export](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/src/archive.rs) instead carries one selected history as a sequence of JSON records. The recipient checks the network and expected tip, verifies every block from genesis and compares the branch with local alternatives. A stronger history can displace earlier transfers. Copying the file twice cannot create a second credit.

An application can check a branch with the [read-only verifier](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/src/branch.rs) without importing it. The result describes the balances at the tip of that branch.

## 10. What the tests establish

The reviewed [source 53ff90af](https://github.com/RunlaiDeng/rldcoin/tree/53ff90af889679ea5487ca0a2b9e775bc4eff420) passed all three x64 jobs in [GitHub Actions run 52852920966](https://github.com/RunlaiDeng/rldcoin/actions/runs/52852920966). The [workflow](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/.github/workflows/build.yml) builds the same Rust implementation for Linux, Windows and Intel macOS. Each runner exercises local processes on its own host.

| Trial | What a passing result means |
| --- | --- |
| Issuance | [Block tests](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/src/pow/tests.rs) reproduce slot boundaries and verify fees after subsidy exhaustion using a synthetic history at the cap. |
| Base protocol | The [base trial](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/tools/base_trial.py) mines 33 blocks, compares recovery from the database and a backup, and checks the same balances by read-only replay. |
| Signed transfer | Three local nodes reconcile a 0.25 RLD transfer after a restart. A fourth supplies a stronger branch. The nodes remove the displaced credit. |
| Single archive | [Storage tests](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/tests/archive_storage.rs) rebuild a signed history and a losing fork, restore from a portable backup after loss of the database and reject an incomplete source. |
| Reconnection | A [Linux trial](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/tools/stability_trial.py) separates eight local nodes into two groups of four. They rejoin, replace a branch and verify the balance after a detached transfer is included again. |

### Reproducing the archive check

Follow the [build instructions](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/README.md#reproduce) in a checkout of the reviewed source. Run the following command from the repository root to exercise the single-archive cases with disposable data.

```text
cargo test --release --locked --test archive_storage
```

### Sources and limits of the evidence

The [downloadable ZIPs](https://rldcoin.com/download) available on 30 December 2026 came from the earlier [source e9510af1](https://github.com/RunlaiDeng/rldcoin/tree/e9510af1ce155a34cb9f7ba550cf5bd3bd2a76f8) and [run 52808498258](https://github.com/RunlaiDeng/rldcoin/actions/runs/52808498258). They support the transfer example in section 7. Use the reviewed source for compact storage, all-branch recovery and the separate testnet profile.

The automated network trials use reduced work costs and local connections. They do not measure sustained public throughput or demonstrate agreement between independently developed implementations.

## 11. Preserving the ability to verify

Suppose the founders have stopped maintaining the software and the original binary no longer runs. A community with an archive can write a replacement verifier if it also has the historical rules, algorithm definitions and examples that distinguish valid records from invalid ones.

### A record worth preserving

| Artifact | What future implementers need |
| --- | --- |
| Genesis and rules | The network inputs, integer widths, field order, rejection rules, algorithm parameters and precise conditions for any change. |
| Public history | Every block on the branch, including payment data, public keys and signatures, plus independently retained tip identifiers. |
| Reference examples | Expected bytes, identifiers, balances and state digests, with rejected examples for malformed or inconsistent records. |
| Operational knowledge | Build instructions, dependency sources, recovery procedures and records of successful restoration on new hardware. |

### Where another implementation must agree

The current code uses big-endian fixed-width integers in commitments. Text fields carry a 64-bit byte count. JSON encodes atom amounts as canonical decimal strings. The state commitment includes total issuance, the number of accounts and each sorted address with its balance and last spend number.

An independent verifier should reproduce decisions at branch ties, reversals and malformed inputs. A future change of signature algorithm would need a public activation rule, a way to move spending authority and tests covering both sides of the transition. The present trials do not demonstrate such a migration.

### Checking a branch from an independent application

The [verification interface](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/spec/OPEN_POW.md#independent-applications) accepts a branch, its intended network, an independently obtained tip ID and the local time. A program can call rld::branch::verify without a wallet, database or peer session. For an open-research file the equivalent command is

```text
rld verify-branch --input history.jsonl --expected-tip "$TIP"
```

The report lists the tip, state root, total work and issuance. An optional address adds its balance and spend number. A successful replay checks the entire file. It cannot establish freshness or finality.

## 12. Where payment applications begin

A wallet should show what the owner signed, when a relay received the message and whether the payment appears in the selected history. If a stronger branch displaces the payment, the wallet should show the reversal.

### Rldcoin vs. Bitcoin

This comparison uses Bitcoin’s base layer and the Rldcoin rehearsal rules in [client d89ac85e](https://github.com/RunlaiDeng/rldcoin/blob/d89ac85e4f2f84a06a97760f83254361ec83a701/spec/SPENDING.md). Section 10 reports the earlier review of 53ff90af. The first three rows describe technical differences. The fourth states a design principle.

| Focus | Bitcoin | Rldcoin |
| --- | --- | --- |
| Quantum Resistance | Bitcoin uses ECDSA and [Schnorr](https://bips.dev/340/). [BIP 361](https://bips.dev/361/) proposes a migration to post-quantum signatures and remains a draft. | The rehearsal accepts ML-DSA-65 from block 1 and adds SLH-DSA-SHA2-192s at block 3. A crew could use post-quantum keys from departure. |
| Ledger Survivability | Bitcoin Core can [rebuild chainstate](https://bitcoincore.org/en/releases/0.13.0/#reindexing-changes) from complete, readable block files. | A single complete [archive](https://github.com/RunlaiDeng/rldcoin/blob/d89ac85e4f2f84a06a97760f83254361ec83a701/spec/ARCHIVE.md) can restore all stored branches. With intact framing, digest and parity, it can repair one damaged logical data page per protected stripe. |
| Independent Verification | Full nodes verify blocks. Each [header](https://developer.bitcoin.org/reference/block_chain.html#block-headers) includes a transaction Merkle root. Bitcoin Core can hash the [unspent outputs](https://developer.bitcoin.org/reference/rpc/gettxoutsetinfo.html) locally. | Each block includes a [state root](https://github.com/RunlaiDeng/rldcoin/blob/d89ac85e4f2f84a06a97760f83254361ec83a701/spec/V2.md#account-commitment). An offline verifier can check balances, spend numbers and issuance against that commitment at every height. |
| Radical Simplicity | [Bitcoin Script](https://developer.bitcoin.org/devguide/transactions.html) lets users set conditions such as requiring multiple signatures to spend an output. | Rldcoin uses one ordinary account transfer format. A verifier can check payments without implementing a scripting language. Users have fewer ways to specify spending conditions. |

The two RLD signatures follow [FIPS 204](https://csrc.nist.gov/pubs/fips/204/final) and [FIPS 205](https://csrc.nist.gov/pubs/fips/205/final) and take 3,309 and 16,224 bytes respectively. A Bitcoin Schnorr signature takes 64 bytes. These sizes cover signatures alone. Larger signatures cost bandwidth and storage. Rldcoin still needs independent security review.

### A ship carries a copy of the ledger

Alice signs a payment to Bob aboard a ship. He can check her signature and the balance at departure. Another transaction may already have used her spend number on a branch the ship has yet to receive. On either network, offline replay cannot prove freshness or finality. The [implementation status](https://rldcoin.com/documents/rldcoin-implementation-status.md) describes the limits of the tests.

## 13. Five payment modes

Imagine a traveler bound for Proxima Centauri. The traveler uses one wallet throughout the voyage. A shop, a supplier and an automated assistant can each work with the same ordinary RLD payment. These five examples describe optional applications on one network.

| Payment mode | What a future wallet could offer |
| --- | --- |
| Local payments | Scan an invoice at a nearby shop, check the amount and sign. The shop can check inclusion and decide how many confirmations to wait for. |
| Direct interstellar transfers | Send a signed payment to a distant supplier’s RLD address. Track the delivery of the message and the inclusion of the payment separately. |
| Preauthorized payments | Sign a specific amount for a known payee in advance. Anyone with the signed instruction can submit it. The protocol sets no release date or delivery condition. |
| AI agent payments | Ask an agent to compare prices and prepare a purchase. The wallet checks the merchant and budget before the owner approves the payment. |
| Travel funds | Carry one wallet and keep the same account on Earth, aboard the ship and at the destination. Show the last verified balance alongside pending payments. |

### One voyage, one balance

The traveler’s node last reported 100 RLD. During the voyage a supplier quotes 6 RLD for a repair. The traveler signs a payment of 6 RLD plus a fee of 17 atoms. While the ship is out of contact, the wallet shows the signed instruction beside the earlier balance. The act of signing changes no balance.

At the next contact, a relay forwards the message. Suppose the payment appears in a block on the selected branch and the account has no other activity. The supplier receives 6 RLD, the miner receives the fee and the traveler has 94 RLD less 17 atoms. The wallet can show this result once its node verifies the block.

### When a reply goes missing

After reconnecting, the traveler can look up the original payment identifier before trying again. Signing a second instruction with the next spend number could pay the supplier twice.

## 14. Interstellar payment technology

Rldcoin’s long-term aim is to let people trade as human civilization expands beyond Earth. The core already specifies the messages a node can verify. As communications links mature, developers could adapt the software that carries those messages while keeping the monetary rules fixed.

| Proposed technology | How it could serve one RLD network |
| --- | --- |
| Delay-tolerant networking | Store signed payments and blocks between contact windows. A relay could forward them by radio, optical link or a file carried aboard a ship. |
| Resuming an interrupted transfer | Track which parts of a file arrived intact. Request missing parts when contact resumes, then verify the complete record before relying on it. |
| Duplicate prevention | Retain the original signed payment for retries. A node checks the sender’s next spend number, so the same instruction cannot execute twice on one branch. |
| Receipts and reconciliation | Record which relay received the message and when. Check for the payment in the selected history after each synchronization and report any reversal. |

### Proof of work across distance

The research network targets one block every ten seconds. A message between stars can take years. During that interval, miners who cannot hear one another may extend competing branches. Each group may see many confirmations before it learns of the other history.

Once nodes see the same valid alternatives, they select the branch with the greatest cumulative work and apply the tie rule in section 5. A payment can disappear from the selected history. More bandwidth lets a relay send more blocks in each contact window. Even at the speed of light, a report from four light-years away is at least four years old when it arrives.

### A test for future communications links

Send the traveler’s payment twice, interrupt a block transfer and reconnect after a stronger branch appears. Check that the wallet records each delivery, counts the payment at most once on the selected branch and corrects its display if that branch changes. The trials in section 10 ran on individual computers. Interstellar operation remains untested.
