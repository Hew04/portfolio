import clsx from "clsx";

const variants = {
  outline: "bg-transparent text-text",
  solid: "bg-text text-base",
  primary: "bg-primary text-on-primary",
};

/**
 * A small typeset tag for categories, tech stacks and years.
 *
 * @param {{ variant?: "outline" | "solid" | "primary" }} props
 */
export default function Badge({ variant = "outline", className, children, ...props }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1 rounded-xs border border-ink px-2.5 py-0.5 font-mono text-label font-bold tracking-widest uppercase",
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
