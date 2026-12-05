"use client";

import { useId, useRef, useState } from "react";
import clsx from "clsx";
import { Search } from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

const caption = "font-mono text-label font-bold text-subtext1 uppercase";

// Filter chips (docs/design-language.md §5): printer's keys; the chosen one stays pressed in, filled with ink.
// 44px tall, like the search box: a comfortable touch target
const chip =
  "inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-xs border border-ink px-4 py-2 font-mono text-label font-bold uppercase transition duration-75 ease-out select-none has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-primary";
const chipIdle = "bg-mantle text-text shadow-press-sm hover:translate-x-px hover:translate-y-px hover:shadow-press-xs";
const chipChosen = "translate-x-0.5 translate-y-0.5 bg-text text-base";

/**
 * The project grid with filter chips (one type at a time) and a search box.
 * Filtering runs in the browser. The server renders every card and passes it in
 * as `projects[].card`, so cards stay server components and the full list still
 * shows without JavaScript.
 *
 * The chips are a native radio group: Tab reaches the group, arrow keys change the type.
 *
 * @param {{
 *   categories: string[],  // in display order; types with no projects are left out
 *   projects: { slug: string, category: string, text: string, card: React.ReactNode }[],
 *     // text: lowercase words the search looks through (title, summary, tags…)
 * }} props
 */
export default function ProjectBrowser({ categories, projects }) {
  const id = useId();
  const search = useRef(null);
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const options = [
    { value: "All", count: projects.length },
    ...categories
      .map((value) => ({ value, count: projects.filter((project) => project.category === value).length }))
      .filter(({ count }) => count > 0),
  ];

  // Every word typed must appear somewhere in the project's text
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = projects.filter(
    (project) =>
      (category === "All" || project.category === category) && words.every((word) => project.text.includes(word)),
  );

  const clear = () => {
    setCategory("All");
    setQuery("");
    search.current?.focus(); // the Clear button disappears, so put focus somewhere useful
  };

  return (
    <>
      <div className="mb-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <fieldset>
          <legend className={caption}>Filter by type</legend>
          <div className="mt-2 flex flex-wrap gap-2.5">
            {options.map(({ value, count }) => (
              <label key={value} className={clsx(chip, category === value ? chipChosen : chipIdle)}>
                <input
                  type="radio"
                  name={`${id}-type`}
                  value={value}
                  checked={category === value}
                  onChange={() => setCategory(value)}
                  className="sr-only"
                />
                {value} <span className="tabular-nums">({count})</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="md:w-80">
          <label htmlFor={`${id}-search`} className={clsx(caption, "block")}>
            Search
          </label>
          <div className="relative mt-2">
            <Search
              aria-hidden="true"
              size={18}
              className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-subtext1"
            />
            <input
              ref={search}
              id={`${id}-search`}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Title, course, tag or tool"
              autoComplete="off"
              spellCheck={false}
              className="h-11 w-full rounded-xs border border-ink bg-base pr-3 pl-10 font-body text-text placeholder:text-subtext1 focus:shadow-press-sm"
            />
          </div>
        </div>
      </div>

      {/* Announced to screen readers whenever the results change */}
      <p aria-live="polite" className={clsx(caption, "mb-6")}>
        Showing {shown.length} of {projects.length} {projects.length === 1 ? "project" : "projects"}
      </p>

      {shown.length > 0 ? (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map(({ slug, card }) => (
            // grid: the card fills the cell, so cards in a row are the same height
            <li key={slug} className="grid">
              {card}
            </li>
          ))}
        </ul>
      ) : (
        <Card className="text-center">
          <p className="text-h3">No projects match.</p>
          <p className="mt-2 text-subtext1">Try another type, or a different word.</p>
          <Button variant="outline" size="sm" onClick={clear} className="mt-5">
            Clear filters
          </Button>
        </Card>
      )}
    </>
  );
}
