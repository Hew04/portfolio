import Breadcrumb from "@/components/layout/Breadcrumb";
import ProjectBrowser from "@/components/projects/ProjectBrowser";
import ProjectCard from "@/components/projects/ProjectCard";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";
import { projectCategories, projects } from "@/data/projects";

export const metadata = {
  title: "Projects",
  description: `Projects by ${profile.name}: ${projectCategories.map((category) => category.toLowerCase()).join(", ")} work, each with a case study.`,
};

export default function ProjectsPage() {
  // Newest first. Cards are rendered here (they're server components) and filtered in the browser.
  const items = [...projects]
    .sort((a, b) => b.year - a.year)
    .map((project) => ({
      slug: project.slug,
      category: project.category,
      text: [project.title, project.summary, project.category, project.year, ...(project.tags ?? []), ...(project.tools ?? [])]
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
          lead="Academic, freelance and personal projects, newest first. Filter by type or search by title, tag or tool, then select a project to see how it was made."
        />
        <ProjectBrowser categories={projectCategories} projects={items} />
      </Section>
    </>
  );
}
