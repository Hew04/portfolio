// PLACEHOLDER DATA: replace every "TODO: …" value with your real details.
// The /activities timeline sorts these by `date`, newest first, so their order here doesn't matter.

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
    title: "TODO: Japanese Language Class",
    type: "Learning",
    organiser: "TODO: e.g. language centre, teacher or app",
    date: "2025-02", // TODO: real month, as "YYYY-MM" (shown as "Feb 2025")
    role: "TODO: e.g. Student",
    description: "TODO: What the class covered (e.g. hiragana, katakana, basic grammar) and how long you attended.",
    gained: "TODO: What you can do now that you couldn't before.",
    // Optional: a photo or certificate saved in public/images/activities/.
    // It shows as a thumbnail that opens larger. Set `image: null` if there isn't one.
    image: {
      src: "/images/activities/japanese-class.jpg",
      alt: "TODO: e.g. My certificate of completion for the Japanese class",
    },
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
