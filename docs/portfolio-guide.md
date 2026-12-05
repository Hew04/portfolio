# Digital Portfolio: Build Guide
**Stack:** Next.js (JavaScript, App Router) · Tailwind CSS · Catppuccin (Latte for light, Mocha for dark, blue as the primary colour) · Git on Fedora + GitHub website · GitHub Pages hosting · VS Code with the Claude Code extension

**Where things happen**
| On your Fedora machine (git in the terminal) | On GitHub.com (in the browser) |
|---|---|
| Create branches, commit, **push** (upload) | Create the repository, set up branch rules |
| Pull the latest changes after a merge | Open pull requests, **merge** them |
| Delete finished local branches | Watch CI checks and deploys |

---

## 0. The plan at a glance

| Phase | What you do | Branch |
|---|---|---|
| 1 | Set up Fedora: git, Node, SSH key, VS Code, Claude Code | – |
| 2 | Create the repo on GitHub, push `main`, protect it | `main` |
| 3 | Scaffold Next.js and commit it | `chore/scaffold` |
| 4 | Capture the read-aloud.com design language and build the theme | `feat/theme` |
| 5 | Build the layout (nav, footer, theme toggle) | `feat/layout` |
| 6 | Build each page, one branch per page | `feat/<page>` |
| 7 | Add multimedia and the extra features | `feat/<feature>` |
| 8 | Final check of the live site (every merge into `main` is already live) | – |
| 9 | Take full-page screenshots and compile the PDF | – |

---

## 1. Set up the Fedora machine

### 1.1 Install Git and Node.js
```bash
sudo dnf install -y git nodejs npm
```
```bash
node -v && npm -v && git --version
```
You need Node 20 or later. If `node -v` shows something older, install a newer version with `nvm`.

### 1.2 Configure Git
Use the same email as your GitHub account, so your commits are linked to your profile.
```bash
git config --global user.name "Your Name"
```
```bash
git config --global user.email "you@example.com"
```
```bash
git config --global init.defaultBranch main
```
```bash
git config --global pull.rebase false
```

### 1.3 Connect Git to GitHub with an SSH key
GitHub no longer accepts your password when you push. An SSH key is the simplest way to push without typing a token every time.

1. Create a key. Press Enter to accept the default location; a passphrase is optional.
   ```bash
   ssh-keygen -t ed25519 -C "you@example.com"
   ```
2. Show the public key and copy the whole line it prints:
   ```bash
   cat ~/.ssh/id_ed25519.pub
   ```
3. **On GitHub.com:** click your profile picture, then **Settings → SSH and GPG keys → New SSH key**. Give it a title such as "Fedora laptop", paste the key and click **Add SSH key**.
4. Test the connection. Type `yes` when it asks about the fingerprint. It should reply *"Hi <username>! You've successfully authenticated…"*.
   ```bash
   ssh -T git@github.com
   ```

### 1.4 Install VS Code
```bash
sudo rpm --import https://packages.microsoft.com/keys/microsoft.asc
```
```bash
echo -e "[code]\nname=Visual Studio Code\nbaseurl=https://packages.microsoft.com/yumrepos/vscode\nenabled=1\ngpgcheck=1\ngpgkey=https://packages.microsoft.com/keys/microsoft.asc" | sudo tee /etc/yum.repos.d/vscode.repo > /dev/null
```
```bash
sudo dnf install -y code
```

### 1.5 Install the Claude Code extension
1. In VS Code, open Extensions (`Ctrl+Shift+X`), search for **Claude Code** (publisher: Anthropic), and install it. It comes with everything it needs; you don't have to install anything in the terminal.
2. Click the Claude icon in the sidebar, or open the Command Palette and run **Claude Code: Open**. Then sign in.

Recommended extra VS Code extensions: **ESLint**, **Tailwind CSS IntelliSense**, **Prettier**, **GitLens** (shows the branch graph and who changed each line), and **Catppuccin for VSCode** (optional, it themes the editor to match).

---

## 2. Create the GitHub repository and the branching model

### 2.1 Branching strategy (GitHub Flow: one `main` + short-lived branches)

```
main        ●──────────●──────────●──────────●───  always working; every merge goes live on GitHub Pages
             \        /  \       /  \       /
feat/home     ●──●──●     \     /    ●────●  fix/navbar-mobile
feat/about                 ●───●
```

