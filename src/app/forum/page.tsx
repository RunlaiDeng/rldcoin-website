import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  pageMetadata,
  FORUM,
  REPOSITORY,
  WEBSITE_REPOSITORY,
} from "@/lib/site";
import s from "../home.module.css";

export const metadata = pageMetadata(
  "Forum",
  "Join the Rldcoin forum or ask a question about the research node on GitHub.",
  "/forum",
);

export default function Forum() {
  return (
    <>
      <section className={s.forum}>
        <div className={"shell " + s.block}>
          <p className={s.caps}>Community</p>
          <h1>
            Rldcoin <em>Forum</em>
          </h1>
          <p className={s.lead}>
            Ask how to run a node, share a test or discuss a proposal. If the
            forum is unavailable, the same project accepts questions on GitHub.
          </p>
          <div className={s.actions}>
            <a className={s.primary} href={FORUM}>
              forum.rldcoin.com <ArrowUpRight size={17} />
            </a>
            <a className={s.secondary} href={REPOSITORY + "/issues"}>
              GitHub Issues <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>
      <div className={"shell " + s.help}>
        <section>
          <h2>Testing a node?</h2>
          <p>
            Include your operating system, client version and the steps you
            took. Posts are public. Keep private keys, wallet files, backups and
            passwords out of your report.
          </p>
          <a className={s.inline} href="/developers">
            Run through the guide <ArrowRight size={16} />
          </a>
        </section>
        <section>
          <h2>Found a mistake?</h2>
          <p>
            For a broken link or correction to the white paper, send the page
            address or section number to the website project.
          </p>
          <a className={s.inline} href={WEBSITE_REPOSITORY + "/issues"}>
            Report a website issue <ArrowUpRight size={16} />
          </a>
        </section>
      </div>
    </>
  );
}
