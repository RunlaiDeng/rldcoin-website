"use client";

import { useState } from "react";
import { ArrowRight, RotateCcw, GitFork } from "lucide-react";
import s from "./voyage.module.css";

const phases = [
  {
    label: "Sign",
    status: ["Signed", "Unseen", "0 years"],
    title: "Pay a repair shop near Proxima",
    detail:
      "On Earth, you sign a payment of 1 RLD to the shop’s address and broadcast it. Your signature authorizes the payment. It has yet to enter a block.",
    action: "Include in a block",
  },
  {
    label: "Record",
    status: ["In a block", "Unseen", "In transit"],
    title: "Earth sees the payment",
    detail:
      "A miner includes your payment in a block. Nodes on Earth verify it and select a history that contains it. A relay sends the block and earlier records toward Proxima.",
    action: "Follow the signal",
  },
  {
    label: "Verify",
    status: ["Recorded", "Verified", "4.24 years"],
    title: "The shop checks the same payment",
    detail:
      "The shop’s node verifies the history it received and finds your payment on the branch it selects. The shop now has a dated view of the ledger. Newer blocks may still be on the way.",
    action: "Send a reply",
  },
  {
    label: "Reply",
    status: ["Reply received", "Replied", "8.48 years"],
    title: "A reply reaches Earth",
    detail:
      "The shop tells you which block it saw. In this example your wallet finds the block in the history it follows today. The reply moves no money. A branch with more work could still replace that block.",
    action: "Start again",
  },
] as const;
// The alternative view illustrates the same branch-selection rule exercised
// by the local fork test. It does not simulate a live network or wallet.
const reversal = {
  title: "The reply describes an older history",
  detail:
    "While the signal travelled, nodes on Earth selected a branch with more work. It leaves out your payment. The shop’s reply proves what it saw, but Earth’s ledger no longer shows the transfer. The shop learns of the change only when newer blocks arrive.",
  status: ["Reversed", "Older view", "8.48 years"],
};
const labels = ["Earth", "Proxima", "Signal time"];
export function Voyage() {
  const [index, setIndex] = useState(0);
  const [fork, setFork] = useState(false);
  const step = phases[index];
  const phase = index === 3 && fork ? reversal : step;
  function selectStage(next: number) {
    setIndex(next);
    setFork(false);
  }
  return (
    <section
      id="voyage"
      aria-label="One RLD payment from Earth to Proxima Centauri"
      className={s.voyage}
    >
      <div className={s.legend}>
        <span>Payment journey · 0{index + 1} / 04</span>
        <span>Light-speed signals · Processing time and fees excluded</span>
      </div>
      <div className={s.map} aria-hidden>
        <svg viewBox="0 0 1000 130" preserveAspectRatio="none" fill="none">
          <path
            d="M 115 89 Q 500 -40 885 89"
            stroke="#e1d0b564"
            strokeDasharray="4 6"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 115 89 Q 500 -40 885 89"
            stroke="#efc592"
            pathLength="100"
            strokeDasharray="100"
            strokeDashoffset={[100, 50, 0, 0][index]}
            className={s.path}
          />
          <path
            d="M 885 89 Q 500 -40 115 89"
            stroke="#98ceff"
            pathLength="100"
            strokeDasharray="100"
            strokeDashoffset={index === 3 ? 0 : 100}
            className={s.path}
          />
        </svg>
        <span className={s.earth} />
        <span className={s.star} />
        <span className={s.signal} data-return={index === 3}>
          <svg viewBox="0 0 42 42" width="32" height="32">
            <path fill="#ffe4b8" d="M4 10 39 21 4 32 13 21Z" />
            <path fill="#8a6647" d="M13 21 39 21 4 32Z" />
          </svg>
        </span>
        <span className={s.left}>Earth</span>
        <span className={s.right}>Proxima Centauri</span>
      </div>
      <div className={s.steps} role="group" aria-label="Payment stage">
        {phases.map((step, n) => (
          <button
            key={step.label}
            type="button"
            aria-pressed={index === n}
            onClick={() => selectStage(n)}
          >
            <span aria-hidden>0{n + 1}</span> {step.label}
          </button>
        ))}
      </div>
      <div className={s.snapshot} aria-live="polite" aria-atomic="true">
        <div>
          <h3>{phase.title}</h3>
          <p>{phase.detail}</p>
        </div>
        <dl>
          <div>
            <dt>Payment</dt>
            <dd>
              1 <small>RLD</small>
            </dd>
          </div>
          {labels.map((label, i) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{phase.status[i]}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className={s.controls}>
        {index === 3 && (
          <button
            className={s.fork}
            type="button"
            aria-pressed={fork}
            onClick={() => setFork((f) => !f)}
          >
            <GitFork aria-hidden size={17} />
            {fork
              ? "Show the original outcome"
              : "What if the payment is reversed?"}
          </button>
        )}
        <button
          className={s.next}
          type="button"
          onClick={() => selectStage((index + 1) % phases.length)}
        >
          {step.action}{" "}
          {index < phases.length - 1 ? (
            <ArrowRight size={17} />
          ) : (
            <RotateCcw size={15} />
          )}
        </button>
      </div>
    </section>
  );
}
