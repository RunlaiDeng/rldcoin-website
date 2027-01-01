import { Download, Monitor, Laptop, Terminal } from "lucide-react";
import { downloads } from "@/lib/downloads";
import {
  CLIENT_DATE,
  CLIENT_REVISION,
  CLIENT_VERSION,
  REPOSITORY,
  sources,
  pageMetadata,
} from "@/lib/site";
import { Command } from "../[slug]/experiments";
import { Guide, Part } from "../[slug]/reference";
import s from "./download.module.css";

export const metadata = pageMetadata(
  "Download Rldcoin",
  "Download and verify the x64 research client for Windows, Intel macOS or Linux. Includes archive recovery and read-only verification.",
  "/download",
);

const systems = { windows: Monitor, macos: Laptop, linux: Terminal };

const hashCommands = {
  windows: "Get-FileHash -Algorithm SHA256",
  macos: "shasum -a 256",
  linux: "sha256sum",
};

export default function Downloads() {
  return (
    <Guide
      category="Download"
      image="earth"
      title={`Rldcoin ${CLIENT_VERSION}`}
      intro="Run a research node and check every block without a wallet. No mainnet has launched. Test RLD has no monetary value."
      links={[
        ["All checksums", "/downloads/SHA256SUMS"],
        ["Build logs", sources.evidence],
        ["Operator guide", "/developers"],
      ]}
    >
      <Part title="Choose your system" id="packages">
        <div className={s.packages}>
          {downloads.map(({ label, platform, arch, path, bytes, sha256 }) => {
            const System = systems[platform];
            return (
              <div key={platform}>
                <div className={s.package}>
                  <System
                    className={s.os}
                    size={28}
                    strokeWidth={1.4}
                    aria-hidden
                  />
                  <div>
                    <h3>{label}</h3>
                    <span>
                      {arch} · ZIP · {(bytes / 1_000_000).toFixed(2)} MB
                    </span>
                  </div>
                  <a
                    download
                    href={path}
                    aria-label={`Download Rldcoin for ${label} ${arch}`}
                  >
                    Download <Download size={16} aria-hidden />
                  </a>
                </div>
                <details>
                  <summary>
                    Verify SHA-256<span className={s.sr}> for {label}</span>
                  </summary>
                  <p>
                    In the download folder, run the command below. Compare all
                    64 characters with the expected digest before extracting. If
                    they differ, stop.
                  </p>
                  <Command
                    label={platform === "windows" ? "PowerShell" : "Terminal"}
                    text={hashCommands[platform] + " " + path.split("/").pop()}
                  />
                  <Command label="Expected digest" text={sha256} />
                </details>
              </div>
            );
          })}
        </div>
        <p>
          All three packages come from{" "}
          <a href={`${REPOSITORY}/commit/${CLIENT_REVISION}`}>
            revision {CLIENT_REVISION.slice(0, 8)}
          </a>{" "}
          dated {CLIENT_DATE}. Each ZIP includes the command-line client and an
          optional Chinese desktop console.
        </p>
      </Part>
      <Part title="Prepare your node">
        <p>
          <strong>
            Before upgrading, stop the node and back up its entire data
            directory.
          </strong>{" "}
          Keep wallet backups separate. This client requires{" "}
          <code>rld-pow/3</code> on every peer and does not convert unsupported
          databases. Start with a fresh directory or{" "}
          <a href="/developers#full-recovery">restore a complete backup</a> into
          a new one.
        </p>
        <p>
          The default network is <code>open-research</code>. Select{" "}
          <code>--testnet</code> for the separate test network. Keep each
          network in its own directory.
        </p>
      </Part>
      <Part title="What you can test">
        <p>
          Nodes send signatures in binary, reuse transactions during block relay
          and share repeated public keys across archived blocks. An unpruned
          node keeps every signature and can rebuild all stored branches
          offline. See the{" "}
          <a href="/network#client-trials">local test results</a>.
        </p>
        <p>
          These ZIPs cannot start a monetary mainnet. To test the rules locally,
          run the <a href="/developers#participate">four-node exercise</a> from
          the source repository. It selects <code>--mainnet-candidate</code> on
          the command line with a temporary start time, new wallets and an empty
          ledger. No test balances carry over.
        </p>
        <details>
          <summary>Which signing keys can I use?</summary>
          <p>
            ML-DSA-65 remains the default. From block 3, the rehearsal also
            accepts SLH-DSA-SHA2-192s signatures. To switch, create a new wallet
            and transfer funds to its address on the same network. The larger
            signatures leave room for fewer transfers per block.
          </p>
          <p>
            The separate <code>--rotation</code> exercise still tests ML-DSA-87.
            The default research and test networks keep their existing rules.
          </p>
          <a href={`${REPOSITORY}/blob/${CLIENT_REVISION}/spec/SPENDING.md`}>
            Read the spending rules
          </a>
        </details>
      </Part>
      <Part title="Check before starting">
        <p>
          Extract the verified ZIP. In that folder, check that the domain is{" "}
          <code>open-research</code>, the monetary flag is <code>false</code>{" "}
          and the <code>alpn</code> field is <code>rld-pow/3</code>. Compare the{" "}
          <a href="/developers#install">full network ID</a>.
        </p>
        <Command label="Windows · PowerShell" text={".\\rld.exe network"} />
        <Command label="macOS and Linux" text={"chmod +x rld\n./rld network"} />
      </Part>
      <Part title="Start locally">
        <p>
          Choose a fresh directory. The following commands start one node on
          this machine, with mining off. It will stay isolated until you{" "}
          <a href="/developers#run-a-node">connect a peer</a>.
        </p>
        <Command
          label="Windows · PowerShell"
          text={".\\rld.exe node --data var/a --listen 127.0.0.1:9736"}
        />
        <Command
          label="macOS and Linux"
          text="./rld node --data var/a --listen 127.0.0.1:9736"
        />
        <p>
          For the desktop console, stop the command-line node first. Install
          Python 3.10 or later with Tk, then run{" "}
          <code>python open_node.py</code> on Windows or{" "}
          <code>python3 open_node.py</code> on macOS and Linux. Mining requires
          only a <a href="/developers#mining">public reward address</a>.
        </p>
        <a
          href={`${REPOSITORY}/blob/${CLIENT_REVISION}/docs/OPERATIONS.zh-CN.md`}
        >
          ZIP operator manual · 中文
        </a>
      </Part>
    </Guide>
  );
}
