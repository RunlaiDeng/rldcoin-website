"use client";

import { useState, useId } from "react";
import { Check, Copy } from "lucide-react";
import {
  atTarget,
  blockSubsidy,
  openedSlots,
  SUPPLY_CAP,
} from "@/lib/issuance";
import { TRIAL, formatRld } from "@/lib/network";
import { Facts } from "./reference";
import s from "./guide.module.css";

export function Command({ label, text }: { label: string; text: string }) {
  const [state, setState] = useState("Copy");
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("Copied");
    } catch {
      setState("Select and copy manually");
    }
  }
  return (
    <div className={s.command}>
      <div>
        <span>{label}</span>
        <button
          type="button"
          onClick={copy}
          aria-live="polite"
          onBlur={() => setState("Copy")}
        >
          {state === "Copied" ? (
            <Check size={14} aria-hidden />
          ) : (
            <Copy size={14} aria-hidden />
          )}{" "}
          {state}
        </button>
      </div>
      <pre>
        <code>{text}</code>
      </pre>
    </div>
  );
}

export function Choices({
  label,
  names,
  value,
  change,
}: {
  label: string;
  names: readonly string[];
  value: number;
  change: (n: number) => void;
}) {
  const id = useId();
  return (
    <fieldset className={s.choices}>
      <legend>{label}</legend>
      {names.map((name, i) => (
        <label key={name}>
          <input
            type="radio"
            name={id}
            value={name}
            checked={i === value}
            onChange={() => change(i)}
          />
          <span>{name}</span>
        </label>
      ))}
    </fieldset>
  );
}

const milestones = [1, 10, 130, 500, 1300];

export function Issuance() {
  const [years, setYears] = useState(130);
  const opened = openedSlots(years);
  const mined = atTarget(years);
  return (
    <div className={s.demo}>
      <label className={s.slider}>
        Year {years.toLocaleString("en-US")}
        <input
          type="range"
          min={0}
          max={1300}
          value={years}
          onChange={(e) => setYears(e.target.valueAsNumber)}
          aria-label="Years since issuance began"
        />
      </label>
      <div className={s.actions}>
        {milestones.map((year) => (
          <button
            type="button"
            key={year}
            aria-pressed={years === year}
            onClick={() => setYears(year)}
          >
            Year {year}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        {(
          [
            ["Slots opened", opened],
            ["RLD issued", mined],
          ] as const
        ).map(([caption, count]) => (
          <div className={s.scale} key={caption}>
            <div>
              {caption}
              <strong>{count.toLocaleString("en-US")}</strong>
            </div>
            <div aria-hidden>
              <span style={{ width: (count / SUPPLY_CAP) * 100 + "%" }} />
            </div>
          </div>
        ))}
        <p>
          {(opened - mined).toLocaleString("en-US")} slots available for later
          blocks.{" "}
          {mined === SUPPLY_CAP &&
            "The remaining rewards come from fees alone."}
        </p>
      </div>
    </div>
  );
}

const steps = [
  [
    "Sign",
    "Alice signs the transfer with nonce 1. Her key stays on her device. No balance has changed.",
  ],
  [
    "Relay",
    "A peer checks the transfer and shares it. Its receipt confirms delivery to the peer. Bob cannot spend these funds yet.",
  ],
  [
    "Mine",
    "A miner finds a proof of work for a block containing the transfer. Bob’s node still has to check the block.",
  ],
  [
    "Verify",
    "Bob’s node checks the work, replays the block and selects this branch. Bob can now spend 0.25 RLD here. Alice’s next nonce is 2.",
  ],
  [
    "Switch branches",
    "A branch with more work wins. It omits Alice’s first reward, leaving her unable to fund the transfer. Bob loses the credit and the nodes drop the unfunded payment.",
  ],
] as const;

export function Payment() {
  const [step, change] = useState(0);
  return (
    <div className={s.demo}>
      <Choices
        label="Follow the transfer"
        names={steps.map(([name]) => name)}
        value={step}
        change={change}
      />
      <div aria-live="polite" aria-atomic="true">
        <Facts
          items={[
            [
              "Alice",
              step === 3
                ? formatRld(TRIAL.alice) + " RLD"
                : step === 4
                  ? "0 RLD"
                  : "1 RLD",
            ],
            ["Bob", step === 3 ? formatRld(TRIAL.bob) + " RLD" : "0 RLD"],
            ["Selected height", step === 3 ? 2 : step === 4 ? 12 : 1],
          ]}
        />
        <p>{steps[step][1]}</p>
      </div>
    </div>
  );
}

const cases = [
  ["Slots available", 11, 1],
  ["No slot left", 1, 1],
  ["Supply cap reached", SUPPLY_CAP, SUPPLY_CAP],
] as const;

export function Reward() {
  const [index, setIndex] = useState(0);
  const [, slots, issued] = cases[index];
  const subsidy = blockSubsidy(slots, issued);
  return (
    <div className={s.demo}>
      <Choices
        label="Example block with a 17-atom fee"
        names={cases.map(([name]) => name)}
        value={index}
        change={setIndex}
      />
      <div aria-live="polite" aria-atomic="true">
        <Facts
          items={[
            ["Slots opened", slots.toLocaleString("en-US")],
            ["Already issued", issued.toLocaleString("en-US") + " RLD"],
            ["New issuance", subsidy + " RLD"],
            [
              "Miner receives",
              (subsidy ? "1 RLD + " : "") + TRIAL.fee + " atoms",
            ],
          ]}
        />
      </div>
    </div>
  );
}
