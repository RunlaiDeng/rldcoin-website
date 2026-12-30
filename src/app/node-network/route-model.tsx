"use client";
import { useState } from "react";
import { Choices } from "../[slug]/experiments";
import { Facts } from "../[slug]/reference";
import s from "../[slug]/guide.module.css";

const scenarios = [
  { name: "Shorter branch", height: 34, level: 8 },
  { name: "Longer branch", height: 36, level: 2 },
  { name: "Different network", height: 0, level: 0 },
];

export function BranchComparison() {
  const [choice, setChoice] = useState(0);
  const { height, level } = scenarios[choice];
  const work = height ? 32 * 4 + (height - 32) * level : 0;
  return (
    <>
      <Choices
        label="Incoming history"
        names={scenarios.map((row) => row.name)}
        value={choice}
        change={setChoice}
      />
      <div aria-live="polite" aria-atomic="true">
        <Facts
          items={[
            ["Local", "35 blocks · 140 work units"],
            [
              "Incoming",
              height
                ? `${height} blocks · ${work} work units`
                : "Network mismatch",
            ],
          ]}
        />
        <p>
          {!height
            ? "Reject the file before replay. A branch from another network cannot assign RLD here."
            : work > 140
              ? "Switch to the shorter branch. Its final two blocks add eight units each, putting it four units ahead."
              : "Keep the local branch. The last four incoming blocks add just two units each, leaving that branch four units behind."}
        </p>
      </div>
    </>
  );
}

const stations = [
  [
    "Earth",
    "The sender would sign a message and identify the destination. The source ledger would need to reserve the funds.",
  ],
  [
    "Station",
    "A deep-space station could keep the message until the next communication window.",
  ],
  [
    "Proxima Centauri",
    "A regional relay could check the copy it received and forward it when a ship is in contact.",
  ],
  [
    "Vessel",
    "A carrier could retain the message during a long voyage and deliver it to another network.",
  ],
  [
    "Andromeda",
    "The recipient’s network would check finality and the transfer ID before crediting the funds exactly once.",
  ],
] as const;

export function RelayRoute() {
  const [stop, select] = useState(1);
  const [paused, setPaused] = useState(false);
  return (
    <>
      <svg
        viewBox="0 0 580 104"
        width="100%"
        aria-hidden="true"
        style={{ display: "block" }}
      >
        <path
          d="M38 70 L164 32 L290 70 L416 32 L542 70"
          fill="none"
          stroke={paused ? "var(--line)" : "var(--gold)"}
          strokeWidth="1.5"
          strokeDasharray={paused ? "5 7" : undefined}
        />
        {stations.map(([name], i) => (
          <g
            key={name}
            transform={`translate(${38 + i * 126} ${i % 2 ? 32 : 70})`}
            fill="var(--bg)"
            stroke={stop === i ? "var(--gold)" : "var(--muted)"}
          >
            {stop === i && <circle r={29} opacity={0.4} fill="none" />}
            <circle r={20} />
            <text
              fill={stop === i ? "var(--gold)" : "var(--ink)"}
              stroke="none"
              fontSize="18"
              y="6"
              textAnchor="middle"
            >
              {i + 1}
            </text>
          </g>
        ))}
      </svg>
      <Choices
        label="Inspect a stop"
        names={stations.map(([name]) => name)}
        value={stop}
        change={select}
      />
      <div aria-live="polite" aria-atomic="true">
        <p>{stations[stop][1]}</p>
        <Facts
          items={[
            ["Station link", paused ? "Offline" : "Available"],
            ["Message", paused ? "Waiting on Earth" : "Ready to forward"],
          ]}
        />
      </div>
      <div className={s.actions}>
        <button type="button" onClick={() => setPaused(!paused)}>
          {paused ? "Restore station contact" : "Pause station contact"}
        </button>
        <button
          type="button"
          onClick={() => {
            select(1);
            setPaused(false);
          }}
        >
          Reset view
        </button>
      </div>
    </>
  );
}
