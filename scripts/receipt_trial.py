"""Compare two equal payments after one deposit and after 100 deposits.

Use the research client's tools/network_trial.py on PYTHONPATH. The trial
creates disposable wallets and a non-monetary ledger on loopback only.
"""
import argparse
import json
from pathlib import Path
import tempfile
import time

from network_trial import Trial, check


def exercise(t):
    t.cmd += ["--mainnet-candidate", str(int(time.time()) - 60)]
    net = t.run("network")
    check(net["monetary"] is False and net["domain"] == "mainnet-rehearsal-2",
          "expected a non-monetary rehearsal")
    payer, single, many, supplier = [
        t.run("wallet", "--wallet", name, "--password-stdin", password=True)["address"]
        for name in ("payer.key", "single.key", "many.key", "supplier.key")
    ]
    t.run("mine", "--data", "node", "--to", payer, "--blocks", "1")
    t.start("node")

    def pay(wallet, address, amount, nonce):
        t.run("sign", "--wallet", wallet, "--password-stdin", "--to", address,
              "--amount", str(amount), "--fee", "1", "--nonce", str(nonce),
              "--out", "payment.json", password=True)
        t.run("submit", "--peer", t.contacts["node"], "--input", "payment.json")
        (t.root / "payment.json").unlink()

    def confirm(count):
        check(t.status("node")["pending"] == count, "unexpected pending count")
        t.stop("node")
        t.run("mine", "--data", "node", "--to", "ab" * 32, "--blocks", "1")
        t.start("node")
        check(t.status("node")["pending"] == 0, "payments left pending")

    # Fund both accounts before either spends. Keep each batch within one block.
    pay("payer.key", single, 100_000, 1)
    for i in range(1, 101):
        pay("payer.key", many, 1_000, i + 1)
        if i % 25 == 0:
            confirm(26 if i == 25 else 25)
    for address in (single, many):
        info = t.status("node", address)
        check(info["balance"] == "100000" and info["nonce"] == 0, "funding mismatch")
    for key in ("single.key", "many.key"):
        pay(key, supplier, 99_999, 1)
    confirm(2)
    for address in (single, many):
        info = t.status("node", address)
        check(info["balance"] == "0" and info["nonce"] == 1, "spend mismatch")
    tip = t.status("node", supplier)
    t.stop("node")
    t.run("export", "--data", "node", "--out", "ledger.jsonl")
    replay = t.run("verify-branch", "--input", "ledger.jsonl", "--expected-tip",
                   tip["tip"], "--address", supplier)
    check(replay["balance"] == tip["balance"] == "199998", "supplier balance mismatch")
    check(replay["state_root"] == tip["state_root"], "replay mismatch")
    _, *blocks = map(json.loads, (t.root / "ledger.jsonl").read_bytes().splitlines())
    history = [tx for block in blocks for tx in block["transactions"]]
    fields = {"network", "sender", "recipient", "amount", "fee", "nonce",
              "public_key", "signature"}
    sizes = []
    for address, count in ((single, 1), (many, 100)):
        check(sum(tx["recipient"] == address for tx in history) == count, "receipt count")
        outgoing = [tx for tx in history if tx["sender"] == address]
        check(len(outgoing) == 1 and set(outgoing[0]) == fields, "unexpected payment fields")
        tx = outgoing[0]
        check(len(bytes.fromhex(tx["public_key"])) == 1_952
              and len(bytes.fromhex(tx["signature"])) == 3_309, "expected ML-DSA-65")
        check(tx["recipient"] == supplier and tx["amount"] == "99999" and tx["fee"] == "1"
              and tx["nonce"] == 1, "unexpected terms")
        sizes.append(len(json.dumps(tx, separators=(",", ":")).encode()))
    check(sizes == [10_823, 10_823], f"check the published measurements against {sizes}")
    return dict(monetary=False, deposits=[1, 100], outgoing_payments=[1, 1],
                compact_json_bytes=sizes, supplier_balance_atoms=replay["balance"])


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--binary", type=Path, required=True)
    args = parser.parse_args()
    with tempfile.TemporaryDirectory() as folder:
        trial = Trial(args.binary.resolve(), Path(folder), True)
        try:
            print(json.dumps(exercise(trial), indent=2))
        finally:
            for label in list(trial.nodes):
                trial.stop(label)
