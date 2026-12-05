// `slug` becomes the URL (/projects/<slug>/): lowercase letters, numbers and dashes only.
// `category` must be one of projectCategories.
// `featured: true` puts a project in the home page's "Featured projects" strip (first 3 shown, in this order).
// /projects lists them newest first; projects from the same year keep the order below.
// Each project gets a case-study page; any field left empty ("" or []) is simply not shown there.
//
// Optional fields:
//   course      "CODE 1234 · Course name" (card and case study)
//   team        "Solo" or "Team of 4" (card and case study)
//   status      e.g. "In progress", shown as a small badge (card and case study)
//   galleryFit  "contain" shows gallery images whole instead of cropping them to fill each box
//   galleryShape "portrait" makes the gallery boxes 4:5 instead of 16:10 (use it, with "contain", for phone screens)
//   video       a YouTube URL (youtube.com/watch?v=… or youtu.be/…): adds a "Demo video" section to the
//               case study, which plays only when clicked, and a "Watch demo" button that jumps to it
//   links       { live, github }: the live site and the GitHub repo; leave "" to hide a link.
//               Add `githubPrivate: true` for a private repo: the case study shows a greyed-out
//               "Private repository" instead of the link. Keep the URL, so making the repo public
//               only means removing the flag.
//
// Images live in public/images/projects/<slug>/, made from the raw screenshots by `npm run images`
// (scripts/optimize-images.mjs): thumb.webp is the card image and the case study's cover (16:10),
// 1.webp, 2.webp … are the gallery. A gallery image opens larger when clicked; `caption` is optional
// (without one the card shows just the image). `alt` says what the screen shows.

export const projectCategories = ["Academic", "Personal"];