| Branch | Purpose | Merges into | Merge button to use on GitHub |
|---|---|---|---|
| `main` | The live site. Only changes through a pull request. | – | – |
| `feat/<name>` | One page or feature | `main` | **Squash and merge** |
| `fix/<name>` | Bug fixes | `main` | **Squash and merge** |
| `docs/<name>` | README and content-only changes | `main` | **Squash and merge** |
| `chore/<name>` | Setup, config, dependencies | `main` | **Squash and merge** |

**Golden rule:** every merge into `main` is published to your live site within a couple of minutes. Before you click merge, check that the **CI / build** check is green and that the page looks right on your own machine (section 6.5).

**Commit messages** follow [Conventional Commits](https://www.conventionalcommits.org): `feat: add projects grid`, `fix: navbar overlap on mobile`, `style: adjust card spacing`, `docs: update README`, `chore: bump deps`.

### 2.2 Create the project and the repo

**Fedora: create the Next.js project**
```bash
mkdir -p ~/Projects && cd ~/Projects
```
```bash
npx create-next-app@latest portfolio --js --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm
```
```bash
cd ~/Projects/portfolio
```
`create-next-app` already ran `git init` and made the first commit on `main`. Check it:
```bash
git log --oneline
```

**GitHub.com: create an empty repository**
1. Click **+** (top right), then **New repository**.
2. Repository name: **`<username>.github.io`**, using your exact GitHub username. GitHub Pages then puts your site at `https://<username>.github.io` with no extra setup. Any other name, such as `portfolio`, also works, but the site moves to `https://<username>.github.io/portfolio/` and needs the extra `basePath` setting in section 6.2. Visibility: **Public**. GitHub Pages and branch rules are free on public repos, and recruiters can see your code.
3. **Do not** add a README, `.gitignore` or licence. Your local project already has a commit, and an extra commit on GitHub would make your first push fail.
4. Click **Create repository**, select **SSH**, and copy the address. It looks like `git@github.com:<username>/<username>.github.io.git`.

**Fedora: connect and push.** Replace `<username>` with your GitHub username.
```bash
git remote add origin git@github.com:<username>/<username>.github.io.git
```
```bash
git push -u origin main
```

**GitHub.com: repository settings** (**Settings → General**)
- **Default branch:** leave it as `main`.
- In the **Pull Requests** section, keep one merge button so you can't pick the wrong one:
  - ⬜ Allow merge commits (untick)
  - ✅ Allow squash merging
  - ⬜ Allow rebase merging (untick)
  - ✅ Automatically delete head branches (GitHub deletes a branch once it is merged)

> **Uploading means `git push`.** Don't use GitHub's **Add file → Upload files** button for this project. It skips your local history, and the branch rule below will block it on `main` anyway.

### 2.3 Protect `main` (GitHub.com)
This rule stops anyone, including you by accident, from pushing straight to `main`. Every change has to arrive through a pull request.

1. Go to **Settings → Rules → Rulesets → New ruleset → New branch ruleset**.
2. **Ruleset name:** `protect-main`. **Enforcement status:** **Active**.
3. **Target branches → Add target → Include default branch**.
4. Under **Rules**, tick:
   - ✅ **Restrict deletions**
   - ✅ **Require a pull request before merging**. Set **Required approvals** to `0`, because you work alone and GitHub won't let you approve your own pull request.
   - ✅ **Block force pushes**
5. Click **Create**.
6. **Later**, after your first pull request has run the CI check (step 2.4), come back and edit the ruleset. Tick ✅ **Require status checks to pass**, then **Add checks**, type `build`, select it, and click **Save changes**. The check can only be found after it has run once.

### 2.4 Add CI and a PR template (do this on your first branch, `chore/scaffold`)
`.github/workflows/ci.yml` runs on every pull request, and the result shows on the PR page:
```yaml
name: CI
on:
  pull_request:
    branches: [main]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: npm run lint
      - run: npm run build
```
`.github/pull_request_template.md` pre-fills the description of every new pull request. GitHub only uses it once it's on `main`, so your very first pull request won't show it.
```markdown
## What
## Why / HCI principle applied
## Screenshots (light + dark)
## Checklist
- [ ] Works on mobile (375px) and desktop
- [ ] Light & dark theme checked
- [ ] Keyboard navigable, alt text on images
```

### 2.5 The daily loop (repeat this for every feature)

**① Fedora: start a branch from the latest `main`**
```bash
git switch main
```
```bash
git pull
```
```bash
git switch -c feat/home
```

**② Fedora: build, commit and push.** Build the feature with Claude Code (section 4). Then look at what changed:
```bash
git status
```
```bash
git diff
```
Commit. You can make several small commits on one branch.
```bash
git add -A
```
```bash
git commit -m "feat: build home page hero and highlights"
```
Upload the branch to GitHub. The first push of a branch needs `-u`; after that, plain `git push` is enough.
```bash
git push -u origin feat/home
```

**③ GitHub.com: open and merge the pull request**
1. Open the repository. A yellow banner shows **feat/home had recent pushes**. Click **Compare & pull request**. (Or go to **Pull requests → New pull request**.)
2. Check that the bar reads **base: `main` ← compare: `feat/home`**.
3. Give it a title such as `feat: home page`, fill in the template, and click **Create pull request**.
4. Wait for the **CI / build** check to show a green ✓. If it fails, click **Details** to read the error. Fix it on Fedora, then `git commit` and `git push` again; the pull request updates itself.
5. Click **Squash and merge**, then **Confirm squash and merge**. GitHub deletes the `feat/home` branch on its side, and the **Deploy to GitHub Pages** workflow starts publishing the change (watch it in the **Actions** tab).

**④ Fedora: sync and clean up**
```bash
git switch main
```
```bash
git pull
```
```bash
git branch -D feat/home
```
```bash
git fetch --prune
```
Use a capital `-D` here. A squash merge creates a brand-new commit, so Git doesn't recognise your local branch as merged and a lowercase `-d` would refuse. `git fetch --prune` removes the remote branches GitHub has deleted from your local list.

### 2.6 Four commands worth remembering
| Command | What it does |
|---|---|
| `git status` | Which branch you're on and which files changed |
| `git log --oneline` | The list of commits |
| `git diff` | The exact lines you changed |
| `git restore <file>` | Undo your uncommitted changes to a file |

VS Code's **Source Control** panel (`Ctrl+Shift+G`) can also stage, commit and push with buttons.

---

## 3. Set Claude Code up for this project

### 3.1 Create `CLAUDE.md` at the repo root
Claude Code reads this file at the start of every session, so it keeps to your design rules. Commit it in `chore/scaffold`.

```markdown
# Portfolio – project rules

## Stack
- Next.js App Router, **JavaScript only (no TypeScript)**, `src/` dir, Tailwind CSS v4
- `next-themes` for light/dark (class strategy), `lucide-react` for icons, `framer-motion` for subtle motion
- All page content lives in `src/data/*.js` — components never hard-code personal info
- Hosted on **GitHub Pages as a static export** (`output: "export"` in `next.config.mjs`): no API routes, server actions, middleware or on-the-fly image optimisation; every dynamic route needs `generateStaticParams`

## Design
- Design language: follow `docs/design-language.md` (derived from read-aloud.com)
- Colours: Catppuccin **Latte** (light) / **Mocha** (dark); **blue** is the primary/accent
- Only use the semantic tokens in `globals.css` (bg-base, text-text, bg-primary …) — never raw hex in components
- Mobile-first, WCAG AA contrast, visible focus rings, `alt` on every image, `prefers-reduced-motion` respected

## Git
- Plain git only (no `gh` CLI). Pull requests and merges are done by me on GitHub.com
- Never commit directly to `main`; work on `feat/*`, `fix/*`, `docs/*`, `chore/*` branches. I open pull requests into `main` and merge them on GitHub.com
- Conventional Commits (`feat:`, `fix:`, `style:`, `docs:`, `chore:`)
- Run `npm run lint && npm run build` before saying a task is done
```

### 3.2 How to work with Claude Code in VS Code
- Open the folder: `code ~/Projects/portfolio`, then open the Claude Code panel.
- Give it **one branch-sized task at a time**, using the prompts in section 4.
- To give it context, type `@` to mention files (`@src/data/projects.js`), or drag a screenshot into the chat.
- Read every diff it proposes before you accept it. Ask it to *explain* its decisions. That is useful material for your HCI write-up.
- Type `/` in the chat box to see the commands the extension offers. Starting a new conversation for each branch keeps Claude focused on one task.
- Claude can run git for you ("commit this as `feat: …` and push the branch"), but run the commands yourself a few times first so you understand them. You open and merge the pull request on GitHub.com yourself.

---

## 4. Build it phase by phase (copy-paste prompts for Claude Code)

> Before each phase: `git switch main`, `git pull`, then `git switch -c <branch>`. After each phase, follow steps ②–④ of section 2.5.

### Phase 3: scaffold and dependencies (`chore/scaffold`)
```bash
npm install next-themes lucide-react framer-motion clsx
```
Prompt:
> Clean the create-next-app boilerplate out of `src/app/page.js` and `globals.css`. Create the folders `src/components`, `src/data`, `public/images`, `public/media`, `docs`. Add the CLAUDE.md I've written, the CI workflow, the PR template, and the GitHub Pages `next.config.mjs` and `deploy.yml` from my guide (sections 2.4, 6.2 and 6.3). Add placeholder data files `src/data/profile.js`, `education.js`, `projects.js`, `experience.js`, `skills.js`, `qualities.js`, filled with clearly-marked dummy data (`"TODO: …"`) I will replace later.

After this branch is merged, do step 6 of section 2.3 (add the `build` status check).

### Phase 4: design language and theme (`feat/theme`)

**Step A: capture the read-aloud.com style.** Claude Code in VS Code can read web pages, so prompt:
> Fetch https://read-aloud.com/index.html and its CSS. Write `docs/design-language.md` describing its design language so we can reuse the *style* (not the content or branding): layout structure (header, hero, sections, footer), max content width, spacing rhythm, typography (families, weights, scale), card style, border radius, shadows, button styles, icon usage, imagery, hover/motion, and responsive breakpoints. Then map each item to Tailwind utilities we'll use.

**Step B: build the Catppuccin theme.** Paste this into `src/app/globals.css`, or ask Claude to create it:
```css
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));

/* Catppuccin Latte — light */
:root {
  --base:#eff1f5; --mantle:#e6e9ef; --crust:#dce0e8;
  --surface0:#ccd0da; --surface1:#bcc0cc; --surface2:#acb0be;
  --overlay0:#9ca0b0; --subtext0:#6c6f85; --subtext1:#5c5f77; --text:#4c4f69;
  --primary:#1e66f5;      /* blue */
  --primary-soft:#7287fd; /* lavender */
  --accent:#209fb5;       /* sapphire */
  --green:#40a02b; --red:#d20f39; --peach:#fe640b; --yellow:#df8e1d; --mauve:#8839ef;
  --on-primary:#eff1f5;
}
/* Catppuccin Mocha — dark */
.dark {
  --base:#1e1e2e; --mantle:#181825; --crust:#11111b;
  --surface0:#313244; --surface1:#45475a; --surface2:#585b70;
  --overlay0:#6c7086; --subtext0:#a6adc8; --subtext1:#bac2de; --text:#cdd6f4;
  --primary:#89b4fa; --primary-soft:#b4befe; --accent:#74c7ec;
  --green:#a6e3a1; --red:#f38ba8; --peach:#fab387; --yellow:#f9e2af; --mauve:#cba6f7;
  --on-primary:#1e1e2e;
}

@theme inline {
  --color-base: var(--base);   --color-mantle: var(--mantle); --color-crust: var(--crust);
  --color-surface0: var(--surface0); --color-surface1: var(--surface1); --color-surface2: var(--surface2);
  --color-overlay0: var(--overlay0); --color-subtext0: var(--subtext0); --color-subtext1: var(--subtext1);
  --color-text: var(--text);
  --color-primary: var(--primary); --color-primary-soft: var(--primary-soft); --color-accent: var(--accent);
  --color-on-primary: var(--on-primary);
  --color-green: var(--green); --color-red: var(--red); --color-peach: var(--peach);
  --color-yellow: var(--yellow); --color-mauve: var(--mauve);
}

body { background: var(--base); color: var(--text); transition: background-color .3s, color .3s; }
:focus-visible { outline: 2px solid var(--primary); outline-offset: 3px; border-radius: 6px; }
@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }
```
Then you can use classes such as `bg-base`, `bg-mantle`, `text-subtext0`, `bg-primary text-on-primary` and `border-surface0`.

Prompt:
> Using `docs/design-language.md` and the tokens in `globals.css`, set up the fonts with `next/font` to match the design language, wrap the app in a `next-themes` ThemeProvider (attribute="class", defaultTheme="system"), and create reusable UI primitives in `src/components/ui/`: `Button` (primary, outline, ghost), `Card`, `Section` (consistent max-width and vertical rhythm), `Badge`, `SectionHeading`. Make a temporary `/styleguide` page that shows them in both themes.

### Phase 5: layout (`feat/layout`)
> Build `Navbar` (logo/name, links to all pages with the active-page highlighted, theme toggle with sun/moon icon, mobile hamburger menu with accessible aria attributes), `Footer` (social icons, email, copyright, "back to top"), a skip-to-content link, and a breadcrumb component for inner pages. Put them in `src/app/layout.js`. Add page `metadata` for SEO.

### Phase 6: pages (one branch each)

Information architecture: this is more than the 5 pages the assignment requires, and it covers all 4 required content areas.

```
/                 Home           – hero, short intro, highlights, CTA buttons
/about            About          – bio, interests, languages (with level meters), PERSONAL QUALITIES
/education        Academic       – ACADEMIC HISTORY timeline (UTeM + previous schools): results, credits, courses by semester, achievements, projects from courses
/skills           Skills         – skills grouped by area (languages, web, databases, tools, soft skills)
/projects         Projects       – WORK PRODUCED: filterable grid (Academic / Personal)
/projects/[slug]  Project detail – case study: problem, role, process, tools, gallery, outcome, links
/activities       Activities     – classes, events, clubs, volunteering, competitions (timeline)
/contact          Contact        – PERSONAL & CONTACT DETAILS, form, CV download, social links
```

| Branch | Claude Code prompt (shortened; add detail as you like) |
|---|---|
| `feat/home` | "Build the Home page from `profile.js`: hero with photo, name, title, one-line value proposition, two CTAs (View Projects, Download CV), a 3-card highlights row, and a 'featured projects' strip. Follow the design-language doc." |
| `feat/about` | "Build /about: bio, a personal-qualities grid (icon + title + short evidence for each quality from `qualities.js`), skills grouped by category with level indicators, and an embedded intro video (`public/media/intro.mp4`) with captions track." |
| `feat/education` | "Build /education as a vertical timeline from `education.js` (institution, logo, programme, years, CGPA/results, key courses, achievements). Add a certificates gallery with a lightbox." |
| `feat/projects` | "Build /projects: filter chips (All / Academic / Freelance / Personal) and a search box, responsive card grid with thumbnail, title, tags, year. Cards link to `/projects/[slug]`. Use `generateStaticParams`." |
| `feat/project-detail` | "Build `/projects/[slug]`: case-study layout (overview, my role, problem, process, tools, image gallery, result, live/GitHub links), plus next/previous project navigation." |
| `feat/activities` | "Build /activities (replaces the planned Experience page): a newest-first timeline from `activities.js` (type badge with icon, title, organiser, date, role, description, 'What I gained', optional image that opens larger)." |
| `feat/skills` | "Build /skills (replaces the planned Design page): one display-only card per group from `skills.js` (lucide icon, group name, skills as badges); no percentage bars or star ratings." |
| `feat/contact` | "Build /contact: contact details with copy-to-clipboard buttons and toast feedback, a validated contact form (inline errors, success state; use Formspree or a mailto fallback), social links, a 'Download CV' button (`public/cv.pdf`), and an embedded map of my location." |

### Phase 7: multimedia and added value (these score for *Creativity*, *Interaction styles* and *Uniqueness*)
| Branch | Idea |
|---|---|
| `feat/read-aloud` | **"Listen to this page" button**, using the browser's Web Speech API (`speechSynthesis`) with play/pause/stop and a highlight on the section being read. It nods to the read-aloud.com style you borrowed and is a real accessibility feature. |
| `feat/command-palette` | `Ctrl+K` command palette to jump to any page or project. This adds a keyboard-driven interaction style. |
| `feat/motion` | Scroll-reveal animations and page transitions with framer-motion, turned off when the user prefers reduced motion. |
| `feat/media` | Hero video or Lottie animation, project demo videos, an image lightbox, and an optional audio intro. |
| `fix/a11y-pass` | Prompt: *"Audit the whole site for accessibility and responsiveness (contrast in both themes, focus order, alt text, 375px layout) and fix issues."* Then run Lighthouse in Chrome DevTools and aim for 90+ in every category. |

---

## 5. Adding your content later
All personal information lives in `src/data/`. When you send me (or Claude Code) the details for each section, the work is only a data-file change, done on a `docs/content-<section>` branch:
```
src/data/profile.js      name, title, photo, bio, email, phone, location, socials
src/data/education.js    UTeM + previous institutions
src/data/projects.js     academic and personal works (with slug, course, team, images, tags)
src/data/activities.js   classes, events, clubs, volunteering, competitions
src/data/skills.js       technical + soft skills
src/data/qualities.js    personal qualities with evidence
public/images/…          photos, project screenshots, logos
public/cv.pdf            your CV
```

**Project screenshots.** Don't copy screenshots into `public/` by hand:

1. Put the originals in `_raw-screenshots/<folder>/`. The folder is git-ignored.
2. List them in `scripts/optimize-images.mjs`, in gallery order, with the thumbnail style: desktop, phone or terminal.
3. Run `npm run images`. It writes `thumb.webp` (1600 × 1000) and `1.webp`, `2.webp` … to `public/images/projects/<slug>/`.

To refresh the portfolio's own case-study screenshots, run `npm run screenshots`. It builds the site, captures it with Playwright at 1440 × 900, then runs the image step.

The same script makes the /education logos (`_raw-screenshots/logos/` → 256 × 256 PNGs on white in `public/images/logos/`) and the /activities certificates (page 1 of a PDF in `_raw-screenshots/certificates/` → WebP in `public/images/activities/`, using `pdftoppm` from poppler-utils). Run only those with `npm run images -- logos documents`.

---

## 6. Host it on GitHub Pages (free, and it gives you the link for the submission)
GitHub Pages only serves ready-made HTML, CSS and JavaScript files; it can't run a Next.js server. Next.js can produce exactly those files with a **static export**: `npm run build` writes the finished site into an `out/` folder. A GitHub Actions workflow then uploads that folder every time `main` changes.

### 6.1 What a static export can't do
Nothing in this guide needs these features. `CLAUDE.md` already tells Claude Code to avoid them.
- No API routes, server actions, middleware, or anything that runs on the server per request.
- `next/image` can't resize images on the fly, so it's switched off below. Compress your photos before adding them (for example with squoosh.app); aim for under about 300 KB each.
- Dynamic pages like `/projects/[slug]` must list every slug in `generateStaticParams`. The Phase 6 prompt already asks for this.
- The contact form must send to an outside service (Formspree) or use a `mailto:` link.

### 6.2 Configure Next.js (part of `chore/scaffold`)
Replace the contents of `next.config.mjs` with:
```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",              // build the site as static files into out/
  images: { unoptimized: true }, // GitHub Pages can't resize images
  trailingSlash: true,           // /about becomes /about/index.html, which Pages serves cleanly
  // basePath: "/portfolio",     // ONLY if the repo is NOT named <username>.github.io
};

