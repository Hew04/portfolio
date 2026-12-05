import Breadcrumb from "@/components/layout/Breadcrumb";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";
import { skills } from "@/data/skills";

// "A, B, and C", keeping each category's capitals (Linux, Japanese)
const areas = new Intl.ListFormat("en", { style: "long", type: "conjunction" }).format(
  skills.map(({ category }) => category),
);

export const metadata = {
  title: "Skills",
  description: `Skills of ${profile.name}, grouped by area: ${areas}.`,
};

// An item is "Name" or { name, main: true } (see src/data/skills.js)
const toSkill = (item) => (typeof item === "string" ? { name: item, main: false } : item);

export default function SkillsPage() {
  return (
    <>
      <Breadcrumb items={[{ label: "Skills" }]} />

      <Section aria-labelledby="skills-title">
        <SectionHeading
          as="h1"
          id="skills-title"
          eyebrow="Skills"
          title={
            <>
              What I <em>work with.</em>
            </>
          }
          lead="The languages, frameworks and tools I use, grouped by area. Always learning, so this list keeps growing."
        />

        {/* Key for the filled badges; each of those also carries "(most used)" for screen readers */}
        <p className="mb-6 flex items-center gap-2.5 font-mono text-label font-bold text-subtext1 uppercase">
          <span aria-hidden="true" className="inline-block h-4 w-7 rounded-xs border border-ink bg-primary" />
          <span className="sr-only">Filled badges: </span>
          Most used
        </p>

        {/* One display-only card per group (no links, no hover effects) */}
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skills.map(({ category, icon, items, note }, i) => {
            const id = `skill-group-${i}`;
            return (
              <li key={category}>
                <Card className="h-full">
                  <div className="flex items-center gap-4">
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xs border border-ink bg-base text-link">
                      <Icon name={icon} size={22} />
                    </span>
                    <h2 id={id} className="text-h3">
                      {category}
                    </h2>
                  </div>
                  {/* li is flex so it's exactly as tall as its badge: an even 8px gap across and down */}
                  <ul aria-labelledby={id} className="mt-5 flex flex-wrap gap-2">
                    {items.map(toSkill).map(({ name, main }) => (
                      <li key={name} className="flex">
                        <Badge variant={main ? "primary" : "outline"}>
                          {name}
                          {main && <span className="sr-only"> (most used)</span>}
                        </Badge>
                      </li>
                    ))}
                  </ul>
                  {note && <p className="mt-4 text-subtext1">{note}</p>}
                </Card>
              </li>
            );
          })}
        </ul>
      </Section>
    </>
  );
}
