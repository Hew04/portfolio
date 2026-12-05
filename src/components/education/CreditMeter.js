import clsx from "clsx";

// Blue hatching on the track's colour (bg-base, also in the legend): credits being earned this semester
const hatched = "bg-base bg-[repeating-linear-gradient(135deg,var(--primary)_0_2px,transparent_2px_6px)]";

/**
 * Progress towards a degree's credits, as a printed gauge with LevelMeter's track
 * (rounded-xs, ink border, bg-base): solid blue for completed credits, hatched blue
 * for credits in progress, the empty track for the rest. 1px ink lines mark where
 * each part ends. A legend underneath names both parts with their credits.
 * Screen readers hear the label and e.g. "71 of 120 credits completed, 17 in progress".
 *
 * @param {{
 *   completed: number,
 *   inProgress: number,
 *   total: number,
 *   labelledBy: string,   // id of the visible heading that names the meter
 * }} props
 */
export default function CreditMeter({ completed, inProgress, total, labelledBy, className }) {
  const width = (credits) => `${(credits / total) * 100}%`;
  const parts = [
    { credits: completed, label: "Completed", fill: "bg-primary" },
    { credits: inProgress, label: "In progress", fill: hatched },
  ].filter(({ credits }) => credits > 0);

  return (
    <div className={className}>
      <div
        role="meter"
        aria-labelledby={labelledBy}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={completed}
        aria-valuetext={`${completed} of ${total} credits completed, ${inProgress} in progress`}
        className="flex h-3.5 overflow-hidden rounded-xs border border-ink bg-base"
      >
        {parts.map(({ credits, label, fill }) => (
          <div key={label} className={clsx("h-full shrink-0 border-r border-ink", fill)} style={{ width: width(credits) }} />
        ))}
      </div>

      <ul className="mt-2.5 flex flex-wrap gap-x-6 gap-y-1.5 font-mono text-label tracking-[0.14em] text-subtext1 uppercase">
        {parts.map(({ credits, label, fill }) => (
          <li key={label} className="flex items-center gap-2">
            <span aria-hidden="true" className={clsx("size-3.5 shrink-0 rounded-xs border border-ink", fill)} />
            <span>
              {label} <span aria-hidden="true">·</span> {credits}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