export default nextConfig;
```
`create-next-app`'s `.gitignore` already ignores `/out/`, so the built files are never committed.

**Only if you named the repo something like `portfolio`:** uncomment the `basePath` line. Next.js's `<Link>` adds the `/portfolio` prefix by itself, but plain file paths don't. An image with `src="/images/me.jpg"` or a link to `/cv.pdf` would break. Ask Claude Code to add a small `asset()` helper that adds the prefix, and to use it for every file in `public/`. Naming the repo `<username>.github.io` avoids all of this.

### 6.3 Add the deploy workflow (part of `chore/scaffold`)
`.github/workflows/deploy.yml`:
```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]   # runs every time a pull request is merged into main
  workflow_dispatch:   # adds a "Run workflow" button in the Actions tab

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  build-site:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: npm run build
      - run: touch out/.nojekyll   # stops GitHub from hiding the _next/ folder
      - uses: actions/upload-pages-artifact@v3
        with: { path: out }

  deploy:
    needs: build-site
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

### 6.4 Turn on Pages (GitHub.com)
1. Go to **Settings → Pages**. Under **Build and deployment**, set **Source** to **GitHub Actions**.
2. The workflow runs every time something is merged into `main`. Your first deploy happens when the pull request that adds `deploy.yml` is merged. To run it again without a new merge, open **Actions → Deploy to GitHub Pages → Run workflow**.
3. Open the **Actions** tab and watch **Deploy to GitHub Pages**. When both jobs are green, your site is live at `https://<username>.github.io` (or `https://<username>.github.io/portfolio/`). The address is also shown in **Settings → Pages**.
4. **If the deploy job fails** with *"Branch "main" is not allowed to deploy to github-pages due to environment protection rules"*: this can happen if the `github-pages` environment was created while `develop` was your default branch. Go to **Settings → Environments → github-pages**. Under **Deployment branches and tags**, click **Add deployment branch or tag rule**, enter `main`, and save. Then open the failed run in **Actions** and click **Re-run all jobs**.
5. Put the link on the repo page: click the ⚙ next to **About** on the **Code** tab and tick **Use your GitHub Pages website**. Add it to your README too.

