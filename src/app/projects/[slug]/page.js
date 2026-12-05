import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CirclePlay, ExternalLink, Lock } from "lucide-react";
import Breadcrumb from "@/components/layout/Breadcrumb";
import SocialIcon from "@/components/layout/SocialIcon";
import Badge from "@/components/ui/Badge";
import Button, { buttonClasses } from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Frame from "@/components/ui/Frame";
import Gallery from "@/components/ui/Gallery";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import VideoEmbed from "@/components/ui/VideoEmbed";
import { asset } from "@/lib/asset";
import { orderedProjects } from "@/lib/projects";
import { publicFileExists } from "@/lib/public-file";
import { youtubeId } from "@/lib/youtube";

// Static export: one page per project is built; any other /projects/… URL is a 404
export const dynamicParams = false;

export function generateStaticParams() {
  return orderedProjects.map(({ slug }) => ({ slug }));
}

async function findProject(params) {
  const { slug } = await params;
  return orderedProjects.find((project) => project.slug === slug);
}

export async function generateMetadata({ params }) {
  const project = await findProject(params);
  return project ? { title: project.title, description: project.summary } : {};
}

const caption = "font-mono text-label font-bold text-subtext1 uppercase";

/** One fact in the facts card; `wide` spans both columns */
function Fact({ label, wide = false, children }) {
  return (
    <div className={wide ? "col-span-2" : undefined}>
      <dt className={caption}>{label}</dt>
      <dd className="mt-1">{children}</dd>
    </div>
  );
}

/** Badges in a wrapping row; each li is flex so it's exactly as tall as its badge (an even 8px gap across and down) */
function BadgeList({ items, label, className }) {
  return (
    <ul aria-label={label} className={`flex flex-wrap gap-2 ${className ?? ""}`}>
      {items.map((item) => (
        <li key={item} className="flex">
          <Badge>{item}</Badge>
        </li>
      ))}
    </ul>
  );
}

/**
 * One row of the case study: on md+ the heading sits in a left column (like the
 * timeline dates) and dotted rules separate the rows, as in a printed ledger.
 */
