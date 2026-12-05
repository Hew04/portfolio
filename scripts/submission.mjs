// Builds the HCI course submission PDF from the LIVE site. Nothing here changes the site.
//
//   npm run submission
//   npm run submission -- --reuse                         (rebuild the PDF from the last screenshots,
//                                                          e.g. after editing _submission/cover.json)
//   BASE_URL=http://localhost:3001/ npm run submission    (test against another copy)
//
// 1. Screenshots with Playwright's Chromium (JPEG, quality 85) into _submission/screenshots/:
//    A. the 7 pages, full page, 1440px wide, light and dark
//    B. every project case study, full page, 1440px, light, in the order of src/data/projects.js
//    C. Home on a phone (390px), full page, light and dark
//    D. interaction states (viewport, light theme), each with a one-line caption
// 2. A cover, a contents page and the HCI rationale (A4), laid out inside the live site so they
//    use its own fonts and colour tokens, printed to PDF by Chromium.
// 3. One PDF page per screenshot: 210mm wide, as tall as the image needs, with a caption bar on
//    top. pdf-lib merges everything into _submission/Hew_Hao_Hnam_HCI_Portfolio.pdf.
//
// The matric number, section and lecturer come from _submission/cover.json, which is git-ignored,
// so they never reach the public repository. The first run creates it: edit it and run again.
// Everything is written to _submission/ (git-ignored too). No system packages are needed.

import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import sharp from "sharp";

const LIVE = "https://hew04.github.io/portfolio/";
const BASE = withSlash(process.env.BASE_URL ?? LIVE);
const OUT = "_submission";
const SHOTS = path.join(OUT, "screenshots");
const PDF_FILE = path.join(OUT, "Hew_Hao_Hnam_HCI_Portfolio.pdf");
const COVER_FILE = path.join(OUT, "cover.json");
const MANIFEST = path.join(SHOTS, "manifest.json"); // the case-study titles read from the pages
const REUSE = process.argv.includes("--reuse");
const MAX_BYTES = 20 * 1024 * 1024; // if the PDF is bigger, the JPEGs are re-encoded at a lower quality
const DESKTOP = { width: 1440, height: 900 };
const PHONE = { width: 390, height: 844 };
const MM = 72 / 25.4; // PDF points per millimetre
const A4_WIDTH = 210 * MM;
const PHONE_WIDTH = 100 * MM; // phone screenshots are drawn this wide, centred, like a phone on the page

function withSlash(url) {
  const href = new URL(url).href;
  return href.endsWith("/") ? href : `${href}/`;
}

// ---------------------------------------------------------------------------------------------
// Cover details
// ---------------------------------------------------------------------------------------------

const publicDetails = {
  name: "Hew Hao Hnam",
  programme: "Bachelor of Computer Science (Software Development), FTMK, UTeM",
  course: "BITM 2313 Human Computer Interaction",
  session: "2026/2027, Semester 1",
  website: LIVE,
  repository: "https://github.com/Hew04/portfolio",
};
const privateDefaults = { matric: "B032410567", section: "[SECTION]", lecturer: "[LECTURER NAME]" };

function readPrivateDetails() {
  fs.mkdirSync(OUT, { recursive: true });
  if (!fs.existsSync(COVER_FILE)) fs.writeFileSync(COVER_FILE, `${JSON.stringify(privateDefaults, null, 2)}\n`);
  const details = { ...privateDefaults, ...JSON.parse(fs.readFileSync(COVER_FILE, "utf8")) };
  const missing = Object.entries(details).filter(([, value]) => /^\[.*\]$/.test(value));
  if (missing.length > 0) {
    console.warn(`! Fill in ${missing.map(([key]) => key).join(", ")} in ${COVER_FILE}, then run npm run submission again.`);
  }
  return details;
}

// ---------------------------------------------------------------------------------------------
// What to capture
// ---------------------------------------------------------------------------------------------

const mainPages = [
  ["Home", ""],
  ["About", "about/"],
  ["Education", "education/"],
  ["Skills", "skills/"],
  ["Projects", "projects/"],
  ["Activities", "activities/"],
  ["Contact", "contact/"],
];

// Case studies in the order of src/data/projects.js (read as text: it's a Next.js module)
const slugs = [...fs.readFileSync("src/data/projects.js", "utf8").matchAll(/^\s*slug:\s*"([^"]+)"/gm)].map((m) => m[1]);

