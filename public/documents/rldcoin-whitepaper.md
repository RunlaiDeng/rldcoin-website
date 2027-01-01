# Rldcoin: A Peer-to-Peer Currency for Interstellar Payments

Runlai Deng

dengrunlai@gmail.com · rldcoin.com

1 January 2027

**Abstract.** One currency, one ledger. Rldcoin defines money. Human communications networks carry its messages. As human civilization expands beyond Earth, could a traveler take one wallet on a voyage and still verify a payment years after leaving home?

In a local trial, we follow a payment of 0.25 RLD from signature to inclusion and then through a reversal. Anyone can mine. Each full node checks the lifetime limit of 4,096,000,000 RLD and reconstructs balances from the history it accepts.

A crew can take a complete archive, repair limited damage and check the recorded balance after each block without contacting Earth. It cannot know which payments other people made after the last transmission. Sections 12 to 14 compare Rldcoin with Bitcoin and explore what future communications links would need to carry.

**Research status.** This paper covers [rld 0.3.0 at 69025260](https://github.com/RunlaiDeng/rldcoin/tree/69025260d2642c3a0b899b94735929631b00891d). The core protocol is frozen. Digital cash for interstellar use remains a long-term goal. No mainnet has launched. Test balances have no monetary value.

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

The [mint module](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/src/mint.rs) enforces this equality as it validates the chain. A shop can build a checkout application around these transfers. It cannot grant itself an extra issuance allowance or turn a copy of the ledger into a second supply of spendable RLD.

## 2. The network and its participants

The initial ledger has no balances. Its network identifier also serves as the parent of the first block. A node can derive this identifier from public rules before it has contacted a peer. No founder key is necessary to start a local copy.

| Participant | What the participant does |
| --- | --- |
| Wallet owner | Creates a spending key, chooses a recipient and signs a payment with an amount, fee and spend number. |
| Full node | Replays blocks, tracks competing histories and computes balances for its selected branch. |
| Miner | Chooses payments, constructs a block and searches for work that satisfies the branch's current difficulty. |
| Peer | Offers contact information, pending payments and records that other nodes can check independently. |

### One network identifier

Before connecting, a node calculates a [network identifier](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/src/pow.rs) from the agreed rules and starting conditions. Peers must agree on this identifier. A signed payment for one network cannot be copied into the accounts of another.

The default open-research profile counts slots from Unix second 1798588800. The rld network command shows its identifier.

```text
85faf483a864762b553692f2d6ab8f08dcbddbb9eb6f23d882552945d0f3e0eb
```

The --testnet option selects open-testnet-1. A third profile, --mainnet-candidate with an agreed start time, runs an isolated [rehearsal of the proposed rules](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/spec/V2.md). It uses a separate network identity. The rehearsal starts with an empty ledger and a fresh data directory. No test balances carry over to a future launch.

### Participation without a roster

A node can verify the ledger without holding RLD or a wallet. A miner needs a public payout address. An operator needs a reachable contact to join an existing group of peers. With no contact, the operator can start in isolation and may later learn of a stronger branch.

Operators can build a [wallet-free node](https://github.com/RunlaiDeng/rldcoin/tree/69025260d2642c3a0b899b94735929631b00891d#what-belongs-in-the-base) to mine, check blocks, relay signed transfers and recover records. The optional wallet adds local signing commands. Both builds apply identical issuance and transfer rules.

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

After the limit, miners can still collect fees. The [subsidy rule](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/src/mint.rs) makes no promise about demand for transactions or the income required to keep mining.

## 4. Proof of work and block validity

A miner starts from a particular parent. It chooses an ordered list of payments, applies them to a working copy of the accounts and credits the miner's payout last. It then computes a digest of the resulting state. Changing a payment changes the candidate that must satisfy the work requirement.

### The work test

The block identifier is a SHA-256 digest of the block fields, ordered payment identifiers and a 64-bit nonce. The research, testnet and rehearsal profiles run Argon2id on those digest bytes with 65,536 KiB of memory, three iterations and one lane. The output has 32 bytes. The node interprets the first eight as an unsigned big-endian integer x.

```text
accept work if x <= floor((2^64 - 1) / difficulty)
```

Difficulty stays a power of two between 1 and 2^48. A block adds its required difficulty to a branch's work total. Finding a particularly low value of x earns no extra weight.

### Independent checks on every block

| Check | Rule applied by the receiving node |
| --- | --- |
| Lineage | Match the network, direct parent and next height. Check the required difficulty for this parent and timestamp. |
| Time | Require a timestamp at least as large as the parent's and at most 30 seconds ahead of the local clock at admission. |
| Size | Enforce both limits. Open-research allows 32 transfers and 400 KiB of compact JSON per block. Testnet and the rehearsal allow 64 transfers and 800 KiB. Binary relay does not change these limits. |
| Execution | Verify the work and each authorized debit. Recompute the payout, issuance, account total and final state digest. |

The [block verifier](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/src/pow.rs) derives the next difficulty only after these checks. A clock that is behind can delay admission of a block. Once admitted, the block timestamp drives its issuance calculation.

## 5. Which history counts

A node can hold several valid branches. It follows the tip with the greatest sum of required difficulties from genesis. If two totals are equal, it chooses the lexicographically smaller tip identifier. Once nodes know the same valid alternatives, the comparison gives the same answer regardless of arrival order.

![Figure 2. From a common parent, the lower branch adds twelve units of work and the upper branch adds eight. Only the selected branch contributes to the current balance.](https://rldcoin.com/diagrams/branch-selection.svg)

### Why a shorter branch can win

A shorter branch can carry more work if its blocks were harder to mine. Confirmation is probabilistic. A node may learn of a stronger branch that omits a payment it has already seen.

The [rehearsal](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/spec/V2.md#work-and-timestamp) starts at difficulty 4. Each full minute between block timestamps halves the required difficulty down to a minimum of one. The first gap begins at the network start time. A delayed block adds only its reduced difficulty to total work. The subsidy rule stays the same.

Every eighth block ends a timing window. If that block already received a reduction, its difficulty carries forward. Otherwise the next difficulty doubles for a window shorter than 60 seconds and halves for one longer than 120 seconds. Ten seconds per block is a target.

The [research and testnet profiles](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/spec/OPEN_POW.md#mining-and-fork-choice) start at 64. Every 32 blocks they measure 31 intervals, doubling below 232 seconds or halving above 465 seconds.

### What happens to a displaced payment

The [branch manager](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/src/chain.rs) reverses the losing changes, applies the new ones and rechecks displaced payments. A valid payment may return to the queue. A payment that lost its funding cannot. The queue holds at most 1,024 payments.

## 6. Ownership and signed transfers

A wallet uses ML-DSA-65 by default. A payment carries the public key and a post-quantum signature. A node derives the sender address from that key and verifies the signature against the payment. Only the owner needs the secret key.

The [rehearsal rules](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/spec/SPENDING.md) accept ML-DSA-65 from the first block. From block 3 they also accept SLH-DSA-SHA2-192s. To change keys, the owner signs an ordinary transfer to the new address. Existing balances stay with their original keys until spent.

### The instruction the owner approves

The signed message binds the network, sender, recipient, amount, fee and spend number in that order. Each sender's first spend number is one. Every later payment must use the previous accepted number plus one. Receiving a credit leaves the recipient's spend number unchanged.

A transfer needs a distinct recipient, a positive amount and a fee of at least one atom. A node checks that the sender has enough for both. Payments execute in order, so an earlier credit can fund a later debit in the same block. The miner receives the block payout only after that sequence finishes.

### Keeping custody separate

The [wallet implementation](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/src/wallet.rs) encrypts a fresh seed with XChaCha20-Poly1305. Argon2id derives the encryption key from the password and a random salt. A public address is sufficient to direct mining proceeds. The mining process has no need for the seed or password.

An owner can sign offline and carry the instruction to a connected node. Another spend may already have used that sequence number. A change of branch can also remove the funds. A recipient needs evidence of inclusion on the selected branch before treating the amount as a confirmed balance. A signature alone cannot provide offline cash settlement.

### Recovery responsibilities

Keep the encrypted wallet and its passphrase recoverable independently of the node's chain directory. A public history can reconstruct balances. It cannot recreate a spending secret. The [payment checks](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/src/payment.rs) contain no operator override or administrative password reset.

## 7. Following a quarter of one RLD

The [development trial](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/tools/network_trial.py) creates three disposable wallets and uses reduced mining costs. Alice receives the subsidy for the first block. She signs her first payment to Bob for 0.25 RLD, with a fee of 17 atoms. A third address receives the payout for the second block.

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

A node needs a reachable contact to join a network. A contact can suggest peers. Each node still verifies the history and chooses its own tip.

### Network sessions and spending keys

The [peer transport](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/src/peer/tls.rs) uses TLS 1.3 with hybrid X25519MLKEM768 key exchange and temporary ML-DSA-65 keys. Both endpoints must agree on rld-pow/3. A session key gives a peer no authority to spend from a wallet.

The [relay](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/spec/OPEN_POW.md#negotiated-relay) uses JSON for control messages and binary records for payment and block data. If a peer already has a payment, a sender can identify it with a 32-byte ID and one byte for its position. The recipient reconstructs the full payment before validation.

Suppose several blocks in a single transmission use the same 1,952-byte ML-DSA-65 key. After sending the key in full, the sender can use a [six-byte reference](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/src/peer/wire.rs) in later blocks on that page, plus one count byte per referencing block. The receiving node still checks each original signature.

### Restart, audit and recovery

The [database](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/src/chain/disk.rs) commits block data, branch changes, accounts, pending payments and the selected tip together.

| Condition | How the node responds |
| --- | --- |
| Normal restart | Load the local snapshot. Check its network, tip, account commitment, total balances, pending signatures and last block. This assumes the local store is intact. |
| Full audit | Replay the selected chain and competing branches from genesis. Compare the result with the snapshot. This requires unpruned history. |
| Recovery | Use a readable, complete database or portable backup to reconstruct all retained branches in a new directory. Recompute the selected tip and balances. |
| Pruning enabled | Retain work totals, indexes and reversible changes while discarding old signed block bodies. A deep reorganization remains possible. |

### Choosing what to keep

Pruning saves space but prevents full replay and complete export. Keep an unpruned archive and test a separate backup while other copies still exist.

## 9. Recovery from one surviving archive

Suppose a ship loses contact with every peer. The crew has a complete database from one node. It can rebuild all the history that node recorded, even if some local indexes have been lost.

### How local storage saves space

Every compact block preserves the original signatures. In the [local database](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/spec/ARCHIVE.md#local-public-key-references-rldref01), blocks can share a protected copy of a sender’s ML-DSA public key within a group of 1,024 heights. First spends and SLH-DSA keys stay inline.

For an eligible ML-DSA-65 key, a block can replace 1,952 bytes with a 36-byte reference plus a nine-byte header per referencing block. Savings depend on repetition. A rarely used key may cost extra space. Loss of a shared key can affect several blocks.

### Repair limited damage

The client divides a protected record into groups of logical pages called stripes. With intact framing, digest and parity, it can repair one damaged logical data page per stripe. Reads correct the data in memory. A verified repack writes repairs back to disk. Missing rows, a damaged database catalog or wider corruption can prevent recovery.

### Back up every branch

With the node stopped, the [backup command](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/spec/ARCHIVE.md#portable-file-rldbak01) writes a portable RLDBAK01 file. It stores protected blocks from every branch, with all public keys needed for replay. The recovery command accepts this file or a complete unpruned database. It checks work, signatures and balances in a fresh directory. Compare the resulting tip with a separately saved identifier.

The backup excludes wallet secrets, pending payments and blocks the node never received. Keep the wallet and passphrase recoverable separately.

### Carry one branch to another node

A [branch export](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/src/archive.rs) carries one history as a sequence of JSON records. A recipient can replay it without importing it. The resulting balances describe the tip of that branch. The crew needs new evidence to learn about histories outside the file.

## 10. What the tests establish

We tested [rld 0.3.0](https://github.com/RunlaiDeng/rldcoin/tree/69025260d2642c3a0b899b94735929631b00891d) on a single host using the proposed mining and spending rules. Four local processes took part in the [rehearsal](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/tools/mainnet_trial.py). The final branch held nine blocks and four payments. The tests used temporary keys and test balances.

| Trial | What a passing result means |
| --- | --- |
| Two signing methods | The third block included payments signed with both ML-DSA-65 and SLH-DSA-SHA2-192s. |
| Reversal | A stronger branch replaced block 4. Its displaced payment returned to the queue and appeared once in block 8. |
| Loss of a contact | The initial contact shut down. A new node synchronized through the remaining peers and the network accepted a further block. |
| Balance checks | A separate Python calculation rebuilt all nine state roots from the public records. Each matched its block. |
| Recovery | A single archive and a separate portable backup each reproduced the selected tip and balances. |

### Reproducing the archive check

The rehearsal recovers the archive twice, first from the stopped node and then from its portable backup. Follow the [build instructions](https://github.com/RunlaiDeng/rldcoin/tree/69025260d2642c3a0b899b94735929631b00891d#reproduce), then run this command from the source directory.

```text
python3 -B tools/mainnet_trial.py
```

A separate [storage test](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/tests/archive_storage.rs#L80-L154) changed one bit in a signed block and another in a shared public key, then removed local index entries. Recovery restored both branches and the expected balances. A missing key row can prevent recovery.

### Sources and limits of the evidence

[GitHub Actions run 53134103468](https://github.com/RunlaiDeng/rldcoin/actions/runs/53134103468) passed on Linux, macOS and Windows. Each platform passed 93 default Rust tests, 23 client tests and 12 monitor tests. Security in public operation, sustained throughput and interstellar performance remain unproven. An independent security review and a 30-day public trial are still needed.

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

The [rehearsal commitment](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/spec/V2.md#account-commitment) groups addresses by their first four hexadecimal digits. It includes each address, balance and last spend number, even for an existing account with a zero balance. Two more levels of hashes combine these groups. The final digest also binds the network, account count and total issuance.

A node can update just the groups that changed. A second implementation should compute the same state root from the complete accounts and reproduce the same decisions at branch ties, reversals and invalid inputs. The Python check in section 10 covers the roots in one trial. A fully independent client remains to be tested.

### Checking a branch from an independent application

The [verification interface](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/spec/OPEN_POW.md#independent-applications) accepts a branch, its intended network, an independently obtained tip ID and the local time. A program can call rld::branch::verify without a wallet, database or peer session. For an open-research file the equivalent command is

```text
rld verify-branch --input history.jsonl --expected-tip "$TIP"
```

The report lists the tip, state root, total work and issuance. An optional address adds its balance and spend number. A successful replay checks the entire file. It cannot establish freshness or finality.

## 12. Where payment applications begin

A wallet should show what the owner signed, when a relay received the message and whether the payment appears in the selected history. If a stronger branch displaces the payment, the wallet should show the reversal.

### Rldcoin vs. Bitcoin

The table compares Bitcoin’s base layer with the Rldcoin rehearsal. Both let a full node verify payments independently.

| Focus | Bitcoin | Rldcoin |
| --- | --- | --- |
| Built-in post-quantum signatures | Bitcoin uses ECDSA and [Schnorr](https://bips.dev/340/). [BIP 361](https://bips.dev/361/) proposes a transition to post-quantum signatures. It remains a draft. | The [rehearsal](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/spec/SPENDING.md) accepts ML-DSA-65 from block 1. From block 3 it also accepts SLH-DSA-SHA2-192s. |
| Offline ledger repair | Bitcoin Core can [rebuild the set of unspent outputs](https://github.com/bitcoin/bitcoin/blob/v32.1/src/init.cpp#L544-L545) from readable block files. A damaged block may require another copy. | A single complete [archive](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/spec/ARCHIVE.md) can also repair one damaged logical data page per protected stripe when framing, digest and parity survive. |
| Block-by-block balance checks | A block [header](https://developer.bitcoin.org/reference/block_chain.html#block-headers) commits to transactions. Bitcoin Core can calculate a [digest of unspent outputs](https://bitcoincore.org/en/doc/31.0.0/rpc/blockchain/gettxoutsetinfo/) locally. | Each block records a [state root](https://github.com/RunlaiDeng/rldcoin/blob/69025260d2642c3a0b899b94735929631b00891d/spec/V2.md#account-commitment). A crew can find the first block where its balances, spend numbers or total issuance disagree with that record. |

The lattice-based ML-DSA-65 and hash-based SLH-DSA-SHA2-192s follow [FIPS 204](https://csrc.nist.gov/pubs/fips/204/final) and [FIPS 205](https://csrc.nist.gov/pubs/fips/205/final). Their signatures alone take 3,309 and 16,224 bytes respectively. A Bitcoin Schnorr signature takes 64 bytes. Both networks send binary data. Bitcoin also supports [compact block relay](https://bips.dev/152/). No test here compares their total bandwidth under the same load.

Simplicity is a design principle. RLD uses one transfer format with fewer spending conditions than [Bitcoin Script](https://developer.bitcoin.org/devguide/transactions.html).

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

The node targets one block every ten seconds. A message between stars can take years. During that interval, miners who cannot hear one another may extend competing branches. Each group may see many confirmations before it learns of the other history.

Once nodes see the same valid alternatives, they select the branch with the greatest cumulative work and apply the tie rule in section 5. A payment can disappear from the selected history. More bandwidth lets a relay send more blocks in each contact window. Even at the speed of light, a report from four light-years away is at least four years old when it arrives.

### A test for future communications links

Send the traveler’s payment twice, interrupt a block transfer and reconnect after a stronger branch appears. Check that the wallet records each delivery, counts the payment at most once on the selected branch and corrects its display if that branch changes. The trials in section 10 ran on individual computers. Interstellar operation remains untested.
