import { pageMetadata, sources } from "@/lib/site";
import { Guide, Part } from "../[slug]/reference";
import { BranchComparison, RelayRoute } from "./route-model";

export const metadata = pageMetadata(
  "Nodes and relays",
  "Compare branches of one ledger, verify a backup and follow a hypothetical payment from Earth to Proxima Centauri and the reply back to Earth.",
  "/node-network",
);

export default function Nodes() {
  return (
    <Guide
      category="Nodes and relays"
      image="mars"
      title="When nodes disagree"
      intro="Full nodes on the same network can receive blocks at different times. Each node checks the blocks it has and selects the valid branch with the most accumulated work."
      links={[
        ["Compare branches", "#offline-history"],
        ["Recover a ledger", "#full-archive"],
        ["Explore a relay", "#relay-atlas"],
      ]}
    >
      <Part id="offline-history" title="Compare two branches">
        <p>
          In this development example, each branch starts with 32 blocks at four
          work units apiece. Difficulty can change at the next block. Try
          importing another history.
        </p>
        <BranchComparison />
        <p>
          When work totals match, the smaller tip ID wins. Changing branches can
          reverse earlier transfers.{" "}
          <a href={sources.replay}>Read the selection rule</a>.
        </p>
      </Part>
      <Part title="Reach a first peer">
        <p>
          A fresh node without contacts runs alone. Supply a reachable{" "}
          <a href="/developers#run-a-node">seed address</a> on the same network.
          It can learn additional contacts from peers and save them for later.
        </p>
        <p>
          Both peers must agree on <code>rld-pow/3</code>. Sessions use TLS 1.3
          with X25519MLKEM768 and temporary ML-DSA-65 keys. Each node still
          checks received blocks independently.
        </p>
        <h3>What crosses the link?</h3>
        <p>
          Suppose Bob’s node already has Alice’s signed payment. When a block
          arrives, the sender can give Bob its position in the block and its
          32-byte ID. Bob’s node fills in the payment from its own pending pool
          and checks it again. A new node needs the full payment, including the
          signature.
        </p>
        <p>
          The sender transmits new signatures as binary data. If later blocks in
          the same group reuse an ML-DSA public key, a six-byte reference can
          stand in for the key. The next group starts fresh.{" "}
          <a href={`${sources.profile}#negotiated-relay`}>
            Read the relay specification
          </a>
          .
        </p>
      </Part>
      <Part id="full-archive" title="Recover from one copy">
        <p>
          <strong>One branch.</strong> A stopped, unpruned node can export its
          selected history. Obtain the expected tip independently. The{" "}
          <a href="/developers#verify-branch">read-only verifier</a> checks the
          file from genesis without touching a database. A newer history may
          exist elsewhere.
        </p>
        <p>
          A node on the same network can import this file and compare it with
          the branches it already has. In a{" "}
          <a href="/network#network-isolation">local trial</a>, the verifier
          rejected the same file when the operator selected a different network.
        </p>
        <p>
          <strong>Every stored branch.</strong> The{" "}
          <a href="/download">downloadable client</a> can rebuild the ledger
          from one complete, readable database or portable backup. With intact
          framing, digests and parity it can repair one damaged logical data
          page per stripe. A missing record can still prevent recovery.
        </p>
        <p>
          Keep a second copy on another device. Wallet secrets, pending
          transfers and unseen blocks are outside this backup.{" "}
          <a href="/developers#full-recovery">Try an offline recovery</a>.
        </p>
      </Part>
      <Part id="relay-atlas" title="One payment, two journeys">
        <p>
          Imagine a team on Earth paying an observatory near Proxima Centauri.
          The payment record travels out and a confirmation travels back. Choose
          a step or pause the first link to explore this hypothetical route.
        </p>
        <RelayRoute />
        <p>
          A relay can report that a message arrived. Only a node checking the
          ledger can tell whether the payment appears on its selected branch.
          New blocks can still change that answer.
        </p>
        <p>
          Future communications software could carry these messages outside the
          frozen core protocol. Neither leg can outrun light.{" "}
          <a href="/#voyage">Explore the round trip</a> or see{" "}
          <a href="/#interstellar">future payment scenarios</a>.
        </p>
      </Part>
    </Guide>
  );
}
