import { pageMetadata, sources } from "@/lib/site";
import { Guide, Part } from "../[slug]/reference";
import { BranchComparison, RelayRoute } from "./route-model";

export const metadata = pageMetadata(
  "Nodes and relays",
  "Compare competing histories, see what one surviving archive can recover and explore how a future interstellar message could travel.",
  "/node-network",
);

export default function Nodes() {
  return (
    <Guide
      category="Nodes and relays"
      title="Which history counts?"
      intro="A full node checks every block it receives. When two histories pass those checks, the branch with the most accumulated work wins."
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
          Sessions use TLS 1.3 with X25519MLKEM768 and temporary ML-DSA-65 keys.
          Each node still checks received blocks independently.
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
      <Part id="relay-atlas" title="A message between stars">
        <p>
          Imagine a payment instruction travelling between communities. Select a
          stop to see its role, or interrupt the first link. The route is
          hypothetical and distances are schematic.
        </p>
        <RelayRoute />
        <p>
          Each relay could acknowledge delivery. The destination would still
          need evidence that the source funds can no longer be spent, even after
          a branch change. No interstellar settlement route operates today.
        </p>
        <a href="/#interstellar">Explore the five proposed payment modes</a>
      </Part>
    </Guide>
  );
}