/** Puts `locator`'s top `offset` px below the top of the window (clear of the sticky header) */
const scrollToTop = (locator, offset = 96) =>
  locator.evaluate((element, gap) => window.scrollTo(0, element.getBoundingClientRect().top + window.scrollY - gap), offset);

const interactions = [
  {
    id: "menu",
    name: "Mobile menu",
    path: "",
    viewport: PHONE,
    caption: "Menu selection: the navigation opens as an overlay card",
    prepare: async (page) => {
      await page.getByRole("button", { name: "Open menu" }).click();
      await page.locator("#mobile-menu").waitFor();
    },
  },
  {
    id: "filter",
    name: "Projects, Personal filter",
    path: "projects/",
    caption: "Direct manipulation: filter chips narrow the project list instantly",
    prepare: async (page) => {
      await page.locator("label", { hasText: /^Personal/ }).click();
      await page.waitForFunction(() => document.querySelector("input[type=radio][value=Personal]")?.checked);
      await scrollToTop(page.getByText("Filter by type", { exact: true }), 248); // the heading and lead stay in view above
    },
  },
  {
    id: "lightbox",
    name: "Gallery lightbox (LibSpace Lite)",
    path: "projects/libspace-lite/",
    caption: "Direct manipulation: images open larger; arrow keys move between them, Esc closes",
    prepare: async (page) => {
      await page.getByRole("list", { name: /images$/ }).locator("button").first().click();
      await page.waitForFunction(() => {
        const image = document.querySelector("dialog[open] img");
        return image?.complete && image.naturalWidth > 0;
      });
    },
  },
  {
    id: "disclosures",
    name: "Education, Form 6 details open",
    path: "education/",
    caption: "Progressive disclosure: details on demand",
    prepare: async (page) => {
      const card = page.locator("article", { has: page.getByRole("heading", { name: "High School Bukit Mertajam" }) });
      for (const summary of await card.locator("summary").all()) await summary.click();
      await scrollToTop(card, 90);
    },
  },
  {
    id: "form-errors",
    name: "Contact form errors",
    path: "contact/",
    caption: "Form fill-in: inline validation with clear error messages",
    // Only the validation runs: with empty fields the form never sends (and formspree.io is blocked anyway)
    prepare: async (page) => {
      const form = page.locator("form");
      await form.getByRole("button", { name: /send/i }).click();
      await page.getByText("Enter your name.").waitFor();
      await scrollToTop(form, 110);
    },
  },
  {
    id: "focus",
    name: "Keyboard focus on the navigation",
    path: "",
    caption: "Keyboard access: a visible focus ring on every interactive element",
    prepare: async (page) => {
      for (let i = 0; i < 10; i++) {
        await page.keyboard.press("Tab");
        const onAbout = await page.evaluate(
          () => document.activeElement?.closest("nav") && document.activeElement.textContent.trim() === "About",
        );
        if (onAbout) return;
      }
      throw new Error("Tab never reached the About link");
    },
  },
  {
    id: "video",
    name: "Demo video (SmartCampus Connect)",
    path: "projects/smart-campus-connect/",
    caption: "Multimedia: click-to-play video with captions",
    prepare: async (page) => {
      await scrollToTop(page.getByRole("region", { name: "Demo video" }), 100);
    },
  },
];

// ---------------------------------------------------------------------------------------------
// Screenshots
// ---------------------------------------------------------------------------------------------

/** Every image that's actually drawn has loaded (closed disclosures and dialogs don't count) */
const imagesLoaded = (page) =>
  page.waitForFunction(
    () => [...document.images].filter((image) => image.checkVisibility()).every((image) => image.complete),
    null,
    { timeout: 45000 },
  );

/** Fonts and images loaded; scrolled to the bottom and back so lazy images and anything drawn on scroll are drawn */
async function settle(page) {
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(async () => {
    const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    for (let y = 0; y < document.documentElement.scrollHeight; y += window.innerHeight * 0.75) {
      window.scrollTo(0, y);
      await pause(120);
    }
    window.scrollTo(0, document.documentElement.scrollHeight);
    await pause(300);
    window.scrollTo(0, 0);
  });
  await imagesLoaded(page);
  await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {}); // e.g. the map's tiles
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
}

