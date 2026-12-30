import { pageMetadata, WEBSITE_REPOSITORY } from "@/lib/site";

export const metadata = {
  ...pageMetadata(
    "Archived white paper · October 2026",
    "Find the original October 2026 paper and its publication record, or read the current Rldcoin white paper.",
    "/whitepaper/2026-10-20",
  ),
  robots: { index: false, follow: true },
};

const documents = `${WEBSITE_REPOSITORY}/blob/c9fc7cdc2c0e9f2a834af8402509e81ea0989c9b/public/documents`;

export default function ArchivedWhitepaper() {
  return (
    <div className="whitepaper-document">
      <section className="whitepaper-hero">
        <div className="container narrow">
          <p className="eyebrow plain">WHITE PAPER · 20 OCTOBER 2026</p>
          <h1>Historical publication</h1>
          <p className="whitepaper-context">
            The October paper describes an earlier issuance schedule and proof
            design. The original files remain available on GitHub. For the
            current implementation and test results, read the latest paper.
          </p>
          <div className="whitepaper-actions">
            <a className="button" href="/whitepaper">
              Read the current white paper
            </a>
            <a href={`${documents}/rldcoin-whitepaper.pdf`}>Original PDF</a>
            <a href={`${documents}/rldcoin-whitepaper.md`}>Original Markdown</a>
            <a
              href={`${documents}/rldcoin-whitepaper-release-2026-10-20-prefix.json`}
            >
              Publication record
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