### 6.5 Checking a branch before you merge
GitHub Pages only publishes `main`, so there's no live link for a branch or pull request. Check your work on your own machine instead:
- While building, use `npm run dev` and open <http://localhost:3000>.
- To see exactly what GitHub Pages will serve, build the site and serve the `out/` folder:
  ```bash
  npm run build && npx serve out
  ```
  Then open <http://localhost:3000>. This works as-is for a `<username>.github.io` repo; with a `basePath`, the site will be under `/portfolio/` instead.

---

## 7. Full-page screenshots and the PDF for submission
Do this locally; you don't need to commit the screenshots. Add `screenshots/` to `.gitignore`.
```bash
npm install -D playwright
```
```bash
npx playwright install chromium
```
`scripts/screenshots.mjs`:
```js
import { chromium } from "playwright";
import fs from "node:fs";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const pages = ["/", "/about", "/education", "/skills", "/projects", "/projects/REPLACE-WITH-A-SLUG",
               "/activities", "/contact"];
fs.mkdirSync("screenshots", { recursive: true });

const browser = await chromium.launch();
for (const theme of ["light", "dark"]) {
  for (const [label, viewport] of [["desktop", { width: 1440, height: 900 }], ["mobile", { width: 390, height: 844 }]]) {
    const ctx = await browser.newContext({ viewport, deviceScaleFactor: 2, colorScheme: theme });
    const page = await ctx.newPage();
    for (const [i, p] of pages.entries()) {
      await page.goto(BASE + p, { waitUntil: "networkidle" });
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); // trigger scroll animations
      await page.waitForTimeout(800);
      const name = `${String(i + 1).padStart(2, "0")}-${p === "/" ? "home" : p.slice(1).replaceAll("/", "-")}-${theme}-${label}.png`;
      await page.screenshot({ path: `screenshots/${name}`, fullPage: true });
    }
    await ctx.close();
  }
}
await browser.close();
```
Build the static site, serve the `out/` folder, and run the script (use two terminals). `npm start` doesn't work with a static export, so use `serve`:
```bash
npm run build && npx serve out
```
```bash
node scripts/screenshots.mjs
```
Combine the screenshots into a PDF:
```bash
sudo dnf install -y img2pdf poppler-utils
```
```bash
img2pdf screenshots/*-desktop.png -o portfolio-screenshots.pdf
```
For the final submission PDF, make a cover page (name, matric no., **website link**, **GitHub repo link**) and a short "HCI rationale" page, then merge the files:
```bash
pdfunite cover.pdf portfolio-screenshots.pdf submission.pdf
```

