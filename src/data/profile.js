// PLACEHOLDER DATA: replace every "TODO: …" value with your real details.
// File paths are relative to `public/`; wrap them in `asset()` when rendering.

export const profile = {
  name: "TODO: Your Name",
  title: "TODO: e.g. Software Engineering Student @ UTeM",
  tagline: "TODO: one-line value proposition, e.g. I build accessible, friendly web apps.",
  photo: { src: "/images/profile.jpg", alt: "TODO: Portrait of Your Name" },
  bio: [
    "TODO: First paragraph of your bio: who you are and what you study.",
    "TODO: Second paragraph: what you enjoy building and what you're looking for.",
  ],
  email: "todo@example.com",
  phone: "TODO: +60 12-345 6789",
  location: "TODO: Melaka, Malaysia",
  // Used for the embedded map on /contact
  mapEmbedUrl: "TODO: Google Maps embed URL for your city",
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
