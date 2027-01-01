import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  ArrowUp,
  ArrowUpRight,
  Braces,
  Download,
  FileText,
} from "lucide-react";
import { TechnicalFigure } from "@/components/technical-figure";
import {
  CLIENT_REVISION,
  PAPER_CLIENT_REVISION,
  pageMetadata,
  WEBSITE_REPOSITORY,
  WHITEPAPER_PDF,
  WHITEPAPER_RELEASE,
} from "@/lib/site";
import { PaperIndex } from "./paper-index";
import css from "./reader.module.css";

export const metadata = pageMetadata(
  "White paper · A peer-to-peer currency for interstellar payments",
  "One currency, one ledger. Read how Rldcoin verifies payments and how future communications networks could carry them between worlds.",
  "/whitepaper",
);

const source = "/documents/rldcoin-whitepaper.md";
const [heading, author, contact, date, ...content] = readFileSync(
  resolve("public" + source),
  "utf8",
)
  .trim()
  .split(/\r?\n\s*\r?\n/);
const [email, site] = contact.split(" · ");
const title = heading.replace(/^# /, "");
const earlier = [
  ["One currency, one ledger", "dff794658e2e4075d09280a16b1ef1efde8b93fc"],
  ["Five payment modes", "5a8fcd0cb6480044890f6594a93d4db5dad728f5"],
  ["Eight design goals", "b674a95bd60f59138de272bd6fecaf658b8e4fde"],
  ["A Digital Mine and Mint", "d92bc1b186da826b710a238237d32cec2ff11edf"],
  ["Open Proof-of-Work Payments", "a4004d85ff77dde46189c830e103b4953b83d671"],
  ["Before open mining", "a7d7c32a23fa3e3084de58d6d75db5eefc5a0702"],
];

function slug(value: string) {
  return value
    .toLowerCase()
    .match(/[a-z0-9]+/g)!
    .join("-");
}

const sections = [
  { id: "abstract", text: "Abstract" },
  ...content
    .filter(
      (block) => block.startsWith("## ") || block === "### Rldcoin vs. Bitcoin",
    )
    .map((block) => {
      const text = block.replace(/^#{2,3} /, "");
      return { id: slug(text), text, subsection: block.startsWith("### ") };
    }),
];

// Recognize only the inline styles present in the canonical paper. All other
// text stays plain text, including any raw HTML.
function richText(value: string) {
  const fragments = [];
  let cursor = 0;
  for (const item of value.matchAll(
    /\*\*([^*]+)\*\*|\[([^\]]+)\]\((https:\/\/[^)]+)\)/g,
  )) {
    fragments.push(value.slice(cursor, item.index));
    fragments.push(
      item[1] ? (
        <strong key={item.index}>{item[1]}</strong>
      ) : (
        <a key={item.index} href={item[3]}>
          {item[2]}
        </a>
      ),
    );
    cursor = item.index + item[0].length;
  }
  fragments.push(value.slice(cursor));
  return fragments;
}

function DataTable({ value }: { value: string }) {
  const [labels, format, ...records] = value.split(/\r?\n/).map((row) =>
    row
      .slice(1, -1)
      .split("|")
      .map((part) => part.trim()),
  );
  const amounts = format.some((part) => part.endsWith(":"));
  return (
    <table
      className={amounts ? css.amounts : css.data}
      aria-label={labels.join(", ")}
      data-columns={labels.length}
    >
      <thead>
        <tr>
          {labels.map((label) => (
            <th key={label} scope="col">
              {label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {records.map(([key, ...values]) => (
          <tr key={key}>
            <th scope="row">{richText(key)}</th>
            {values.map((field, i) => (
              <td key={labels[i + 1]} data-column={labels[i + 1]}>
                {richText(field)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Passage({ value, first }: { value: string; first: boolean }) {
  if (value.startsWith("## "))
    return <h2 id={slug(value.slice(3))}>{value.slice(3)}</h2>;
  if (value.startsWith("### "))
    return <h3 id={slug(value.slice(4))}>{value.slice(4)}</h3>;
  if (value.startsWith("|")) return <DataTable value={value} />;
  const code = /^\x60{3}text\r?\n([\s\S]*?)\r?\n\x60{3}$/.exec(value);
  if (code)
    return (
      <pre tabIndex={0}>
        <code>{code[1]}</code>
      </pre>
    );
  if (value.startsWith("![")) {
    const diagram =
      /^!\[(.+)\]\((?:https:\/\/rldcoin\.com)?(\/diagrams\/[a-z-]+\.svg)\)$/.exec(
        value,
      );
    if (!diagram) throw new Error("Expected a local white paper diagram");
    return <TechnicalFigure url={diagram[2]} caption={diagram[1]} />;
  }
  // Keep the publication snapshot available next to the current download.
  if (value.includes(PAPER_CLIENT_REVISION)) {
    return (
      <>
        <p>
          The{" "}
          <a href="/download">current ZIPs ({CLIENT_REVISION.slice(0, 8)})</a>{" "}
          include compact storage, all-branch recovery and the separate testnet
          profile.
        </p>
        <details>
          <summary>Package reviewed on 30 December 2026</summary>
          <p>{richText(value)}</p>
        </details>
      </>
    );
  }
  return <p id={first ? "abstract" : undefined}>{richText(value)}</p>;
}

export default function Paper() {
  return (
    <div className={css.paper}>
      <section id="paper-cover" className={css.cover}>
        <div className="shell">
          <p className={css.imprint}>
            White paper <span /> {date}
          </p>
          <h1>
            {title
              .split(/(Peer-to-Peer|Interstellar Payments)/g)
              .map((part) =>
                part === "Interstellar Payments" ? (
                  <em key={part}>{part}</em>
                ) : part === "Peer-to-Peer" ? (
                  <span key={part}>{part}</span>
                ) : (
                  part
                ),
              )}
          </h1>
          <p className={css.author}>
            <span>{author}</span>
            <a href={"mailto:" + email}>{email}</a>
            <a href={"https://" + site}>{site}</a>
          </p>
          <div
            className={css.actions}
            role="group"
            aria-label="White paper files"
          >
            <a download href={WHITEPAPER_PDF}>
              <Download aria-hidden size={17} />
              Download PDF
            </a>
            <a download href={source}>
              <FileText aria-hidden size={17} />
              Markdown
            </a>
            <a download href={WHITEPAPER_RELEASE}>
              <Braces aria-hidden size={17} />
              Publication record<span>JSON</span>
            </a>
          </div>
        </div>
      </section>
      <div className={"shell " + css.layout}>
        <PaperIndex sections={sections} />
        <div className={css.column}>
          <article id="paper-reader" aria-label={title} className={css.article}>
            {content.map((value, index) => (
              <Passage key={index} first={index === 0} value={value} />
            ))}
          </article>
          <aside className={css.history} aria-label="Publication history">
            <div>
              <strong>Publication history</strong>
              <a href="#paper-cover">
                Back to top <ArrowUp size={15} aria-hidden />
              </a>
            </div>
            {earlier.map(([name, sha]) => (
              <a
                key={sha}
                href={
                  WEBSITE_REPOSITORY +
                  "/blob/" +
                  sha +
                  "/public" +
                  WHITEPAPER_PDF
                }
              >
                {name}
                <span>
                  PDF <ArrowUpRight aria-hidden size={15} />
                </span>
              </a>
            ))}
            <a href="/whitepaper/2026-10-20">
              20 October 2026
              <span>
                Archive <ArrowUpRight size={15} aria-hidden />
              </span>
            </a>
          </aside>
        </div>
      </div>
    </div>
  );
}