async function open(browser, { url, theme, viewport, scale }) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: scale, colorScheme: theme, reducedMotion: "reduce" });
  // next-themes reads its choice from localStorage before the page draws
  await context.addInitScript((value) => window.localStorage.setItem("theme", value), theme);
  await context.route("**/formspree.io/**", (route) => route.abort()); // never send the contact form
  const page = await context.newPage();
  for (let attempt = 1; ; attempt++) {
    try {
      await page.goto(url, { waitUntil: "load", timeout: 60000 });
      break;
    } catch (error) {
      if (attempt === 3) throw error;
      console.warn(`  retrying ${url} (${error.message.split("\n")[0]})`);
    }
  }
  await page.waitForFunction((value) => document.documentElement.classList.contains(value), theme);
  return { context, page };
}

async function capture(browser, shot) {
  const { context, page } = await open(browser, shot);
  try {
    await settle(page);
    if (shot.prepare) {
      await shot.prepare(page);
      await page.mouse.move(0, 0); // no hover state left on what was clicked
      await imagesLoaded(page);
      await page.waitForTimeout(400);
    }
    shot.name ??= (await page.locator("h1").first().textContent())?.trim(); // case studies: the project's title
    if (shot.fullPage) {
      // Make the window as tall as the page: Chromium doesn't paint cross-origin iframes (the
      // contact page's OpenStreetMap) that are outside the window in a full-page screenshot.
      // Nothing on the site sizes itself to the window height, so the layout doesn't change.
      const height = await page.evaluate(() => document.documentElement.scrollHeight);
      await page.setViewportSize({ width: shot.viewport.width, height });
      await imagesLoaded(page);
      await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {});
      if (await page.locator("iframe").count()) await page.waitForTimeout(2500); // the map's tiles fade in
      await page.waitForTimeout(300);
    }
    await page.screenshot({ path: shot.file, type: "jpeg", quality: 85, fullPage: shot.fullPage });
  } finally {
    await context.close();
  }
}

function listShots() {
  const shots = [];
  const add = (shot) => {
    const file = path.join(SHOTS, `${String(shots.length + 1).padStart(2, "0")}-${shot.id}-${shot.theme}-${shot.viewport.width}.jpg`);
    shots.push({ scale: 1, fullPage: true, ...shot, url: new URL(shot.path, BASE).href, file });
  };
  for (const [name, pagePath] of mainPages) {
    for (const theme of ["light", "dark"]) {
      add({ section: "A", id: name.toLowerCase(), name, path: pagePath, theme, viewport: DESKTOP });
    }
  }
  for (const slug of slugs) {
    add({ section: "B", id: slug, name: null, path: `projects/${slug}/`, theme: "light", viewport: DESKTOP });
  }
  for (const theme of ["light", "dark"]) {
    add({ section: "C", id: "home", name: "Home", path: "", theme, viewport: PHONE, scale: 2 });
  }
  for (const interaction of interactions) {
    const phone = interaction.viewport === PHONE;
    add({ section: "D", theme: "light", viewport: DESKTOP, ...interaction, scale: phone ? 2 : 1, fullPage: false });
  }
  return shots;
}

// ---------------------------------------------------------------------------------------------
// Cover, contents and rationale (HTML laid out inside the live site, printed by Chromium)
// ---------------------------------------------------------------------------------------------

const escape = (text) =>
  String(text).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

