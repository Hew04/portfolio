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
  email: "hewhaohnam04@gmail.com",
  // International format, so the "tap to call" link also works from outside Malaysia (011-2312 1289)
  phone: "+60 11-2312 1289", // set to "" to hide it on /contact
  location: "Bukit Mertajam, Penang",
  // The /contact map (OpenStreetMap) is centred here: the town centre, not your address.
  // To change it, right-click a spot on openstreetmap.org and choose "Show address" to see its coordinates.
  map: { lat: 5.3631, lon: 100.4667 },
  // The contact form sends through Formspree once this is set: create a free form at
  // https://formspree.io and paste its ID (the part after /f/ in the form's URL, e.g. "xyzabcd").
  // While it's "", the form opens the visitor's email app with the message filled in instead.
  formspreeId: "xaejwrrd",
  cv: "/cv.pdf",
  cvFileName: "Hew_Hao_Hnam_CV.pdf", // the name the "Download CV" buttons save it as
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
    // Shown in this order in the footer and on /contact. Platforms with an icon: github, linkedin, instagram, facebook, spotify
    { platform: "github", label: "GitHub", href: "https://github.com/Hew04" },
    { platform: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/hew-hao-hnam-238568454" },
    { platform: "instagram", label: "Instagram", href: "https://www.instagram.com/hew0406/" },
    { platform: "facebook", label: "Facebook", href: "https://www.facebook.com/haohnam.hew/" },
    { platform: "spotify", label: "Spotify", href: "https://open.spotify.com/user/227osxeu6algvcbufw6kgt2ni" },
  ],
  // The 3-card highlights row on the home page; icon names are from lucide-react
  highlights: [
    {
      icon: "MonitorSmartphone",
      title: "Web & mobile apps",
      text: "I build complete apps with Next.js and TypeScript on the web and Kotlin on Android, backed by real databases, such as LibSpace Lite and the SewaBayarzz transaction module.",
    },
    {
      icon: "Network",
      title: "Backend & distributed systems",
      text: "Java services that talk over REST, SOAP and TCP sockets, like my SmartCampus Connect modules, and a C++ and MySQL sales system that earned an A.",
    },
    {
      icon: "Terminal",
      title: "At home on Linux",
      text: "A daily Linux user who lives in the terminal: my own Sway desktop, Bash helper scripts, and a self-hosted NAS running Docker and Podman.",
    },
  ],
};
