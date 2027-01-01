"use client";

import { useEffect, useState, useId } from "react";
import { ChevronDown } from "lucide-react";
import s from "./guide.module.css";

type Section = { title: string; id: string };

export function GuideIndex({ sections }: { sections: Section[] }) {
  const id = useId();
  const [expanded, toggle] = useState(false);
  const [current, select] = useState("");
  useEffect(() => {
    const targets = sections.map(({ id }) => document.getElementById(id));
    let frame = 0;
    const update = () => {
      frame = 0;
      const edge = Math.min(window.innerHeight / 3, 175);
      let active = targets[0];
      for (const item of targets) {
        if (!item || item.getBoundingClientRect().top > edge) break;
        active = item;
      }
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 1
      )
        active = targets.at(-1) ?? null;
      select(active?.id ?? "");
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      window.removeEventListener("scroll", schedule);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [sections]);

  return (
    <nav className={s.index} aria-label="On this page">
      {sections.length > 0 && (
        <>
          <p>On this page</p>
          <button
            type="button"
            aria-controls={id}
            aria-expanded={expanded}
            onClick={() => toggle(!expanded)}
          >
            On this page <ChevronDown size={17} aria-hidden />
          </button>
          <div id={id}>
            {sections.map(({ title, id }) => (
              <a
                href={`#${id}`}
                key={id}
                aria-current={current === id ? "location" : undefined}
                onClick={() => toggle(false)}
              >
                {title}
              </a>
            ))}
          </div>
        </>
      )}
    </nav>
  );
}
