import { ArrowRight } from "lucide-react";
import Breadcrumb from "@/components/layout/Breadcrumb";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import IconCard from "@/components/ui/IconCard";
import MixedText from "@/components/ui/MixedText";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import VideoFrame from "@/components/ui/VideoFrame";
import { profile } from "@/data/profile";
import { qualities } from "@/data/qualities";

export const metadata = {
  title: "About",
  description: `About ${profile.name}: background, interests, an intro video and personal qualities.`,
};

/**
 * Editorial drop cap for the first bio paragraph (docs/design-language.md §6).
 * It's a real span rather than ::first-letter, because ::first-letter also enlarges
 * any punctuation right after the letter: "I’m" would become a big "I’" and then "m".
 * -mb-1 keeps the indent to two lines of text, at both body sizes (17px and 18px).
 */
function DropCap({ children }) {
  const [first, ...rest] = Array.from(children);
  return (
    <>
      <span className="float-left mt-1.5 mr-3 -mb-1 font-display text-[4rem] leading-[0.82] text-primary">{first}</span>
      <MixedText>{rest.join("")}</MixedText>
    </>
  );
}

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
              <p key={paragraph}>{i === 0 ? <DropCap>{paragraph}</DropCap> : <MixedText>{paragraph}</MixedText>}</p>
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
                {/* li is flex so it's exactly as tall as its badge: the gap is 8px across and down */}
                <ul className="mt-2 flex flex-wrap gap-2">
                  {profile.interests.map((interest) => (
                    <li key={interest} className="flex">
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

    </>
  );
}
