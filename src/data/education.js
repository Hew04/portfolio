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
//   semesters     the full course list, one disclosure per semester (see the UTeM entry). It also
//                 gives the credits meter, which counts the credits of each semester, and the
//                 "Projects from my courses (N)" disclosure, which matches each course code with
//                 the `course` of the projects in src/data/projects.js
//   totalCredits  the credits needed to graduate, for the credits meter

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
    achievements: ["Dean’s List in every semester so far (4 of 4)"],
    totalCredits: 120,
    // `code` is null for courses without one. `gpa` and `deansList` once a semester is
    // finished; `inProgress: true` for the current one (its credits count as in progress).
    semesters: [
      {
        name: "Year 1, Semester 1",
        gpa: "4.00",
        deansList: true,
        courses: [
          { code: "BLHW 1762", name: "Philosophy and Current Issues", credits: 2 },
          { code: "BLLW 1142", name: "English for Academic Purposes", credits: 2 },
          { code: null, name: "Co-Curriculum I", credits: 1 },
          { code: "BITI 1213", name: "Linear Algebra and Discrete Mathematics", credits: 3 },
          { code: "BITP 1113", name: "Programming Technique", credits: 3 },
          { code: "BITM 1113", name: "Multimedia System", credits: 3 },
          { code: "BITS 1123", name: "Computer Organisation and Architecture", credits: 3 },
        ],
      },
      {
        name: "Year 1, Semester 2",
        gpa: "3.97",
        deansList: true,
        courses: [
          { code: "BLHW 2772", name: "Penghayatan Etika dan Peradaban", credits: 2 },
          { code: null, name: "Co-Curriculum II", credits: 1 },
          { code: "BITI 1223", name: "Calculus and Numerical Methods", credits: 3 },
          { code: "BITP 1123", name: "Data Structure and Algorithm", credits: 3 },
          { code: "BITP 2213", name: "Software Engineering", credits: 3 },
          { code: "BITP 1323", name: "Database", credits: 3 },
          { code: null, name: "Third Language", credits: 2 },
        ],
      },
      {
        name: "Year 2, Semester 1",
        gpa: "4.00",
        deansList: true,
        courses: [
          { code: "BITU 2913", name: "Workshop I", credits: 3 },
          { code: "BITI 2233", name: "Statistics and Probability", credits: 3 },
          { code: "BITP 3113", name: "Object-oriented Programming", credits: 3 },
          { code: "BITS 1213", name: "Operating System", credits: 3 },
          { code: "BITP 2113", name: "Algorithm Analysis", credits: 3 },
          { code: "BITP 2313", name: "Database Design", credits: 3 },
        ],
      },
      {
        name: "Year 2, Semester 2",
        gpa: "4.00",
        deansList: true,
        courses: [
          { code: "BLLW 2152", name: "Academic Writing", credits: 2 },
          { code: "BITI 1113", name: "Artificial Intelligence", credits: 3 },
          { code: "BITS 1313", name: "Data Communication and Networking", credits: 3 },
          { code: "BITP 2223", name: "Software Requirement and Design", credits: 3 },
          { code: "BITP 3253", name: "Software Validation and Verification", credits: 3 },
          { code: "BITP 3123", name: "Distributed Application Development", credits: 3 },
          { code: "BLHW 2792", name: "Kursus Integriti dan Anti Rasuah", credits: 2 },
        ],
      },
      {
        name: "Year 3, Semester 1",
        inProgress: true,
        courses: [
          { code: "BLLW 3162", name: "English for Professional Interaction", credits: 2 },
          { code: "BITM 2313", name: "Human Computer Interaction", credits: 3 },
          { code: "BITU 3923", name: "Workshop II", credits: 3 },
          { code: "BITS 3423", name: "Information Technology Security", credits: 3 },
          { code: "BITP 3223", name: "Software Project Management", credits: 3 },
          { code: "BITP 3453", name: "Mobile Application Development", credits: 3 },
        ],
      },
    ],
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
