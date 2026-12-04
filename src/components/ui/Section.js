import clsx from "clsx";

/**
 * A page section on the shared content column (max-w-page, 16px/28px gutters)
 * with consistent vertical rhythm. `ruled` draws the 1px ink rule above it that
 * separates sections, like the columns of a printed page.
 *
 * @param {{ as?: React.ElementType, ruled?: boolean }} props
 */
export default function Section({ as: Tag = "section", ruled = false, className, children, ...props }) {
  return (
    <Tag className="mx-auto w-full max-w-page px-4 sm:px-7" {...props}>
      <div className={clsx("py-10 sm:py-14", ruled && "border-t border-ink", className)}>{children}</div>
    </Tag>
  );
}
