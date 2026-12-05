import { projects } from "@/data/projects";

// Newest first, by year; projects from the same year keep their order in the data file.
// /projects and the previous / next links on each case study both use this order.
export const orderedProjects = [...projects].sort((a, b) => b.year - a.year);

/**
 * The projects made for a course, grouped by course, in the same order as /projects (a course
 * with several projects lists them all). Read from each project's `course`,
 * "CODE 1234 · Course name"; projects without one are left out.
 * Used by the "Projects from my courses" list on /education.
 * @returns {{ code: string, name: string, projects: object[] }[]}
 */
export function projectsByCourse() {
  const courses = new Map();
  for (const project of orderedProjects) {
    const match = /^([A-Z]{4} \d{4})\s*·\s*(.+)$/.exec(project.course ?? "");
    if (!match) continue;
    const [, code, name] = match;
    if (!courses.has(code)) courses.set(code, { code, name, projects: [] });
    courses.get(code).projects.push(project);
  }
  return [...courses.values()];
}
