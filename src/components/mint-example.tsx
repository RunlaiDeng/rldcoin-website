"use client";

import { type ReactNode, useId, useState } from "react";
import { blockSubsidy, SUPPLY_CAP } from "@/lib/issuance";
import { TRIAL } from "@/lib/network";
import styles from "./mint-example.module.css";

const examples = [
  {
    name: "Slots available",
    open: 11,
    issued: 1,
    explanation:
      "Ten slots are unused. This block must use one. The other nine stay open for later blocks.",
  },
  {
    name: "No slot left",
    open: 1,
    issued: 1,
    explanation:
      "A previous block used the only open slot. A second block at the same timestamp receives fees alone.",
  },
  {
    name: "Supply cap reached",
    open: SUPPLY_CAP,
    issued: SUPPLY_CAP,
    explanation:
      "Every slot has been used. Miners can still collect fees, but no later block can issue RLD.",
  },
] as const;

export function MintExample({ children }: { children: ReactNode }) {
  const group = useId();
  const [selection, choose] = useState(0);
  const { open, issued, explanation } = examples[selection];
  const subsidy = blockSubsidy(open, issued);
  const fee = TRIAL.fee.toString() + " atoms";

  return (
    <div className={styles.example}>
      <div>
        <fieldset>
          <legend>Choose an example block</legend>
          {examples.map(({ name }, i) => (
            <label key={name}>
              <input
                type="radio"
                name={group}
                checked={i === selection}
                onChange={() => choose(i)}
              />
              <span>{name}</span>
            </label>
          ))}
        </fieldset>
        <p>
          The sender pays a fee of {fee} from an existing balance. An atom is
          the smallest unit of RLD. Only the block subsidy creates new RLD.
        </p>
        {children}
      </div>
      <div className={styles.output} aria-live="polite" aria-atomic="true">
        <dl>
          <div>
            <dt>Slots opened to date</dt>
            <dd>{open.toLocaleString("en-US")}</dd>
          </div>
          <div>
            <dt>Already issued</dt>
            <dd>{issued.toLocaleString("en-US")} RLD</dd>
          </div>
          <div>
            <dt>New issuance</dt>
            <dd>{subsidy} RLD</dd>
          </div>
          <div>
            <dt>Miner receives</dt>
            <dd>
              {subsidy ? "1 RLD + " : ""}
              {fee}
            </dd>
          </div>
        </dl>
        <p>{explanation}</p>
      </div>
    </div>
  );
}
