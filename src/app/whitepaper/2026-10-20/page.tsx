import { ArrowRight, ArrowUpRight } from "lucide-react";
import { pageMetadata, WEBSITE_REPOSITORY } from "@/lib/site";
import css from "../reader.module.css";

export const metadata = {
  ...pageMetadata(
    "Archived white paper · October 2026",
    "Read the original October 2026 paper and its publication record, or open the current Rldcoin white paper.",
    "/whitepaper/2026-10-20",
  ),
  robots: { index: false, follow: true },
};

const archive =
  WEBSITE_REPOSITORY +
  "/blob/c9fc7cdc2c0e9f2a834af8402509e81ea0989c9b/public/documents/";
const originals = [
  ["Original PDF", "rldcoin-whitepaper.pdf"],
  ["Original Markdown", "rldcoin-whitepaper.md"],
  ["Publication record", "rldcoin-whitepaper-release-2026-10-20-prefix.json"],
];

export default function OctoberPaper() {
  return (
    <div className={css.paper}>
      <section className={css.cover}>
        <div className="shell">
          <p className={css.imprint}>
            White paper archive <span /> 20 October 2026
          </p>
          <h1>Historical publication</h1>
          <p className={css.context}>
            This edition describes an earlier issuance schedule and proof
            design. The current white paper explains how the protocol works
            today and what interstellar payments would require.
          </p>
          <div className={css.actions}>
            <a href="/whitepaper">
              Read the current white paper <ArrowRight size={17} aria-hidden />
            </a>
          </div>
        </div>
      </section>
      <section className={"shell " + css.archive}>
        <h2>Original files</h2>
        <div className={css.history}>
          {originals.map(([label, file]) => (
            <a key={file} href={archive + file}>
              {label}
              <span>
                GitHub <ArrowUpRight size={16} aria-hidden />
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
