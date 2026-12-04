// PLACEHOLDER DATA: replace every "TODO: …" value with your real projects.
// `slug` becomes the URL (/projects/<slug>/): lowercase letters, numbers and dashes only.
// `category` must be one of projectCategories.
// `featured: true` puts a project in the home page's "Featured projects" strip (first 3 shown).
// Each project gets a case-study page; any field left empty ("" or []) is simply not shown there.
// Images live in public/images/projects/<slug>/. `thumbnail` is also the case study's cover image.

export const projectCategories = ["Academic", "Freelance", "Personal"];

export const projects = [
  {
    slug: "sample-academic-project",
    featured: true,
    title: "TODO: Academic project title",
    category: "Academic",
    year: 2025,
    summary: "TODO: One-sentence summary shown on the card.",
    thumbnail: { src: "/images/projects/sample-academic-project/thumb.jpg", alt: "TODO: Screenshot of …" },
    tags: ["TODO: React", "TODO: Figma"],
    role: "TODO: What you did on this project",
    problem: "TODO: The problem the project solves",
    process: ["TODO: Step 1", "TODO: Step 2", "TODO: Step 3"],
    tools: ["TODO: Tool 1", "TODO: Tool 2"],
    // Opens larger when clicked. `caption` is optional: without one the card shows just the image.
    gallery: [
      { src: "/images/projects/sample-academic-project/1.jpg", alt: "TODO: Describe the image", caption: "TODO: Short caption" },
      { src: "/images/projects/sample-academic-project/2.jpg", alt: "TODO: Describe the image" },
    ],
    outcome: "TODO: Result, grade, feedback or impact",
    links: { live: "", github: "" }, // leave "" to hide a link
  },
  {
    slug: "sample-freelance-project",
    featured: true,
    title: "TODO: Freelance project title",
    category: "Freelance",
    year: 2025,
    summary: "TODO: One-sentence summary shown on the card.",
    thumbnail: { src: "/images/projects/sample-freelance-project/thumb.jpg", alt: "TODO: Screenshot of …" },
    tags: ["TODO: Tag"],
    role: "TODO: What you did on this project",
    problem: "TODO: The client's problem",
    process: ["TODO: Step 1", "TODO: Step 2"],
    tools: ["TODO: Tool 1"],
    gallery: [],
    outcome: "TODO: Result for the client",
    links: { live: "", github: "" },
  },
  {
    slug: "sample-personal-project",
    featured: true,
    title: "TODO: Personal project title",
    category: "Personal",
    year: 2024,
    summary: "TODO: One-sentence summary shown on the card.",
    thumbnail: { src: "/images/projects/sample-personal-project/thumb.jpg", alt: "TODO: Screenshot of …" },
    tags: ["TODO: Tag"],
    role: "TODO: Solo project",
    problem: "TODO: Why you built it",
    process: ["TODO: Step 1"],
    tools: ["TODO: Tool 1"],
    gallery: [],
    outcome: "TODO: What you learned",
    links: { live: "", github: "" },
  },
];
