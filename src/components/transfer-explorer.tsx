"use client";

import { useId, useState } from "react";
import {
  Fingerprint,
  GitFork,
  Pickaxe,
  Radio,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import styles from "./diagrams.module.css";

const steps = [
  {
    title: "Sign locally",
    label: "Wallet / nonce 1",
    text: "Alice earned 1 RLD in the first block. Her wallet signs the network ID, both addresses, the amount, the fee and her first spend number, called a nonce. Her private key stays on her device.",
    icon: Fingerprint,
    balances: ["1 RLD", "Signed locally", "0 RLD"],
  },
  {
    title: "Relay to peers",
    label: "Pending payment",
    text: "Alice submits the signed payment to a peer. It checks her signature, balance and nonce before sharing the payment. A pending payment leaves both confirmed balances unchanged.",
    icon: Radio,
    balances: ["1 RLD", "In the payment pool", "0 RLD"],
  },
  {
    title: "Mine a block",
    label: "Proof of work / block 2",
    text: "A miner includes the payment in a candidate block and searches for a proof of work. In this example, the miner earns a 1 RLD subsidy and the full 17-atom fee if the block stays on the selected branch.",
    icon: Pickaxe,
    balances: ["1 RLD", "Block proposed", "0 RLD"],
  },
  {
    title: "Verify the branch",
    label: "Selected branch / height 2",
    text: "Each node checks the work, replays the payments and compares the resulting balances with the block’s state root. Once it selects this branch, Bob can spend 0.25 RLD. Alice’s next spend uses nonce 2.",
    icon: ShieldCheck,
    balances: ["0.75 RLD − 17 atoms", "Block 2 verified", "0.25 RLD"],
  },
];

const reorganization = {
  title: "A different branch wins",
  label: "Development example / height 12",
  text: "A competing branch starting at genesis has more cumulative work. It omits Alice’s original reward, so she can no longer fund the payment. The nodes remove Bob’s credit and drop the payment from their pools.",
  icon: GitFork,
  balances: ["0 RLD", "Payment removed", "0 RLD"],
};

const route = [
  { name: "Alice", label: "Sender" },
  { name: "Local network", label: "Proof of work" },
  { name: "Bob", label: "Recipient" },
];

export function TransferExplorer() {
  const [selected, setSelected] = useState(0);
  const [reorg, setReorg] = useState(false);
  const id = useId();
  const active = reorg ? reorganization : steps[selected];
  const Icon = active.icon;
  const activeNode = [0, 1, 1, 2][selected];
  function select(index: number) {
    setSelected(index);
    setReorg(false);
  }

  return (
    <div className={styles.transfer}>
      <div className={styles.transferFigure}>
        <div className={styles.transferFigureTop}>
          <span className={styles.overline}>One network · example payment</span>
          <span>0.25 RLD · 17-atom fee</span>
        </div>
        <div className={styles.transferFlow} data-reorg={reorg}>
          {route.map((node, i) => {
            const Symbol = i === 1 ? Icon : Wallet;
            return (
              <div
                key={node.name}
                className={styles.transferNode}
                data-active={i === activeNode}
                data-sent={selected >= (i === 0 ? 1 : 3) && !reorg}
              >
                <span className={styles.transferSymbol}>
                  <Symbol size={33} strokeWidth={1.2} aria-hidden="true" />
                </span>
                <div>
                  <span className={styles.overline}>{node.label}</span>
                  <strong>{node.name}</strong>
                  <span className={styles.transferAmount}>
                    {active.balances[i]}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div
        className={styles.transferTabs}
        role="tablist"
        aria-label="Local payment steps"
      >
        {steps.map((step, index) => (
          <button
            key={step.title}
            type="button"
            id={`${id}-tab-${index}`}
            role="tab"
            aria-selected={selected === index}
            aria-controls={`${id}-panel`}
            tabIndex={selected === index ? 0 : -1}
            onClick={() => select(index)}
            onKeyDown={(e) => {
              const next =
                e.key === "ArrowRight"
                  ? (index + 1) % steps.length
                  : e.key === "ArrowLeft"
                    ? (index + steps.length - 1) % steps.length
                    : e.key === "Home"
                      ? 0
                      : e.key === "End"
                        ? steps.length - 1
                        : null;
              if (next !== null) {
                e.preventDefault();
                select(next);
                document.getElementById(`${id}-tab-${next}`)?.focus();
              }
            }}
          >
            <span>0{index + 1}</span>
            {step.title}
          </button>
        ))}
      </div>
      <div
        className={styles.transferExplanation}
        role="tabpanel"
        tabIndex={0}
        id={`${id}-panel`}
        aria-labelledby={`${id}-tab-${selected}`}
      >
        <Icon size={22} aria-hidden="true" />
        <div>
          <div aria-live="polite" aria-atomic="true">
            <span className={styles.overline}>{active.label}</span>
            <h3>{active.title}</h3>
            <p>{active.text}</p>
          </div>
          {selected === 3 && (
            <button
              className={styles.relayToggle}
              type="button"
              aria-pressed={reorg}
              onClick={() => setReorg(!reorg)}
            >
              <GitFork size={15} aria-hidden="true" />
              {reorg ? "View the original branch" : "Show a reorganization"}
            </button>
          )}
        </div>
      </div>
      <p className={styles.transferCaption}>
        The diagram follows a local research trial. At step 4 you can compare
        the original payment with a competing branch from the development test.
      </p>
    </div>
  );
}
