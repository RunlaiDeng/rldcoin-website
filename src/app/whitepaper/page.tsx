import { readFileSync } from "node:fs";
import { join } from "node:path";
import { Download } from "lucide-react";
import { TechnicalFigure } from "@/components/technical-figure";
import {
  pageMetadata,
  WEBSITE_REPOSITORY,
  WHITEPAPER_PDF,
  WHITEPAPER_RELEASE,
} from "@/lib/site";

export const metadata = pageMetadata(
  "White paper · A peer-to-peer currency for interstellar payments",
  "Read the eight design goals, see how a research node verifies RLD and explore what a future interstellar payment system would need to prove.",
  "/whitepaper",
);

// The PDF and this reader share a single, limited Markdown source.
const markdown = "/documents/rldcoin-whitepaper.md";
const [heading, author, contact, publicationDate, ...blocks] = readFileSync(
  join(process.cwd(), "public", markdown),
  "utf8",
)
  .trim()
  .replaceAll("\r\n", "\n")
  .split(/\n\s*\n/);
const [email, website] = contact.split(" · ");
const sections = blocks
  .filter((block) => block.startsWith("## "))
  .map((block) => block.slice(3).trim());

function idFor(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function Contents() {
  return sections.map((title) => (
    <a href={`#${idFor(title)}`} key={title}>
      {title}
    </a>
  ));
}

function inline(text: string) {
  return text
    .split(/(\*\*[^*]+\*\*|\[[^\]]+\]\(https:\/\/[^)]+\))/g)
    .map((part, index) => {
      if (part.startsWith("**"))
        return <strong key={index}>{part.slice(2, -2)}</strong>;
      const link = part.match(/^\[([^\]]+)\]\((https:\/\/[^)]+)\)$/);
      return link ? (
        <a key={index} href={link[2]}>
          {link[1]}
        </a>
      ) : (
        part
      );
    });
}

function PaperTable({ block }: { block: string }) {
  const [columns, alignment, ...rows] = block.split("\n").map((line) =>
    line
      .slice(1, -1)
      .split("|")
      .map((cell) => cell.trim()),
  );
  const numeric = (i: number) =>
    alignment[i].endsWith(":") ? "numeric" : undefined;

  const hasNumbers = alignment.some((value) => value.endsWith(":"));
  const mobileLabel = (i: number) =>
    hasNumbers && (
      <span className="mobile-column" aria-hidden="true">
        {columns[i]}{" "}
      </span>
    );
  return (
    <div
      className="whitepaper-table"
      role="region"
      aria-label={columns.join(", ")}
      tabIndex={0}
    >
      <table>
        <thead>
          <tr>
            {columns.map((column, i) => (
              <th key={column} scope="col" className={numeric(i)}>
                {inline(column)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, ...values]) => (
            <tr key={label}>
              <th scope="row">
                {mobileLabel(0)}
                {inline(label)}
              </th>
              {values.map((value, i) => (
                <td key={columns[i + 1]} className={numeric(i + 1)}>
                  {mobileLabel(i + 1)}
                  {inline(value)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function PaperBlock({ block }: { block: string }) {
  if (block.startsWith("## ")) {
    const title = block.slice(3).trim();
    return <h2 id={idFor(title)}>{title}</h2>;
  }
  if (block.startsWith("### ")) return <h3>{block.slice(4)}</h3>;
  if (block.startsWith("|")) return <PaperTable block={block} />;
  if (block.startsWith("![")) {
    const match = block.match(
      /^!\[(.*?)\]\((?:https:\/\/rldcoin\.com)?\/diagrams\/([a-z-]+)\.svg\)$/,
    );
    if (!match) throw new Error(`Unsupported white paper figure: ${block}`);
    return <TechnicalFigure name={match[2]} caption={match[1]} />;
  }
  if (block.startsWith("```text\n") && block.endsWith("\n```")) {
    return (
      <pre className="whitepaper-code" tabIndex={0}>
        <code>{block.slice(8, -4)}</code>
      </pre>
    );
  }
  return <p>{inline(block.replaceAll("\n", " "))}</p>;
}

export default function Whitepaper() {
  return (
    <div className="whitepaper-document">
      <section className="whitepaper-hero">
        <div className="container narrow">
          <p className="eyebrow plain">WHITE PAPER · {publicationDate}</p>
          <h1 className="paper-title">
            {heading
              .slice(2)
              .split(/(\S+-\S+)/)
              .map((part, i) => (i % 2 ? <span key={i}>{part}</span> : part))}
          </h1>
          <p className="whitepaper-byline">
            {author} · <a href={`mailto:${email}`}>{email}</a> · {website}
          </p>
          <div className="whitepaper-actions">
            <a className="button" href={WHITEPAPER_PDF} download>
              <Download size={17} aria-hidden="true" /> Download PDF
            </a>
            <a href={markdown} download>
              Markdown
            </a>
            <a href={WHITEPAPER_RELEASE} download>
              Publication record (JSON)
            </a>
          </div>
        </div>
      </section>
      <div className="container whitepaper-layout">
        <nav className="whitepaper-contents" aria-label="Paper contents">
          <span>CONTENTS</span>
          <Contents />
        </nav>
        <details className="whitepaper-mobile-contents">
          <summary>Contents · {sections.length} sections</summary>
          <nav aria-label="Paper contents on mobile">
            <Contents />
          </nav>
        </details>
        <article className="whitepaper-paper">
          {blocks.map((block, index) => (
            <PaperBlock key={index} block={block} />
          ))}
          <aside className="whitepaper-history">
            <a
              href={
                WEBSITE_REPOSITORY +
                "/blob/d92bc1b186da826b710a238237d32cec2ff11edf/public/documents/rldcoin-whitepaper.pdf"
              }
            >
              Earlier paper · A Digital Mine and Mint
            </a>
            <br />
            <a
              href={`${WEBSITE_REPOSITORY}/blob/a4004d85ff77dde46189c830e103b4953b83d671/public/documents/rldcoin-whitepaper.pdf`}
            >
              Earlier paper · Open Proof-of-Work Payments
            </a>
            <br />
            <a
              href={`${WEBSITE_REPOSITORY}/blob/a7d7c32a23fa3e3084de58d6d75db5eefc5a0702/public/documents/rldcoin-whitepaper.pdf`}
            >
              Archived design · Before open mining
            </a>
            <br />
            <a href="/whitepaper/2026-10-20">
              Earlier publication · 20 October 2026
            </a>
          </aside>
        </article>
      </div>
    </div>
  );
}
