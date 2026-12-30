import { ArrowUpRight, MessagesSquare, MessageSquareCode } from "lucide-react";
import { pageMetadata, REPOSITORY, WEBSITE_REPOSITORY } from "@/lib/site";
import s from "../home.module.css";
export const metadata = pageMetadata(
  "Forum",
  "Join the Rldcoin forum or open a discussion about protocol research and the website on GitHub.",
  "/forum",
);
export default function Forum() {
  return (
    <section className={"shell " + s.forum}>
      <p className={s.caps}>Rldcoin &nbsp; / &nbsp; Community</p>
      <h1>Forum</h1>
      <p>
        Talk with other Rldcoin contributors. If the forum is unavailable, use
        GitHub Issues to ask a question or report a problem.
      </p>
      <div className={s.shelf}>
        <div>
          <MessagesSquare />
          <h2>Rldcoin forum</h2>
          <p>
            Community conversations about currency design, node operation and
            future payment systems.
          </p>
          <a href="https://forum.rldcoin.com/">
            forum.rldcoin.com <ArrowUpRight size={18} />
          </a>
        </div>
        <div>
          <MessageSquareCode />
          <h2>GitHub Issues</h2>
          <p>
            Use the protocol repository for node questions and proposals, or the
            website repository for corrections to these pages.
          </p>
          <a href={REPOSITORY + "/issues"}>
            Protocol <ArrowUpRight size={18} />
          </a>
          <a href={WEBSITE_REPOSITORY + "/issues"}>
            Website <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
      <p>
        Posts are public. Keep private keys, wallet files and passwords out of
        your reports.
      </p>
    </section>
  );
}
