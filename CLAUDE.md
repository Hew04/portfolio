# Portfolio – project rules

@AGENTS.md

## Stack
- Next.js App Router, **JavaScript only (no TypeScript)**, `src/` dir, Tailwind CSS v4
- `next-themes` for light/dark (class strategy), `lucide-react` for icons, `framer-motion` for subtle motion
- All page content lives in `src/data/*.js` — components never hard-code personal info
- Hosted on **GitHub Pages as a static export** (`output: "export"` in `next.config.mjs`): no API routes, server actions, middleware or on-the-fly image optimisation; every dynamic route needs `generateStaticParams`
  - Don't enable `cacheComponents` or `partialPrefetching`: they are unsupported with static export
- The live site is served under a sub-path (`/portfolio/`, set by `NEXT_PUBLIC_BASE_PATH` in the deploy workflow). `next/link` handles it, but every path to a file in `public/` (images, video, `cv.pdf`) must go through `asset()` from `@/lib/asset`

## Design
- Design language: follow `docs/design-language.md` (derived from read-aloud.com)
- Colours: Catppuccin **Latte** (light) / **Mocha** (dark); **blue** is the primary/accent
- Only use the semantic tokens in `globals.css` (bg-base, text-text, bg-primary …) — never raw hex in components
  - No `dark:` variants in components: the tokens switch with the theme
  - Small blue text (links, ghost buttons) is `text-link`, not `text-primary`; muted text is `text-subtext1`, not `text-subtext0` (AA contrast in Latte)
- Build pages from the primitives in `src/components/ui/` (Button, Card, Section, SectionHeading, Badge, Frame, Icon, IconCard, LevelMeter, Disclosure); `docs/design-language.md` documents each one
  - Images: `<Frame src="/images/…" alt="…">` (`fit="contain"` for logos/documents, `white` for a logo drawn on white, `alt=""` when decorative). It adds asset() itself and shows a placeholder until the file exists. Icon names from data: `<Icon name="Palette">`. Both server-only
  - Levels (e.g. languages): `<LevelMeter value max label valueText delay>`, a segmented role="meter" gauge with no percentages (client component)
  - Show / hide: `<Disclosure summary={…}>` is a native `<details>` with the mono blue + / − (server component, closed unless `open`). It has no rules of its own: add `border-y border-dotted border-surface1`, or `divide-y …` on a stack
  - Image grid + lightbox: `<Gallery items label ratio fit>` (`fit="contain"` shows images whole, e.g. phone screens); a single thumbnail that opens larger: `<ImageZoom items>` (the first item is the thumbnail; with several it shows "1 / 6" and the lightbox steps through them). Both are client components built on `Lightbox` (native `<dialog>`), so the page must pass each `src` already resolved: `publicFileExists(p) ? asset(p) : null`
  - YouTube video: `<VideoEmbed id title poster url>` (client; nothing loads from YouTube until it's clicked). Get `id` with `youtubeId(url)` from `@/lib/youtube`, and resolve `poster` like a Gallery `src`
  - Project screenshots: originals go in `_raw-screenshots/` (git-ignored) and are listed in `scripts/optimize-images.mjs`; `npm run images` writes the WebP files to `public/images/projects/<slug>/`. Never hand-copy them into `public/`. The same script makes the education logos, the activity certificates and the activity photos (`npm run images -- logos documents photos`; photo metadata, including location, is stripped)
  - Dates from data are `"YYYY-MM"`; show them with `formatMonth()` and `<time dateTime={dateTimeAttr(…)}>` from `@/lib/dates`
  - Don't override a primitive's built-in spacing with clashing classes (`className="p-0"` vs `p-6`): CSS order decides, not class order. Add a prop instead (e.g. `<Card flush>`)
- Pages render inside the layout's `<main>` (navbar, footer and skip link are in `layout.js`): never add another `<main>`. Every inner page exports `metadata` with a `title` and `description` (home uses the layout defaults) and starts with `<Breadcrumb>` from `@/components/layout/Breadcrumb`. Nav links come from `src/data/navigation.js`
- Japanese text (nickname ヒュー, 改善 …): Noto Sans JP is the fallback in every font stack. Mark it `lang="ja"`; for strings from data files use `<MixedText>` (`@/components/ui/MixedText`)
- Mobile-first, WCAG AA contrast, visible focus rings, `alt` on every image, `prefers-reduced-motion` respected

## Brand
- Brand font: **Noto Serif JP, weight 900 (Black)**, loaded in `layout.js` at that weight only; Tailwind `font-brand font-black`. Used only for the nickname
- Navbar: the Home button is ONLY the text "ヒュー" (`profile.nickname`) in `font-brand font-black text-primary`, 24px (large text, so AA passes), `lang="ja"`. No logo, box, border or background
- The white rounded-square logo (blue ヒュー on white) is ONLY the favicon: `src/app/icon.svg` (plus `src/app/apple-icon.png`, its square iPhone home-screen version). It must never appear on the page. Its text is Noto Serif JP Black outlined into vector shapes, not a font, and it uses fixed colours in both themes (Latte blue `#1e66f5` on `#ffffff`)

## Git
- Plain git only (no `gh` CLI). Pull requests and merges are done by me on GitHub.com
- Never commit directly to `main`; work on `feat/*`, `fix/*`, `docs/*`, `chore/*` branches. I open pull requests into `main` and merge them on GitHub.com
- Conventional Commits (`feat:`, `fix:`, `style:`, `docs:`, `chore:`)
- Run `npm run lint && npm run build` before saying a task is done