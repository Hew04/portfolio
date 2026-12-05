// The /education timeline, newest first (it renders them in this order).
//
// Every field except institution, programme and startYear is optional: a block with no data
// is left out.
//   logo          a square image in public/images/logos/, shown on a white tile. It's decorative
//                 (the name is written next to it), so it needs no alt text
//   faculty       shown under the programme
//   endYear       null while you're still studying there ("Present")
//   current       where you are now, e.g. "Year 3, Semester 1"
//   expectedEnd   a year, shown as "Expected graduation 2028"
//   results       the overall result, shown as a badge
//   resultDetails grades by subject, in a "Subject grades" disclosure under the results:
//                 [{ grade: "A", subjects: ["Mathematics", …] }, …]
//   achievements  a bullet list
//   activities    clubs and posts, in a "Leadership & activities (N)" disclosure
//   credits       { completed, inProgress, total }: the credits meter ("71 of 120 credits completed")
//   projectsFromCourses
//                 true: a "Projects from my courses (N)" disclosure listing every project in
//                 src/data/projects.js that has a `course`, grouped by course

export const education = [
  {
    institution: "Universiti Teknikal Malaysia Melaka (UTeM)",
    logo: "/images/logos/utem.png",
    faculty: "Faculty of Information and Communication Technology (FTMK)",
    programme: "Bachelor of Computer Science (Software Development) with Honours",
    startYear: 2024,
    endYear: null,
    expectedEnd: 2028,
    current: "Year 3, Semester 1",
    results: "CGPA 3.99",
    achievements: ["Dean’s List in all 4 semesters so far (semester GPAs: 4.00, 3.97, 4.00, 4.00)"],
    credits: { completed: 71, inProgress: 17, total: 120 },
    projectsFromCourses: true,
  },
  {
    institution: "High School Bukit Mertajam",
    logo: "/images/logos/high-school-bm.png",
    programme: "Form 6 · STPM (pre-university)",
    startYear: 2022,
    endYear: 2023,
    results: "STPM · CGPA 3.59",
    resultDetails: [
      { grade: "A", subjects: ["Mathematics (M)", "Economics"] },
      { grade: "A−", subjects: ["Accounting"] },
      { grade: "C+", subjects: ["Pengajian Am (General Studies)"] },
    ],
    activities: [
      "Treasurer, Interact Club",
      "Vice Treasurer, Basketball Club",
      "Event Planner, PBSM (Malaysian Red Crescent Society)",
      "Committee member, School Cooperative (short term)",
    ],
  },
  {
    institution: "SMK Jalan Damai, Bukit Mertajam",
    logo: "/images/logos/smk-jalan-damai.png",
    programme: "Form 1 – Form 5 · SPM",
    startYear: 2017,
    endYear: 2021,
    results: "SPM · 6A 2B",
    resultDetails: [
      { grade: "A", subjects: ["Mathematics", "Science", "Moral Education", "History (Sejarah)", "English", "Accounting"] },
      { grade: "B", subjects: ["Bahasa Melayu", "Chinese"] },
    ],
  },
];

// Shown under the timeline as a gallery; each opens larger in a lightbox. `date` is "YYYY-MM"
// (shown as "Jan 2025"). The Certificates section is hidden while this list is empty and
// appears again as soon as a certificate is added, e.g.:
//   {
//     title: "Certificate title",
//     issuer: "Who issued it",
//     date: "2025-01",
//     image: { src: "/images/certificates/certificate-1.webp", alt: "Certificate of completion for …" },
//   },
export const certificates = [];
