// Turns the original screenshots in _raw-screenshots/ (git-ignored) into the web images in
// public/images/projects/<slug>/:
//   1.webp, 2.webp …  gallery images, in the order listed below (longest side at most 1600px)
//   thumb.webp        the card and cover image, exactly 1600 × 1000 (16:10)
// All are WebP at quality 80 with metadata (EXIF, location, colour profile) stripped.
//
//   npm run images                      every project
//   npm run images -- portfolio notekeeper   only these slugs
//
// Thumbnail styles (`thumb.type`):
//   desktop   the first image, cover-cropped to 16:10, keeping the top of the page
//   terminal  the first image whole, centred on the Mocha background
//   phone     the screens listed in `thumb.screens` (image numbers, from 1), whole and
//             side by side, centred with even padding on the Mocha background
//
// `terminalGallery: true` also places every gallery image whole on the Mocha background at
// 1600 × 1000, so the case study's 16:10 gallery boxes never crop a very wide or tall terminal.
// Terminal canvases take the exact colour of the screenshot's own corner (the terminal is
// themed in Mocha too), so no edge shows where the screenshot ends.
//
// It also makes the /education logos, the /activities certificates and the /activities photos
// (see `logos`, `documents` and `photos` below):
//   npm run images -- logos documents photos   only these
// Documents are rendered with pdftoppm (poppler-utils), which must be installed.

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const RAW = "_raw-screenshots";
const OUT = "public/images/projects";
const QUALITY = 80;
const MAX_SIDE = 1600;
const THUMB = { width: 1600, height: 1000 };
const BACKGROUND = "#1e1e2e"; // Catppuccin Mocha base, behind phone and terminal thumbnails
const PADDING = 72; // around phone and terminal thumbnails
const PHONE_GAP = 64; // between phone screens
const PHONE_CORNER = 184; // radius of the device's rounded corners in the raw phone screenshots

