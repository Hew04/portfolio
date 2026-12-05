import { orderedProjects } from "@/lib/projects";

/** A semester's credits: the sum of its courses' */
export function semesterCredits({ courses }) {
  return courses.reduce((sum, { credits }) => sum + credits, 0);
}

/**
 * Credits completed (finished semesters) and in progress (`inProgress: true`)
 * @returns {{ completed: number, inProgress: number }}
 */
export function creditProgress(semesters) {
  return semesters.reduce(
    (totals, semester) => {
      totals[semester.inProgress ? "inProgress" : "completed"] += semesterCredits(semester);
      return totals;
    },
    { completed: 0, inProgress: 0 },
  );
}

/** "BITP 3453 · Mobile Application Development" → "BITP 3453" */
const courseCode = (text) => /^[A-Z]{4} \d{4}/.exec(text ?? "")?.[0];

/**
 * The courses that at least one project in src/data/projects.js was made for (its `course`
 * starts with the course code), newest semester first, each with those projects in the
 * same order as /projects.
 * @returns {{ code: string, name: string, projects: object[] }[]}
 */
export function coursesWithProjects(semesters) {
  const found = new Map();
  for (const { courses } of [...semesters].reverse()) {
    for (const { code, name } of courses) {
      if (!code || found.has(code)) continue;
      const projects = orderedProjects.filter((project) => courseCode(project.course) === code);
      if (projects.length > 0) found.set(code, { code, name, projects });
    }
  }
  return [...found.values()];
}
