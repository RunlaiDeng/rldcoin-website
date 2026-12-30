"use client";

import { useId, useState } from "react";
import { atTarget, openedSlots, SUPPLY_CAP } from "@/lib/issuance";
import styles from "./issuance-timeline.module.css";

const milestones = [1, 10, 130, 500, 1300];
const percent = new Intl.NumberFormat("en-US", {
  style: "percent",
  maximumFractionDigits: 2,
});

export function IssuanceTimeline() {
  const [years, setYears] = useState(130);
  const id = useId();
  const slots = openedSlots(years);
  const issued = atTarget(years);

  return (
    <section className={styles.panel} aria-labelledby={id}>
      <div>
        <span className={styles.kicker}>Issuance model</span>
        <h2 id={id}>Open slots and mined RLD</h2>
        <p>
          One slot opens every second. A block uses at most one slot. Choose a
          year to see how much would be mined at one block every ten seconds.
        </p>
        <fieldset className={styles.years}>
          <legend>Years from the start · 365 days per year</legend>
          {milestones.map((year) => (
            <label key={year}>
              <input
                type="radio"
                name={id}
                value={year}
                checked={years === year}
                onChange={() => setYears(year)}
              />
              <span>{year}</span>
            </label>
          ))}
        </fieldset>
      </div>
      <div className={styles.result} aria-live="polite" aria-atomic="true">
        {[
          ["Slots opened", slots],
          ["RLD mined at target pace", issued],
        ].map(([label, value]) => {
          const total = Number(value);
          return (
            <div key={label}>
              <div className={styles.label}>
                {label}
                <span>{percent.format(total / SUPPLY_CAP)}</span>
              </div>
              <strong>{total.toLocaleString("en-US")}</strong>
              <div className={styles.track} aria-hidden="true">
                <div style={{ width: `${(total * 100) / SUPPLY_CAP}%` }} />
              </div>
            </div>
          );
        })}
        <p>
          {issued === SUPPLY_CAP
            ? "All rewards have been claimed in this model. Later blocks can still collect fees."
            : `${(slots - issued).toLocaleString("en-US")} slots remain open for future blocks.`}{" "}
          Actual block times vary.
        </p>
      </div>
    </section>
  );
}