function Row({ id, title, children }) {
  return (
    <section
      aria-labelledby={id}
      className="grid gap-x-12 gap-y-3 border-b border-dotted border-surface1 py-8 first:pt-0 last:border-b-0 last:pb-0 md:grid-cols-[12rem_1fr]"
    >
      <h2 id={id} className="text-h3">
        <span aria-hidden="true" className="mr-2 text-link">
          §
        </span>
        {title}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export default async function ProjectPage({ params }) {
  const project = await findProject(params);
  if (!project) notFound();

  const {
    title,
    category,
    year,
    course,
    team,
    status,
    summary,
    thumbnail,
    tags,
    role,
    problem,
    process,
    tools,
    gallery,
    galleryFit = "cover",
    galleryShape = "landscape",
    video,
    outcome,
    links = {},
  } = project;

  const index = orderedProjects.indexOf(project);
  const previous = orderedProjects[index - 1];
  const next = orderedProjects[index + 1];

  // The gallery and the video poster run in the browser, so resolve image paths (or null) here
  const galleryItems = (gallery ?? []).map((image) => ({
    src: publicFileExists(image.src) ? asset(image.src) : null,
    alt: image.alt,
    title: image.caption,
  }));
  const videoId = youtubeId(video); // null when there's no video (or the URL isn't YouTube)
  const poster = publicFileExists(thumbnail?.src) ? asset(thumbnail.src) : null;

  return (
    <>
      <Breadcrumb items={[{ label: "Projects", href: "/projects" }, { label: title }]} />

      {/* Overview: title, summary and tags, with the facts beside them, then the cover image */}
      <Section aria-labelledby="project-title">
        <div className="grid items-start gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          <div>
            <SectionHeading as="h1" id="project-title" eyebrow="Case study" title={title} lead={summary} />
            {tags?.length > 0 && <BadgeList items={tags} label="Tags" />}
          </div>

          <Card as="aside" aria-label="Project facts">
            <dl className="grid grid-cols-2 gap-5">
              <Fact label="Type">{category}</Fact>
              <Fact label="Year">{year}</Fact>
              {course && (
                <Fact label="Course" wide>
                  {course}
                </Fact>
              )}
              {team && <Fact label="Team">{team}</Fact>}
              {status && (
                <Fact label="Status">
                  <Badge variant="primary">{status}</Badge>
                </Fact>
              )}
              {tools?.length > 0 && (
                <Fact label="Tools" wide>
                  <BadgeList items={tools} className="mt-2" />
                </Fact>
              )}
            </dl>
            {(links.live || videoId || links.github) && (
              <div className="mt-6 flex flex-col gap-3">
                {links.live && (
                  <Button href={links.live} className="w-full">
                    Visit live site <ExternalLink aria-hidden="true" size={16} />
                  </Button>
                )}
                {videoId && (
                  // Jumps to the Demo video section below; the main action when there's no live site
                  <Button href="#demo-video" variant={links.live ? "outline" : "primary"} className="w-full">
                    <CirclePlay aria-hidden="true" size={16} /> Watch demo
                  </Button>
                )}
                {links.github &&
                  (links.githubPrivate ? (
                    // Looks like a disabled button (design-language §5) but is plain text: there's nothing to press,
                    // so it isn't focusable and screen readers hear one short statement instead of an unusable button
                    <div>
                      <span className="sr-only">GitHub repository: private</span>
                      <div aria-hidden="true">
                        <span className={buttonClasses({ variant: "outline", className: "pointer-events-none w-full opacity-45" })}>
                          <Lock size={16} /> Private repository
                        </span>
                        <p className="mt-2 text-center text-[0.95rem] text-subtext1">The code is in a private repository.</p>
                      </div>
                    </div>
                  ) : (
                    <Button href={links.github} variant="outline" className="w-full">
                      <SocialIcon platform="github" size={16} /> Code on GitHub
                    </Button>
                  ))}
              </div>
            )}
          </Card>
        </div>

        <Frame
          src={thumbnail?.src}
          alt={thumbnail?.alt ?? ""}
          preload
          sizes="(min-width: 1200px) 1150px, 100vw"
          className="mt-10 sm:mt-14"
        />
      </Section>

      {/* The case study itself; rows with no content in the data file are left out */}
      <Section ruled aria-label="Case study">
        {role && (
          <Row id="role-title" title="My role">
            <p className="max-w-measure">{role}</p>
          </Row>
        )}
        {problem && (
          <Row id="problem-title" title="The problem">
            <p className="max-w-measure">{problem}</p>
          </Row>
        )}
        {process?.length > 0 && (
          <Row id="process-title" title="Process">
            <ol className="max-w-measure space-y-3">
              {process.map((step, i) => (
                <li key={`${i}-${step}`} className="grid grid-cols-[2.5rem_1fr]">
                  <span aria-hidden="true" className="pt-1.5 font-mono text-label font-bold text-link">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </Row>
        )}
        {galleryItems.length > 0 && (
          <Row id="gallery-title" title="Gallery">
            <p className="mb-5 text-subtext1">Select an image to see it larger.</p>
            {/* 16:10 boxes like the thumbnails; phone screens are tall, so they get portrait boxes */}
            <Gallery
              items={galleryItems}
              label={`${title} images`}
              fit={galleryFit}
              ratio={galleryShape === "portrait" ? "aspect-[4/5]" : "aspect-[16/10]"}
            />
          </Row>
        )}
        {videoId && (
          // id="demo-video" is the heading, so the sidebar's "Watch demo" link lands on it
          <Row id="demo-video" title="Demo video">
            <VideoEmbed id={videoId} title={`${title} demo video`} poster={poster} url={video} />
          </Row>
        )}
        {outcome && (
          <Row id="outcome-title" title="Outcome">
            <p className="max-w-measure text-lead">{outcome}</p>
          </Row>
        )}
      </Section>

      {/* Previous / next, in the same order as /projects */}
      <Section as="nav" ruled aria-label="More projects">
        {(previous || next) && (
          <ul className="grid gap-6 sm:grid-cols-2">
            {previous && (
              <li>
                <Card interactive className="h-full">
                  <p aria-hidden="true" className={`flex items-center gap-2 ${caption}`}>
                    <ArrowLeft aria-hidden="true" size={14} /> Previous project
                  </p>
                  <p className="mt-2 text-h3">
                    <Link href={`/projects/${previous.slug}`} className="no-underline after:absolute after:inset-0 hover:text-link">
                      <span className="sr-only">Previous project: </span>
                      {previous.title}
                    </Link>
                  </p>
                </Card>
              </li>
            )}
            {next && (
              <li className="sm:col-start-2">
                <Card interactive className="h-full sm:text-right">
                  <p aria-hidden="true" className={`flex items-center gap-2 sm:justify-end ${caption}`}>
                    Next project <ArrowRight aria-hidden="true" size={14} />
                  </p>
                  <p className="mt-2 text-h3">
                    <Link href={`/projects/${next.slug}`} className="no-underline after:absolute after:inset-0 hover:text-link">
                      <span className="sr-only">Next project: </span>
                      {next.title}
                    </Link>
                  </p>
                </Card>
              </li>
            )}
          </ul>
        )}
        <Button href="/projects" variant="outline" className={previous || next ? "mt-10" : undefined}>
          <ArrowLeft aria-hidden="true" size={16} /> All projects
        </Button>
      </Section>
    </>
  );
}
