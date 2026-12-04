import Link from "next/link";
import clsx from "clsx";
import { asset } from "@/lib/asset";

const base =
  "inline-flex items-center justify-center gap-2 rounded-xs border font-mono text-button font-bold uppercase no-underline cursor-pointer transition duration-75 ease-out disabled:pointer-events-none disabled:opacity-45";

// The letterpress "key": sinks 1px on hover and 2px on press while its shadow shrinks.
const press =
  "shadow-press-sm hover:translate-x-px hover:translate-y-px hover:shadow-press-xs active:translate-x-0.5 active:translate-y-0.5 active:shadow-none";

const variants = {
  primary: clsx("border-ink bg-primary text-on-primary", press),
  outline: clsx("border-ink bg-mantle text-text hover:bg-surface0", press),
  ghost: "border-transparent bg-transparent text-link hover:border-ink hover:bg-mantle",
};

// md and icon are 44px: a comfortable touch target (Fitts's law, WCAG 2.5.8)
const sizes = {
  sm: "min-h-9 px-3.5 py-1.5",
  md: "min-h-11 px-5.5 py-2.5",
  icon: "size-11 shrink-0 p-0", // square, for icon-only buttons: always pass aria-label
};

const isExternal = (href) => /^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith("//");
const isFile = (href) => /\.[a-z0-9]+$/i.test(href.split(/[?#]/)[0]);

/**
 * A button, or a link styled as one when `href` is given.
 * - Page routes ("/projects") render next/link, which adds the base path itself.
 * - Files in public/ ("/cv.pdf") render <a> with asset(), so don't call asset() yourself.
 * - External, mailto: and tel: links render a plain <a>.
 *
 * @param {{ variant?: "primary" | "outline" | "ghost", size?: "sm" | "md" | "icon", href?: string }} props
 */
export default function Button({ variant = "primary", size = "md", href, className, children, ...props }) {
  const classes = clsx(base, variants[variant], sizes[size], className);

  if (href === undefined) {
    return (
      <button type="button" className={classes} {...props}>
        {children}
      </button>
    );
  }
  if (isExternal(href)) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }
  if (isFile(href)) {
    return (
      <a href={asset(href)} className={classes} {...props}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