const STYLE = `
  @page { size: A4; margin: 18mm 18mm 20mm; }
  html, body { background: #fff !important; }
  body { margin: 0; color: var(--text); font-family: var(--font-body); font-size: 9.6pt; line-height: 1.45; }
  .print h1, .print h2, .print h3 { font-family: var(--font-display); font-weight: 500; font-variation-settings: "SOFT" 30; color: var(--text); margin: 0; }
  .print em { font-style: italic; font-variation-settings: "SOFT" 100; color: var(--primary); }
  .label { font-family: var(--font-mono); font-size: 7pt; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: var(--subtext1); }
  .eyebrow { padding-bottom: 2.2mm; border-bottom: 1px solid var(--ink); position: relative; }
  .eyebrow::after { content: ""; position: absolute; left: 0; bottom: -1px; width: 36px; height: 2px; background: var(--primary); }
  a { color: var(--link); text-decoration: underline; text-underline-offset: 2px; }
  .sheet { break-after: page; page-break-after: always; }
  .contents, .rationale { break-before: page; page-break-before: always; }

  /* Cover */
  .cover { height: 257mm; display: flex; flex-direction: column; }
  .wordmark { font-family: var(--font-brand); font-weight: 900; font-size: 30pt; color: var(--primary); line-height: 1; font-feature-settings: "palt"; }
  .cover .eyebrow { margin-top: 26mm; }
  .cover h1 { font-size: 34pt; line-height: 1.04; letter-spacing: -0.02em; margin-top: 7mm; }
  .cover .lead { font-size: 12pt; color: var(--subtext1); margin-top: 5mm; max-width: 130mm; }
  .details { margin: 14mm 0 0; display: grid; grid-template-columns: 34mm 1fr; border-top: 1px solid var(--ink); }
  .details dt, .details dd { margin: 0; padding: 2.6mm 0; border-bottom: 1px dotted var(--surface1); }
  .details dt { padding-top: 3.4mm; }
  .details dd { font-size: 11pt; }
  .placeholder { color: var(--danger); font-family: var(--font-mono); font-size: 9pt; }
  .cover footer { margin-top: auto; padding-top: 3mm; border-top: 1px solid var(--ink); display: flex; justify-content: space-between; }

  /* Contents */
  .contents h1 { font-size: 24pt; margin: 5mm 0 6mm; }
  .toc { list-style: none; margin: 0; padding: 0; }
  .toc > li { margin-top: 3.4mm; }
  .toc .group { display: flex; gap: 2mm; font-family: var(--font-display); font-size: 11.5pt; }
  .toc ol { list-style: none; margin: 1mm 0 0; padding: 0 0 0 7mm; }
  .toc ol li { display: flex; gap: 2mm; font-size: 9pt; line-height: 1.5; }
  .toc .dots { flex: 1; border-bottom: 1px dotted var(--surface2); transform: translateY(-0.9mm); }
  .toc .page { font-family: var(--font-mono); font-size: 8pt; color: var(--subtext1); min-width: 7mm; text-align: right; }
  .toc .note { color: var(--subtext1); }

  /* Rationale */
  .rationale h1 { font-size: 20pt; margin: 4mm 0 1.5mm; }
  .rationale .intro { color: var(--subtext1); margin: 0 0 1mm; }
  .rationale h2 { font-size: 12pt; margin: 4.2mm 0 1.2mm; break-after: avoid; }
  .rationale p { margin: 0 0 1.6mm; }
  .rationale ul { list-style: disc; margin: 0 0 1.6mm; padding-left: 4.5mm; }
  .rationale li { margin: 0 0 0.9mm; }
  .rationale li::marker { color: var(--primary); }
  .rationale b { font-weight: 600; }
  .rationale code { font-family: var(--font-mono); font-size: 8.4pt; }
  .tree { float: right; width: 52mm; margin: 0 0 2mm 5mm; padding: 2.5mm 3.5mm; border: 1px solid var(--ink); border-radius: 2px; box-shadow: 2px 2px 0 var(--ink); font-family: var(--font-mono); font-size: 7.4pt; line-height: 1.55; }
  .tree ul { list-style: none; margin: 0.8mm 0 0; padding: 0 0 0 2.5mm; border-left: 1px solid var(--ink); }
  .tree ul li { position: relative; padding-left: 3mm; margin: 0; }
  .tree ul li::before { content: ""; position: absolute; left: -2.5mm; top: 0.62em; width: 4.5mm; border-top: 1px solid var(--ink); }
  .tree ul ul { border-left-style: dotted; }
  .tree .root { font-weight: 700; }
  .tree .sub { color: var(--subtext1); }
  .ref { font-family: var(--font-mono); font-size: 8pt; color: var(--link); }
`;

function coverHtml(details, today) {
  const value = (text) => (/^\[.*\]$/.test(text) ? `<span class="placeholder">${escape(text)}</span>` : escape(text));
  const link = (url) => `<a href="${escape(url)}">${escape(url)}</a>`;
  const rows = [
    ["Name", value(details.name)],
    ["Matric no.", value(details.matric)],
    ["Programme", value(details.programme)],
    ["Course", value(details.course)],
    ["Section / group", value(details.section)],
    ["Lecturer", value(details.lecturer)],
    ["Session", value(details.session)],
    ["Website", link(details.website)],
    ["Repository", link(details.repository)],
    ["Date", escape(today)],
  ];
  return `
    <div class="sheet cover">
      <div class="wordmark" lang="ja">ヒュー</div>
      <p class="label eyebrow">HCI course submission · ${escape(details.course.split(" ").slice(0, 2).join(" "))}</p>
      <h1>High-Fidelity <em>Digital Portfolio</em></h1>
      <p class="lead">The design, structure and interaction of my portfolio website, with screenshots of every page in light and dark themes.</p>
      <dl class="details">
        ${rows.map(([term, desc]) => `<dt class="label">${term}</dt><dd>${desc}</dd>`).join("")}
      </dl>
      <footer class="label"><span>${escape(details.name)}</span><span lang="ja">改善</span><span>${escape(details.website.replace(/^https:\/\//, ""))}</span></footer>
    </div>`;
}

