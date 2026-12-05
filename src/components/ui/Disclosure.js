// + shows while closed, − while open. The selector looks only at this disclosure's own <details>,
// so a closed one nested inside an open one still shows + (group-open: would match any open ancestor)
const plus = "[details[open]>summary>*>&]:hidden";
const minus = "hidden [details[open]>summary>*>&]:inline";

/**
 * A native <details> disclosure (docs/design-language.md §5): the whole summary row
 * is the toggle, with a mono blue + (closed) or − (open) on its right. It's closed
 * unless `open` is set. Tab reaches the row and Enter or Space opens and closes it;
 * screen readers hear whether it's expanded. No JavaScript, so it's a server component.
 *
 * It draws no rules of its own: the parent adds them, e.g. `className="border-y
 * border-dotted border-surface1"` for one, or `divide-y divide-dotted divide-surface1`
 * on a stack of them.
 *
 * @param {{
 *   summary: React.ReactNode,  // the row's content (plain text or inline elements, no headings or links)
 *   open?: boolean,
 * }} props
 */
export default function Disclosure({ summary, open = false, className, children }) {
  return (
    <details open={open} className={className}>
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-4 py-2 transition-colors duration-150 hover:text-link [&::-webkit-details-marker]:hidden">
        <span className="min-w-0 flex-1">{summary}</span>
        <span aria-hidden="true" className="w-4 shrink-0 text-center font-mono text-xl leading-none font-bold text-link">
          <span className={plus}>+</span>
          <span className={minus}>−</span>
        </span>
      </summary>
      <div className="pt-1 pb-4">{children}</div>
    </details>
  );
}
