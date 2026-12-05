// Skills, grouped. The /skills page shows one card per group, in this order.
// `icon` is a lucide-react icon name (https://lucide.dev/icons).
// An item is a string, or { name, main: true } for a most-used skill (shown as a filled badge).
// `note` (optional) is a sentence shown under the group's badges.

export const skills = [
  {
    category: "Programming Languages",
    icon: "Code",
    items: [
      { name: "C++", main: true },
      { name: "Java", main: true },
      { name: "Kotlin", main: true },
      "Python",
      "JavaScript",
      "TypeScript",
      "PHP",
      "SQL",
      "HTML & CSS",
      "R",
      "MATLAB",
    ],
  },
  {
    category: "Frameworks & Libraries",
    icon: "Layers",
    items: ["Next.js", "React", "Tailwind CSS", "Android SDK", "Java Swing", "Java RMI"],
  },
  {
    category: "Databases",
    icon: "Database",
    items: ["MySQL", "MariaDB", "PostgreSQL", "Oracle", "Supabase", "Firebase", "ER modelling"],
  },
  {
    category: "Software Engineering & Testing",
    icon: "Workflow",
    items: [
      "UML modelling",
      "Requirements analysis",
      "Project planning",
      "JUnit",
      "Selenium",
      "Appium",
      "Maestro",
      "Postman",
    ],
  },
  {
    category: "Linux & Desktop",
    icon: "Monitor",
    items: [
      "Fedora",
      "Arch",
      "Debian (and derivatives)",
      { name: "Sway", main: true },
      "Hyprland",
      "niri",
      "GNOME",
      "KDE Plasma",
      "GTK theming (CSS)",
    ],
  },
  {
    category: "Shell & Dev Tools",
    icon: "SquareTerminal",
    items: [
      "Bash",
      "Zsh",
      "Fish",
      "Git & GitHub",
      "Neovim",
      "Vim",
      "VS Code",
      "JetBrains IDEs",
      "Android Studio",
      "AI-assisted development (Claude\u00a0Code)", // \u00a0: a non-breaking space keeps "Claude Code" together if the badge wraps
    ],
  },
  {
    category: "Infrastructure & Hosting",
    icon: "Server",
    items: [
      "OpenMediaVault",
      "TrueNAS",
      "Docker",
      "Podman",
      "virt-manager",
      "VirtualBox",
      "GNOME Boxes",
      "Vercel",
      "GitHub Pages",
      "Formspree",
      "Cisco Packet Tracer",
    ],
  },
  {
    category: "Design & Media",
    icon: "Palette",
    items: ["Figma", "Wireframing", "Photoshop", "Canva", "Premiere Pro", "Adobe Animate", "Audition", "Clipchamp"],
  },
  {
    category: "Japanese",
    icon: "Languages",
    items: ["Everyday conversation", "Hiragana & katakana", "Common kanji", "JLPT N4 classes (ongoing)"],
    note: "Practising for JLPT N4 with FastOffer.",
  },
];
