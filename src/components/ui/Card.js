import clsx from "clsx";

/**
 * A letterpress panel: ink border, near-square corners, hard offset shadow.
 * `interactive` adds the press effect, for cards that are one big link: give the
 * card's main link `after:absolute after:inset-0` so the whole card is clickable.
 *
 * @param {{ as?: React.ElementType, interactive?: boolean }} props
 */
export default function Card({ as: Tag = "div", interactive = false, className, children, ...props }) {
  return (
    <Tag
      className={clsx(
        "rounded-xs border border-ink bg-mantle p-6 shadow-press",
        interactive &&
          "relative transition duration-75 ease-out hover:translate-x-px hover:translate-y-px hover:shadow-press-sm has-focus-visible:translate-x-px has-focus-visible:translate-y-px has-focus-visible:shadow-press-sm",
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
