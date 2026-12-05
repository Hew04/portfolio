// Screenshots of this site for its own case study (/projects/portfolio/).
// It builds the site, serves out/ on a free local port, captures each page below at
// 1440 × 900 with Playwright's Chromium, saves the PNGs to _raw-screenshots/portfolio/,
// then runs the image pipeline (scripts/optimize-images.mjs) for the "portfolio" project.
//
//   npm run screenshots
//   (first time only: npx playwright install chromium)

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { chromium } from "playwright";

const SITE = path.resolve("out");
const RAW = "_raw-screenshots/portfolio";
const VIEWPORT = { width: 1440, height: 900 };

// Saved as <name>.png; the image pipeline numbers them in its own list (home-light is the thumbnail)
const shots = [
  { name: "home-light", path: "/", theme: "light" },
  { name: "home-dark", path: "/", theme: "dark" },
  { name: "about", path: "/about/", theme: "light" },
  { name: "skills", path: "/skills/", theme: "light" },
  { name: "projects", path: "/projects/", theme: "light" },
  { name: "education", path: "/education/", theme: "light" },
];

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".pdf": "application/pdf",
};

function run(command, args, env = {}) {
  const result = spawnSync(command, args, { stdio: "inherit", env: { ...process.env, ...env } });
  if (result.status !== 0) process.exit(result.status ?? 1);
}

/** A tiny static server for out/: /about/ → out/about/index.html, unknown paths → out/404.html */
function serve() {
  const server = http.createServer((request, response) => {
    const url = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
    let file = path.join(SITE, url.endsWith("/") ? `${url}index.html` : url);
    if (!file.startsWith(SITE)) file = path.join(SITE, "404.html");
    const found = fs.existsSync(file) && fs.statSync(file).isFile();
    if (!found) file = path.join(SITE, "404.html");
    response.writeHead(found ? 200 : 404, { "Content-Type": types[path.extname(file)] ?? "application/octet-stream" });
    fs.createReadStream(file).pipe(response);
  });
  return new Promise((resolve) => server.listen(0, "127.0.0.1", () => resolve(server)));
}

// 1. Build at the site root (no GitHub Pages sub-path), so out/ can be served as is
run("npm", ["run", "build"], { NEXT_PUBLIC_BASE_PATH: "" });

// 2. Serve and capture
const server = await serve();
const origin = `http://127.0.0.1:${server.address().port}`;
fs.mkdirSync(RAW, { recursive: true });
const browser = await chromium.launch();
try {
  for (const shot of shots) {
    const context = await browser.newContext({
      viewport: VIEWPORT,
      deviceScaleFactor: 1,
      reducedMotion: "reduce", // no animation caught halfway
      colorScheme: shot.theme, // the site follows the system theme until a visitor picks one
    });
    const page = await context.newPage();
    await page.goto(origin + shot.path, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    // Images below the fold are lazy and never load, so only wait for those on screen
    await page.waitForFunction(() =>
      [...document.images]
        .filter((image) => image.getBoundingClientRect().top < window.innerHeight)
        .every((image) => image.complete),
    );
    const file = path.join(RAW, `${shot.name}.png`);
    await page.screenshot({ path: file });
    console.log(`saved ${file}`);
    await context.close();
  }
} finally {
  await browser.close();
  server.close();
}

// 3. Optimise them into public/images/projects/portfolio/
run("node", ["scripts/optimize-images.mjs", "portfolio"]);
