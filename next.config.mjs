// GitHub Pages serves this repo under a sub-path (https://<user>.github.io/portfolio/).
// The deploy workflow sets NEXT_PUBLIC_BASE_PATH to that sub-path; locally it is
// unset, so `npm run dev` and `npx serve out` both run at the site root.
// Use `asset()` from `@/lib/asset` for every file in `public/` so it gets the prefix too.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // build the site as static files into out/
  images: { unoptimized: true }, // GitHub Pages can't resize images
  trailingSlash: true, // /about becomes /about/index.html, which Pages serves cleanly
  basePath,
  // cacheComponents and partialPrefetching are NOT supported with output: "export"
  // (see node_modules/next/dist/docs/app/guides/static-exports.md), so leave them off.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
