import Breadcrumb from "@/components/layout/Breadcrumb";
import ProjectBrowser from "@/components/projects/ProjectBrowser";
import ProjectCard from "@/components/projects/ProjectCard";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";
import { projectCategories } from "@/data/projects";
import { orderedProjects } from "@/lib/projects";

const types = new Intl.ListFormat("en", { style: "long", type: "conjunction" }).format(
  projectCategories.map((category) => category.toLowerCase()),
);

export const metadata = {
  title: "Projects",
  description: `Projects by ${profile.name}: ${types} work, each with a case study.`,
};

export default function ProjectsPage() {
  // Newest first. Cards are rendered here (they're server components) and filtered in the browser.
  const items = orderedProjects.map((project) => ({
    slug: project.slug,
    category: project.category,
    text: [
      project.title,
      project.summary,
      project.category,
      project.year,
      project.course,
      project.team,
      project.status,
      ...(project.tags ?? []),
      ...(project.tools ?? []),
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase(),
    card: <ProjectCard project={project} headingLevel="h2" />,
  }));

  return (
    <>
      <Breadcrumb items={[{ label: "Projects" }]} />

      <Section aria-labelledby="projects-title">
        <SectionHeading
          as="h1"
          id="projects-title"
          eyebrow="Work produced"
          title={
            <>
              Things I’ve <em>built.</em>
            </>
          }
          lead="Academic and personal projects, newest first. Filter by type or search by title, course, tag or tool, then select a project to see how it was made."
        />
        <ProjectBrowser categories={projectCategories} projects={items} />
      </Section>
    </>
  );
}
