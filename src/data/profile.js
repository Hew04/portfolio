// Replace the remaining "TODO: …" values with your real details.
// File paths are relative to `public/`; wrap them in `asset()` when rendering.

export const profile = {
  name: "Hew Hao Hnam",
  nickname: "ヒュー", // Japanese nickname: shown in the navbar next to the logo
  title: "Software Development Student @ FTMK, UTeM",
  tagline: "改善 (Kaizen) is the work ethic and lifestyle I live by: getting a little better every day, in code and in life.",
  photo: {
    src: "/images/profile.jpg",
    alt: "Head-and-shoulders portrait of Hew Hao Hnam in a light blue shirt and black tie",
  },
  bio: [
    "TODO: First paragraph of your bio: who you are and what you study.",
    "TODO: Second paragraph: what you enjoy building and what you're looking for.",
  ],
  email: "todo@example.com",
  phone: "TODO: +60 12-345 6789", // set to "" to hide it on /contact
  location: "Bukit Mertajam, Penang",
  // The /contact map (OpenStreetMap) is centred here: the town centre, not your address.
  // To change it, right-click a spot on openstreetmap.org and choose "Show address" to see its coordinates.
  map: { lat: 5.3631, lon: 100.4667 },
  // The contact form sends through Formspree once this is set: create a free form at
  // https://formspree.io and paste its ID (the part after /f/ in the form's URL, e.g. "xyzabcd").
  // While it's "", the form opens the visitor's email app with the message filled in instead.
  formspreeId: "",
  cv: "/cv.pdf",
  introVideo: {
    src: "/media/intro.mp4",
    captions: "/media/intro.vtt",
    poster: "/images/intro-poster.jpg",
  },
  interests: ["TODO: Interest 1", "TODO: Interest 2", "TODO: Interest 3"],
  // lucide-react 1.x has no brand icons, so `platform` picks a brand SVG in the UI
  socials: [
    { platform: "github", label: "GitHub", href: "https://github.com/TODO" },
    { platform: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/TODO" },
  ],
  // The 3-card highlights row on the home page; icon names are from lucide-react
  highlights: [
    { icon: "Code", title: "TODO: Highlight 1", text: "TODO: Short supporting sentence." },
    { icon: "Palette", title: "TODO: Highlight 2", text: "TODO: Short supporting sentence." },
    { icon: "Users", title: "TODO: Highlight 3", text: "TODO: Short supporting sentence." },
  ],
};
