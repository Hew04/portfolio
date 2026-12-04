const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/**
 * Prefix a path to a file in `public/` with the GitHub Pages base path.
 * `next/link` adds the prefix by itself; plain `src`/`href` values don't.
 *
 * @example asset("/images/me.jpg") // "/portfolio/images/me.jpg" on the live site
 * @param {string} path
 * @returns {string}
 */
export function asset(path) {
  return `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
}
