"use client";

import { useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import s from "./voyage.module.css";

const phases = [
  {
    label: "Before departure",
    balances: [70, 30, 0, 0],
    title: "A budget of 100 RLD",
    detail:
      "You have already moved 30 RLD aboard your ship. Of the 70 still available on Earth, you plan to send 50 ahead to Proxima Centauri.",
    action: "Reserve 50 RLD",
  },
  {
    label: "In transit",
    balances: [20, 30, 0, 50],
    title: "The 50 RLD is locked",
    detail:
      "Earth has reserved the funds. The ship can still spend its own 30 RLD. A relay can carry the proof, but the 50 remains unavailable until the destination verifies it.",
    action: "Verify at destination",
  },
  {
    label: "Local credit",
    balances: [20, 30, 50, 0],
    title: "The destination credits 50 RLD",
    detail:
      "Assume the destination can verify a final lock and reject repeat deliveries. Its local ledger now credits 50 RLD. Earth has yet to receive the acknowledgement.",
    action: "Return the receipt",
  },
  {
    label: "Receipt returned",
    balances: [20, 30, 50, 0],
    title: "The same 100 RLD, accounted for",
    detail:
      "The receipt tells Earth that the transfer succeeded. It creates no additional credit. Without that receipt, a delay alone would never justify a refund.",
    action: "Start again",
  },
] as const;
const places = ["Earth", "Ship", "Proxima", "In transit"];
export function Voyage() {
  const [index, setIndex] = useState(0);
  const phase = phases[index];
  return (
    <section
      id="voyage"
      aria-label="Illustrative 100 RLD voyage"
      className={s.voyage}
    >
      <div className={s.legend}>
        <span>Voyage simulation</span>
        <span>Illustration only · Fees excluded</span>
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
        </svg>
        <span className={s.earth} />
        <span className={s.star} />
        <span className={s.ship}>
          <svg viewBox="0 0 42 42" width="32" height="32">
            <path fill="#ffe4b8" d="M4 10 39 21 4 32 13 21Z" />
            <path fill="#8a6647" d="M13 21 39 21 4 32Z" />
          </svg>
        </span>
        <span className={s.left}>Earth</span>
        <span className={s.right}>Proxima Centauri</span>
      </div>
      <div className={s.steps} role="group" aria-label="Voyage stage">
        {phases.map((step, n) => (
          <button
            key={step.label}
            type="button"
            aria-pressed={index === n}
            onClick={() => setIndex(n)}
          >
            {step.label}
          </button>
        ))}
      </div>
      <div className={s.snapshot} aria-live="polite" aria-atomic="true">
        <div>
          <h3>{phase.title}</h3>
          <p>{phase.detail}</p>
        </div>
        <dl>
          {places.map((place, i) => (
            <div key={place}>
              <dt>{place}</dt>
              <dd>
                {phase.balances[i]} <small>RLD</small>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <button
        className={s.next}
        type="button"
        onClick={() => setIndex((index + 1) % phases.length)}
      >
        {phase.action}{" "}
        {index < 3 ? <ArrowRight size={17} /> : <RotateCcw size={15} />}
      </button>
    </section>
  );
}
