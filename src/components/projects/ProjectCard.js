import Link from "next/link";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import Frame from "@/components/ui/Frame";

/**
 * A project teaser: thumbnail, year · category, title, summary and tags.
 * The title link is stretched over the card, so the whole card is clickable
 * while screen readers hear a single, meaningful link (the project title).
 *
 * @param {{ project: object, headingLevel?: "h2" | "h3" }} props
 */
export default function ProjectCard({ project, headingLevel: Heading = "h3" }) {
  const { slug, title, category, year, summary, thumbnail, tags } = project;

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
        <p className="font-mono text-label font-bold text-subtext1 uppercase">
          {year} <span aria-hidden="true">·</span> {category}
        </p>
        <Heading className="mt-2 text-h3">
          <Link href={`/projects/${slug}`} className="no-underline after:absolute after:inset-0 hover:text-link">
            {title}
          </Link>
        </Heading>
        <p className="mt-2 flex-1 text-subtext1">{summary}</p>
        {tags?.length > 0 && (
          <ul aria-label="Tags" className="mt-4 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li key={tag}>
                <Badge>{tag}</Badge>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Card>
  );
}