function contentsHtml(groups) {
  const line = (label, page, cls = "") =>
    `<span class="${cls}">${label}</span><span class="dots"></span><span class="page">${page}</span>`;
  return `
    <div class="sheet contents">
      <p class="label eyebrow">Contents</p>
      <h1>What’s <em>inside.</em></h1>
      <ol class="toc">
        ${groups
          .map(
            (group) => `
          <li>
            <div class="group">${line(group.title, group.page)}</div>
            ${group.items?.length ? `<ol>${group.items.map((item) => `<li>${line(item.label, item.page)}</li>`).join("")}</ol>` : ""}
          </li>`,
          )
          .join("")}
      </ol>
    </div>`;
}

// Every claim below was checked against the code (src/ and docs/design-language.md).
function rationaleHtml(projectCount) {
  return `
    <section class="rationale">
      <p class="label eyebrow">HCI rationale</p>
      <h1>How I designed <em>it.</em></h1>
      <p class="intro">My portfolio is a static Next.js site on GitHub Pages. Below I explain how I organised the information, designed the interface, and applied HCI principles. Codes like <span class="ref">D3</span> point to the interaction screenshots in section D.</p>

      <h2>1. Information organisation</h2>
      <div class="tree">
        <div class="root">Home</div>
        <ul>
          <li>About</li>
          <li>Education</li>
          <li>Skills</li>
          <li>Projects
            <ul><li class="sub">${projectCount} case studies</li></ul>
          </li>
          <li>Activities</li>
          <li>Contact</li>
        </ul>
      </div>
      <p>The site has <b>seven pages</b>, all one click away in the navigation bar, plus a <b>case study for each of my ${projectCount} projects</b> (see the tree). The footer repeats the same links.</p>
      <ul>
        <li><b>Consistent page heads.</b> Every inner page starts the same way: a breadcrumb (Home / Projects / …), a small label, a large heading and a one-line summary, so visitors always know where they are.</li>
        <li><b>Projects:</b> filter chips (All, Academic, Personal) and a search box narrow the grid instantly, and a live count (“Showing 1 of 9 projects”) is also announced to screen readers <span class="ref">D2</span>. Each case study uses the same order: my role, the problem, the process, a gallery, a demo video where there is one, and the outcome, with previous and next links.</li>
        <li><b>Overview first, details on demand.</b> On Education each card shows the main facts; subject grades, leadership roles, semester GPAs and course projects sit in closed disclosures <span class="ref">D4</span>. “Projects from my courses” links each course to the projects I built for it, so my studies point straight to evidence.</li>
      </ul>

      <h2>2. User-interface design</h2>
      <ul>
        <li><b>Design language.</b> I adapted the “letterpress” style of read-aloud.com (the look only, not its content): 1px ink borders, almost square 2px corners, hard offset shadows, thin rules between sections and small uppercase typewriter labels.</li>
        <li><b>Colour.</b> Catppuccin Latte (light) and Mocha (dark) are defined once as named tokens; blue is the only accent. Components never use raw colours, so both themes stay consistent. The theme follows the system setting, and a toggle in the navigation bar switches it.</li>
        <li><b>Type.</b> Three roles on a fixed scale: Fraunces for headings, Source Serif 4 for reading, and Space Mono for labels, buttons and dates. Noto Sans JP covers Japanese text.</li>
        <li><b>Reusable components:</b> cards, badges, section headings, buttons styled as “printer’s keys” that sink when pressed, a level meter for my languages, a credit meter and GPA gauges on Education, a lightbox gallery and disclosures.</li>
        <li><b>Accessibility.</b> Text meets WCAG AA contrast in both themes. Latte blue is only 4.34:1 on the page, below the 4.5:1 needed for small text, so small blue text uses a separate <code>link</code> token (blue mixed with the text colour, 4.99:1). The main buttons, filter chips, theme toggle and menu button are 44px tall; smaller secondary buttons, such as Copy, are 36px, still above the 24px minimum in WCAG 2.2. Layouts are mobile-first and work down to 320px; below 1024px the navigation becomes a menu <span class="ref">D1</span>.</li>
      </ul>

      <h2>3. Design principles</h2>
      <ul>
        <li><b>Visibility:</b> the current page is underlined in the navigation bar (and marked <code>aria-current</code>); in the mobile menu it has a blue bar.</li>
        <li><b>Feedback:</b> buttons sink when pressed; form errors appear under each field <span class="ref">D5</span>; copying my email or phone number changes the button to “Copied” and shows a confirmation; the project count updates as you filter.</li>
        <li><b>Constraints:</b> the contact form won’t send until name, email and message are valid. A private repository shows as a greyed-out button that can’t be pressed, with the note “The code is in a private repository.”</li>
        <li><b>Consistency:</b> the same tokens, components and page heads everywhere; Education and Activities share one timeline layout.</li>
        <li><b>Affordance:</b> only clickable things react to the pointer. Project and gallery cards sink on hover, while display-only cards on Education and Activities stay still; thumbnails that open larger carry a zoom badge.</li>
        <li><b>Gestalt:</b> proximity and similarity group my skills as badges by area, and the timelines use one rail with a marker per entry (filled while still ongoing).</li>
        <li><b>Fitts’s law:</b> large targets: 44px main buttons, whole project cards are clickable, and on phones the main buttons fill the width.</li>
        <li><b>Shneiderman’s golden rules:</b> consistency; informative feedback; error prevention and simple error handling (focus moves to the first error); easy reversal (Esc closes the menu and the lightbox, the theme can be switched back); and less to remember (breadcrumbs, the active page, closed details).</li>
      </ul>

      <h2>4. Interaction styles</h2>
      <ul>
        <li><b>Menu selection:</b> the navigation bar and the overlay menu on smaller screens <span class="ref">D1</span>.</li>
        <li><b>Direct manipulation:</b> filter chips <span class="ref">D2</span>, the image lightbox <span class="ref">D3</span>, disclosures <span class="ref">D4</span> and click-to-play videos <span class="ref">D7</span>.</li>
        <li><b>Form fill-in:</b> the contact form, with inline validation <span class="ref">D5</span>.</li>
        <li><b>Keyboard:</b> Tab reaches every control with a visible focus ring <span class="ref">D6</span>, and the first Tab shows a “Skip to content” link. Esc closes the menu and the lightbox; the arrow keys move between lightbox images and between the filter chips.</li>
      </ul>

      <h2>5. Multimedia and accessibility</h2>
      <ul>
        <li><b>Images:</b> every screenshot, photo and certificate has alt text; galleries and activity photos open in a lightbox.</li>
        <li><b>Video:</b> two projects have demo videos. The player shows only a poster until it’s clicked, so nothing loads from YouTube before then; it then plays from youtube-nocookie.com with captions on. A “Watch on YouTube” link works without JavaScript.</li>
        <li><b>Motion:</b> the rise-in animations and meter fills only play if the visitor hasn’t asked for reduced motion.</li>
        <li><b>Language:</b> Japanese text (ヒュー, 改善) is marked <code>lang="ja"</code> and Chinese text <code>lang="zh-Hans"</code>, so screen readers pronounce it correctly.</li>
      </ul>

      <h2>6. What makes it mine</h2>
      <ul>
        <li>My Japanese nickname <span lang="ja">ヒュー</span>, set in Noto Serif JP Black, is the home link and the favicon.</li>
        <li><span lang="ja">改善</span> (Kaizen), getting a little better every day, is my motto; the credit meter and GPA gauges show that progress.</li>
        <li>A downloadable CV, my Japanese class photos and a certificate you can verify on Credly.</li>
      </ul>
    </section>`;
}

