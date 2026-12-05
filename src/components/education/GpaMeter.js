import clsx from "clsx";

/** The GPA scale: Malaysian universities grade out of 4.00 */
export const GPA_SCALE = 4;

/**
 * A GPA as a printed gauge in the credits meter's style (a 14px track: rounded-xs,
 * ink border, bg-base) with a solid blue fill up to the GPA, out of 4.00. A 1px ink
 * line ends the fill unless it's full.
 *
 * It only repeats the number written next to it, so it's hidden from screen readers,
 * which read that number instead.
 *
 * @param {{ gpa: number }} props
 */
export default function GpaMeter({ gpa, className }) {
  const full = gpa >= GPA_SCALE;
  return (
    <div aria-hidden="true" className={clsx("h-3.5 overflow-hidden rounded-xs border border-ink bg-base", className)}>
      <div
        className={clsx("h-full bg-primary", !full && "border-r border-ink")}
        style={{ width: `${(Math.min(gpa, GPA_SCALE) / GPA_SCALE) * 100}%` }}
      />
    </div>
  );
}
