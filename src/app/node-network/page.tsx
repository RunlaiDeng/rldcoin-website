import { Button, Note, PageHero, TextLink } from "@/components/ui";
import {
  ArchiveExplorer,
  NodeMeshExplorer,
} from "@/components/node-mesh-explorer";
import { pageMetadata, sources } from "@/lib/site";

export const metadata = pageMetadata(
  "Nodes & relays",
  "See how open proof-of-work nodes find peers, verify an offline history and compare branches. Explore a possible future route between distant networks.",
  "/node-network",
);

export default function NodeNetwork() {
  return (
    <>
      <PageHero
        eyebrow="Nodes & relays"
        title="How a node catches up"
        description="A node can ask peers for missing blocks or replay a file carried across a gap in connectivity. Either way, it checks the history itself and selects the valid branch with the most cumulative work."
      >
        <div className="guide-next-links">
          <Button href="#offline-history">Compare two histories</Button>
          <Button href="#relay-atlas" secondary>
            Explore future relays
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
            With the local node stopped, an operator can export its selected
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
        </div>
      </section>
      <section className="section" id="relay-atlas">
        <div className="container">
          <NodeMeshExplorer />
          <Note title="What remains open">
            Today an archive can move history between nodes on the same network.
            A payment between independent ledgers would also need rules to
            prevent the same funds from being spent on both sides. Rldcoin has
            no operational cross-domain payment route.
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
