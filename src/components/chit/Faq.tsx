"use client";

import { useId, useState } from "react";
import { FAQ } from "@/data/chit";

/** Common questions with a search box that filters them as you type. */
export function Faq() {
  const searchId = useId();
  const [search, setSearch] = useState("");

  const wanted = search.trim().toLowerCase();
  const matches = FAQ.map(([question, answer]) => `${question}${answer}`.toLowerCase().includes(wanted));
  const anyMatch = matches.some(Boolean);

  return (
    <div className="card">
      <label htmlFor={searchId} className="eyebrow faq-label">
        Common questions
      </label>
      <input
        className="faq-search"
        id={searchId}
        type="search"
        placeholder="Search questions, for example dividend"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />
      <div>
        {FAQ.map(([question, answer], index) => (
          <details key={question} open={index === 0 ? true : undefined} hidden={!matches[index]}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
      <p className="note" role="status" hidden={anyMatch}>
        No question matches that. Try a shorter word.
      </p>
    </div>
  );
}
