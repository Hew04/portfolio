import Breadcrumb from "@/components/layout/Breadcrumb";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";
import { skills } from "@/data/skills";

export const metadata = {
  title: "Skills",
  description: `Skills of ${profile.name}: ${skills.map(({ category }) => category.toLowerCase()).join(", ")}.`,
};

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
          lead="The languages, frameworks, tools and soft skills I use, grouped by area."
        />

        {/* One display-only card per group (no links, no hover effects) */}
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skills.map(({ category, icon, items }, i) => {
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
                  <ul aria-labelledby={id} className="mt-5 flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <li key={skill}>
                        <Badge>{skill}</Badge>
                      </li>
                    ))}
                  </ul>
                </Card>
              </li>
            );
          })}
        </ul>
      </Section>
    </>
  );
}
