import { ArrowRight, Download, UserRound } from "lucide-react";
import ProjectCard from "@/components/projects/ProjectCard";
import Button from "@/components/ui/Button";
import Frame from "@/components/ui/Frame";
import IconCard from "@/components/ui/IconCard";
import MixedText from "@/components/ui/MixedText";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { publicFileExists } from "@/lib/public-file";

// Home uses the default title and description from the root layout.

// Staggered rise on load, as in docs/design-language.md §7 (off for reduced motion)
const rise = "motion-safe:animate-rise";

export default function Home() {
  const featured = projects.filter((project) => project.featured).slice(0, 3);
  const hasCv = publicFileExists(profile.cv); // the CV button appears once public/cv.pdf exists

  return (
    <>
      {/* Hero */}
      <Section aria-labelledby="hero-title" className="grid items-center gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
        <div>
          {/* Stacked on phones; one line with a · separator from sm up */}
          <p className={`flex flex-col gap-x-3 gap-y-1 font-mono text-label font-bold text-subtext1 uppercase sm:flex-row sm:flex-wrap ${rise} [animation-delay:50ms]`}>
            <span>{profile.title}</span>
            <span aria-hidden="true" className="hidden text-overlay0 sm:inline">
              ·
            </span>
            <span>{profile.location}</span>
          </p>
          <h1 id="hero-title" className={`mt-6 text-hero ${rise} [animation-delay:150ms]`}>
            Hi, I’m <em>{profile.name}.</em>
          </h1>
          <p className={`mt-6 max-w-[52ch] text-lead text-subtext1 ${rise} [animation-delay:280ms]`}>
            <MixedText>{profile.tagline}</MixedText>
          </p>
          {/* Phones: each button grows to fill its line, so when they wrap the rows stay even.
              sm+: a two-column grid only as wide as it needs to be: About me and View projects
              keep their own widths side by side, and Download CV spans both underneath. */}
          <div className={`mt-8 flex flex-wrap gap-4 sm:grid sm:w-fit sm:grid-cols-[auto_auto] ${rise} [animation-delay:400ms]`}>
            <Button href="/about" variant="outline" className="grow">
              <UserRound aria-hidden="true" size={16} /> About me
            </Button>
            {/* The main action: the only filled button */}
            <Button href="/projects" className="grow">
              View projects <ArrowRight aria-hidden="true" size={16} />
            </Button>
            {hasCv && (
              <Button href={profile.cv} variant="outline" download={profile.cvFileName} className="grow sm:col-span-2">
                <Download aria-hidden="true" size={16} /> Download CV
              </Button>
            )}
          </div>
        </div>
        <Frame
          src={profile.photo.src}
          alt={profile.photo.alt}
          ratio="aspect-[4/5]"
          sizes="(min-width: 1024px) 400px, 240px"
          preload
          className={`order-first w-44 sm:w-56 lg:order-none lg:w-full ${rise} [animation-delay:200ms]`}
        />
      </Section>

      {/* Highlights */}
      <Section ruled aria-labelledby="highlights-title">
        <SectionHeading
          id="highlights-title"
          eyebrow="At a glance"
          title={
            <>
              What I <em>bring.</em>
            </>
          }
          lead="Three strengths, each backed by a project you’ll find below."
        />
        <ul className="grid gap-6 md:grid-cols-3">
          {profile.highlights.map(({ icon, title, text }) => (
            <li key={title}>
              <IconCard icon={icon} title={title}>
                {text}
              </IconCard>
            </li>
          ))}
        </ul>
      </Section>

      {/* Featured projects */}
      {featured.length > 0 && (
        <Section ruled aria-labelledby="featured-title">
          <SectionHeading
            id="featured-title"
            eyebrow="Selected work"
            title={
              <>
                Featured <em>projects.</em>
              </>
            }
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
          <div className="mt-10">
            <Button href="/projects" variant="outline">
              All projects <ArrowRight aria-hidden="true" size={16} />
            </Button>
          </div>
        </Section>
      )}
    </>
  );
}
