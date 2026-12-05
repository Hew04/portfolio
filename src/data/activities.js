// The /activities timeline sorts these by `date`, newest first, so their order here doesn't matter.
//
//   title, type, organiser, role, description, gained   text (`type` is one of activityTypes below)
//   date      "YYYY-MM": when it started (shown as "May 2026"), and the date used for sorting
//   period    optional: shown instead of `date` when the dates are less simple, e.g.
//             "2017 – 2020 · 2025" (sorting still uses `date`)
//   ongoing   optional: true while it's still going on, shown as "May 2026 – Present"
//   images    optional: photos or certificates in public/images/activities/, as { src, alt }.
//             The first is the thumbnail on the timeline; selecting it opens all of them in a
//             lightbox (← / → move between them). Leave it out, or [], if there are none.
//             Originals go in _raw-screenshots/activities/ and `npm run images` makes the WebP files
//   link      optional: { label, href }, a small text link under the entry, e.g. to verify a
//             certificate. It opens in a new tab and always ends in ↗ (a ↗ in the label is optional)

// The allowed `type` values, each with its lucide-react icon (https://lucide.dev/icons)
export const activityTypes = {
  Learning: "Languages",
  Event: "CalendarDays",
  Club: "Users",
  Volunteering: "HandHeart",
  Competition: "Trophy",
};

export const activities = [
  {
    title: "Japanese Language Programme",
    type: "Learning",
    organiser: "FAST OFFER International",
    date: "2026-05",
    ongoing: true,
    role: "Student",
    description:
      "I first studied Japanese in my Third Language course at UTeM. Building on that, I completed FAST OFFER’s Beginner (JLPT N5-level) course from May to September 2026 and received my certificate at a ceremony at UTeM. Along the way I had two weeks of lessons with Hashimoto sensei and a cultural exchange with students from Japan. Now taking JLPT N4-level classes.",
    gained: "Everyday conversation, plus reading hiragana, katakana and common kanji.",
    images: [
      {
        src: "/images/activities/japanese-ceremony.webp",
        alt: "Me receiving my Japanese class certificate at a presentation ceremony at UTeM",
      },
      {
        src: "/images/activities/japanese-certificates.webp",
        alt: "Our Japanese class holding our certificates with our teacher",
      },
      {
        src: "/images/activities/japanese-class.webp",
        alt: "Our Japanese class with our teacher after a lesson",
      },
      {
        src: "/images/activities/japanese-guests.webp",
        alt: "Our class with Hashimoto sensei and visiting lecturers from Tokushima University",
      },
      {
        src: "/images/activities/japanese-exchange.webp",
        alt: "Our class with visiting students from Japan",
      },
      {
        src: "/images/activities/fast-offer-beginner.webp",
        alt: "FAST OFFER certificate: Japanese Language, Beginner Level Certified, issued to Hew Hao Hnam on 28 September 2026",
      },
    ],
    link: { label: "Verify on Credly ↗", href: "https://www.credly.com/go/R5OLWr4T" },
  },
  {
    title: "Karate",
    type: "Club",
    organiser: "Secondary school, then UTeM co-curriculum",
    date: "2025-03",
    period: "2017 – 2020 · 2025",
    role: "Student (green belt)",
    description:
      "Trained in karate through secondary school from 2017 to 2020, focusing on kata, and earned my green belt in 2019. I later tried taekwondo (still a white belt), then returned to karate for my Co-Curriculum II course at UTeM in 2025.",
    gained: "Discipline, focus and patience from practising each kata until it’s precise.",
    images: [],
  },
  {
    title: "Interact Club",
    type: "Club",
    organiser: "High School Bukit Mertajam (sponsored by the Rotary Club)",
    date: "2023-01",
    period: "2022 – 2023",
    role: "Treasurer",
    description:
      "As treasurer, I kept track of the club’s money and records, and met with the Rotary Club leaders who sponsor and oversee our club.",
    gained: "Handling money responsibly, keeping accurate records, and speaking confidently with adults outside school.",
    images: [],
  },
  {
    title: "Food Donation",
    type: "Volunteering",
    organiser: "Interact Club, High School Bukit Mertajam",
    date: "2022-12",
    period: "2022 – 2023",
    role: "Committee member, group leader",
    description:
      "Led a group of club members to a low-income neighbourhood, where we handed out food directly to the residents.",
    gained: "Leading and coordinating a team, and seeing how a small effort can help people directly.",
    images: [],
  },
];
