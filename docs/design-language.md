# Design language

This portfolio reuses the **visual style** of [read-aloud.com](https://read-aloud.com/), recoloured with Catppuccin. It doesn't copy that site's content, name, logo or colours.

read-aloud.com describes its own style as *"Editorial print, read aloud. Cream paper, ink, proofreader's vermilion. Letterpress press."* It looks like a printed magazine page:

- serif type throughout;
- thin black rules between sections;
- panels with square corners and a solid offset shadow, as if stamped on paper;
- small uppercase typewriter labels;
- one accent colour, used sparingly.

| read-aloud.com | This portfolio |
|---|---|
| Cream paper `#f3ecdd` | Catppuccin `base` (Latte light / Mocha dark) |
| Near-black ink `#1a1c22` for text, rules and shadows | `text` for body copy, `ink` for rules, borders and shadows |
| Vermilion accent `#c8341e` | Catppuccin **blue**: `primary`, or `link` for small text |
| Faint paper grain (SVG noise) | Left out. A faint blue radial wash at the top right gives the same warmth |
| Light theme only | Light **and** dark, switched by `next-themes` |

Everything below is implemented as tokens in `src/app/globals.css` and as components in `src/components/ui/`. You can see it all on `/styleguide`.

---

## 1. Layout

| Property | read-aloud.com | Tailwind |
|---|---|---|
| Content column | `max-width: 1200px`, centred | `max-w-page mx-auto` (75rem) |
| Side gutters | 16px on phones, 28px from 640px | `px-4 sm:px-7` |
| Readable line length | `max-width: 64ch` on paragraphs | `max-w-measure` |
| Section separation | 1px ink rule above, 28–36px space | `<Section ruled>` (`border-t border-ink py-10 sm:py-14`) |
| Grids of cards | `repeat(auto-fit, minmax(240px, 1fr))`, 22px gap | `grid gap-6 sm:grid-cols-2 lg:grid-cols-3` |

**Page structure** (built in Phase 5):

- **Header ("masthead").** The header sticks to the top of the screen. Its background is translucent with a backdrop blur (`bg-base/85 backdrop-blur`), and it has a 1px ink rule underneath.
  - The site name is set in Fraunces at 600 weight, about 1.35rem, with tight tracking.
  - Navigation links are mono uppercase, `text-label tracking-widest`.
  - The active page gets a 1px ink underline (`border-b border-ink`). Hovering a link turns it blue with a blue underline.
- **Mobile menu (below 1024px).** The nav collapses behind a two-line hamburger icon, which rotates into an ✕ when the menu is open. read-aloud collapses at 640px, but seven links plus a name need about 770px, so this site collapses at `lg`.
  - The open menu is a letterpress card floating over the page, just below the header, so opening it never moves the content. It's inset by the page gutters (`mx-4 sm:mx-7`), 0.5rem below the header's rule, with `rounded-xs border border-ink bg-mantle shadow-press` (opaque, unlike the translucent header).
  - Inside, the links stack as 48px mono uppercase rows separated by thin rules, and the current page gets a blue left bar.
  - On a short screen (a phone in landscape) the card scrolls inside itself: its height stops 1rem above the bottom of the viewport.
  - It opens with a quick fade and 4px drop (`motion-safe:animate-drop`, 150ms ease-out), and doesn't move at all with reduced motion.
  - It closes with the ✕, with Esc (focus goes back to the button), by choosing a link, by clicking or tapping outside it, when focus leaves it (e.g. tabbing past the last link) and when the window widens to `lg`.
- **Page head (inner pages).** Each inner page opens with an eyebrow label, a large `h1` with an italic accent phrase and a lead paragraph, followed by a 1px ink rule. `<SectionHeading as="h1">` produces this.
- **Breadcrumb.** Mono uppercase at `text-label` size, in `text-subtext1`, with `/` separators in `text-overlay0`.
- **Footer ("colophon").** A 1px ink rule on top, then centred mono text at about 0.78rem with wide-tracked uppercase links.

## 2. Typography

Three families, loaded with `next/font/google` in `src/app/layout.js`:

| Role | Family | Tailwind | Used for |
|---|---|---|---|
| Display | **Fraunces** (variable: `SOFT` and `opsz` axes) | `font-display` | All headings, the site name, card titles |
| Body | **Source Serif 4** (variable: `opsz`) | `font-body` (on `<body>`) | Paragraphs, lists, form input text |
| Label | **Space Mono** 400/700 | `font-mono` | Buttons, nav, eyebrows, badges, dates, metadata |
| Japanese | **Noto Sans JP** (variable, not preloaded) | fallback in all three stacks | Japanese inside other text, e.g. 改善 in the tagline. Mark it `lang="ja"` (`<MixedText>` does this for data strings) |
| Brand | **Noto Serif JP** 900 Black (not preloaded) | `font-brand font-black` | Only the navbar nickname ヒュー. Chosen on a side-by-side test against Zen Old Mincho and Shippori Mincho: it's the heaviest, the clearest at favicon size, and the only one with `palt`, so kana sit tightly |

**Type scale** (each has its line height and letter-spacing built in):

| Token | Size | Line height | Tracking | Use |
|---|---|---|---|---|
| `text-hero` | `clamp(2.75rem, 4.5vw + 1rem, 5.25rem)` | 0.95 | −0.038em | Home hero name only (sits beside the photo) |
| `text-h1` | `clamp(2.2rem, 3vw + 1rem, 3.6rem)` | 1.05 | −0.02em | Page titles |
| `text-h2` | `clamp(1.6rem, 1.5vw + 1rem, 2.2rem)` | 1.1 | −0.02em | Section titles |
| `text-h3` | 1.25rem | 1.2 | −0.01em | Card titles |
| `text-lead` | 1.18rem | 1.55 | – | Intro paragraph under a heading |
| body | 17px phones, 18px from 640px | 1.62 | – | Set on `<body>` |
| `text-button` | 0.78rem bold uppercase | 1.2 | 0.14em | Buttons |
| `text-label` | 0.7rem bold uppercase | 1.4 | 0.2em | Eyebrows, nav, badges, dates |

**The accent phrase.** read-aloud's most recognisable typographic move is an italic, softer, coloured phrase at the end of a big heading, such as *"The page, **read aloud.**"* Here, writing `<em>` inside any `h1` or `h2` does this automatically: italic, `SOFT 100` and `primary` blue. For example, `Featured <em>projects.</em>`. Use it on one phrase per heading, and not on every heading on a page.

Headings use Fraunces at weight 500 with `SOFT 30` and `text-wrap: balance`.

## 3. Colour

The Catppuccin tokens come from the build guide. On top of them there are two semantic tokens:

| Token | Latte (light) | Mocha (dark) | Use |
|---|---|---|---|
| `base` | `#eff1f5` | `#1e1e2e` | Page background |
| `mantle` | `#e6e9ef` | `#181825` | Card and button surfaces |
| `surface0` | `#ccd0da` | `#313244` | Hover and pressed surfaces |
| `text` | `#4c4f69` | `#cdd6f4` | Body text, solid badge fill |
| `subtext1` | `#5c5f77` | `#bac2de` | Muted text: leads, metadata, labels |
| `ink` | = `text` | = `overlay0` `#6c7086` | **Rules, borders, hard shadows** |
| `primary` | `#1e66f5` | `#89b4fa` | Button fills, focus ring, accent phrases, decorative bars |
| `link` | blue 70% mixed with `text` (≈ `#3362ca`) | = `primary` | **Blue text under 24px**: links, ghost buttons |
| `on-primary` | `#ffffff` | `#1e1e2e` | Text on a `primary` fill |
| `danger` | red 80% mixed with `text` (≈ `#b93146`) | = `red` `#f38ba8` | Form errors: message text and the invalid field's border |

The ink is lighter in dark mode, so the borders and shadows look pressed into the page instead of glowing.

**Rules**

- Use only token classes such as `bg-base`, `text-link` and `border-ink`. Never use raw hex values in components.
- Don't use `dark:` variants. The tokens switch theme by themselves. A `.light` or `.dark` class on any element forces its subtree into that theme, which is how `/styleguide` shows both at once.
- **Small blue text uses `text-link`, not `text-primary`.**
- **Muted text uses `text-subtext1`, not `text-subtext0`.**
- `green`, `accent` (sapphire), `yellow` and `peach` are for fills, icons and charts. Don't use them as Latte text: they fail AA there.

### Contrast (WCAG 2.2)

| Pair | Latte | Mocha | Needed |
|---|---|---|---|
| `text` on `base` | 7.06 | 11.34 | 4.5 ✅ |
| `text` on `mantle` (cards) | 6.57 | 12.14 | 4.5 ✅ |
| `subtext1` on `base` | 5.53 | 9.26 | 4.5 ✅ |
| `subtext1` on `mantle` | 5.14 | – | 4.5 ✅ |
| `link` on `base` | 4.99 | 7.79 | 4.5 ✅ |
| `link` on `mantle` | 4.64 | 8.34 | 4.5 ✅ |
| `danger` on `base` | 5.17 | 7.08 | 4.5 ✅ |
| `danger` on `mantle` (form card) | 4.81 | 7.58 | 4.5 ✅ |
| `on-primary` on `primary` (buttons) | 4.91 | 7.79 | 4.5 ✅ |
| `primary` on `base`, large text only | 4.34 | 7.79 | 3.0 ✅ |
| `ink` against `base` (borders, focus) | 7.06 | 3.36 | 3.0 ✅ (non-text) |
| `primary` fill against `base` (level meter) | 4.34 | 7.79 | 3.0 ✅ (non-text) |
| *Rejected:* `primary` as small text | *4.34* | – | 4.5 ❌ → use `link` |
| *Rejected:* `subtext0` on `base` | *4.37* | – | 4.5 ❌ → use `subtext1` |
| *Rejected:* `red` as text on `mantle` | *4.46* | – | 4.5 ❌ → use `danger` |
| *Rejected:* `base` text on `primary` (guide's default) | *4.34* | – | 4.5 ❌ → white |

## 4. Surfaces: cards, radius, shadows

read-aloud's panels look like stamped paper: a **1px ink border**, **2px corners** (almost square: *"letterpress, not pill"*) and a **hard offset shadow with no blur**.

| Element | Tailwind |
|---|---|
| Corner radius everywhere | `rounded-xs` (2px). Never use `rounded-lg` or pill shapes |
| Card / panel | `<Card>`: `rounded-xs border border-ink bg-mantle p-6 shadow-press` |
| Large shadow (cards, panels) | `shadow-press`: `4px 4px 0 0 ink` |
| Small shadow (buttons, inputs on focus) | `shadow-press-sm`: `2px 2px 0 0 ink` |
| Pressed shadow | `shadow-press-xs`: `1px 1px 0 0 ink` |
| Section rule | `border-t border-ink` |
| List separators (ledgers, timelines) | `border-b border-dotted border-surface1` |

## 5. Buttons and controls

read-aloud calls its buttons *"printer's keys, sink on press"*:

- mono uppercase bold text with wide tracking;
- an ink border and a small hard shadow;
- on hover the button moves 1px down-right and its shadow shrinks to 1px;
- on click it moves 2px and the shadow disappears;
- the transition takes 70ms.

| Variant | Look | Use |
|---|---|---|
| `primary` | `bg-primary text-on-primary`, ink border, press effect | The one main action in a view ("View projects") |
| `outline` | `bg-mantle text-text`, ink border, press effect | Secondary actions ("Download CV") |
| `ghost` | Blue text only; the ink border and `mantle` fill appear on hover | Low-emphasis actions ("Show more") |

- **Sizes.** `md` is at least 44px tall (`min-h-11`), the touch-target size. `sm` is 36px, for dense rows.
- **Disabled.** 45% opacity and no hover effect.
  - An action that can never be taken, such as the code of a private repository, uses the same look but isn't a button at all.
    - It's plain text with the button's classes (`buttonClasses()` from `Button.js`, plus `pointer-events-none opacity-45`), so it isn't focusable and has no press effect.
    - It shows a `Lock` icon and the label "Private repository", with a small `text-subtext1` line underneath: "The code is in a private repository."
    - Screen readers hear one sr-only sentence instead ("GitHub repository: private"), not a button they can't use.
- **Filter chips** (Phase 6). Mono uppercase `text-label` with an ink border and `bg-mantle`. The active chip is filled with ink (`bg-text text-base`); read-aloud uses this same pattern for its guide categories.
  - On `/projects` (`ProjectBrowser`) the chips are a native radio group (Tab reaches the group, arrow keys change the type). They're 44px tall, like the search box beside them. Idle chips have the press effect; the chosen one stays pressed in, with no shadow.
- **Badges.** `<Badge>` is a small mono uppercase tag with an ink border. It comes as `outline`, `solid` (ink fill) or `primary`.
  - A project's status (e.g. "In progress") is a `primary` badge: beside the year and type on its card, and under "Status" in the case study's facts.
- **Forms** (contact page).
  - Labels are mono uppercase `text-label text-subtext1`.
  - Inputs use `bg-base border border-ink rounded-xs px-3 py-2.5 font-body`.
  - On focus, an input shows `shadow-press-sm` as well as the global focus ring.
  - Input borders use `ink`, not a lighter grey, because input borders need 3:1 contrast.
  - Errors appear under the field in `text-danger` with a `CircleAlert` icon, and the field's border turns `border-danger`. They're tied to the field with `aria-invalid` and `aria-describedby`.
  - A field is judged once you leave it with something typed in it. Empty required fields are only flagged when you try to send, so tabbing past a field never turns it red. Sending with errors moves focus to the first one.
  - Mark the optional fields "(optional)" rather than starring the required ones.
- **Level meter** (`<LevelMeter>`, the About page's languages). A printed gauge, not a rounded pill.
  - A 10px track (`h-2.5 rounded-xs border border-ink bg-base`) split into 3 equal segments by 1px ink lines. The fill is `bg-primary` with square ends and covers 1, 2 or 3 segments (Understand, Conversational, Fluent). No percentages anywhere.
  - `role="meter"` with `aria-valuemin`/`max`/`now`, the level word as `aria-valuetext`, and a label such as "Mandarin proficiency".
  - Motion: if it's below the fold at load, it fills from empty to its level (0.7s ease-out) the first time it scrolls into view, staggered 80ms per card. Without JavaScript, with reduced motion, or when on screen from the start, it simply shows its level.
  - The blue fill needs 3:1 against the `base` track (non-text contrast): 4.34 in Latte, 7.79 in Mocha.
- **Disclosure / accordion** (`<Disclosure>`, a native `<details>`). A `+` and `−` mark in mono, in blue, on the right of the summary row.
  - The whole summary row is the toggle: at least 44px tall, with the global focus ring. Tab reaches it, Enter or Space opens and closes it, and screen readers hear whether it's expanded. No JavaScript.
  - Closed by default. The row turns blue on hover, like its mark.
  - Dotted rules (`border-dotted border-surface1`) above and below; a stack of them shares one rule between rows (`divide-y`), and in a card two in a row share one rule too.
  - Inside a card the summary is a mono uppercase label ("Subject grades", "Leadership & activities (4)", "Projects from my courses (8)"). A count in brackets says how many items are inside.
  - An achievement with details (e.g. "Dean’s List in all 4 semesters so far", opening to each semester's GPA) keeps its sentence in the body serif as the summary, under the "Achievements" label.
- **Credits meter** (/education). The level meter's printed track, 14px tall: solid `primary` for completed credits, `primary` hatching on `base` for those in progress, the empty track for the rest, each part ended by a 1px ink line. A legend underneath repeats both with their numbers (Completed · 71, In progress · 17). `role="meter"` named by the "Credits" heading, with `aria-valuetext` such as "71 of 120 credits completed, 17 in progress". The numbers come from the entry's `credits: { completed, inProgress, total }` in `src/data/education.js`.
- **GPA gauges** (/education, inside the Dean’s List disclosure). One per semester, in the credits meter's style: the 14px track with a solid `primary` fill up to the GPA, out of 4.00, ended by a 1px ink line unless full. The GPA is written beside it ("GPA 3.97", mono), so the gauge is `aria-hidden` and screen readers hear "Year 1, Semester 2: GPA 3.97". Phones: semester and GPA on one line, the gauge under them; from `sm`: semester | gauge | GPA in one row.
- **Ledgers** (subject grades, projects from courses). Rows separated by dotted rules: grades and course codes in mono, names in the body serif.

## 6. Icons, ornaments and imagery

- **Favicon (the only logo).** ヒュー (the owner's Japanese nickname) in Latte blue `#1e66f5` on a white rounded square, the same in both themes (4.91:1). It exists only as the browser-tab icon (`src/app/icon.svg`, plus the square `apple-icon.png` for iPhone home screens) and never appears on the page. The characters are Noto Serif JP Black converted to vector outlines, so it never depends on installed fonts.
- **Navbar name.** The home link is just ヒュー: 24px Noto Serif JP Black (`font-brand font-black`) in `text-primary`, with no logo, box, border or background. It isn't italic, because Japanese has no italic forms. At 24px it counts as large text, so `primary` passes AA.

- **Icons.** read-aloud is almost icon-free and lets typography do the work.
  - Use `lucide-react` icons sparingly: inside buttons, next to contact details, and in the highlight and quality cards.
  - Use them at 16px in buttons (14px in `sm` buttons) and 20–24px in cards.
  - Always add `aria-hidden="true"` when a text label sits next to the icon.
  - lucide 1.x has no brand logos. Social links use small inline SVGs chosen by `platform` (see `src/data/profile.js`).
- **Typographic ornaments.** These carry the print feel:
  - `·` separators in metadata (`2025 · Academic · React`);
  - `/` in breadcrumbs;
  - a `§` before `h2`s on long-form pages;
  - a blue 36px bar under eyebrow labels (built into `<SectionHeading>`).
- **Images.** Frame them like cards: `border border-ink rounded-xs shadow-press`, with `object-cover`.
  - An activity's photos (`<ImageZoom items>`): the first is the thumbnail, a pressable 4:3 button with a zoom badge at the bottom right. With more than one, a "1 / 6" mono badge sits at the bottom left, and the lightbox steps through them (← / →, or the previous / next keys). Each photo's description is its caption, with the activity and its dates under it. Photos are WebP with all metadata (including location) stripped.
  - School and university logos sit whole (`fit="contain"`) on a **white** tile in both themes (`<Frame white>`), because they're drawn on white: on `mantle` or Mocha their white backgrounds would show as boxes. They're 256 × 256 PNGs made by `npm run images -- logos`, and the tile is 64px on phones (above the name) and 72px from `sm` up (beside it).
  - Project thumbnails use a **16:10** ratio (`aspect-[16/10]`), the same as read-aloud's product cards.
  - Every image needs meaningful `alt` text, and file paths go through `asset()`.
- **Project screenshots** (`npm run images`, see `scripts/optimize-images.mjs`). All are WebP.
  - Each thumbnail is exactly 1600 × 1000:
    - desktop screenshots are cropped to 16:10, keeping the top of the page;
    - phone screens stand whole, side by side, on Mocha `base` `#1e1e2e`;
    - terminal screenshots sit whole on their own (Mocha) background.
  - The dark backdrop is part of the image, so it stays dark in both themes, like a photo.
  - In a case-study gallery, screenshots fill 16:10 boxes, cropped from the top (`object-top`), so the heading of each screen stays visible.
  - `galleryFit: "contain"` shows each image whole on `bg-base` instead of cropping it, e.g. for a mix of animation frames, a portrait storyboard and web pages.
  - Phone apps also use `galleryShape: "portrait"`: 4:5 boxes, so each tall screen is shown whole at a useful size, with transparent rounded corners. The lightbox always shows the whole image.
- **Video** (`<VideoEmbed>`, the case study's "Demo video" section).
  - Before it plays, a 16:9 poster in the image frame (`rounded-xs border border-ink shadow-press`) shows the project's own thumbnail, with a centred play key: a `primary` printer's key that sinks when the poster is hovered or pressed. The whole poster is one button ("Play the … demo video").
  - Nothing is requested from YouTube until that click. Then the poster becomes a `youtube-nocookie.com` player with captions on, and focus moves into it.
  - A small "Watch on YouTube ↗" link underneath opens the normal YouTube page in a new tab, and works without JavaScript.
  - The sidebar's "Watch demo" button jumps to this section (`#demo-video`) instead of leaving the site.
- **Project cards.** The eyebrow shows year · type, plus the status badge when there is one. Course · team sits under the title in lighter mono (not bold, like the breadcrumb). On the home page, the featured strip shows the first 3 featured projects, in one row from `lg` up.

## 7. Motion

Motion is restrained and only plays on page load:

- Elements rise into place: a fade combined with an 8px upward slide (`motion-safe:animate-rise`), lasting 0.6–0.7s with `ease-out`.
- The mobile menu card drops in: a fade combined with a 4px downward slide (`motion-safe:animate-drop`), 150ms `ease-out`.
- In a hero, elements are staggered with `[animation-delay:50ms]` up to `400ms`. Order: eyebrow → title → panel → lead → tags.
- Hover feedback is fast and small: the button press (70ms), and link colour and underline (150ms).
- Clicking the theme toggle fades every colour over 300ms (the `.theme-transition` class). It never fades on page load, which would flash light before dark.
- **Reduced motion.** Everything is off under `prefers-reduced-motion: reduce`, using the global rule in `globals.css` and the `motion-safe:` variant. Phase 7's framer-motion work should keep the same distances and timings.

## 8. Responsive breakpoints

read-aloud uses 560, 640, 700, 760, 900 and 1000px. They map onto Tailwind's defaults:

| Tailwind | Width | What changes |
|---|---|---|
| (base) | < 640px | One column, 16px gutters, 17px body, nav behind the hamburger menu |
| `sm` | ≥ 640px | 28px gutters, 18px body, 2-column card grids |
| `md` | ≥ 768px | 3-column "back-matter" grids, 2-column forms, timeline gets a date column |
| `lg` | ≥ 1024px | Full nav in the header, hero and page heads go side by side (text 1.6fr, aside 1fr), 3-column project grid |

Design mobile-first: write the phone layout first, then add `sm:`, `md:` and `lg:` classes.

## 9. Accessibility checklist

- Text meets WCAG AA contrast in both themes (section 3).
- The focus ring is a 2px solid `primary` outline offset by 3px, on every focusable element.
- Touch targets are at least 44px.
- Animations are off when the user prefers reduced motion.
- Colour is never the only signal: the active nav link is underlined, not just recoloured.
- Every image has `alt` text, and decorative icons have `aria-hidden`.
