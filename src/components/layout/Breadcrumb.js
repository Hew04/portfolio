import Link from "next/link";
import { navigation } from "@/data/navigation";

/**
 * Breadcrumb trail for inner pages; "Home" is added automatically.
 * The last item is the current page and needs no href:
 *   <Breadcrumb items={[{ label: "Projects", href: "/projects" }, { label: project.title }]} />
 *
 * @param {{ items: { label: string, href?: string }[] }} props
 */
export default function Breadcrumb({ items }) {
  const trail = [navigation[0], ...items];

  return (
    <nav aria-label="Breadcrumb" className="mx-auto w-full max-w-page px-4 pt-6 sm:px-7">
      <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-label tracking-[0.14em] text-subtext1 uppercase">
        {trail.map(({ label, href }, i) => {
          const last = i === trail.length - 1;
          return (
            <li key={`${label}-${i}`} className="flex items-center gap-2.5">
              {i > 0 && (
                <span aria-hidden="true" className="text-overlay0">
                  /
                </span>
              )}
              {last || !href ? (
                <span aria-current={last ? "page" : undefined} className={last ? "text-text" : undefined}>
                  {label}
                </span>
              ) : (
                <Link href={href} className="py-1 text-subtext1 no-underline hover:text-link">
                  {label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
