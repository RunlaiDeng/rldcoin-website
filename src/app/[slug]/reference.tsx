import { Children, isValidElement, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, ArrowDown, ArrowUp } from "lucide-react";
import { GuideIndex } from "./guide-index";
import s from "./guide.module.css";

type ReferenceLink = readonly [label: string, href: string];

const images = {
  earth: ["earth-iss-day", "Earth", "ISS"],
  clouds: ["earth-iss-clouds", "Cloud cover", "ISS"],
  aurora: ["earth-iss-aurora", "Aurora", "ISS"],
  jupiter: ["juno-jupiter-color", "Jupiter", "Juno"],
  mars: ["mars-horizon", "Mars", "Perseverance"],
} as const;

type PartProps = { title: string; id?: string; children: ReactNode };

function sectionId({ id, title }: PartProps) {
  return (
    id ??
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/-$/, "")
  );
}

function Orbit({ image }: { image: keyof typeof images }) {
  const [file, name, mission] = images[image];
  return (
    <figure className={s.orbit}>
      <img src={`/images/${file}.jpg`} alt="" width={720} height={720} />
      <svg viewBox="0 0 440 320" fill="none" aria-hidden="true">
        <circle cx="220" cy="160" r="145" stroke="currentColor" opacity=".3" />
        <circle
          cx="220"
          cy="160"
          r="151"
          stroke="currentColor"
          opacity=".45"
          strokeDasharray="1 9"
        />
        <g transform="rotate(-24 220 160)">
          <path
            d="M 7 160 A 213 65 0 0 0 433 160"
            stroke="var(--gold)"
            opacity=".72"
          />
          <path
            d="M 7 160 A 213 65 0 0 1 102 106 M 338 106 A 213 65 0 0 1 433 160"
            stroke="currentColor"
            opacity=".56"
          />
          <circle cx="398" cy="195.7" r="4" fill="var(--gold)" />
          <circle
            cx="398"
            cy="195.7"
            r="9"
            stroke="var(--gold)"
            opacity=".55"
          />
        </g>
      </svg>
      <figcaption>
        {name}
        <span />
        {mission}
      </figcaption>
    </figure>
  );
}

export function Guide({
  category,
  title,
  intro,
  image = "earth",
  links,
  children,
  tools,
}: {
  category: string;
  title: string;
  intro: ReactNode;
  image?: keyof typeof images;
  links?: readonly ReferenceLink[];
  children: ReactNode;
  tools?: ReactNode;
}) {
  const sections = Children.toArray(children).flatMap((child) =>
    isValidElement<PartProps>(child) && child.type === Part
      ? [{ title: child.props.title, id: sectionId(child.props) }]
      : [],
  );
  return (
    <article id="guide-top" className={`shell ${s.page}`}>
      <header className={s.heading}>
        <div className={s.heroCopy}>
          <div className={s.tag}>
            <a href="/">Rldcoin</a>
            <span aria-hidden>/</span>
            {category}
          </div>
          <h1>{title}</h1>
          <p>{intro}</p>
          {links && (
            <nav aria-label="Page shortcuts">
              {links.map(([name, href]) => {
                const Arrow = href.startsWith("#")
                  ? ArrowDown
                  : href.startsWith("https:")
                    ? ArrowUpRight
                    : ArrowRight;
                return (
                  <a key={href} href={href}>
                    {name}
                    <Arrow size={16} aria-hidden />
                  </a>
                );
              })}
            </nav>
          )}
          {tools}
        </div>
        <Orbit image={image} />
      </header>
      <div className={s.reading}>
        <GuideIndex sections={sections} />
        <div className={s.chapters}>{children}</div>
      </div>
      <div className={s.exit}>
        <a href="#guide-top">
          <ArrowUp size={16} aria-hidden /> Back to top
        </a>
        <a href="/forum">
          Join the forum <ArrowUpRight size={16} aria-hidden />
        </a>
      </div>
    </article>
  );
}

export function Part(props: PartProps) {
  return (
    <section className={s.part} id={sectionId(props)}>
      <h2>{props.title}</h2>
      <div className={s.copy}>{props.children}</div>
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
