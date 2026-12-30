"use client";

import { useId, useState } from "react";
import {
  ArrowRight,
  FileCheck2,
  FileX2,
  Pause,
  Play,
  Radio,
  RotateCcw,
} from "lucide-react";
import { RelayNetworkArt, relayNetworks, type AtlasLayer } from "./relay-atlas";
import styles from "./diagrams.module.css";

const layers: { id: AtlasLayer; label: string }[] = [
  { id: "networks", label: "Local networks" },
  { id: "contacts", label: "Connect the relays" },
  { id: "journey", label: "Follow a message" },
];

export function NodeMeshExplorer() {
  const [layer, setLayer] = useState<AtlasLayer>("contacts");
  const [selected, setSelected] = useState(0);
  const [interrupted, setInterrupted] = useState(false);
  const id = useId(),
    network = relayNetworks[selected];
  function changeLayer(layer: AtlasLayer) {
    setLayer(layer);
    if (layer === "networks") setInterrupted(false);
  }
  return (
    <div className={styles.explorer}>
      <div className={styles.atlas}>
        <div className={styles.atlasHeading}>
          <div>
            <span className={styles.overline}>
              FUTURE RESEARCH / RELAY ATLAS
            </span>
            <h2>
              A route between
              <br />
              distant networks
            </h2>
          </div>
          <span className={styles.conceptTag}>Concept only</span>
        </div>
        <div
          className={styles.layerTabs}
          role="tablist"
          aria-label="Explore the relay network"
        >
          {layers.map((item, i) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`${id}-tab-${i}`}
              aria-controls={`${id}-map`}
              aria-selected={layer === item.id}
              tabIndex={layer === item.id ? 0 : -1}
              onClick={() => changeLayer(item.id)}
              onKeyDown={(e) => {
                const current = layers.findIndex((l) => l.id === layer);
                const next =
                  e.key === "ArrowRight"
                    ? (current + 1) % 3
                    : e.key === "ArrowLeft"
                      ? (current + 2) % 3
                      : e.key === "Home"
                        ? 0
                        : e.key === "End"
                          ? 2
                          : null;
                if (next !== null) {
                  e.preventDefault();
                  changeLayer(layers[next].id);
                  document.getElementById(`${id}-tab-${next}`)?.focus();
                }
              }}
            >
              <span>0{i + 1}</span>
              {item.label}
            </button>
          ))}
        </div>
        <div
          id={`${id}-map`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${layers.findIndex((l) => l.id === layer)}`}
        >
          <RelayNetworkArt
            layer={layer}
            selected={selected}
            interrupted={interrupted}
            onSelect={setSelected}
          />
        </div>
        <div className={styles.atlasLegend} aria-label="Diagram legend">
          <span>
            <i className={styles.fieldKey} />
            Local network
          </span>
          <span>
            <i className={styles.relayKey} />
            Relay node
          </span>
          <span>
            <i className={styles.contactKey} />
            Neighbor contact
          </span>
          <span>
            <i className={styles.evidenceKey} />
            Message in transit
          </span>
        </div>
        <div className={styles.atlasTools}>
          <p aria-live="polite">
            <Radio size={15} aria-hidden="true" />
            {interrupted
              ? "The station is offline. A message would have to wait for another contact."
              : layer === "networks"
                ? "Each community could keep its own ledger while links are down."
                : layer === "journey"
                  ? "A message could arrive at the far end while the payment still awaits verification."
                  : "A station or vessel could pass along a message when the next neighbor comes within reach."}
          </p>
          <button
            type="button"
            className={styles.relayToggle}
            aria-pressed={interrupted}
            onClick={() => {
              setInterrupted(!interrupted);
              if (layer === "networks") setLayer("contacts");
            }}
          >
            {interrupted ? (
              <Play size={14} aria-hidden="true" />
            ) : (
              <Pause size={14} aria-hidden="true" />
            )}
            {interrupted ? "Restore station contact" : "Pause station contact"}
          </button>
        </div>
      </div>
      <div className={styles.inspector}>
        <div
          className={styles.networkPicker}
          role="group"
          aria-label="Choose a local network"
        >
          {relayNetworks.map((n, i) => (
            <button
              key={n.name}
              type="button"
              aria-pressed={selected === i}
              onClick={() => setSelected(i)}
            >
              <span>0{i + 1}</span>
              {n.name}
            </button>
          ))}
        </div>
        <div className={styles.networkDetail} aria-live="polite">
          <div>
            <span className={styles.overline}>{network.role}</span>
            <h3>{network.name}</h3>
          </div>
          <p>{network.text}</p>
          <span className={styles.detailArrow} aria-hidden="true">
            <ArrowRight size={24} strokeWidth={1} />
          </span>
        </div>
      </div>
      <div className={styles.figureNote}>
        <p>
          Each circle represents a local network. The map compresses distance
          and travel time. A signal from Earth takes more than four years to
          reach Proxima Centauri.
        </p>
        <button
          type="button"
          onClick={() => {
            setLayer("contacts");
            setSelected(0);
            setInterrupted(false);
          }}
        >
          <RotateCcw size={13} aria-hidden="true" />
          Reset view
        </button>
      </div>
    </div>
  );
}

const examples = [
  {
    name: "Shorter branch",
    blocks: 34,
    difficulty: 8,
    verdict: "Switch to the imported branch",
    reason:
      "Its last two blocks each add 8 units of work. The imported history wins by 4 units, even though it has one fewer block. The node recalculates balances on that branch.",
  },
  {
    name: "Longer branch",
    blocks: 36,
    difficulty: 2,
    verdict: "Keep the local branch",
    reason:
      "Its last four blocks each add only 2 units of work. The imported history is valid and the node retains it, but the local branch still has 4 more units of work.",
  },
  {
    name: "Different network",
    blocks: 0,
    difficulty: 0,
    verdict: "Reject the archive",
    reason:
      "The network ID in the header differs from the local network ID. The node stops before replaying any blocks. The file cannot transfer a balance between networks.",
  },
];

function Branch({
  title,
  blocks,
  difficulty,
  selected,
}: {
  title: string;
  blocks: number;
  difficulty: number;
  selected: boolean;
}) {
  // Both sample histories use the development network's initial difficulty.
  const work = 32 * 4 + (blocks - 32) * difficulty;
  return (
    <div className={styles.branch} data-selected={selected}>
      <div className={styles.branchLabel}>
        <strong>{title}</strong>
        <span>{blocks ? `Height ${blocks}` : "Network mismatch"}</span>
      </div>
      <div className={styles.branchTrack} aria-hidden="true">
        {Array.from({ length: 36 }, (_, index) => (
          <span
            key={index}
            data-level={index >= blocks ? 0 : index < 32 ? 4 : difficulty}
          />
        ))}
      </div>
      <div className={styles.branchTotal}>
        {blocks ? (
          <>
            <strong>{work}</strong> work units
          </>
        ) : (
          <strong>Rejected</strong>
        )}
      </div>
    </div>
  );
}

export function ArchiveExplorer() {
  const [choice, setChoice] = useState(0);
  const example = examples[choice];
  const ResultIcon = example.blocks ? FileCheck2 : FileX2;
  return (
    <div className={styles.atlas}>
      <div className={styles.atlasHeading}>
        <div>
          <span className={styles.overline}>
            Offline replay / development network
          </span>
          <h2>Which branch would your node choose?</h2>
        </div>
        <span className={styles.conceptTag}>Interactive example</span>
      </div>
      <div
        className={styles.archiveChoices}
        role="group"
        aria-label="Choose an archive to compare"
      >
        {examples.map((item, index) => (
          <button
            type="button"
            key={item.name}
            aria-pressed={choice === index}
            onClick={() => setChoice(index)}
          >
            {item.name}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <div className={styles.branchChart}>
          <Branch
            title="Local history"
            blocks={35}
            difficulty={4}
            selected={choice !== 0}
          />
          <Branch
            title="Imported history"
            blocks={example.blocks}
            difficulty={example.difficulty}
            selected={choice === 0}
          />
        </div>
        <div className={styles.branchDecision}>
          <ResultIcon aria-hidden="true" size={23} strokeWidth={1.4} />
          <div>
            <h3>{example.verdict}</h3>
            <p>{example.reason}</p>
          </div>
        </div>
      </div>
      <p className={styles.atlasCaption}>
        Each square is one block. In this example, each of the first 32 blocks
        adds 4 units of work. Difficulty can change for the next block after
        each 32-block window. A node compares work only after it verifies the
        entire history.
      </p>
    </div>
  );
}
