import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { ArrowUpRight } from "lucide-react";
import {
  SITE,
  REPOSITORY,
  WEBSITE_REPOSITORY,
  HOME_TITLE,
  INTRO,
} from "@/lib/site";
import "./globals.css";

const display = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  variable: "--display",
  weight: "200 800",
  display: "swap",
});
const body = localFont({
  src: "../../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  variable: "--body",
  weight: "100 1000",
  display: "swap",
});
export const viewport: Viewport = { themeColor: "#090a0c" };
export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Rldcoin — " + HOME_TITLE,
  description: INTRO,
  icons: {
    icon: "/brand/rldcoin-coin-logo.png",
    apple: "/brand/rldcoin-coin-logo.png",
  },
};

function Wordmark() {
  return (
    <a href="/" className="wordmark" aria-label="Rldcoin home">
      <img
        src="/brand/rldcoin-logo-primary.png"
        alt="Rldcoin"
        width="150"
        height="50"
      />
    </a>
  );
}
const directory = [
  [
    "Learn",
    [
      ["The vision", "/#vision"],
      ["Rldcoin vs. Bitcoin", "/#bitcoin"],
      ["Project goals", "/#goals"],
      ["About Rldcoin", "/about"],
      ["RLD issuance", "/rld"],
      ["Transfers", "/how-it-works"],
      ["Future payments", "/#interstellar"],
      ["FAQ", "/faq"],
    ],
  ],
  [
    "Research",
    [
      ["White paper", "/whitepaper"],
      ["Nodes and relays", "/node-network"],
      ["Network status", "/network"],
      ["Safety and limits", "/you-need-to-know"],
      ["All publications", "/resources"],
    ],
  ],
  [
    "Participate",
    [
      ["Forum", "/forum"],
      ["Run a node", "/developers"],
      ["Test client", "/download"],
      ["Protocol source", REPOSITORY],
      ["Website source", WEBSITE_REPOSITORY],
    ],
  ],
] as const;
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={display.variable + " " + body.variable}
    >
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header className="mast">
          <div className="shell mastinner">
            <Wordmark />
            <nav aria-label="Main navigation">
              <a href="/#goals">
                <span className="fullnav">Project </span>
                <span className="goalnav">goals</span>
              </a>
              <a className="fullnav" href="/#bitcoin">
                RLD vs. Bitcoin
              </a>
              <a className="fullnav" href="/#interstellar">
                Future payments
              </a>
              <a href="/whitepaper">White paper</a>
              <a href="/forum">Forum</a>
            </nav>
            <a className="gitlink" href={REPOSITORY}>
              GitHub <ArrowUpRight size={16} />
            </a>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="basefoot">
          <div className="shell">
            <div className="directory">
              <div>
                <Wordmark />
                <p>{HOME_TITLE}.</p>
              </div>
              {directory.map(([name, links]) => (
                <div key={name}>
                  <h2>{name}</h2>
                  {links.map(([label, to]) => (
                    <a key={to} href={to}>
                      {label}
                      {to.startsWith("https:") && <ArrowUpRight size={13} />}
                    </a>
                  ))}
                </div>
              ))}
            </div>
            <div className="footline">
              <span>© 2026 Rldcoin</span>
              <span>
                Research only · No mainnet · Test RLD has no monetary value.
              </span>
              <a href="/privacy">Privacy</a>
              <a href="/media-sources">Media credits</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
