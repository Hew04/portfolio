// The /activities timeline sorts these by `date`, newest first, so their order here doesn't matter.
// Replace every "TODO: …" value with your real details.
//
//   title, type, organiser, role, description, gained   text (`type` is one of activityTypes below)
//   date      the month it started, as "YYYY-MM" (shown as "May 2026")
//   ongoing   optional: true while it's still going on, shown as "May 2026 – Present"
//   image     optional: { src, alt }, a photo or certificate in public/images/activities/, shown
//             as a thumbnail that opens larger. Leave it out (or null) if there isn't one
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
      "I first studied Japanese in my Third Language course at UTeM. Building on that, I completed FAST OFFER’s Beginner (JLPT N5-level) course from May to September 2026 and earned the Beginner Level certificate. Now taking JLPT N4-level classes.",
    gained: "Everyday conversation, plus reading hiragana, katakana and common kanji.",
    image: {
      src: "/images/activities/fast-offer-beginner.webp",
      alt: "FAST OFFER certificate: Japanese Language, Beginner Level Certified, issued to Hew Hao Hnam on 28 September 2026",
    },
    link: { label: "Verify on Credly ↗", href: "https://www.credly.com/go/R5OLWr4T" },
  },
  {
    title: "TODO: Event name",
    type: "Event",
    organiser: "TODO: e.g. FTMK, UTeM",
    date: "2024-11", // TODO: real month, as "YYYY-MM"
    role: "TODO: e.g. Participant / Committee member",
    description: "TODO: What the event was and what you did there.",
    gained: "TODO: What you learned or took away from it.",
    image: null, // TODO: add { src: "/images/activities/….jpg", alt: "…" } for a photo
  },
];
