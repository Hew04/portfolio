import fs from "node:fs";
import path from "node:path";

/**
 * Does this file exist in public/? Checked at build time, so pages can show a
 * placeholder (or hide a link) until the real image or PDF has been added.
 * SERVER ONLY: uses the filesystem, so never import it into a "use client" file.
 *
 * @param {string | undefined} src  e.g. "/images/profile.jpg"; external URLs count as present
 */
export function publicFileExists(src) {
  if (!src || src.startsWith("TODO")) return false;
  if (/^[a-z][a-z0-9+.-]*:/i.test(src)) return true;
  return fs.existsSync(path.join(process.cwd(), "public", src.split(/[?#]/)[0]));
}
