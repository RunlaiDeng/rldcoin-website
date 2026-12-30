# Rldcoin technical overview

30 December 2026 · Open proof-of-work research network

Anyone can run a node, verify payments or mine to a public address. No mainnet has launched. The balances used in these experiments have no monetary value.

## A ledger anyone can check

The network starts with empty accounts. Each node checks work, payment signatures and the resulting balances. It selects the valid branch with the most cumulative work. An equal total goes to the smaller tip identifier. A later branch can reverse an earlier confirmation.

## When new RLD enters circulation

One slot opens per second. Each block can use one available slot to issue 1 RLD. The limit is 4,096,000,000 RLD. At ten seconds per block it would take about 1,298 years to use them all. Fees go to the block miner and remain available as an incentive after issuance ends.

## A payment from Alice to Bob

Alice signs a transfer of 0.25 RLD with ML-DSA-65. In the [process trial](https://github.com/RunlaiDeng/rldcoin/blob/e9510af1ce155a34cb9f7ba550cf5bd3bd2a76f8/tools/network_trial.py), the miner collects a fee of 17 atoms. After a restart, three nodes agree on all three balances. A competing branch later displaces the payment in the development trial.

## Exchanging history after an outage

The default work test uses Argon2id with 65,536 KiB of memory. Peers use TLS 1.3 with X25519MLKEM768 key exchange. A disconnected node can replay a file from its own network and compare the tip with a separate record. It cannot import funds from another network.

## Evidence and limits

All three x64 jobs in [GitHub Actions run 52808498258](https://github.com/RunlaiDeng/rldcoin/actions/runs/52808498258) passed on Linux, Windows and Intel macOS. The trials used local processes on each host. See the [reviewed source](https://github.com/RunlaiDeng/rldcoin/tree/e9510af1ce155a34cb9f7ba550cf5bd3bd2a76f8) and [white paper](https://rldcoin.com/whitepaper) for the rules, exact balances and limits of the evidence.
