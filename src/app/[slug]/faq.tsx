"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { Guide, Part } from "./reference";
import s from "./guide.module.css";

const groups = [
  ["Getting started", [1, 2, 3, 4, 10]],
  ["Money and mining", [0, 5, 6, 7, 8, 9]],
  ["Trust and recovery", [11, 12, 13, 14, 15]],
  ["Future applications", [16, 17, 18]],
] as const;

export function Faq({
  entries,
}: {
  entries: readonly (readonly [string, string])[];
}) {
  const [query, setQuery] = useState("");
  const terms = query.trim().toLowerCase().split(/\s+/);
  const matches = groups
    .map(([title, ids]) => ({
      title,
      items: ids
        .map((i) => entries[i])
        .filter(([question, answer]) => {
          const body = `${title} ${question} ${answer}`.toLowerCase();
          return terms.every((term) => body.includes(term));
        }),
    }))
    .filter(({ items }) => items.length);
  const count = matches.reduce((total, { items }) => total + items.length, 0);
  return (
    <Guide
      category="FAQ"
      image="aurora"
      title="Questions and answers"
      intro="Find out how to run a node, check a payment or recover a ledger."
      tools={
        <>
          <label className={s.search}>
            <Search size={19} aria-hidden />
            <input
              type="search"
              placeholder="Search questions and answers"
              aria-label="Search questions and answers"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <span role="status" className={s.searchCount}>
            {query.trim()
              ? count === 1
                ? "1 result"
                : `${count} results`
              : `${entries.length} questions`}
          </span>
        </>
      }
    >
      {count === 0 ? (
        <Part title="No matches">
          <p>
            Try a shorter search or <a href="/forum">ask in the forum</a>.
          </p>
          <button type="button" onClick={() => setQuery("")}>
            Show all questions
          </button>
        </Part>
      ) : (
        matches.map(({ title, items }) => (
          <Part key={title} title={title}>
            {items.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </Part>
        ))
      )}
    </Guide>
  );
}
