import { ArrowUpRight } from "lucide-react";
import { CI_RESULTS } from "@/lib/network";
import {
  CLIENT_REVISION,
  CONTENT_REVIEW_DATE,
  REPOSITORY,
  RUN_ID,
  sources,
} from "@/lib/site";

export function NetworkStatusPanel() {
  const { platforms, rustTests, clientTests } = CI_RESULTS;
  return (
    <section
      className="live-panel"
      aria-label="Recorded build and test results"
    >
      <div className="live-panel-top">
        <div>
          <span className="eyebrow plain">Downloadable build / x64</span>
          <h2>Linux, Windows and macOS passed</h2>
        </div>
        <div className="live-badge is-pending">Research only</div>
      </div>
      <div className="live-metrics">
        <div>
          <span>Platform builds</span>
          <strong>
            {platforms.length} / {platforms.length}
          </strong>
          <small>All three on x64</small>
        </div>
        <div>
          <span>Rust tests</span>
          <strong>{rustTests}</strong>
          <small>Passed on each platform</small>
        </div>
        <div>
          <span>Client tests</span>
          <strong>{clientTests}</strong>
          <small>Passed on each platform</small>
        </div>
        <div>
          <span>Network trial</span>
          <strong>
            {platforms.length} / {platforms.length}
          </strong>
          <small>Local processes on each runner</small>
        </div>
      </div>
      <div className="live-panel-bottom">
        <p>
          Reviewed {CONTENT_REVIEW_DATE}. This page does not poll live nodes.
        </p>
        <div>
          <a href={`${REPOSITORY}/commit/${CLIENT_REVISION}`}>
            {CLIENT_REVISION.slice(0, 8)}{" "}
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <a href={sources.evidence}>
            Run {RUN_ID} <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
