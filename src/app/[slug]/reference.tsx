import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import s from "./guide.module.css";

type ReferenceLink = readonly [label: string, href: string];

export function Guide({
  category,
  title,
  intro,
  links,
  children,
}: {
  category: string;
  title: string;
  intro: ReactNode;
  links?: readonly ReferenceLink[];
  children: ReactNode;
}) {
  return (
    <article className={`shell ${s.page}`}>
      <header className={s.heading}>
        <div className={s.tag}>
          <a href="/">Rldcoin</a> / {category}
        </div>
        <h1>{title}</h1>
        <p>{intro}</p>
        {links && (
          <nav aria-label="Page shortcuts">
            {links.map(([name, href]) => (
              <a key={href} href={href}>
                {name} <ArrowRight size={16} aria-hidden />
              </a>
            ))}
          </nav>
        )}
      </header>
      {children}
    </article>
  );
}

export function Part({
  title,
  id,
  children,
}: {
  title: string;
  id?: string;
  children: ReactNode;
}) {
  return (
    <section className={s.part} id={id}>
      <h2>{title}</h2>
      <div className={s.copy}>{children}</div>
    </section>
  );
}

export function Links({ items }: { items: readonly ReferenceLink[] }) {
  return (
    <ul className={s.list}>
      {items.map(([name, href]) => {
        const Arrow = href.startsWith("https:") ? ArrowUpRight : ArrowRight;
        return (
          <li key={href}>
            <a href={href}>
              {name}
              <Arrow size={18} aria-hidden />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function Facts({
  items,
}: {
  items: readonly (readonly [string, ReactNode])[];
}) {
  return (
    <dl className={s.facts}>
      {items.map(([key, value]) => (
        <div key={key}>
          <dt>{key}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