---

## 8. How this covers the marking rubric
| Criterion | Marks | Where it's covered |
|---|---|---|
| Interface components: layout, colour, font, buttons/icons | 10 | Catppuccin token system, `next/font` type scale, reusable Button/Card/Badge, lucide icons, consistent `Section` grid |
| Information/navigation structure | 5 | IA in section 4 (8 pages), sticky nav with active state, breadcrumbs, project filters, next/prev, `Ctrl+K` palette, footer links |
| Creativity: style, theme | 5 | Borrowed read-aloud.com design language, light/dark Catppuccin, motion, case-study project pages |
| Interaction styles | 5 | Direct manipulation (filters, lightbox), menus, form fill-in with validation, keyboard command palette, voice output (read aloud), theme toggle |
| Content and format | 3 | All 4 required areas, with data separated from layout so the format stays consistent |
| Uniqueness / added value | 2 | "Listen to this page" TTS, CV download, accessibility pass |

---

## 9. Checklist
- [ ] Fedora tools installed (git, node, VS Code, Claude Code)
- [ ] SSH key added to GitHub and `ssh -T git@github.com` succeeds
- [ ] Empty repo created on GitHub; `main` pushed and left as the default branch
- [ ] Ruleset protecting `main` is active, with the `build` check required
- [ ] `CLAUDE.md` and `docs/design-language.md` committed
- [ ] Theme, layout, and 8 pages merged into `main` through pull requests on GitHub
- [ ] Real content added to `src/data/`
- [ ] Site live on GitHub Pages
- [ ] Screenshots taken (light and dark), PDF compiled with the website link
