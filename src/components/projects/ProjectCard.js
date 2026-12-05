import Link from "next/link";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import Frame from "@/components/ui/Frame";

/**
 * A project teaser: thumbnail, year · category (and a status badge such as "In progress"),
 * title, course · team, summary and tags.
 * The title link is stretched over the card, so the whole card is clickable
 * while screen readers hear a single, meaningful link (the project title).
 *
 * @param {{ project: object, headingLevel?: "h2" | "h3" }} props
 */
export default function ProjectCard({ project, headingLevel: Heading = "h3" }) {
  const { slug, title, category, year, course, team, status, summary, thumbnail, tags } = project;
  const context = [course, team].filter(Boolean);

  return (
    <Card as="article" interactive flush className="flex flex-col overflow-hidden">
      <Frame
        bare
        src={thumbnail?.src}
        alt={thumbnail?.alt ?? ""}
        sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
        className="border-b border-ink"
      />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          <p className="font-mono text-label font-bold text-subtext1 uppercase">
            {year} <span aria-hidden="true">·</span> {category}
          </p>
          {status && <Badge variant="primary">{status}</Badge>}
        </div>
        <Heading className="mt-2 text-h3">
          <Link href={`/projects/${slug}`} className="no-underline after:absolute after:inset-0 hover:text-link">
            {title}
          </Link>
        </Heading>
        {context.length > 0 && (
          // Lighter than the eyebrow (not bold), like the breadcrumb
          <p className="mt-1.5 font-mono text-label tracking-[0.14em] text-subtext1 uppercase">
            {context.map((part, i) => (
              <span key={part}>
                {i > 0 && <span aria-hidden="true"> · </span>}
                {part}
              </span>
            ))}
          </p>
        )}
        <p className="mt-3 flex-1 text-subtext1">{summary}</p>
        {tags?.length > 0 && (
          // li is flex so it's exactly as tall as its badge: the gap is 8px across and down
          <ul aria-label="Tags" className="mt-4 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li key={tag} className="flex">
                <Badge>{tag}</Badge>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Card>
  );
}