export const projects = [
  {
    slug: "sewabayarzz",
    featured: false,
    title: "SewaBayarzz",
    category: "Academic",
    year: 2026,
    course: "BITU 3923 · Workshop II",
    team: "Team of 4",
    status: "In progress",
    summary:
      "A room and house rental platform with verified listings, smart recommendations and flexible daily, weekly or monthly booking.",
    thumbnail: {
      src: "/images/projects/sewabayarzz/thumb.webp",
      alt: "SewaBayarzz’s explore page: a search bar with filters above recommended rental listings.",
    },
    tags: ["Next.js", "TypeScript", "Supabase"],
    role: "Built the transaction module: the booking and payment flow, from choosing a rental tier and duration to the cost summary and the simulated escrow payment.",
    problem:
      "Renting a room or house often means unverified listings and unclear costs. SewaBayarzz shows verified properties and the full cost before you commit.",
    process: [
      "Search and filter listings by location, property type, duration, budget and availability",
      "Verified-property badges and occupancy shown on every listing",
      "Booking flow with daily, weekly and monthly rental tiers and a cost summary",
      "Simulated escrow payment, plus WhatsApp and in-app contact for each landlord",
      "Data stored in Supabase, deployed on Vercel",
    ],
    tools: ["Next.js", "TypeScript", "Supabase", "Vercel"],
    gallery: [
      {
        src: "/images/projects/sewabayarzz/1.webp",
        alt: "Explore page with a search bar, filters for location, property type, duration and budget, and a Recommended For You row of verified listings showing monthly prices, smart-match scores and occupancy bars.",
        caption: "Explore listings",
      },
      {
        src: "/images/projects/sewabayarzz/2.webp",
        alt: "Property page for a demo room in Shah Alam: a photo gallery, a Platform Verified Property panel, and the monthly rent, deposit, available units and furnishing.",
        caption: "Property details",
      },
      {
        src: "/images/projects/sewabayarzz/3.webp",
        alt: "Booking panel beside the property details, with daily, weekly and monthly tabs, a cost breakdown, a Book Monthly Rental button, and WhatsApp and in-app chat buttons for the landlord.",
        caption: "Booking panel",
      },
      {
        src: "/images/projects/sewabayarzz/4.webp",
        alt: "Reserve your next home dialog: the monthly tier and 12 months chosen, an itemised summary totalling RM 11,700, and a button to agree and simulate the payment.",
        caption: "Reserve and pay",
      },
    ],
    outcome: "In progress. The current version is live on Vercel.",
    // The repo is private and belongs to a teammate
    links: {
      live: "https://sewabayarzz.vercel.app/",
      github: "https://github.com/ZeroHazmi/sewabayarzz",
      githubPrivate: true,
    },
  },
  {
    slug: "portfolio",
    featured: false,
    title: "Personal Portfolio Website",
    category: "Academic",
    year: 2026,
    course: "BITM 2313 · Human Computer Interaction",
    team: "Solo",
    summary:
      "This website: a multi-page portfolio built around HCI principles, with a letterpress-inspired design and Catppuccin light and dark themes.",
    thumbnail: {
      src: "/images/projects/portfolio/thumb.webp",
      alt: "This portfolio’s home page in the light theme: the greeting “Hi, I’m Hew Hao Hnam.”, About me, View projects and Download CV buttons, and my photo.",
    },
    tags: ["Next.js", "React", "Tailwind CSS", "Formspree"],
    role: "Designed and built the whole site: information architecture, design system, every page, and deployment.",
    problem:
      "The HCI course asked for a high-fidelity digital portfolio that shows good information organisation, user-interface design and design principles.",
    process: [
      "Planned the sitemap and grouped content into clear pages",
      "Adapted an editorial, letterpress visual style and recoloured it with Catppuccin",
      "Built a token-based design system: colours, type scale, cards, badges and buttons",
      "Contact form with inline validation, sent through Formspree so visitors never need to open an email app",
      "Checked contrast, keyboard navigation and reduced motion in both themes",
      "Deployed automatically to GitHub Pages with GitHub Actions",
    ],
    tools: ["Next.js", "React", "Tailwind CSS", "Git & GitHub", "GitHub Actions", "Formspree", "Claude Code"],
    gallery: [
      {
        src: "/images/projects/portfolio/1.webp",
        alt: "Home page in the light theme: my title and location, the greeting “Hi, I’m Hew Hao Hnam.” in large serif type with my name in italic blue, my Kaizen motto, About me, View projects and Download CV buttons, and my photo, with the “What I bring” section starting below.",
        caption: "Home, light theme",
      },
      {
        src: "/images/projects/portfolio/2.webp",
        alt: "The same home page in the dark Catppuccin Mocha theme.",
        caption: "Home, dark theme",
      },
      {
        src: "/images/projects/portfolio/3.webp",
        alt: "About page: my bio with a large blue drop cap, beside a card with where I’m based, what I’m studying, my interests as badges and a Get in touch button.",
        caption: "About",
      },
      {
        src: "/images/projects/portfolio/4.webp",
        alt: "Skills page: cards grouping my skills by area, such as programming languages, frameworks, databases, testing and Linux, with the most-used skills as filled blue badges.",
        caption: "Skills",
      },
      {
        src: "/images/projects/portfolio/5.webp",
        alt: "Projects page: All, Academic and Personal filter chips with their counts, a search box, and project cards showing each project’s screenshot, year, type, course and team.",
        caption: "Projects",
      },
      {
        src: "/images/projects/portfolio/6.webp",
        alt: "Education page: a timeline that starts with UTeM, showing my CGPA, current semester and expected graduation, a credits meter at 71 of 120 credits completed, and expandable Dean’s List and Projects from my courses rows.",
        caption: "Education",
      },
    ],
    outcome: "Live on GitHub Pages, and the portfolio I use for internship applications.",
    links: { live: "https://hew04.github.io/portfolio/", github: "https://github.com/Hew04/portfolio" },
  },
  {
    slug: "libspace-lite",
    featured: true,
    title: "LibSpace Lite",
    category: "Academic",
    year: 2026,
    course: "BITP 3223 · Software Project Management",
    team: "Team of 3",
    summary:
      "A library room booking MVP: students see which rooms are free, book one and get a reference code, while staff get a daily schedule.",
    thumbnail: {
      src: "/images/projects/libspace-lite/thumb.webp",
      alt: "LibSpace Lite’s Find a room page, with a day picker and a free-and-booked timeline for each discussion room.",
    },
    tags: ["Next.js", "TypeScript", "SQLite"],
    role: "Lead developer: produced the first working version with AI assistance (Claude) from our project charter, then reviewed, tested and refined it with the team.",
    problem:
      "UTeM students needed a quick way to see which library discussion rooms are free and book one, without logins or paperwork.",
    process: [
      "Defined the MVP scope in a project charter: must-have features first, staff view as a could-have",
      "Room availability viewer with a day timeline that refreshes every 30 seconds",
      "Booking form that checks and decodes the matric number as you type",
      "Status tracker to look up or cancel a booking by its reference code",
      "Read-only staff schedule with daily usage statistics",
      "API tests and a type-check, test and build step in CI",
    ],
    tools: ["Next.js", "React", "TypeScript", "SQLite", "GitHub Actions", "Claude"],
    gallery: [
      {
        src: "/images/projects/libspace-lite/1.webp",
        alt: "Find a room page: a notice about library hours, day and time pickers, then discussion rooms listed with their capacity, a timeline of free and booked hours and a Book button.",
        caption: "Find a room",
      },
      {
        src: "/images/projects/libspace-lite/2.webp",
        alt: "Confirm your booking form with the representative’s name, matric number (decoded as degree, faculty and session), student email, group size and purpose, beside a summary of the chosen room and time.",
        caption: "Confirm booking",
      },
      {
        src: "/images/projects/libspace-lite/3.webp",
        alt: "Confirmation page reading “You’re booked.” with the reference code LS-RW8Z96, the booking details, and buttons to cancel or book another room.",
        caption: "Booked",
      },
      {
        src: "/images/projects/libspace-lite/4.webp",
        alt: "Staff room schedule for Monday 7 December 2026: totals for bookings, room usage and programmes, above a timeline grid of the day’s bookings for every room.",
        caption: "Staff schedule",
      },
    ],
    outcome:
      "Delivered all three must-have features plus the optional staff schedule, backed by automated tests and CI. Well received by our lecturer.",
    links: { live: "", github: "https://github.com/Hew04/libspace-lite" },
  },
  {
    slug: "minimal-task-planner",
    featured: false,
    title: "Minimal Task Planner",
    category: "Academic",
    year: 2026,
    course: "BITP 3453 · Mobile Application Development",
    team: "Solo",
    summary: "An Android to-do app with priorities, due dates and icons, saved on the device with Room.",
    thumbnail: {
      src: "/images/projects/minimal-task-planner/thumb.webp",
      alt: "Three phone screens of Minimal Task Planner: the task list, the task form and the Clear completed menu.",
    },
    tags: ["Kotlin", "Android", "Room"],
    role: "Solo project: design, development and testing.",
    problem: "A lab exercise to build a complete, persistent task app using modern Android architecture.",
    process: [
      "MVVM architecture: Fragments, ViewModels with StateFlow, and a repository",
      "Room database so tasks survive closing the app",
      "Single-activity navigation with Jetpack Navigation and Safe Args",
      "Smart sorting: unfinished first, then priority, then due date",
      "Form validation, due date and time pickers, and an icon picker",
      "Unit tests with JUnit and Mockito, UI tests with Espresso",
    ],
    tools: ["Kotlin", "Android Studio", "Room", "Jetpack Navigation", "Coroutines & Flow", "JUnit", "Espresso"],
    galleryFit: "contain",
    galleryShape: "portrait",
    gallery: [
      {
        src: "/images/projects/minimal-task-planner/1.webp",
        alt: "Task list with three tasks, each with an icon, a checkbox and a menu button; Homework is ticked as done.",
        caption: "Task list",
      },
      {
        src: "/images/projects/minimal-task-planner/2.webp",
        alt: "Task form with a title, a priority drop-down set to medium, a due-date switch with date and time pickers, a star icon choice and a Save button.",
        caption: "Task form",
      },
      {
        src: "/images/projects/minimal-task-planner/3.webp",
        alt: "The app bar’s menu open over the task list, showing the Clear completed option.",
        caption: "Clear completed",
      },
      {
        src: "/images/projects/minimal-task-planner/4.webp",
        alt: "Task list after clearing, with only the two unfinished tasks left.",
        caption: "After clearing",
      },
      {
        src: "/images/projects/minimal-task-planner/5.webp",
        alt: "Empty task list: just the app bar and the add button.",
        caption: "Empty list",
      },
    ],
    outcome: "A complete, tested MVP for Lab 04, with tasks that persist between launches.",
    links: { live: "", github: "https://github.com/Hew04/mvp-minimalTaskPlanner" },
  },
  {
    slug: "notekeeper",
    featured: false,
    title: "NoteKeeper",
    category: "Academic",
    year: 2026,
    course: "BITP 3453 · Mobile Application Development",
    team: "Solo",
    summary: "A simple Android note-taking app with a daily reminder to review your notes.",
    thumbnail: {
      src: "/images/projects/notekeeper/thumb.webp",
      alt: "Two phone screens of NoteKeeper: the notes list and the note editor.",
    },
    tags: ["Kotlin", "Android", "Notifications"],
    role: "Solo project: design, development and testing.",
    problem: "A lab exercise on lists, screen navigation and scheduled notifications in Android.",
    process: [
      "Notes list with RecyclerView and a floating add button",
      "Separate editor screen and a detail fragment for each note",
      "Daily 9:00 AM reminder with AlarmManager, using an exact alarm when allowed",
      "Runtime notification permission on Android 13 and later",
      "End-to-end UI test with Espresso",
    ],
    tools: ["Kotlin", "Android Studio", "AlarmManager", "NotificationCompat", "JUnit", "Espresso"],
    galleryFit: "contain",
    galleryShape: "portrait",
    gallery: [
      {
        src: "/images/projects/notekeeper/1.webp",
        alt: "Notes list with two notes, each card showing a title and its content, and an add button in the corner.",
        caption: "Notes list",
      },
      {
        src: "/images/projects/notekeeper/2.webp",
        alt: "Note editor with a title field, a multi-line content field and a Save button.",
        caption: "Editor",
      },
      {
        src: "/images/projects/notekeeper/3.webp",
        alt: "Empty notes list with only the add button.",
        caption: "Empty state",
      },
      {
        src: "/images/projects/notekeeper/4.webp",
        alt: "Android dialog asking whether to allow NoteKeeper to send notifications, with Allow and Don’t allow buttons.",
        caption: "Notification permission",
      },
    ],
    outcome:
      "A working MVP with an automated end-to-end test. Notes are kept in memory for now; saving them with Room is the next step.",
    links: { live: "", github: "https://github.com/Hew04/mvp-notekeeper" },
  },
  {
    slug: "smart-campus-connect",
    featured: true,
    title: "SmartCampus Connect",
    category: "Academic",
    year: 2026,
    course: "BITP 3123 · Distributed Application Development",
    team: "Team of 5",
    summary:
      "A microservices backend for campus services: students, enrolment, library bookings, notifications and reports, each with its own database.",
    thumbnail: {
      src: "/images/projects/smart-campus-connect/thumb.webp",
      alt: "The Notification Service’s Java code in IntelliJ IDEA: a Spring Boot application that runs a TCP server.",
    },
    tags: ["Java", "Spring Boot", "MySQL", "REST", "SOAP"],
    role: "Built the Library Service (REST room bookings and a SOAP/WSDL book catalogue) and the Notification Service (a multi-threaded TCP server that receives and logs events from the other services). Also fixed our shared Postman collection.",
    problem:
      "Campus systems are often one large application. The brief was to design them as independent services that communicate over the network.",
    process: [
      "Five Spring Boot services, each with its own MySQL database",
      "Services call each other through REST APIs",
      "A legacy-style SOAP/WSDL interface for the library book catalogue",
      "Asynchronous notifications sent over raw TCP sockets to a multi-threaded server",
      "A Postman collection to test and demonstrate every endpoint",
    ],
    tools: ["Java", "Spring Boot", "Spring Data JPA", "MySQL", "Maven", "Postman", "IntelliJ IDEA"],
    gallery: [
      {
        src: "/images/projects/smart-campus-connect/1.webp",
        alt: "NotificationServiceApplication.java in IntelliJ IDEA: a Spring Boot class that opens a server socket on port 9090 and hands each connecting client to a pool of 10 threads.",
        caption: "Notification Service",
      },
      {
        src: "/images/projects/smart-campus-connect/2.webp",
        alt: "Postman run results for the project’s collection: SOAP requests to the library service, such as checking whether a book is available and deleting a book, and a REST request for all loans.",
        caption: "Postman run",
      },
    ],
    outcome:
      "All five services worked together in our live Postman demonstration and recorded demo video. Well received.",
    video: "https://www.youtube.com/watch?v=zjhbY5CMtoQ",
    links: { live: "", github: "https://github.com/ivankjy123/BITP-3123-Group-Project-Smart-Campus-Connect" },
  },
  {
    slug: "syber-kona-burger",
    featured: false,
    title: "Syber Kona Burger Sales System",
    category: "Academic",
    year: 2025,
    course: "BITU 2913 · Workshop I",
    team: "Solo",
    summary: "A terminal point-of-sale and management system for a burger stall, written in C++ with a MySQL database.",
    thumbnail: {
      src: "/images/projects/syber-kona-burger/thumb.webp",
      alt: "The Syber Kona Burger Stall System’s main menu in a dark terminal.",
    },
    tags: ["C++", "MySQL", "CLI"],
    role: "Solo project: designed the database and built the whole system, then presented and defended it.",
    problem: "A small burger stall needed one system for taking orders, tracking stock, managing staff and seeing sales.",
    process: [
      "Designed the MySQL database: categories, products, staff, orders and order details",
      "Cart-based ordering, with stock deducted when an order is paid",
      "Product, category and inventory management with restock and discard",
      "Staff login with STAFF and MANAGER roles and a forced password change",
      "Manager reports: top 10 products, sales bar charts and staff performance",
      "Soft deletes, so past sales history always stays intact",
    ],
    tools: ["C++17", "MySQL", "MySQL Connector/C++", "g++", "Fedora Linux"],
    gallery: [
      {
        src: "/images/projects/syber-kona-burger/1.webp",
        alt: "Main menu with seven numbered options, from Order Management to Exit System; Staff Management and Report Generation are marked Manager only.",
        caption: "Main menu",
      },
      {
        src: "/images/projects/syber-kona-burger/2.webp",
        alt: "Login screen: the system’s title, an Authentication heading and a prompt for the staff ID.",
        caption: "Staff login",
      },
      {
        src: "/images/projects/syber-kona-burger/3.webp",
        alt: "Order Management menu with options to add a new order, cancel an order within one day, list orders or return to the main menu.",
        caption: "Order management",
      },
      {
        src: "/images/projects/syber-kona-burger/4.webp",
        alt: "Inventory list of 22 products, from beef, chicken, lamb and fish burgers to cheesy fries, with their stock levels, followed by restock and discard options.",
        caption: "Inventory",
      },
    ],
    outcome:
      "Graded A. The evaluators praised its distinctive interface design and that it was built and run on Linux.",
    links: { live: "", github: "https://github.com/Hew04/Syber-Kona-Burger-Sales-System" },
  },
  {
    slug: "invasion-of-cuphead-and-bmo",
    featured: false,
    title: "Invasion of Cuphead and BMO",
    category: "Academic",
    year: 2025,
    course: "BITM 1113 · Multimedia System",
    team: "Team of 3",
    summary:
      "An animation project: a short animated story in which a brave five-year-old stops two alien generals from destroying Earth.",
    thumbnail: {
      src: "/images/projects/invasion-of-cuphead-and-bmo/thumb.webp",
      alt: "Cuphead and BMO stand in a burning, snowy town as alien ships fire overhead.",
    },
    tags: ["Animation", "Adobe Animate", "Premiere Pro"],
    role: "Script writer: wrote the full script, drew the storyboard, recorded the narration and character voice lines, and prepared the sound effects.",
    problem:
      "The Multimedia System course asked us to combine text, graphics, audio, animation and video into one complete multimedia project.",
    process: [
      "Wrote the story and the full script: narration, dialogue and camera directions across 9 scenes",
      "Drew a hand-drawn storyboard to plan every shot",
      "The team animated the scenes in Adobe Animate, using fan-drawn versions of Shin-chan, Cuphead and BMO, with existing artwork for some backgrounds and spaceships",
      "Recorded the narration and voice lines, and prepared the sound effects in Adobe Audition",
      "Edited the final video in Premiere Pro, with on-screen subtitles for every line",
      "A companion Wix website introduces the story and the characters",
    ],
    tools: ["Adobe Animate", "Photoshop", "Audition", "Premiere Pro", "Wix"],
    galleryFit: "contain", // frames, a portrait storyboard and website pages: all shown whole
    gallery: [
      {
        src: "/images/projects/invasion-of-cuphead-and-bmo/1.webp",
        alt: "Cuphead and BMO stand in a burning, snowy town as alien ships fire overhead. Subtitle: General Hew: “Pathetic. They couldn’t dent our shields even if…”",
        caption: "City invasion",
      },
      {
        src: "/images/projects/invasion-of-cuphead-and-bmo/2.webp",
        alt: "A green, cratered alien planet in starry space, with a zoomed-in panel of a spaceship flying over its surface. Subtitle: “distant thunder.”",
        caption: "Alien planet",
      },
      {
        src: "/images/projects/invasion-of-cuphead-and-bmo/3.webp",
        alt: "Shin-chan, glowing with a golden aura, fires a huge blue energy beam across a ruined city. Subtitle: General Hew (panicking): “Impossible!”",
        caption: "Kamehameha",
      },
      {
        src: "/images/projects/invasion-of-cuphead-and-bmo/4.webp",
        alt: "Hand-drawn storyboard on lined paper: nine numbered scenes sketched with stick figures, from space and the aliens’ command centre to the ruined city, the kamehameha and the ending.",
        caption: "Storyboard",
      },
      {
        src: "/images/projects/invasion-of-cuphead-and-bmo/5.webp",
        alt: "The project website’s Story Script page: a Story banner over a snowy landscape, then the start of the short story about aliens who want to destroy Earth and the brave five-year-old who stands up to them.",
        caption: "Website: story",
      },
      {
        src: "/images/projects/invasion-of-cuphead-and-bmo/6.webp",
        alt: "The project website’s Character page: cards for Cuphead (Alien 1: evil, arrogant, doesn’t like the Earth) and BMO (Alien 2: evil, doesn’t like the Earth, likes to look down on people), each beside its picture.",
        caption: "Website: characters",
      },
    ],
    video: "https://www.youtube.com/watch?v=0pJBLcWeMWg",
    outcome: "Well received.",
    links: { live: "https://kkoklianglaw.wixsite.com/animate", github: "" },
  },
  {
    slug: "sway-dotfiles",
    featured: true,
    title: "Sway Desktop Dotfiles",
    category: "Personal",
    year: 2026,
    team: "Solo",
    summary:
      "My keyboard-driven Sway (Wayland) desktop on Fedora, with every tool themed in Catppuccin Mocha and helper scripts written in Bash.",
    thumbnail: {
      src: "/images/projects/sway-dotfiles/thumb.webp",
      alt: "My Sway desktop in Catppuccin Mocha: Waybar along the top and tiled windows with a system monitor, system information and terminals.",
    },
    tags: ["Linux", "Sway", "Bash"],
    role: "Solo project: I configure, theme and maintain my own desktop and use it every day.",
    problem:
      "I wanted a fast, keyboard-driven desktop that looks consistent across every app and stays light on my laptop.",
    process: [
      "Split the Sway config into small numbered files: input, outputs, keybindings, theme, window rules, bar and autostart",
      "Themed Waybar, Rofi, Dunst, foot, swaylock, mpv and the cursor with Catppuccin Mocha and a mauve accent",
      "Rofi as the launcher for apps, emoji and clipboard history",
      "Bash helper scripts for volume and brightness (with on-screen notifications), the touchpad toggle and a safe exit prompt",
      "kanshi monitor profiles, gammastep night light, and swayidle with swaylock",
      "A small script for my Japanese study that downloads vocabulary audio and names it by romaji",
    ],
    tools: ["Sway", "Waybar", "Rofi", "Dunst", "foot", "zsh", "Powerlevel10k", "swaylock", "kanshi", "Bash"],
    gallery: [
      {
        src: "/images/projects/sway-dotfiles/1.webp",
        alt: "The whole desktop: Waybar along the top, then tiled windows showing the btop system monitor, fastfetch system information with an anime character picture, the top process list and two small terminals.",
        caption: "Tiled desktop",
      },
      {
        src: "/images/projects/sway-dotfiles/2.webp",
        alt: "Rofi app launcher: a search box above a list of apps such as Firefox, Thunar, Brave, Spotify and Anki, with Firefox highlighted in mauve.",
        caption: "App launcher",
      },
      {
        src: "/images/projects/sway-dotfiles/3.webp",
        alt: "Rofi emoji picker with emoji and calculator tabs, listing emoji with their names and keywords.",
        caption: "Emoji picker",
      },
      {
        src: "/images/projects/sway-dotfiles/4.webp",
        alt: "A stack of mauve-bordered Dunst notifications: a Bluetooth keyboard connecting and disconnecting, and brightness changes with progress bars.",
        caption: "Notifications",
      },
    ],
    outcome: "My daily desktop. Building it taught me shell scripting and how the Linux desktop fits together.",
    links: { live: "", github: "https://github.com/Hew04/dotfile-sway", githubPrivate: true },
  },
];