/** A page of the live site with its content swapped for our HTML; its fonts and colour tokens stay */
async function printPage(browser) {
  const { context, page } = await open(browser, { url: BASE, theme: "light", viewport: DESKTOP, scale: 1 });
  await page.evaluate(() => document.fonts.ready);
  const render = async (html, pdfOptions, css = STYLE) => {
    await page.evaluate(
      ([markup, styles]) => {
        document.body.className = "print";
        document.body.innerHTML = `<style>${styles}</style>${markup}`;
      },
      [html, css],
    );
    // Lay the page out, then make sure every font it uses has arrived
    await page.evaluate(async () => {
      void document.body.offsetHeight;
      const root = getComputedStyle(document.documentElement);
      const families = ["--font-fraunces", "--font-source-serif", "--font-space-mono", "--font-noto-serif-jp", "--font-noto-sans-jp"].map((v) => root.getPropertyValue(v));
      // allSettled: next/font's fallback faces point at local fonts (e.g. Times New Roman) that may be missing
      await Promise.allSettled(
        families.flatMap((family) => ["400 12px", "italic 400 12px", "700 12px", "900 12px"].map((style) => document.fonts.load(`${style} ${family}`, "Aaヒュー改善"))),
      );
      await document.fonts.ready;
    });
    await page.waitForTimeout(150);
    return page.pdf({ printBackground: true, ...pdfOptions });
  };
  return { render, close: () => context.close() };
}

