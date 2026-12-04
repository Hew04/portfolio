import { projects } from "@/data/projects";

// Newest first, by year; projects from the same year keep their order in the data file.
// /projects and the previous / next links on each case study both use this order.
export const orderedProjects = [...projects].sort((a, b) => b.year - a.year);
