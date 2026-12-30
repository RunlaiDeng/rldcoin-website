import { readFileSync } from "node:fs";
import { join } from "node:path";
import { Button, Note, PageHero } from "@/components/ui";
import { OVERVIEW_PDF, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "V5 technical overview",
  "Read the V5 research overview or download the one-page PDF. See how Rldcoin verifies local payments and where two-domain experiments remain separate.",
  "/whitepaper",
);

// The PDF builder and reader share this limited Markdown format.
const [heading, edition, lead, ...body] = readFileSync(
  join(process.cwd(), "public/documents/rldcoin-overview.md"),
  "utf8",
)
  .trim()
  .split(/\n\s*\n/);

function linkedText(value: string) {
  return value.split(/(\[[^\]]+\]\(https:\/\/[^)]+\))/g).map((part, index) => {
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

export default function TechnicalOverview() {
  return (
    <>
      <PageHero
        eyebrow="Technical overview"
        title={heading.slice(2)}
        description={lead}
      >
        <div className="hero-actions">
          <Button href={OVERVIEW_PDF}>Download V5 PDF</Button>
          <Button href="/documents/rldcoin-overview.md" secondary>
            Read Markdown
          </Button>
        </div>
      </PageHero>
      <section className="section guide-section">
        <article className="container narrow prose">
          <p className="updated-label">{linkedText(edition)}</p>
          {body.map((block, index) =>
            block.startsWith("## ") ? (
              <h2
                key={index}
                id={block
                  .slice(3)
                  .toLowerCase()
                  .replace(/[^a-z0-9]+/g, "-")}
              >
                {block.slice(3)}
              </h2>
            ) : (
              <p key={index}>{linkedText(block)}</p>
            ),
          )}
          <div className="guide-next-links">
            <Button href="/network">See V5 status</Button>
            <Button href="/developers" secondary>
              Developer guide
            </Button>
          </div>
          <Note title="Publication archive">
            The{" "}
            <a href="/whitepaper/2026-10-20">
              original white paper of 20 October 2026
            </a>{" "}
            describes an earlier issuance schedule and proof design. This
            overview documents the V5 research code and leaves that publication
            unchanged.
          </Note>
        </article>
      </section>
    </>
  );
}