function captionHtml(shot, pageNumber) {
  const theme = shot.theme === "light" ? "Light" : "Dark";
  const label = [`${shot.section}${shot.section === "D" ? shot.index : ""}`, shot.name, theme, `${shot.viewport.width}px`].map(escape).join(" · ");
  return `
    <style>
      @page { size: 210mm ${shot.section === "D" ? 21 : 15}mm; margin: 0; }
      html, body { margin: 0; background: var(--mantle) !important; }
      .bar { box-sizing: border-box; height: ${shot.section === "D" ? 21 : 15}mm; padding: 0 9mm; border-bottom: 1px solid var(--ink); display: flex; flex-direction: column; justify-content: center; gap: 1.2mm; }
      .row { display: flex; justify-content: space-between; gap: 6mm; }
      .label { font-family: var(--font-mono); font-size: 7pt; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: var(--text); }
      .num { color: var(--subtext1); }
      .url { font-family: var(--font-mono); font-size: 7pt; color: var(--link); }
      .caption { font-family: var(--font-body); font-size: 10pt; color: var(--text); }
    </style>
    <div class="bar">
      <div class="row"><span class="label">${label}</span><span class="label num">${pageNumber}</span></div>
      ${shot.caption ? `<div class="caption">${escape(shot.caption)}</div>` : ""}
      <div class="url">${escape(shot.url)}</div>
    </div>`;
}

// ---------------------------------------------------------------------------------------------
// Assembly
// ---------------------------------------------------------------------------------------------

async function shotPages(shots) {
  // Re-read each JPEG so a lower-quality pass (see below) is picked up
  return Promise.all(shots.map(async (shot) => ({ shot, jpeg: fs.readFileSync(shot.jpegFile ?? shot.file) })));
}

async function assemble({ textPdf, captionPdfs, shots, firstShotPage }) {
  const doc = await PDFDocument.create();
  doc.setTitle("High-Fidelity Digital Portfolio – Hew Hao Hnam");
  doc.setAuthor(publicDetails.name);
  doc.setSubject(publicDetails.course);
  doc.setCreator("scripts/submission.mjs (Playwright + pdf-lib)");
  doc.setLanguage("en-GB");

  // Cover, contents and rationale, with their links
  const text = await PDFDocument.load(textPdf);
  const textPages = await doc.copyPages(text, text.getPageIndices());
  textPages.forEach((page) => doc.addPage(page));

  // Page numbers on the contents and rationale pages (the cover has none)
  const mono = await doc.embedFont(StandardFonts.Courier);
  textPages.slice(1).forEach((page, i) => {
    const label = String(i + 2);
    page.drawText(label, { x: A4_WIDTH / 2 - mono.widthOfTextAtSize(label, 8) / 2, y: 10 * MM, size: 8, font: mono, color: rgb(0.36, 0.37, 0.47) });
  });

  // One page per screenshot: the caption bar on top, the image below it at full width (phones centred)
  for (const [i, { shot, jpeg }] of (await shotPages(shots)).entries()) {
    const image = await doc.embedJpg(jpeg);
    const [caption] = await doc.embedPdf(captionPdfs[i]);
    const captionHeight = caption.height;
    const phone = shot.viewport === PHONE;
    const width = phone ? PHONE_WIDTH : A4_WIDTH;
    const height = (image.height / image.width) * width;
    const padding = phone ? 10 * MM : 0;
    const pageHeight = captionHeight + padding + height + padding;
    const page = doc.addPage([A4_WIDTH, pageHeight]);
    if (phone) page.drawRectangle({ x: 0, y: 0, width: A4_WIDTH, height: pageHeight, color: rgb(0.863, 0.878, 0.91) }); // Latte crust
    page.drawImage(image, { x: (A4_WIDTH - width) / 2, y: padding, width, height });
    page.drawPage(caption, { x: 0, y: pageHeight - captionHeight, width: A4_WIDTH, height: captionHeight });
    if (doc.getPageCount() - 1 !== firstShotPage - 1 + i) throw new Error("page numbering is off");
  }
  return doc.save();
}

