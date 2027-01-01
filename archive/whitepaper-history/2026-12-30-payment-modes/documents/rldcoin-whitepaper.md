# Rldcoin: A Peer-to-Peer Currency for Interstellar Payments

Runlai Deng

dengrunlai@gmail.com · rldcoin.com

30 December 2026

**Abstract.** Rldcoin keeps its base protocol small so anyone can build payment systems on RLD. The long-term goal is to let people on distant worlds pay one another directly. The base defines how to issue, transfer and verify RLD. Independent applications could add local spending, interstellar transfers, preauthorization, AI agents and travel funds.

Anyone can mine. Each full node independently checks the lifetime limit of 4,096,000,000 RLD. We trace a payment of 0.25 RLD and show how a competing history can reverse it.

One complete archive can preserve a history for independent verification. Transferring value across independent networks requires additional evidence. Sections 13 and 14 follow a traveler’s 100 RLD from Earth to a ship and a distant settlement. They describe how future applications could handle delays, duplicate messages and missing receipts.

**Research status.** The client supports transfers within a single research network. Digital cash and interstellar settlement remain long-term goals. No mainnet has launched. Test balances have no monetary value.

## Eight design goals

A payment system intended to outlive its original developers must let a new community verify old balances and write its own software. The following [design goals](https://rldcoin.com/#goals) guide that work. Section 10 describes what the current tests establish.

| Design goal | What success would look like |
| --- | --- |
| Radical simplicity | A new team can implement the rules from a public specification and reproduce the same decisions on valid and invalid blocks. |
| Maximum decentralization | Anyone can mine, run a node and verify transfers without approval from a central authority. |
| Minimal node costs | People can run a full node on ordinary hardware. Operators can measure storage, bandwidth, memory and processing time as the ledger grows. |
| Maximum data resilience | One complete, readable archive lets a new node reconstruct every stored branch and its balances offline. |
| A stable economic model | Issuance remains predictable over the long term. Fees give miners an incentive to continue after the last subsidy. |
| Post-quantum security | Spending uses post-quantum signatures. Future operators can adopt new cryptographic algorithms while retaining the ability to verify earlier records. |
| Independence from the founders | If the founders leave, participants can keep producing and checking blocks, recover the ledger and maintain compatible software themselves. |
| Freedom to build | Anyone can create new payment systems on RLD and independently verify the history those systems use. |

### A trade-off every operator faces

Keeping every block makes recovery possible. Discarding old block bodies reduces local storage. An operator can choose a smaller working node while another preserves a complete archive. A community that keeps only pruned copies loses the ability to replay its entire history from those copies.

### What distance changes

Two communities can follow the same rules and still see different histories for years. A payment application must tell its users which evidence it has received, what it can verify locally and which decisions must wait for a reply.

## 1. Who can issue RLD?

The base protocol acts as a digital mine and mint. Mining is the work of proposing a block. Issuance is the amount of new RLD that the rules allow in an accepted block. A miner can do valid work and earn only fees when no issuance slot is available.

### The mine is open

Anyone can propose a block by doing the required computation. A miner selects transfers, names a public reward address and searches for a proof of work. There is no registration, stake or starting balance requirement. The miner’s spending key can remain on a separate machine.

### The mint is a rule

Each node calculates the number of issuance slots opened by the block timestamp and subtracts the number already used on the parent branch. If any slot remains, the subsidy is one RLD. If none remains, the subsidy is zero. The node verifies the resulting balances even when a miner has supplied valid work.

Suppose eleven slots have opened and one has been used. The next valid block must issue exactly one RLD. Nine slots remain unused. A miner cannot claim them all in that block. No founder, operator or software publisher holds an exception to the rule.

### The ledger records who can spend

A signed transfer changes account balances. Its fee moves to the miner. Only the subsidy increases the sum of balances on that branch. This gives a reader a direct test of the history, expressed here in atomic units.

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

The reviewed source also offers the open-testnet-1 profile with the --testnet option. Its [genesis ID](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/spec/OPEN_POW.md#public-profiles-and-upgrade-procedure) differs from open-research. Balances do not migrate between the two. Software for the same network must agree on every state transition, including which inputs to reject.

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

A separate application can check a branch with the [read-only verifier](https://github.com/RunlaiDeng/rldcoin/blob/53ff90af889679ea5487ca0a2b9e775bc4eff420/src/branch.rs) without importing it. A verified branch grants no right to issue, unlock or refund funds on another network.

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

The [downloadable ZIPs](https://rldcoin.com/download) come from the earlier [source e9510af1](https://github.com/RunlaiDeng/rldcoin/tree/e9510af1ce155a34cb9f7ba550cf5bd3bd2a76f8) and [run 52808498258](https://github.com/RunlaiDeng/rldcoin/actions/runs/52808498258). They support the transfer example in section 7. Use the newer source for compact storage, all-branch recovery and the separate testnet profile.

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

Keeping the base small lets an operator verify RLD without running a shop, routing messages between stars or trusting an AI agent. Developers can use the read-only verifier today. They can change their own applications independently. Changes to the rules that nodes use to accept a block require agreement among operators.

### What separate programs would need to establish

| Question | Responsibility of a future application |
| --- | --- |
| Can a shop release goods? | Match an invoice to the correct network, address and amount. Distinguish a pending transfer from inclusion on a branch. Decide how to handle a later reversal. |
| Can digital cash circulate offline? | Explain how a receiver can detect conflicting claims and who bears a loss. Two isolated devices cannot establish a unique spend from signatures alone. |
| What may an AI agent spend? | Limit the funds and actions it controls. Define how the owner reviews spending and how a change of authority reaches a disconnected agent. |
| Can another planet credit RLD? | Establish that the source funds are no longer spendable, verify the decision remotely and prevent duplicate credits or refunds despite delays and reorganizations. |

### A ship carries a copy of the ledger

A ship leaves Earth with a verified record of Alice’s 1 RLD balance. Alice signs a payment to Bob aboard the ship. Back on Earth, another payment from the same balance may already be confirmed. Bob can verify the signature and replay the history aboard the ship. He cannot see what happened on Earth after departure.

One future design could reserve the funds on Earth before departure. Bob would need evidence that the reservation is final and can be redeemed only once. A lost receipt could leave Earth uncertain whether Bob received the funds. A refund based only on silence could let both parties spend the same RLD. Enforcing a safe reservation and refund rule may require a protocol upgrade adopted by node operators.

### Current priorities

The [implementation status](https://rldcoin.com/documents/rldcoin-implementation-status.md) tracks public observation, independent review and recovery at scale. No mainnet has launched. No application can convert research balances into monetary RLD.

## 13. Five payment modes

Imagine a traveler with 100 RLD, a ship bound for Proxima Centauri and a supplier waiting at the destination. The traveler needs to know where each unit can be spent, who may authorize a purchase and which payments still depend on a message in flight. These are proposed applications for future networks.

| Payment mode | What a future wallet could offer |
| --- | --- |
| Local payments | Pay an onboard repair shop from a balance already assigned to the ship. Once the local network confirms the payment, the shop could buy parts without waiting for Earth. |
| Direct interstellar transfers | Choose a distant recipient and send funds. Show the source reservation, delivery progress and destination credit separately. A new instruction must reach the destination before it can act. |
| Preauthorized payments | Place funds, a payee, an amount and a delivery condition at the destination in advance. A local inspection could release payment without another round trip to Earth. |
| AI agent payments | Allow an agent to compare suppliers and book a room. An independent signer would enforce the budget and merchant restrictions. The model would have no access to spending keys. |
| Travel funds | Divide one existing balance among home, the vessel and the destination. Show each allocation, funds in transit, fees and the most recent confirmation from each network. |

### One voyage, one balance

Suppose 20 RLD stays on Earth, 30 has already reached the ship and 50 is reserved for the destination. Ignoring fees, the traveler can spend 20 on Earth and 30 aboard. The remaining 50 is in transit. After the destination accepts it, the traveler has 20, 30 and 50 in the three places, still 100 in total.

If a lodging agent can spend up to 8 of the destination’s 50 RLD, that authority creates no additional money. A 6 RLD booking leaves 44 at the destination and a remaining allowance of 2. Retrying the same booking must return its earlier result without a second debit.

### Local decisions during silence

A preauthorized supplier can act locally only when the funds and rules are already present. A last-minute change from Earth must travel to the supplier. Until a receipt returns, Earth may have to show the outcome as unknown.

## 14. Interstellar payment technology

The present node can replay an exported branch from the same network, check its history against an expected tip and recover stored records. The following technologies would extend that foundation. None of them currently moves an RLD balance between independent networks.

| Proposed technology | What the system would need to verify |
| --- | --- |
| Local settlement | Each community would run a ledger for its own allocated funds. Local confirmation would require a functioning local network even when distant links are down. |
| Source locks and finality | Reserve a specific amount for one destination and recipient. The destination needs evidence that the source can no longer spend it, including after a change of branch. The present proof-of-work rule alone cannot guarantee this. |
| Delay-tolerant networking | Stations and ships could store signed messages, forward them during contact windows and resume interrupted deliveries. Receivers would check integrity and identify missing parts. |
| Duplicate prevention | Bind each transfer ID to its source, destination, amount and payee. Record the accepted ID and credit together so repeated delivery or a restart cannot create a second credit. |
| Conditional authorization | Store a funded spending limit, permitted actions and evidence of fulfillment locally. Enforce the remaining budget across retries, restarts and changes of agent. |
| Receipts and reconciliation | Distinguish a relay receipt from a ledger credit. A refund needs verifiable evidence that redemption is no longer possible. Silence leaves the transfer unresolved. |

### What must change in the protocol

Wallets, route planning and agent decisions can evolve independently. If a reservation or refund changes which balances a node may spend, all participating ledgers must enforce compatible rules. The finality and cancellation rules remain open research questions.

### A test before deployment

Disconnect Earth after reserving the traveler’s 50 RLD. Deliver the same message twice, restart the destination and withhold its receipt. Try a conflicting source history. A viable design must preserve the 100 RLD total, credit the destination at most once and keep disputed funds unavailable until the conflict is resolved.
