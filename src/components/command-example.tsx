"use client";

import { Check, Copy } from "lucide-react";
import { useRef, useState } from "react";
import styles from "./command-example.module.css";

export function CommandExample({
  label,
  text,
}: {
  label: string;
  text: string;
}) {
  const code = useRef<HTMLElement>(null);
  const [state, setState] = useState<"Copy" | "Copied" | "Copy selection">(
    "Copy",
  );
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("Copied");
    } catch {
      const selection = window.getSelection();
      if (selection && code.current) selection.selectAllChildren(code.current);
      setState("Copy selection");
    }
  }
  return (
    <figure className={styles.example}>
      <figcaption>
        <span>{label}</span>
        <button
          type="button"
          onClick={copy}
          onBlur={() => setState("Copy")}
          aria-label={`${state} · ${label}`}
        >
          {state === "Copied" ? (
            <Check size={15} aria-hidden />
          ) : (
            <Copy size={15} aria-hidden />
          )}
          <span aria-live="polite">{state}</span>
        </button>
      </figcaption>
      <pre tabIndex={0} aria-label={label}>
        <code ref={code}>{text}</code>
      </pre>
    </figure>
  );
}