// ---------------------------------------------------------------------------------------------
// Run
// ---------------------------------------------------------------------------------------------

const details = { ...publicDetails, ...readPrivateDetails() };
const today = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
fs.mkdirSync(SHOTS, { recursive: true });

const browser = await chromium.launch();
try {
  // 1. Screenshots (or, with --reuse, the ones from last time)
  const shots = listShots();
  const names = REUSE && fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, "utf8")) : {};
  let d = 0;
  for (const shot of shots) {
    if (shot.section === "D") shot.index = ++d;
    process.stdout.write(`${path.basename(shot.file)} … `);
    if (REUSE && fs.existsSync(shot.file) && (shot.name || names[shot.file])) {
      shot.name ??= names[shot.file];
    } else {
      await capture(browser, shot);
    }
    const { width, height } = await sharp(shot.file).metadata();
    console.log(`${width}×${height}`);
  }
  fs.writeFileSync(MANIFEST, `${JSON.stringify(Object.fromEntries(shots.map((shot) => [shot.file, shot.name])), null, 2)}\n`);

  // 2. Cover, contents and rationale: the contents needs the rationale's page count, so lay it out twice
  const printer = await printPage(browser);
  const sectionTitles = {
    A: "A. Main pages · desktop 1440px · light and dark",
    B: "B. Project case studies · desktop 1440px · light",
    C: "C. Home on a phone · 390px · light and dark",
    D: "D. Interaction states · light",
  };
  const textPdfFor = async (rationalePages) => {
    const firstShotPage = 3 + rationalePages;
    const groups = [{ title: "HCI rationale", page: `3${rationalePages > 1 ? `–${2 + rationalePages}` : ""}` }];
    shots.forEach((shot, i) => {
      let group = groups.find((g) => g.section === shot.section);
      if (!group) groups.push((group = { section: shot.section, title: sectionTitles[shot.section], page: firstShotPage + i, items: [] }));
      const label = shot.section === "D" ? `D${shot.index}. ${shot.caption}` : `${shot.name} · ${shot.theme}`;
      group.items.push({ label: escape(label), page: firstShotPage + i });
    });
    const html = coverHtml(details, today) + contentsHtml(groups) + rationaleHtml(slugs.length);
    return printer.render(html, { preferCSSPageSize: true });
  };
  let rationalePages = 2;
  let textPdf = await textPdfFor(rationalePages);
  const actual = (await PDFDocument.load(textPdf)).getPageCount() - 2;
  if (actual !== rationalePages) {
    rationalePages = actual;
    textPdf = await textPdfFor(rationalePages);
  }
  if (rationalePages > 2) console.warn(`! The HCI rationale runs to ${rationalePages} pages (the limit is 2).`);
  const firstShotPage = 3 + rationalePages;

  // 3. Caption bars, then assemble; re-encode the JPEGs at a lower quality if the PDF is too big
  const captionPdfs = [];
  for (const [i, shot] of shots.entries()) {
    const height = shot.section === "D" ? "21mm" : "15mm";
    captionPdfs.push(await printer.render(captionHtml(shot, firstShotPage + i), { width: "210mm", height }, ""));
  }
  await printer.close();

  let quality = 85;
  let bytes = await assemble({ textPdf, captionPdfs, shots, firstShotPage });
  while (bytes.length > MAX_BYTES && quality > 50) {
    quality -= 10;
    console.log(`PDF is ${(bytes.length / 1048576).toFixed(1)} MB: re-encoding the screenshots at JPEG quality ${quality}`);
    for (const shot of shots) {
      shot.jpegFile = shot.file.replace(/\.jpg$/, `.q${quality}.jpg`);
      await sharp(shot.file).jpeg({ quality, mozjpeg: true }).toFile(shot.jpegFile);
    }
    bytes = await assemble({ textPdf, captionPdfs, shots, firstShotPage });
  }
  fs.writeFileSync(PDF_FILE, bytes);
  const pageCount = (await PDFDocument.load(bytes)).getPageCount();
  console.log(`\n${PDF_FILE}: ${pageCount} pages, ${(bytes.length / 1048576).toFixed(1)} MB (JPEG quality ${quality})`);
} finally {
  await browser.close();
}
