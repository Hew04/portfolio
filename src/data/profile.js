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
  // The About page's bio, one string per paragraph (the first gets the drop cap)
  bio: [
    "I’m Hew Hao Hnam, a third-year Computer Science (Software Development) student at the Faculty of Information and Communication Technology (FTMK), Universiti Teknikal Malaysia Melaka (UTeM). I was born and raised in Bukit Mertajam, Penang, and now study in Melaka. The ヒュー in my logo and menu is my Japanese nickname, pronounced “hyuu”.",
    "Right now I’m focused on full-stack web development: building complete applications, from the database to the interface people use. I also like exploring less familiar ground, such as low-level and systems programming, to understand how things work under the hood. I’m looking for an internship where I can learn from experienced developers and contribute to real projects.",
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
  // The About page's side card shows these as badges, in this order
  interests: [
    "Programming",
    "Learning & improving",
    "Linux distros",
    "Terminal",
    "TUI apps",
    "Japanese language",
    "Anime",
    "Manga",
    "Gaming",
  ],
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
