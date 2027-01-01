import { ArrowRight } from "lucide-react";
import s from "./home.module.css";
export default function NotFound() {
  return (
    <div className={s.forum}>
      <div className={"shell " + s.block}>
        <p className={s.caps}>Error 404</p>
        <h1>Page not found.</h1>
        <div className={s.actions}>
          <a href="/" className={s.primary}>
            Back to Rldcoin <ArrowRight size={17} />
          </a>
          <a href="/resources" className={s.secondary}>
            Browse resources
          </a>
        </div>
      </div>
    </div>
  );
}
