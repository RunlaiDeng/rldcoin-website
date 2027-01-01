import {
  CLIENT_REVISION,
  NETWORK_ID,
  REPOSITORY,
  sources,
  WEBSITE_REPOSITORY,
} from "@/lib/site";
import { TRIAL } from "@/lib/network";
import { Guide, Part } from "./reference";
import { Command } from "./experiments";

export function OperatorGuide() {
  return (
    <Guide
      category="Operator guide"
      title="Run a research node"
      intro="Connect two local nodes, mine one research RLD and send part of it to a second wallet. You can stop after connecting the nodes if you only want to verify blocks."
      links={[
        ["Build", "#install"],
        ["Connect", "#run-a-node"],
        ["Mine", "#mining"],
        ["Transfer", "#payments"],
        ["Recover", "#recovery"],
        ["Tests", "#participate"],
        [
          "中文手册",
          `${REPOSITORY}/blob/${CLIENT_REVISION}/docs/OPERATIONS.zh-CN.md`,
        ],
      ]}
    >
      <Part id="install" title="Choose one build">
        <p>
          Use Bash with Python 3 on macOS or Linux. Download{" "}
          <a href="/download">build {CLIENT_REVISION.slice(0, 8)}</a> or compile
          that revision. Both support read-only verification and recovery of
          every stored branch. Keep the same build throughout the exercise.
          After extracting the ZIP, run <code>chmod +x rld</code>.
        </p>
        <details>
          <summary>Build from source</summary>
          <p>Install Git, Rust 1.98.0, CMake and a native C/C++ toolchain.</p>
          <Command
            label="Bash"
            text={`git clone ${REPOSITORY}.git
cd rldcoin
git checkout --detach ${CLIENT_REVISION}
cargo build --locked --release --bin rld
cd target/release`}
          />
        </details>
        <p>
          Open two terminals in the folder containing the binary. Run{" "}
          <code>./rld network</code>. Expect <code>open-research</code>,{" "}
          <code>rld-pow/3</code> in the <code>alpn</code> field, both{" "}
          <code>development</code> and <code>monetary</code> false, and this
          network ID.
        </p>
        <Command label="Expected ID" text={NETWORK_ID} />
        <p>
          In both terminals choose the same unused directory. Keep both shells
          open. Leave pruning off to preserve the entire history.
        </p>
        <Command label="Both terminals" text={'LAB="$HOME/rld-lab"'} />
      </Part>
      <Part id="run-a-node" title="Connect two nodes">
        <p>
          Start A. Wait until it reports <code>listening</code>, then give B the
          address of A. Both listeners stay on your computer.
        </p>
        <Command
          label="Terminal A"
          text={'./rld node --data "$LAB/a" --listen 127.0.0.1:9736'}
        />
        <Command
          label="Terminal B"
          text={
            './rld node --data "$LAB/b" --listen 127.0.0.1:9737 --seed 127.0.0.1:9736'
          }
        />
        <p>
          Once B connects, stop A with Ctrl+C. Keep B running. A fresh ledger on
          B should show height 0.
        </p>
        <Command label="Terminal A" text="./rld status --peer 127.0.0.1:9737" />
        <p>
          To join an existing network, obtain reachable contacts independently
          and repeat <code>--seed host:port</code> for each. A new node without
          contacts works in isolation.
        </p>
      </Part>
      <Part id="mining" title="Mine the first block">
        <p>
          Create three encrypted test wallets. Choose a password for each and
          back up the files separately from the ledger. Check that the three
          public addresses differ and each contains 64 characters.
        </p>
        <Command
          label="A · Create wallets"
          text={`rld_new_lab_address() {
  ./rld wallet --wallet "$1" |
    python3 -c 'import sys,json; print(json.load(sys.stdin)["address"])'
}
ALICE=$(rld_new_lab_address "$LAB/alice.wallet")
BOB=$(rld_new_lab_address "$LAB/bob.wallet")
MINER=$(rld_new_lab_address "$LAB/miner.wallet")
printf '%s\\n' "$ALICE" "$BOB" "$MINER"`}
        />
        <p>
          Restart A with Alice’s public payout address. After one local win the
          miner stops but A continues to serve the block.
        </p>
        <Command
          label="A · Mine"
          text={
            './rld node --data "$LAB/a" --listen 127.0.0.1:9736 --seed 127.0.0.1:9737 --mine-to "$ALICE" --blocks 1'
          }
        />
        <p>
          Wait for <code>mined</code> at height 1 and give B time to sync. Stop
          A with Ctrl+C, then query B. Expect Alice to hold 10²⁴ atoms. If B
          missed the block, restart A without the mining flags, let it sync and
          stop A again.
        </p>
        <Command
          label="A · Query B"
          text={'./rld status --peer 127.0.0.1:9737 --address "$ALICE"'}
        />
      </Part>
      <Part id="payments" title="Send 0.25 RLD">
        <p>
          Alice’s previous nonce and B’s pending count must both be zero. Sign
          her first transfer, then check the recipient, amount and fee before
          submitting. Amounts are in atoms.
        </p>
        <Command
          label="A · Sign"
          text={`./rld sign --wallet "$LAB/alice.wallet" --to "$BOB" --amount ${TRIAL.amount} --fee ${TRIAL.fee} --nonce 1 --out "$LAB/tx.json"`}
        />
        <Command
          label="A · Relay"
          text={`./rld submit --peer 127.0.0.1:9737 --input "$LAB/tx.json"
./rld status --peer 127.0.0.1:9737 --address "$BOB"`}
        />
        <p>
          Expect one pending transfer. <strong>Stop B with Ctrl+C.</strong> With
          both nodes stopped, mine block two on B’s stored ledger. The new miner
          receives the fee and 1 RLD.
        </p>
        <Command
          label="A · Include and check"
          text={`./rld mine --data "$LAB/b" --to "$MINER" --blocks 1
./rld audit --data "$LAB/b" --address "$BOB"`}
        />
        <p>
          Bob should hold <code>{TRIAL.amount.toString()}</code> atoms and the
          pending pool should be empty. Compare the{" "}
          <a href="/network#payments">trial balances</a>.
        </p>
      </Part>
      <Part id="recovery" title="Replay one branch">
        <p>
          Keep both nodes stopped. Record B’s last block ID, called the tip. For
          a remote check, obtain this ID independently of the file. Keep the
          sender and receiver on the same network.
        </p>
        <Command
          label="A · Record and export"
          text={`TIP=$(./rld audit --data "$LAB/b" |
  python3 -c 'import sys,json; print(json.load(sys.stdin)["tip"])')
./rld export --data "$LAB/b" --out "$LAB/branch.jsonl"`}
        />
        <Command
          label="A · Import into a fresh directory"
          text={`./rld import --data "$LAB/receiver" --input "$LAB/branch.jsonl" --expected-tip "$TIP"
./rld audit --data "$LAB/receiver" --address "$BOB"`}
        />
        <p>
          Compare the tip, state root and Bob’s balance with B. An existing
          receiver can retain a different branch if it has more work.
        </p>
        <h3 id="verify-branch">Read-only check</h3>
        <p>
          Verify the file without importing it or contacting a peer. The{" "}
          <a href={sources.verifier}>verifier</a> reports on this branch alone.
        </p>
        <Command
          label="Terminal A"
          text={
            './rld verify-branch --input "$LAB/branch.jsonl" --expected-tip "$TIP" --address "$BOB"'
          }
        />
        <h3 id="network-check">Check network isolation</h3>
        <p>
          Run the read-only check again with the separate testnet profile.
          Expect the command to exit with <code>archive network mismatch</code>.
          The file still belongs to the original research network.
        </p>
        <Command
          label="Terminal A · Expect rejection"
          text={
            './rld --testnet verify-branch --input "$LAB/branch.jsonl" --expected-tip "$TIP"'
          }
        />
        <a href="/network#network-isolation">See the rehearsal result</a>
      </Part>
      <Part id="full-recovery" title="Recover every branch">
        <p>
          The client can save all branches in an unpruned store. Choose a new
          path that does not yet exist on a filesystem with hard links. Allow
          space for another database and a backup.
        </p>
        <Command
          label="Terminal A"
          text={`./rld backup --data "$LAB/b" --out "$LAB/history.rlda"
./rld recover --source "$LAB/history.rlda" --data "$LAB/restored" --expected-tip "$TIP"
./rld audit --data "$LAB/restored" --address "$BOB"`}
        />
        <p>
          Compare the state root and balances again. Store a separate copy on
          another device. Wallet keys and pending transfers need their own
          backups. See <a href={sources.archiveSpec}>recovery limits</a>.
        </p>
      </Part>
      <Part id="participate" title="Reproduce the trials">
        <p>
          Run these commands from the source checkout root. The local
          development tests use lower mining costs. Add <code>--full-cost</code>{" "}
          to the network trial for the default research work parameters.
        </p>
        <Command
          label="Bash · Source root"
          text={`cargo build --locked --release --bin rld
cargo test --locked --release --all-targets
python3 -B -m unittest discover -s clients
python3 -B tools/base_trial.py
python3 -B tools/network_trial.py`}
        />
        <details>
          <summary>Test the proposed rules with four local nodes</summary>
          <p>
            The exercise creates a temporary ledger, wallets and loopback peers.
            It checks a change of signing algorithm, a competing branch and two
            independent recoveries. The second command tests how many mixed
            signatures fit in one block. Both use test funds.
          </p>
          <Command
            label="Bash · Source root"
            text={`python3 -B tools/mainnet_trial.py
cargo run --locked --release --example slh_capacity`}
          />
          <p>
            The{" "}
            <a
              href={`${REPOSITORY}/blob/${CLIENT_REVISION}/docs/RELEASE.zh-CN.md`}
            >
              release guide
            </a>{" "}
            explains how to verify a proposed genesis independently. No official
            start time has been set.
          </p>
        </details>
        <details>
          <summary>Reproduce the additional local trials</summary>
          <p>
            The first two trials use temporary directories, local addresses and
            full-cost mining. The other two use synthetic account data and
            assumed block intervals. They require no public peers.
          </p>
          <Command
            label="Bash · Source root"
            text={`python3 -B tools/autonomy_trial.py
python3 -B tools/rotation_trial.py
cargo run --locked --release --example accounts_trial -- 1000000
cargo run --locked --release --example economy`}
          />
        </details>
        <details>
          <summary>Test a node built without a wallet</summary>
          <Command
            label="Bash · Source root"
            text={`cargo build --release --locked --no-default-features --features node --bin rld --target-dir target/node
python3 -B tools/base_trial.py --node target/node/release/rld`}
          />
        </details>
        <p>
          Report <a href={`${REPOSITORY}/issues`}>protocol issues</a> or{" "}
          <a href={`${WEBSITE_REPOSITORY}/issues`}>website issues</a> with the
          revision and steps to reproduce. Keep credentials, wallet files and
          private data out of reports.
        </p>
      </Part>
    </Guide>
  );
}