// `trim` cuts [top, right, bottom, left] pixels off first: thin white edges left by the
// photo export, or the window border and black column some screenshots caught.
// `phone: true` turns the black corners outside the rounded screen transparent.
const projects = [
  {
    slug: "syber-kona-burger",
    from: "workshop1",
    thumb: { type: "terminal" },
    terminalGallery: true,
    images: [
      { file: "photo_6097956501025657193_y.jpg", trim: [3, 0, 2, 2] }, // main menu
      { file: "photo_6097956501025657195_y.jpg", trim: [3, 0, 0, 3] }, // authentication
      { file: "photo_6097956501025657192_y.jpg", trim: [3, 0, 0, 2] }, // order menu
      { file: "photo_6097956501025657194_y.jpg", trim: [8, 2, 0, 3] }, // inventory
    ],
  },
  {
    slug: "invasion-of-cuphead-and-bmo",
    from: "animation",
    thumb: { type: "desktop" }, // a 16:9 frame: cropping it to 16:10 trims the sides; the characters stay in the middle
    images: [
      { file: "02-city-invasion.png", trim: [2, 2, 1, 2] },
      { file: "01-alien-planet.png", trim: [2, 2, 1, 2] },
      { file: "03-kamehameha.png", trim: [2, 2, 1, 2] },
      { file: "storyboard.png", trim: [16, 12, 16, 14] }, // photo of the paper: cut the black margin
      { file: "05-story-page.png" }, // project website, Story Script page
      { file: "06-character-page.png" }, // project website, Character page (the character cards, no team photos)
    ],
  },
  {
    slug: "sewabayarzz",
    from: "sewabayarzz",
    thumb: { type: "desktop" },
    images: [
      { file: "swappy-20261205-161320.png" }, // listings
      { file: "swappy-20261205-161331.png", trim: [0, 1, 1, 0] }, // property detail
      { file: "swappy-20261205-161341.png" }, // booking panel
      { file: "swappy-20261205-161359.png", trim: [0, 1, 1, 0] }, // reserve dialog
    ],
  },
  {
    slug: "sway-dotfiles",
    from: "sway-dotfile",
    thumb: { type: "desktop" },
    images: [
      { file: "swappy-20261205-161759.png", trim: [2, 1, 1, 0] }, // full desktop
      { file: "photo_6097956501025657183_y.jpg" }, // app launcher
      { file: "photo_6097956501025657182_y.jpg" }, // emoji launcher
      { file: "swappy-20261205-161813.png" }, // notifications
    ],
  },
  {
    slug: "notekeeper",
    from: "notekeeper",
    thumb: { type: "phone", screens: [1, 2] }, // list + editor
    images: [
      { file: "Screenshot_20261205_163617.png", phone: true }, // list
      { file: "Screenshot_20261205_163609.png", phone: true }, // editor
      { file: "Screenshot_20261205_163512.png", phone: true }, // empty state
      { file: "Screenshot_20261205_163458.png", phone: true }, // permission prompt
    ],
  },
  {
    slug: "minimal-task-planner",
    from: "taskplanner",
    thumb: { type: "phone", screens: [1, 2, 3] }, // list + form + menu
    images: [
      { file: "Screenshot_20261205_163212.png", phone: true }, // list
      { file: "Screenshot_20261205_163134.png", phone: true }, // task form
      { file: "Screenshot_20261205_163224.png", phone: true }, // clear completed
      { file: "Screenshot_20261205_163232.png", phone: true }, // after clearing
      { file: "Screenshot_20261205_163102.png", phone: true }, // empty
    ],
  },
  {
    slug: "libspace-lite",
    from: "libspace-lite",
    thumb: { type: "desktop" },
    images: [
      { file: "photo_6097956501025657187_w.jpg", trim: [0, 1, 1, 0] }, // find a room
      { file: "photo_6097956501025657184_w.jpg", trim: [0, 1, 1, 0] }, // confirm booking
      { file: "photo_6097956501025657185_w.jpg", trim: [0, 1, 1, 0] }, // booked
      { file: "photo_6097956501025657186_w.jpg", trim: [0, 1, 1, 0] }, // staff schedule
    ],
  },
  {
    slug: "smart-campus-connect",
    from: "bitp3123",
    thumb: { type: "desktop" },
    images: [
      { file: "swappy-20261205-164543.png", trim: [6, 0, 0, 7] }, // IntelliJ code
      { file: "swappy-20261205-164542.png" }, // Postman run results
    ],
  },
  {
    // Made by `npm run screenshots` (scripts/screenshot-portfolio.mjs)
    slug: "portfolio",
    from: "portfolio",
    thumb: { type: "desktop" },
    images: [
      { file: "home-light.png" },
      { file: "home-dark.png" },
      { file: "about.png" },
      { file: "skills.png" },
      { file: "projects.png" },
      { file: "education.png" },
    ],
  },
];

// Logos: from _raw-screenshots/logos/ to public/images/logos/, as LOGO × LOGO PNGs with the mark
// whole and centred on white (the page shows them on a white tile). Their white margins are
// trimmed first, so every mark gets the same padding. `crop` cuts out part of the file first.
const LOGO = { size: 256, padding: 12, out: "public/images/logos" };
const logos = [
  // The full UTeM logo also has the wordmark and the university's name: keep only the round emblem
  { file: "utem.png", out: "utem.png", crop: { left: 32, top: 150, width: 200, height: 199 } },
  { file: "high-school-bm.jpg", out: "high-school-bm.png" },
  { file: "smk-jalan-damai.jpg", out: "smk-jalan-damai.png" },
];

// Documents: page 1 of a PDF in _raw-screenshots/, as WebP with the longest side MAX_SIDE
const documents = [
  { file: "certificates/fast-offer-beginner.pdf", out: "public/images/activities/fast-offer-beginner.webp" },
];

// Photos: from _raw-screenshots/<from>/ to <out>/, WebP with the same names and the longest side
// MAX_SIDE. Phone photos are first turned upright from their EXIF orientation; then all their
// metadata, including any location, is stripped like every other image here.
const photos = [
  {
    from: "activities",
    out: "public/images/activities",
    files: [
      "japanese-ceremony.jpg",
      "japanese-certificates.jpg",
      "japanese-class.jpg",
      "japanese-guests.jpg",
      "japanese-exchange.jpg",
    ],
  },
];

