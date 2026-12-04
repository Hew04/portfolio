import { ArrowRight } from "lucide-react";
import clsx from "clsx";
import Breadcrumb from "@/components/layout/Breadcrumb";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import IconCard from "@/components/ui/IconCard";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import VideoFrame from "@/components/ui/VideoFrame";
import { profile } from "@/data/profile";
import { qualities } from "@/data/qualities";
import { skills } from "@/data/skills";

export const metadata = {
  title: "About",
  description: `About ${profile.name}: background, personal qualities, skills and interests.`,
};

const levels = ["Beginner", "Basic", "Intermediate", "Advanced", "Expert"];

// Five squares plus the level as a word, so the meaning never relies on
// counting shapes; screen readers hear the word only.
function SkillLevel({ level }) {
  return (
    <span className="flex items-center gap-3">
      <span aria-hidden="true" className="flex gap-1">
        {levels.map((name, i) => (
          <span
            key={name}
            className={clsx("size-2.5 rounded-[1px] border border-ink", i < level ? "bg-primary" : "bg-transparent")}
          />
        ))}
      </span>
      <span className="font-mono text-label font-bold tracking-wider text-subtext1 uppercase">
        {levels[level - 1]}
      </span>
    </span>
  );
}

// Editorial drop cap on the first bio paragraph (docs/design-language.md §6)
const dropCap =
  "first-letter:float-left first-letter:mt-1.5 first-letter:mr-3 first-letter:font-display first-letter:text-[4rem] first-letter:leading-[0.82] first-letter:text-primary";

export default function AboutPage() {
  return (
    <>
      <Breadcrumb items={[{ label: "About" }]} />

      {/* Bio + quick facts */}
      <Section aria-labelledby="about-title" className="grid items-start gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
        <div>
          <SectionHeading
            as="h1"
            id="about-title"
            eyebrow="About me"
            title={
              <>
                Nice to <em>meet you.</em>
              </>
            }
          />
          <div className="max-w-measure space-y-4">
            {profile.bio.map((paragraph, i) => (
              <p key={paragraph} className={i === 0 ? dropCap : undefined}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <Card as="aside" aria-label="Quick facts">
          <dl className="space-y-5">
            <div>
              <dt className="font-mono text-label font-bold text-subtext1 uppercase">Based in</dt>
              <dd className="mt-1">{profile.location}</dd>
            </div>
            <div>
              <dt className="font-mono text-label font-bold text-subtext1 uppercase">Currently</dt>
              <dd className="mt-1">{profile.title}</dd>
            </div>
            <div>
              <dt className="font-mono text-label font-bold text-subtext1 uppercase">Interests</dt>
              <dd>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {profile.interests.map((interest) => (
                    <li key={interest}>
                      <Badge>{interest}</Badge>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
          <Button href="/contact" variant="outline" className="mt-6 w-full">
            Get in touch <ArrowRight aria-hidden="true" size={16} />
          </Button>
        </Card>
      </Section>

      {/* Intro video */}
      <Section ruled aria-labelledby="video-title" className="grid items-center gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <SectionHeading
          id="video-title"
          eyebrow="Intro video"
          title={
            <>
              In my <em>own words.</em>
            </>
          }
          lead="A short video introduction, with English captions."
        />
        <VideoFrame
          src={profile.introVideo.src}
          captions={profile.introVideo.captions}
          poster={profile.introVideo.poster}
          label={`Video introduction by ${profile.name}`}
        />
      </Section>

      {/* Personal qualities */}
      <Section ruled aria-labelledby="qualities-title">
        <SectionHeading
          id="qualities-title"
          eyebrow="Personal qualities"
          title={
            <>
              How I <em>work.</em>
            </>
          }
          lead="Each quality comes with an example of it in practice."
        />
        <ul className="grid gap-6 md:grid-cols-3">
          {qualities.map(({ icon, title, evidence }) => (
            <li key={title}>
              <IconCard icon={icon} title={title} label="In practice">
                {evidence}
              </IconCard>
            </li>
          ))}
        </ul>
      </Section>

      {/* Skills */}
      <Section ruled aria-labelledby="skills-title">
        <SectionHeading
          id="skills-title"
          eyebrow="Skills"
          title={
            <>
              What I <em>work with.</em>
            </>
          }
          lead="Each skill shows my level, from beginner (one square) to expert (five)."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skills.map(({ category, items }) => (
            <Card key={category}>
              <h3 className="text-h3">{category}</h3>
              {/* Rows share the list's columns (subgrid), so levels line up exactly */}
              <ul className="mt-3 grid grid-cols-[1fr_auto] gap-x-4">
                {items.map(({ name, level }) => (
                  <li
                    key={name}
                    className="col-span-2 grid grid-cols-subgrid items-center border-b border-dotted border-surface1 py-2.5 last:border-b-0"
                  >
                    <span>{name}</span>
                    <SkillLevel level={level} />
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
