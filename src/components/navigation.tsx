"use client";

import { ArrowUpRight, ArrowDownToLine, Menu, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { REPOSITORY } from "@/lib/site";

const entries = [
  ["Overview", "/#protocol"],
  ["The vision", "/#vision"],
  ["Bitcoin comparison", "/#bitcoin"],
  ["Goals", "/#goals"],
  ["Payment journey", "/#voyage"],
  ["White paper", "/whitepaper"],
  ["Test client", "/download"],
  ["Node guide", "/developers"],
  ["Research results", "/network"],
  ["GitHub", REPOSITORY],
] as const;

export function Navigation() {
  const path = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const panel = menu.current!;
    const outside = (event: Event) => {
      if (!panel.contains(event.target as Node)) panel.open = false;
    };
    const escape = (event: KeyboardEvent) => {
      if (panel.open && event.key === "Escape") {
        panel.open = false;
        panel.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  function link([label, href]: readonly [string, string]) {
    return (
      <a
        key={href}
        href={href}
        aria-current={href === path ? "page" : undefined}
        onClick={() => {
          if (menu.current) menu.current.open = false;
        }}
      >
        {label} {href === REPOSITORY && <ArrowUpRight aria-hidden size={15} />}
      </a>
    );
  }
  return (
    <nav aria-label="Main navigation">
      <div className="primary-nav">
        {entries
          .filter(([, href]) =>
            ["/#protocol", "/#bitcoin", "/#goals", "/whitepaper"].includes(
              href,
            ),
          )
          .map(link)}
      </div>
      {link(["Forum", "/forum"])}
      <div className="nav-tools">
        {link(["GitHub", REPOSITORY])}
        <a className="download-nav" href="/download">
          <ArrowDownToLine aria-hidden size={16} /> Test client
        </a>
      </div>
      <details ref={menu} className="mobile-nav">
        <summary aria-label="Navigation menu">
          <Menu aria-hidden />
          <X aria-hidden />
        </summary>
        <div>{entries.map(link)}</div>
      </details>
    </nav>
  );
}