/** Reads a raw image, trims it, and (for phones) cuts the corners away. Returns a lossless PNG buffer. */
async function load(file, { trim = [0, 0, 0, 0], phone = false }) {
  const { width, height } = await sharp(file).metadata();
  const [top, right, bottom, left] = trim;
  const size = { width: width - left - right, height: height - top - bottom };
  let image = sharp(file).extract({ left, top, ...size });
  if (phone) {
    const mask = `<svg xmlns="http://www.w3.org/2000/svg" width="${size.width}" height="${size.height}"><rect width="100%" height="100%" rx="${PHONE_CORNER}"/></svg>`;
    image = image.ensureAlpha().composite([{ input: Buffer.from(mask), blend: "dest-in" }]);
  }
  return image.png().toBuffer();
}

const webp = (image) => image.webp({ quality: QUALITY });
const canvas = (background = BACKGROUND) => sharp({ create: { ...THUMB, channels: 3, background } });

/** The average colour of the image's bottom-right corner: a terminal's own background */
async function cornerColour(source) {
  const { width, height } = await sharp(source).metadata();
  const corner = { left: width - 16, top: height - 16, width: 16, height: 16 };
  const patch = await sharp(source).extract(corner).toBuffer(); // stats() would measure the whole image otherwise
  const { channels } = await sharp(patch).stats();
  const [r, g, b] = channels.map((channel) => Math.round(channel.mean));
  return { r, g, b };
}

/** The whole terminal screenshot, as large as fits inside the padding, centred on a 1600 × 1000 canvas of its own background */
async function centred(source, file) {
  const box = { width: THUMB.width - 2 * PADDING, height: THUMB.height - 2 * PADDING };
  const fitted = await sharp(source).resize({ ...box, fit: "inside" }).toBuffer({ resolveWithObject: true });
  const { width, height } = fitted.info;
  await webp(
    canvas(await cornerColour(source)).composite([
      { input: fitted.data, left: Math.round((THUMB.width - width) / 2), top: Math.round((THUMB.height - height) / 2) },
    ]),
  ).toFile(file);
}

async function makeThumb({ type, screens }, sources, file) {
  if (type === "desktop") {
    await webp(sharp(sources[0]).resize({ ...THUMB, fit: "cover", position: "top" })).toFile(file);
    return;
  }

  if (type === "terminal") {
    await centred(sources[0], file);
    return;
  }

  // phone: every screen the same height, as a centred row
  const height = THUMB.height - 2 * PADDING;
  const phones = await Promise.all(
    screens.map((n) => sharp(sources[n - 1]).resize({ height }).toBuffer({ resolveWithObject: true })),
  );
  const rowWidth = phones.reduce((sum, { info }) => sum + info.width, 0) + PHONE_GAP * (phones.length - 1);
  if (rowWidth > THUMB.width - 2 * PADDING) throw new Error(`${screens.length} screens don't fit side by side`);
  let left = Math.round((THUMB.width - rowWidth) / 2);
  const layers = phones.map(({ data, info }) => {
    const layer = { input: data, left, top: PADDING };
    left += info.width + PHONE_GAP;
    return layer;
  });
  await webp(canvas().composite(layers)).toFile(file);
}

async function run(project) {
  const sourceDir = path.join(RAW, project.from);
  const missing = project.images.filter(({ file }) => !fs.existsSync(path.join(sourceDir, file)));
  if (missing.length > 0) {
    console.warn(`skip ${project.slug}: missing ${missing.map(({ file }) => path.join(sourceDir, file)).join(", ")}`);
    return;
  }

  const outDir = path.join(OUT, project.slug);
  fs.mkdirSync(outDir, { recursive: true });
  const sources = await Promise.all(project.images.map((image) => load(path.join(sourceDir, image.file), image)));

  await Promise.all(
    sources.map((source, i) => {
      const file = path.join(outDir, `${i + 1}.webp`);
      if (project.terminalGallery) return centred(source, file);
      const fitted = sharp(source).resize({ width: MAX_SIDE, height: MAX_SIDE, fit: "inside", withoutEnlargement: true });
      return webp(fitted).toFile(file);
    }),
  );
  await makeThumb(project.thumb, sources, path.join(outDir, "thumb.webp"));

  // Remove numbered images left over from a longer gallery
  for (const name of fs.readdirSync(outDir)) {
    const number = name.match(/^(\d+)\.webp$/)?.[1];
    if (number && Number(number) > sources.length) fs.rmSync(path.join(outDir, name));
  }

  const kb = fs
    .readdirSync(outDir)
    .reduce((sum, name) => sum + fs.statSync(path.join(outDir, name)).size, 0) / 1024;
  console.log(`${project.slug}: ${sources.length} images + thumb (${Math.round(kb)} KB)`);
}

