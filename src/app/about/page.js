import { ArrowRight } from "lucide-react";
import Breadcrumb from "@/components/layout/Breadcrumb";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import IconCard from "@/components/ui/IconCard";
import LevelMeter from "@/components/ui/LevelMeter";
import MixedText from "@/components/ui/MixedText";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { languages, levels } from "@/data/languages";
import { profile } from "@/data/profile";
import { qualities } from "@/data/qualities";

export const metadata = {
  title: "About",
  description: `About ${profile.name}: background, interests, the languages I speak and personal qualities.`,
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

      {/* Languages: display-only cards, each with a level meter */}
      <Section ruled aria-labelledby="languages-title">
        <SectionHeading
          id="languages-title"
          eyebrow="Languages"
          title={
            <>
              Languages I <em>speak.</em>
            </>
          }
          lead="What I speak, and how well."
        />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {languages.map(({ name, native, nativeLang, level, note, dialects }, i) => (
            <li key={name}>
              <Card className="h-full">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-h3">{name}</h3>
                  <p className="shrink-0 font-mono text-label font-bold text-link uppercase">{level}</p>
                </div>
                <p lang={nativeLang} className="mt-1 text-subtext1">
                  {native}
                </p>
                <LevelMeter
                  value={levels[level]}
                  max={Math.max(...Object.values(levels))}
                  label={`${name} proficiency`}
                  valueText={level}
                  delay={i * 80}
                  className="mt-4"
                />
                {dialects?.length > 0 && (
                  <ul aria-label={`${name} I understand`} className="mt-4 flex flex-wrap gap-2">
                    {dialects.map((dialect) => (
                      <li key={dialect} className="flex">
                        <Badge>{dialect}</Badge>
                      </li>
                    ))}
                  </ul>
                )}
                {note && <p className="mt-3 text-subtext1">{note}</p>}
              </Card>
            </li>
          ))}
        </ul>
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
        {/* 2 × 2 from sm up, one column on phones; IconCard is h-full, so cards in a row match in height */}
        <ul className="grid gap-6 sm:grid-cols-2">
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
