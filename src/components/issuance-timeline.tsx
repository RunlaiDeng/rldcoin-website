"use client";

import { useId, useState } from "react";
import { openedSlots, SUPPLY_CAP } from "@/lib/issuance";
import styles from "./issuance-timeline.module.css";

const milestones = [1, 10, 40, 100, 130];
const percent = new Intl.NumberFormat("en-US", {
  style: "percent",
  maximumFractionDigits: 2,
});

export function IssuanceTimeline() {
  const [years, setYears] = useState(1);
  const id = useId();
  const slots = openedSlots(years);
  return (
    <section className={styles.panel} aria-labelledby={id}>
      <div>
        <span className={styles.kicker}>V5 research model</span>
        <h2 id={id}>When do slots open?</h2>
        <p>
          One slot opens every second across the entire network. Each certified
          Mint uses one open slot to issue 1 RLD.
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
      <div className={styles.result}>
        <output aria-atomic="true">
          Slots opened in {years} {years === 1 ? "year" : "years"}{" "}
          <strong>{slots.toLocaleString("en-US")}</strong>{" "}
          {percent.format(slots / SUPPLY_CAP)} of the lifetime budget
        </output>
        <div className={styles.track} aria-hidden="true">
          <div style={{ width: `${(slots * 100) / SUPPLY_CAP}%` }} />
        </div>
        <p>
          Actual issuance can be lower. Unused slots stay open without adding
          RLD to circulation.
        </p>
      </div>
    </section>
  );
}
