# Rldcoin: Open Proof-of-Work Payments

Runlai Deng

dengrunlai@gmail.com · rldcoin.com

30 December 2026

**Abstract.** A payment can appear in a valid block and disappear from the balances a node reports later. This matters on a spacecraft that can exchange records with Earth only at intervals. A receiving node needs to know which history it has checked, how that history earned its place and what could displace it.

Rldcoin is a research implementation of an open proof-of-work ledger. Anyone can run a node, verify payments or mine a block. Each node starts with an empty ledger, checks the history it receives and selects the valid branch with the most cumulative work. The rules limit issuance to 4,096,000,000 RLD. A wallet signs a payment independently of the process that relays or mines it.

We follow a transfer of 0.25 RLD through a process interruption, a restart and a competing branch. The transfer costs 17 atoms in the trial. Tracking those atoms shows how a node can distinguish a fee from new issuance. Replaying a branch from a file shows what a disconnected receiver can learn, and what it cannot know about activity elsewhere.

**Research scope.** No mainnet has launched. The test balances have no monetary value. An archive carries history within one network. Payment between independent networks remains an open research problem.

## 1. A payment during a partition

A ship orders a spare pump from a workshop on its route. The workshop receives a signed payment and sees it included in a local block. During a communications outage, miners elsewhere extend a different branch. The workshop can inspect every record on board and still have no way to tell how much work the other branch has accumulated.

### Three different observations

**Signed.** The owner authorized a transfer on a specified network. A signature alone says nothing about the current balance. An earlier payment may already have consumed the next spend number on the branch a receiver follows.

**Included.** A miner chose the payment, and a node checked the block and the state it produced. The receiver can now identify the precise history in which the workshop has a credit. A message saying that a peer accepted a payment for relay carries less information.

**Still selected.** Subsequent blocks extend that history. As new records arrive, the node compares the cumulative work of valid alternatives. A better branch can change the workshop's balance even if its original records remain entirely valid.

### What the workshop can decide

The parties can agree to wait for additional work or another contact opportunity before shipping the pump. Each decision trades delay for exposure to a possible change of history. The software supplies the records for that decision. It cannot promise a universal waiting time.

