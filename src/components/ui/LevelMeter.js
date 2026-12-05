"use client";

import { useEffect, useRef } from "react";
import clsx from "clsx";

/**
 * A printed gauge for a level out of `max` (default 3): a 10px ink-bordered track,
 * split into equal segments by 1px ink lines, with a square-ended blue fill.
 * It's a role="meter", so screen readers hear the label and the level word
 * (`valueText`), never a percentage.
 *
 * Motion (docs/design-language.md §7): when the meter is below the fold as the
 * page loads, it empties, then fills to its level (0.7s ease-out, after `delay`
 * ms) the first time it scrolls into view. The server renders it already filled,
 * so before JavaScript runs, with reduced motion, or when it's on screen from the
 * start, it just shows its level and never looks empty.
 *
 * @param {{
 *   value: number,      // 1 … max
 *   max?: number,
 *   label: string,      // e.g. "Mandarin proficiency"
 *   valueText: string,  // the level in words, e.g. "Fluent"
 *   delay?: number,     // ms before the fill starts, to stagger a row of meters
 * }} props
 */
export default function LevelMeter({ value, max = 3, label, valueText, delay = 0, className }) {
  const meter = useRef(null);

  useEffect(() => {
    const element = meter.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Already visible: leave it full rather than flash it empty and refill
    const { top, bottom } = element.getBoundingClientRect();
    if (top < window.innerHeight && bottom > 0) return;

    element.dataset.state = "empty";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.dataset.state = "filled";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px" }, // fill once it's a little way into the screen
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={meter}
      role="meter"
      aria-label={label}
      aria-valuemin={1}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-valuetext={valueText}
      style={{ "--level": `${(value / max) * 100}%`, "--delay": `${delay}ms` }}
      className={clsx("group relative h-2.5 overflow-hidden rounded-xs border border-ink bg-base", className)}
    >
      <div className="h-full w-(--level) bg-primary transition-[width] delay-(--delay) duration-700 ease-out group-data-[state=empty]:w-0 group-data-[state=empty]:transition-none" />
      {/* Segment dividers, drawn over the fill */}
      {Array.from({ length: max - 1 }, (_, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="absolute inset-y-0 w-px bg-ink"
          style={{ left: `${((i + 1) / max) * 100}%` }}
        />
      ))}
    </div>
  );
}
