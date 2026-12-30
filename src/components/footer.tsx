import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "./ui";
import {
  REPOSITORY,
  WHITEPAPER_PDF,
  WEBSITE_REPOSITORY,
  CONTENT_REVIEW_DATE,
} from "@/lib/site";

const columns = [
  [
    "Learn",
    [
      ["About Rldcoin", "/about"],
      ["On-chain transfers", "/how-it-works"],
      ["RLD & issuance", "/rld"],
      ["Nodes & relays", "/node-network"],
      ["Safety & limits", "/you-need-to-know"],
      ["FAQ", "/faq"],
    ],
  ],
  [
    "Read",
    [
      ["White paper", "/whitepaper"],
      ["White paper PDF", WHITEPAPER_PDF],
      ["Documents & source", "/resources"],
      ["Network status", "/network"],
    ],
  ],
  [
    "Contribute",
    [
      ["Download the client", "/download"],
      ["Run a node", "/developers"],
      ["Protocol source", REPOSITORY],
      ["Website source", WEBSITE_REPOSITORY],
      ["Report an issue", `${WEBSITE_REPOSITORY}/issues`],
    ],
  ],
] as const;

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link href="/" aria-label="Rldcoin home">
              <Logo />
            </Link>
            <p>
              A digital mine and mint.
              <br />
              Open to independent verification.
            </p>
          </div>
          <div className="footer-columns">
            {columns.map(([title, links]) => (
              <div key={title}>
                <h2>{title}</h2>
                {links.map(([name, href]) => (
                  <Link href={href} key={name}>
                    {name}
                    {href.startsWith("https:") && (
                      <ArrowUpRight size={11} aria-hidden="true" />
                    )}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="footer-stage">
          <p>Research only · No mainnet · Reviewed {CONTENT_REVIEW_DATE}.</p>
          <Link href="/network">
            Research limits <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Rldcoin.</span>
          <div>
            <Link href="/privacy">Privacy</Link>
            <Link href="/media-sources">Media sources</Link>
            <span>English</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
