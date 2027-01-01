import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { ArrowDown, ArrowUp, Braces, Download, FileText } from "lucide-react";
import { TechnicalFigure } from "@/components/technical-figure";
import {
  REPOSITORY,
  PAPER_CLIENT_REVISION,
  pageMetadata,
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
  return <p id={first ? "abstract" : undefined}>{richText(value)}</p>;
}

export default function Paper() {
  return (
    <div className={css.paper}>
      <section id="paper-cover" className={css.cover}>
        <div className={"shell " + css.spread}>
          <div>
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
              <a href="#abstract">
                <ArrowDown aria-hidden size={17} />
                Read online
              </a>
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
                Publication record
              </a>
            </div>
            <div className={css.edition}>
              14 chapters · 16 pages
              <a href={REPOSITORY + "/commit/" + PAPER_CLIENT_REVISION}>
                Reviewed node {PAPER_CLIENT_REVISION.slice(0, 8)}
              </a>
            </div>
          </div>
          <a
            className={css.preview}
            href={WHITEPAPER_PDF}
            aria-label="Open the white paper PDF"
          >
            <img
              src="/images/whitepaper-cover.webp"
              width="707"
              height="1000"
              alt="First page of the white paper"
            />
          </a>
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
          <a className={css.toTop} href="#paper-cover">
            Back to top <ArrowUp size={15} aria-hidden />
          </a>
        </div>
      </div>
    </div>
  );
}
