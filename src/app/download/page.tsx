import {
  Download,
  Laptop,
  Monitor,
  Terminal,
  ChevronDown,
  ArrowUpRight,
} from "lucide-react";
import { CommandExample } from "@/components/command-example";
import { Eyebrow, TextLink } from "@/components/ui";
import { downloads } from "@/lib/downloads";
import {
  pageMetadata,
  PROTOCOL_REVISION,
  CLIENT_REVISION,
  REPOSITORY,
  CONTENT_REVIEW_DATE,
  sources,
} from "@/lib/site";
import styles from "./download.module.css";

export const metadata = pageMetadata(
  "Download the Rldcoin client",
  "Get the research node for Windows, Linux or Intel macOS. Check the ZIP against its SHA-256 checksum, verify the network and start a local node.",
  "/download",
);

const icons = { windows: Monitor, macos: Laptop, linux: Terminal };
const checks = {
  windows: "Get-FileHash -Algorithm SHA256 ",
  macos: "shasum -a 256 ",
  linux: "sha256sum ",
};

export default function Downloads() {
  return (
    <>
      <section className={styles.banner}>
        <div className="container">
          <Eyebrow light>Open proof of work</Eyebrow>
          <h1>Download Rldcoin</h1>
          <p>
            Run a full node on your computer. Mining is optional. No mainnet has
            launched and research balances have no monetary value.
          </p>
          <div className={styles.meta}>
            <a href={`${REPOSITORY}/commit/${CLIENT_REVISION}`}>
              ZIP source {CLIENT_REVISION.slice(0, 8)}{" "}
              <ArrowUpRight size={14} aria-hidden />
            </a>
            <span>{CONTENT_REVIEW_DATE}</span>
            <a href={sources.build}>
              Newer source {PROTOCOL_REVISION.slice(0, 8)}{" "}
              <ArrowUpRight size={14} aria-hidden />
            </a>
          </div>
        </div>
      </section>
      <section
        className={styles.packages}
        aria-label="Research client packages"
      >
        <div className="container">
          <p className={styles.notice}>
            These ZIPs run the original open-research client. For the separate
            testnet profile, read-only verification and single-node archive
            recovery,
            <a href={sources.build}> build the reviewed source</a>. Use separate
            data directories for different builds and networks.
          </p>
          <div className={styles.platforms}>
            {downloads.map(({ platform, label, arch, path, bytes, sha256 }) => {
              const Icon = icons[platform];
              const filename = path.split("/").pop();
              return (
                <article key={platform}>
                  <div className={styles.title}>
                    <Icon size={29} strokeWidth={1.55} aria-hidden />
                    <h2>{label}</h2>
                  </div>
                  <p>
                    {arch} · ZIP · {(bytes / 1_000_000).toFixed(2)} MB
                  </p>
                  <a
                    download
                    href={path}
                    className={styles.get}
                    aria-label={`Download Rldcoin for ${label} ${arch}`}
                  >
                    Download for {label} <Download size={18} aria-hidden />
                  </a>
                  <details className={styles.hash}>
                    <summary>
                      Verify SHA-256 <ChevronDown size={15} aria-hidden />
                    </summary>
                    <p>
                      Run this in the download folder before extracting. Compare
                      all 64 characters with the value below.
                    </p>
                    <CommandExample
                      label={platform === "windows" ? "PowerShell" : "Terminal"}
                      text={checks[platform] + filename}
                    />
                    <code>{sha256}</code>
                  </details>
                </article>
              );
            })}
          </div>
          <div className={styles.links}>
            <TextLink href="/downloads/SHA256SUMS">All checksums</TextLink>
            <TextLink href={sources.evidence}>Build and test logs</TextLink>
            <TextLink href={sources.archiveSpec}>
              Archive recovery guide
            </TextLink>
          </div>
        </div>
      </section>
      <section className={`soft-section ${styles.start}`}>
        <div className="container">
          <div>
            <Eyebrow>Getting started</Eyebrow>
            <h2>Run your first node</h2>
            <p>
              Each ZIP includes the command-line client, an optional Chinese
              desktop console and the network rules. The macOS package is for
              Intel processors. There is no native Apple Silicon download for
              this build.
            </p>
            <TextLink href="/developers">Node and mining guide</TextLink>
          </div>
          <div>
            <h3>1. Check the network</h3>
            <p>
              Extract the ZIP and open a terminal in the extracted folder. Check
              that the domain is <code>open-research</code> and the monetary
              flag is <code>false</code>.
            </p>
            <CommandExample
              label="Windows · PowerShell"
              text={".\\rld.exe network"}
            />
            <CommandExample
              label="macOS and Linux"
              text={"chmod +x rld\n./rld network"}
            />
            <h3>2. Start with an empty directory</h3>
            <p>
              This runs a node on your computer without a wallet. Keep all
              previous research data separate.
            </p>
            <CommandExample
              label="Windows · PowerShell"
              text={".\\rld.exe node --data var/a --listen 127.0.0.1:9736"}
            />
            <CommandExample
              label="macOS and Linux"
              text="./rld node --data var/a --listen 127.0.0.1:9736"
            />
            <h3>3. Connect a peer</h3>
            <p>
              The client has no built-in seed servers. Follow the guide to start
              a second local node or supply a reachable peer address on the same
              network. Only use fresh research wallets. Never share a wallet
              file or password.
            </p>
            <p>
              For the optional desktop console, install Python 3.10 or later
              with Tk. Run <code>python open_node.py</code> on Windows or{" "}
              <code>python3 open_node.py</code> on macOS and Linux.
            </p>
            <h3>4. Choose whether to mine</h3>
            <p>
              To verify without mining, leave the checkbox off. To mine from the
              console, stop the command-line node first. Set a public reward
              address, enable the mining checkbox and start your node. The miner
              never needs your spending key.
            </p>
            <TextLink href="/developers#mining">
              Create a wallet and mine one block
            </TextLink>
            <p>
              <TextLink
                href={`${REPOSITORY}/blob/${CLIENT_REVISION}/docs/OPERATIONS.zh-CN.md`}
              >
                ZIP operator manual · 中文
              </TextLink>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
