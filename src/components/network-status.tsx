import { ArrowUpRight } from "lucide-react";
import { CONTENT_REVIEW_DATE, PROTOCOL_REVISION, sources } from "@/lib/site";

export function NetworkStatusPanel() {
  return (
    <section
      className="live-panel"
      aria-label="Native V5 research configuration"
    >
      <div className="live-panel-top">
        <div>
          <span className="eyebrow plain">
            Native V5 / Ledger configuration
          </span>
          <h2>One local ledger, replayed in full</h2>
        </div>
        <div className="live-badge is-pending">Research only</div>
      </div>
      <div className="live-metrics">
        <div>
          <span>Validators per committee</span>
          <strong>1 or 4</strong>
          <small>One or three votes required</small>
        </div>
        <div>
          <span>Steps per segment</span>
          <strong>16</strong>
          <small>Maximum segment size</small>
        </div>
        <div>
          <span>Signing positions</span>
          <strong>65,536</strong>
          <small>Per committee, including handoff</small>
        </div>
        <div>
          <span>Initial allocation</span>
          <strong>0 RLD</strong>
          <small>Fresh research keys required</small>
        </div>
      </div>
      <div className="live-panel-bottom">
        <p>
          Configuration reviewed {CONTENT_REVIEW_DATE}. This page does not poll
          live nodes.
        </p>
        <a href={sources.native}>
          Revision {PROTOCOL_REVISION.slice(0, 7)}{" "}
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
