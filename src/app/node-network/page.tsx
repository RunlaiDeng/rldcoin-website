import { Button, Note, PageHero, TextLink } from "@/components/ui";
import {
  ArchiveExplorer,
  NodeMeshExplorer,
} from "@/components/node-mesh-explorer";
import { pageMetadata, sources } from "@/lib/site";

export const metadata = pageMetadata(
  "Nodes & relays",
  "Compare proof-of-work branches, learn what one complete archive can restore and see why relaying a history cannot move RLD between networks.",
  "/node-network",
);

export default function NodeNetwork() {
  return (
    <>
      <PageHero
        eyebrow="Nodes & relays"
        title="How nodes verify a history"
        description="A node can ask peers for missing blocks or replay a file offline. It checks the work, issuance and transfers in each block, then selects the valid branch with the most cumulative work."
      >
        <div className="guide-next-links">
          <Button href="#offline-history">Compare two histories</Button>
          <Button href="#full-archive" secondary>
            Recover from one archive
          </Button>
        </div>
      </PageHero>
      <section className="section node-atlas-section" id="offline-history">
        <div className="container">
          <ArchiveExplorer />
        </div>
      </section>
      <section className="section soft-section">
        <div className="container narrow prose">
          <h2>Finding a first peer</h2>
          <p>
            Anyone can start a full node. A fresh node runs in isolation until
            it reaches a peer or another peer connects to it. To join an
            existing network, give the node a reachable seed address. It can
            discover more peers through that contact and save addresses for a
            restart.
          </p>
          <p>
            Both peers prove possession of temporary ML-DSA-65 keys over TLS
            1.3. They compare blocks and pending payments in small batches. Each
            node checks the proof of work and signatures itself. Mining is
            optional.
          </p>
          <TextLink href={sources.peer}>Read the peer implementation</TextLink>
          <h2>Carrying history offline</h2>
          <p>
            With an unpruned node stopped, an operator can export its selected
            branch. The <code>rld-open-pow-branch-v1</code> archive starts with
            the format, network ID, height and tip ID. Each following line holds
            one block, beginning at height 1.
          </p>
          <p>
            The receiver gets the expected tip ID separately and checks it
            against the file. The software then replays the entire branch from
            genesis. A valid archive can add a competing history without
            changing the selected branch.
          </p>
          <TextLink href={sources.archive}>
            Inspect archive verification
          </TextLink>
          <h2 id="full-archive">Recovery from a single archive</h2>
          <p>
            The newer <a href={sources.build}>source build</a> can back up every
            branch that an unpruned node has stored. Even with no peers left, a
            new node can replay all stored blocks from that database or its
            portable backup. It checks the work, recalculates balances and
            selects the winning branch again. This feature is separate from the
            single-branch export in the downloadable client.
          </p>
          <p>
            Compact storage preserves the original transaction signatures. With
            intact headers, checksums and parity, the client can repair one
            damaged logical page per stripe of data. Missing records or more
            extensive damage can prevent recovery. Keep a separate backup on
            another device.
          </p>
          <p>
            An archive cannot supply blocks it never received or prove it was up
            to date when it lost contact. Wallet secrets and pending transfers
            are outside the backup.
          </p>
          <TextLink href="/developers#full-recovery">
            Practice offline recovery
          </TextLink>
        </div>
      </section>
      <section className="section" id="relay-atlas">
        <div className="container">
          <NodeMeshExplorer />
          <Note title="Future application research">
            A relay could carry a message between distant communities. Rldcoin
            currently accepts histories only from the same network. A separate
            interstellar payment system would need verifiable rules preventing
            the same funds from being spent on both ledgers, even after a branch
            changes. No such route is operating today.
          </Note>
          <div className="guide-next-links">
            <Button href="/how-it-works#payment-states">
              Follow a local payment
            </Button>
            <Button href="/developers" secondary>
              Run a research node
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