The [research implementation](https://github.com/RunlaiDeng/rldcoin/tree/e9510af1ce155a34cb9f7ba550cf5bd3bd2a76f8) makes the distinction observable in two ways. A node can reconnect to peers and evaluate their branches, or a disconnected operator can import a complete history from a file. Both routes use the same rules for deciding which branch to follow.

## 2. The network and its participants

The initial ledger has no balances. Its network identifier also serves as the parent of the first block. A node can derive this identifier from public rules before it has contacted a peer. No founder key is necessary to start a local copy.

| Participant | What the participant does |
| --- | --- |
| Wallet owner | Creates a spending key, chooses a recipient and signs a payment with an amount, fee and spend number. |
| Full node | Replays blocks, tracks competing histories and computes balances for its selected branch. |
| Miner | Chooses payments, constructs a block and searches for work that satisfies the branch's current difficulty. |
| Peer | Offers contact information, pending payments and records that other nodes can check independently. |

### One network identifier

The [network definition](https://github.com/RunlaiDeng/rldcoin/blob/e9510af1ce155a34cb9f7ba550cf5bd3bd2a76f8/src/pow.rs) commits to a protocol tag, network name, development flag, start time, work parameters, timing rules, size limits, issuance ceiling and atom scale. A development network has a different identifier even if its name and start time match the public research settings.

The default research network starts at Unix second 1798588800. Its identifier is

```text
85faf483a864762b553692f2d6ab8f08dcbddbb9eb6f23d882552945d0f3e0eb
```

A new build can implement the same rules on different hardware. The network identifier contains no compiler version, source digest or operator identity. Matching identifiers are only a starting point. Implementations also need to agree on every transition, including which inputs to reject.

### Participation without a roster

A node can verify the ledger without holding RLD or a wallet. A miner needs a public payout address. An operator needs a reachable contact to join an existing group of peers. With no contact, the operator can start in isolation and may later learn of a stronger branch.

The current software gives no administrative account the power to select a history, allocate funds or compel an upgrade.

## 3. When a slot becomes a balance

A slot is permission for one block to issue one RLD. The limit is **4,096,000,000 RLD**. The account ledger stores integer atoms, with 10²⁴ atoms per RLD. At genesis every balance is zero.

### A schedule and a separate act of issuance

Let T be the network start in Unix seconds. For a block with timestamp t at or after T, the number of slots available since the start, including previously used slots, is

```text
open(t) = min(4,096,000,000, t - T + 1)
```

Before T, no slot is open. If previous issuance on this branch is below the open count in RLD, the next accepted block issues one RLD. Otherwise it issues zero. A block cannot claim a batch of unused slots.

![Figure 1. Three blocks arrive at the start, ten seconds later and twenty seconds later. Eighteen slots remain unused after the third block.](https://rldcoin.com/diagrams/slot-schedule.svg)

### Two time horizons

The last slot opens 4,095,999,999 seconds after the start, about 130 years. At a steady ten seconds per block, using all slots would take about 1,298 years. These estimates use 365.25 days per year. Actual issuance follows the timestamps and blocks of the selected branch.

After the limit, miners can still collect fees. The [subsidy rule](https://github.com/RunlaiDeng/rldcoin/blob/e9510af1ce155a34cb9f7ba550cf5bd3bd2a76f8/src/pow.rs) makes no promise about demand for transactions or the income required to keep mining.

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
| Size | Allow up to 32 payments and a compact JSON encoding of at most 400 KiB. |
| Execution | Verify the work and each authorized debit. Recompute the payout, issuance, account total and final state digest. |

The [block verifier](https://github.com/RunlaiDeng/rldcoin/blob/e9510af1ce155a34cb9f7ba550cf5bd3bd2a76f8/src/pow.rs) derives the next difficulty only after these checks. A clock that is behind can delay admission of a block. Once admitted, the block timestamp drives its issuance calculation.

## 5. Which history counts

A node can hold several valid branches. It follows the tip with the greatest sum of required difficulties from genesis. If two totals are equal, it chooses the lexicographically smaller tip identifier. Once nodes know the same valid alternatives, the comparison gives the same answer regardless of arrival order.

![Figure 2. From a common parent, the lower branch adds twelve units of work and the upper branch adds eight. Only the selected branch contributes to the current balance.](https://rldcoin.com/diagrams/branch-selection.svg)

### Why a shorter branch can win

Each branch adjusts its own difficulty every 32 blocks. The reference span is 310 seconds across 31 intervals. If the elapsed time is below 232 seconds, the next difficulty doubles. Above 465 seconds it halves. Otherwise it stays unchanged. Both changes stop at the allowed bounds.

As a result, fewer blocks at a higher difficulty can outweigh more blocks at a lower difficulty. A height alone cannot establish which account history a node should use.

### What happens to a displaced payment

The [branch manager](https://github.com/RunlaiDeng/rldcoin/blob/e9510af1ce155a34cb9f7ba550cf5bd3bd2a76f8/src/chain.rs) rolls back the losing account changes and applies the winning ones. It rechecks displaced payments and their dependencies before previously pending entries. A valid payment can return to the queue. A payment with no remaining funding cannot. Operators should retain signed copies because the queue holds at most 1,024 payments.

## 6. Signing and paying

A wallet creates a local ML-DSA-65 key pair. Its address is a domain-separated SHA-256 commitment to the full verification key. The payment carries that public key and a signature. The recipient can check that the key matches the sender address and that the signature covers the exact instruction.

### The instruction the owner approves

The signed message binds the network, sender, recipient, amount, fee and spend number in that order. Each sender's first spend number is one. Every later payment must use the previous accepted number plus one. Receiving a credit leaves the recipient's spend number unchanged.

A transfer needs a distinct recipient, a positive amount and a fee of at least one atom. A node checks that the sender has enough for both. Payments execute in order, so an earlier credit can fund a later debit in the same block. The miner receives the block payout only after that sequence finishes.

### Keeping custody separate

The [wallet implementation](https://github.com/RunlaiDeng/rldcoin/blob/e9510af1ce155a34cb9f7ba550cf5bd3bd2a76f8/src/wallet.rs) encrypts a fresh seed with XChaCha20-Poly1305. Argon2id derives the encryption key from the password and a random salt. A public address is sufficient to direct mining proceeds. The mining process has no need for the seed or password.

The owner can sign on a disconnected machine and carry the signed instruction to a connected node. The network and spend number still matter when the recipient submits it. A change of branch can leave a previously prepared payment unfunded or out of sequence.

### Recovery responsibilities

Keep the encrypted wallet and its passphrase recoverable independently of the node's chain directory. A public history can reconstruct balances. It cannot recreate a spending secret. The [payment checks](https://github.com/RunlaiDeng/rldcoin/blob/e9510af1ce155a34cb9f7ba550cf5bd3bd2a76f8/src/payment.rs) contain no operator override or administrative password reset.

## 7. Following a quarter of one RLD

The [process trial](https://github.com/RunlaiDeng/rldcoin/blob/e9510af1ce155a34cb9f7ba550cf5bd3bd2a76f8/tools/network_trial.py) creates three disposable wallets. Alice receives the subsidy for the first block. She signs her first payment to Bob for 0.25 RLD, with a fee of 17 atoms. A third address receives the payout for the second block.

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

## 8. Finding peers and keeping records

A fresh node has no built-in list of operators. To find an existing network it needs at least one reachable address. An operator can supply several contacts obtained independently. Contacts introduce possible neighbors. Each new peer must still supply records that pass local verification.

### What a connection establishes

The [peer transport](https://github.com/RunlaiDeng/rldcoin/blob/e9510af1ce155a34cb9f7ba550cf5bd3bd2a76f8/src/peer/tls.rs) uses TLS 1.3 with X25519MLKEM768 key exchange. Both endpoints prove possession of ephemeral ML-DSA-65 keys. Those keys identify the current connection. They give neither endpoint a lasting reputation, voting weight or control over spending accounts.

Peers exchange contact hints, locators for finding common blocks and identifiers for pending payments. The [synchronization protocol](https://github.com/RunlaiDeng/rldcoin/blob/e9510af1ce155a34cb9f7ba550cf5bd3bd2a76f8/src/peer.rs) requests bounded pages. A node can follow a competing branch across several pages even while its current branch remains ahead.

### What survives a restart

| Condition | How the node responds |
| --- | --- |
| Cached contact exists | Try it as a way to reconnect. Check the records received over the new connection. |
| Committed journal is intact | Recompute the journal digest and replay recorded blocks and payment events under local rules. |
| An append was interrupted | Verify the committed prefix before discarding a recognizable uncommitted tail. |
| Committed data are corrupt | Stop recovery. Preserve the damaged data and rebuild in a fresh directory using a separately checked history. |

The [journal](https://github.com/RunlaiDeng/rldcoin/blob/e9510af1ce155a34cb9f7ba550cf5bd3bd2a76f8/src/chain/journal.rs) provides a local record of events. An operator still needs independent copies of the history and separate wallet backups to recover from permanent storage loss.

## 9. A ledger in transit

Consider a ship that receives an archive during a short contact window. Its node has followed a local branch while disconnected. The incoming file may describe a stronger branch, a weaker one, or the same history. The crew needs to distinguish these outcomes before relying on the reported balance.

### Export one branch

The exporting node writes a header with a format identifier, network identifier, height and tip identifier. It follows that header with one JSON record per block, beginning at height one. Each block refers to the previous identifier. The file omits unselected branches and pending transactions.

The receiver obtains the expected tip identifier separately. A match identifies the history the sender intended to deliver. That history could still be stale. The receiver needs other contacts to discover alternatives the sender never saw.

### Verify before changing local state

The [archive importer](https://github.com/RunlaiDeng/rldcoin/blob/e9510af1ce155a34cb9f7ba550cf5bd3bd2a76f8/src/archive.rs) starts from the receiver's own genesis and an empty account map. It verifies every block and stages missing records. It checks the last identifier, declared height and end of the file before inserting the verified blocks into local storage.

An invalid suffix leaves the local ledger untouched. If storage fails while inserting an already verified history, repeating the import can resume progress. Blocks already recorded do not create an extra credit.

### Decide which history to use

The usual work comparison applies. A valid but weaker imported branch stays available for comparison. A stronger one can reverse a local payment. A file from a different network fails the network check, even when both networks use the same unit name.

This mechanism moves records through an interruption. It cannot carry purchasing power between independent ledgers or tell a ship what happened on Earth after the archive was exported.

## 10. What the tests establish

The public source for this paper is [commit e9510af1](https://github.com/RunlaiDeng/rldcoin/tree/e9510af1ce155a34cb9f7ba550cf5bd3bd2a76f8). All three x64 jobs in [GitHub Actions run 52808498258](https://github.com/RunlaiDeng/rldcoin/actions/runs/52808498258) passed on Linux, Windows and Intel macOS. Each job built the same Rust implementation from locked dependencies and ran a local process trial.

| Trial | What a passing result means |
| --- | --- |
| Block and account tests | The tested cases preserve issuance and fee arithmetic, check difficulty and timing, and reject invalid state transitions. |
| Development process trial | Three local nodes reconcile the payment and restart. A fourth supplies a stronger 12-block branch. Nodes switch histories and check the resulting balances. |
| Offline transfer | The exported branch can be replayed into a new directory. The resulting state digest agrees with that of the exporter. |
| Desktop console | A Linux-only graphical test starts a node, stops it and checks replay. The other jobs run the client unit tests. |

### How to repeat the exercise

The [build instructions](https://github.com/RunlaiDeng/rldcoin/blob/e9510af1ce155a34cb9f7ba550cf5bd3bd2a76f8/README.md) list the toolchain and test commands. The automated process trial uses a reduced-cost development network. A separate invocation uses the default research work parameters and omits the extra fork scenario.

```text
python3 -B tools/network_trial.py --full-cost
```

### How to interpret the results

Each process trial uses loopback connections on one machine. Three successful platform builds improve confidence in portability. They do not show how independently written nodes agree, how geographically separated operators behave or how much real traffic the network can carry. The [workflow](https://github.com/RunlaiDeng/rldcoin/blob/e9510af1ce155a34cb9f7ba550cf5bd3bd2a76f8/.github/workflows/build.yml) specifies which tests ran automatically.

## 11. Preserving the ability to verify

Imagine a future reader with an archive and no computer capable of running the original binary. What would that reader need to reconstruct a balance? A network name and a PDF would be insufficient. A replacement verifier needs exact historical rules and examples that distinguish correct from incorrect behavior.

### A record worth preserving

| Artifact | What future implementers need |
| --- | --- |
| Genesis and rules | The network inputs, integer widths, field order, rejection rules, algorithm parameters and precise conditions for any change. |
| Public history | Every block on the branch, including payment data, public keys and signatures, plus independently retained tip identifiers. |
| Reference examples | Expected bytes, identifiers, balances and state digests, with rejected examples for malformed or inconsistent records. |
| Operational knowledge | Build instructions, dependency sources, recovery procedures and records of successful restoration on new hardware. |

### Where another implementation must agree

The current code uses big-endian fixed-width integers in commitments. Text fields carry a 64-bit byte count. JSON encodes atom amounts as canonical decimal strings. The state commitment includes total issuance, the number of accounts and each sorted address with its balance and last spend number.

An independent verifier should reproduce these results from the public history, including points where two branches tie or a payment loses confirmation. It should also agree on which malformed records to reject. Matching the last balance alone can conceal different intermediate decisions.

### A proposed maintenance practice

Keep complete copies under independent custody, refresh storage media and periodically restore a node from an empty directory. Compare the restored state with a separately maintained record. A second implementation and repeated long-horizon restoration trials are goals for this project. The current [technical specification](https://github.com/RunlaiDeng/rldcoin/blob/e9510af1ce155a34cb9f7ba550cf5bd3bd2a76f8/spec/OPEN_POW.md) is a starting point for that work.

## 12. Research limits and next steps

The workshop in the opening example has a precise question. If the payment for the pump disappears from the selected branch after the ship reconnects, who bears the loss? The software can explain the change in balances. The parties still need an agreement about delivery, delay and acceptable risk.

### Conditions for a longer experiment

| Question | Evidence still needed |
| --- | --- |
| Can a node catch up after years away? | Measure archive growth, transfer time, peak memory, verification time and recovery from damaged media across independent sites. |
| Will different implementations agree? | Reproduce reference histories with a second codebase on different hardware and compare each accepted and rejected transition. |
| Who pays for continuity? | Measure mining and storage costs under light use and fee-only operation. Test whether voluntary operators keep enough history available. |
| How can rules change safely? | Specify activation conditions, treatment of old records and a recovery plan for nodes that missed the change. Exercise these procedures before relying on them. |

### The boundary of the present system

The node retains history and accounts in memory. Replaying a growing collection of branches consumes increasing resources. A compact proof of an arbitrary ledger, a binding cross-network settlement mechanism and a qualified deep-space communications link remain outside this implementation.

Operators choose their software. A change to validity rules can split the network. There is no administrative signing key that forces adoption, and this paper does not activate a change. Long-term algorithm replacement and the handling of decades-old wallets require explicit future decisions.

**No mainnet has launched.** Research balances have no monetary value. The [implementation status](https://rldcoin.com/documents/rldcoin-implementation-status.md) records what was exercised and which questions remain open.