const WHITE = "#ffffff";

async function makeLogo({ file, out, crop }) {
  const source = path.join(RAW, "logos", file);
  if (!fs.existsSync(source)) return console.warn(`skip logo: missing ${source}`);
  const region = crop ? await sharp(source).extract(crop).toBuffer() : source;
  const mark = await sharp(region).flatten({ background: WHITE }).trim({ background: WHITE, threshold: 24 }).toBuffer();
  const inner = LOGO.size - 2 * LOGO.padding;
  const fitted = await sharp(mark).resize({ width: inner, height: inner, fit: "contain", background: WHITE }).toBuffer();
  fs.mkdirSync(LOGO.out, { recursive: true });
  const target = path.join(LOGO.out, out);
  await sharp(fitted)
    .extend({ top: LOGO.padding, bottom: LOGO.padding, left: LOGO.padding, right: LOGO.padding, background: WHITE })
    .png({ palette: true, quality: 100, effort: 10 }) // flat colours: a palette PNG looks the same at a third of the size
    .toFile(target);
  console.log(`logo: ${target} (${Math.round(fs.statSync(target).size / 1024)} KB)`);
}

async function makeDocument({ file, out }) {
  const source = path.join(RAW, file);
  if (!fs.existsSync(source)) return console.warn(`skip document: missing ${source}`);
  // 200 dpi: a US Letter or A4 page comes out over 1600px wide, then it's scaled down
  const render = spawnSync("pdftoppm", ["-f", "1", "-l", "1", "-r", "200", "-png", "-singlefile", source], {
    maxBuffer: 256 * 1024 * 1024,
  });
  if (render.error || render.status !== 0) {
    throw new Error(`pdftoppm failed on ${source}: install poppler-utils (${render.error?.message ?? render.stderr})`);
  }
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const fitted = sharp(render.stdout).resize({ width: MAX_SIDE, height: MAX_SIDE, fit: "inside", withoutEnlargement: true });
  await webp(fitted).toFile(out);
  console.log(`document: ${out} (${Math.round(fs.statSync(out).size / 1024)} KB)`);
}

async function makePhoto(from, out, file) {
  const source = path.join(RAW, from, file);
  if (!fs.existsSync(source)) return console.warn(`skip photo: missing ${source}`);
  fs.mkdirSync(out, { recursive: true });
  const target = path.join(out, `${path.parse(file).name}.webp`);
  const fitted = sharp(source)
    .rotate() // upright, from the EXIF orientation (before the metadata goes)
    .resize({ width: MAX_SIDE, height: MAX_SIDE, fit: "inside", withoutEnlargement: true });
  await webp(fitted).toFile(target);
  const { width, height } = await sharp(target).metadata();
  console.log(`photo: ${target} ${width}×${height} (${Math.round(fs.statSync(target).size / 1024)} KB)`);
}

const only = process.argv.slice(2);
const extras = ["logos", "documents", "photos"];
const unknown = only.filter((slug) => !extras.includes(slug) && !projects.some((project) => project.slug === slug));
if (unknown.length > 0) {
  console.error(`Unknown slug: ${unknown.join(", ")}`);
  process.exit(1);
}
const wanted = (name) => only.length === 0 || only.includes(name);
for (const project of projects) {
  if (wanted(project.slug)) await run(project);
}
if (wanted("logos")) for (const logo of logos) await makeLogo(logo);
if (wanted("documents")) for (const document of documents) await makeDocument(document);
if (wanted("photos")) for (const { from, out, files } of photos) for (const file of files) await makePhoto(from, out, file);
