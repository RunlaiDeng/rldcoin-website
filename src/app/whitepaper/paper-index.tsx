"use client";

import { ChevronDown, List } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import css from "./reader.module.css";

type Section = { id: string; text: string; subsection?: boolean };

export function PaperIndex({ sections }: { sections: Section[] }) {
  const [current, setCurrent] = useState(0);
  const sidebar = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const headings = sections.map(({ id }) => document.getElementById(id)!);
    const update = () => {
      const offset = Math.min(window.innerHeight / 4, 150);
      let index = 0;
      while (headings[index + 1]?.getBoundingClientRect().top <= offset)
        index++;
      setCurrent(index);
    };
    const closeOutside = (event: PointerEvent) => {
      if (panel.current?.open && !panel.current.contains(event.target as Node))
        panel.current.open = false;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    document.addEventListener("pointerdown", closeOutside);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      document.removeEventListener("pointerdown", closeOutside);
    };
  }, [sections]);

  useEffect(() => {
    const list = sidebar.current;
    const link = list?.querySelector<HTMLElement>("[aria-current]");
    if (!list || !link || !list.offsetHeight) return;
    const { top, bottom } = link.getBoundingClientRect();
    const bounds = list.getBoundingClientRect();
    if (top < bounds.top) list.scrollTop -= bounds.top - top;
    if (bottom > bounds.bottom) list.scrollTop += bottom - bounds.bottom;
  }, [current]);

  const links = sections.map(({ id, text, subsection }, index) => (
    <a
      key={id}
      href={"#" + id}
      className={subsection ? css.subsection : undefined}
      aria-current={current === index ? "location" : undefined}
      onClick={() => {
        if (panel.current) panel.current.open = false;
      }}
    >
      {text}
    </a>
  ));

  return (
    <>
      <aside className={css.rail}>
        <p>Contents</p>
        <nav ref={sidebar} aria-label="Paper contents">
          {links}
        </nav>
      </aside>
      <details
        ref={panel}
        data-paper-index=""
        className={css.mobile}
        onKeyDown={(event) => {
          if (event.key === "Escape" && panel.current?.open) {
            panel.current.open = false;
            panel.current.querySelector("summary")?.focus();
          }
        }}
      >
        <summary>
          <List aria-hidden size={18} /> Contents
          <span>{sections[current].text}</span>
          <ChevronDown aria-hidden size={17} />
        </summary>
        <nav aria-label="Paper contents on mobile">{links}</nav>
      </details>
    </>
  );
}
