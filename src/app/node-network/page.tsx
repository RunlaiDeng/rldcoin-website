import { Button, Note, PageHero } from "@/components/ui";
import { NodeMeshExplorer } from "@/components/node-mesh-explorer";
import { pageMetadata, sources } from "@/lib/site";

export const metadata = pageMetadata(
  "Nodes & relays",
  "Explore a proposed relay route and see how local V5 nodes authenticate peers, verify histories and distinguish delivery from settlement.",
  "/node-network",
);

export default function NodeNetwork() {
  return (
    <>
      <PageHero
        eyebrow="Nodes & relays"
        title="When the next link is offline"
        description="Local nodes verify ledger history. A relay could store a payment record until its next contact. Pause a connection in this map to explore the proposed route."
      />
      <section className="section node-atlas-section">
        <div className="container">
          <NodeMeshExplorer />
        </div>
      </section>
      <section className="section soft-section">
        <div className="container narrow prose">
          <h2>Inside a V5 research domain</h2>
          <p>
            Each participant starts with the same signed initial record and
            public inventory. A node authenticates its peer using a pinned
            certificate, then verifies the full ledger history in segments.
            Connecting to a neighbor alone gives that neighbor no voting rights.
          </p>
          <h2>Beyond the local ledger</h2>
          <p>
            In the proposed design, a station can store a complete package and
            pass it to a ship that arrives later. The ship can carry it until
            another link becomes available. No single moment requires the entire
            route to be online.
          </p>
          <p>
            A relay can confirm that it has stored a package. Only the
            destination can decide whether to accept it and make the payment
            spendable there. A lost connection can delay that decision
            indefinitely.
          </p>
          <Note title="The map illustrates a proposal">
            No operational route links these communities. The two-domain
            research trials run separately from the native V5 ledger and use
            fixed inputs in a controlled environment.
          </Note>
          <div className="guide-next-links">
            <Button href="/how-it-works#payment-states">
              Explore payment outcomes
            </Button>
            <Button href={sources.trials} secondary>
              Review two-domain trials
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
