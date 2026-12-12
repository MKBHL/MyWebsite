# PRD: mkbhl.com personal website

Status: **Approved 2026-12-12** · Owner: Marcus · Last updated: 2026-12-12 (rev 6)

## Problem

Recruiters, professors and collaborators have no single place to see Marcus's projects, experience and contact links. mkbhl.com currently shows the repo README.

## Success looks like

- A visitor reaches projects, experience, or contact links within 2 clicks from any page.
- Every page is readable and usable on a 375px-wide phone screen and on laptop/desktop screens, with no odd scaling or layout bugs across devices (checked at 375px, 768px, 1280px and 1920px wide).
- Every change reaches `main` through a pull request whose automated checks pass.
- The site costs nothing beyond the domain renewal.
- **Modular and easy to change:** a color, font or spacing change is one edit in one file; adding a project is adding one file; nav, header and footer are each defined once.

## Scope

**In scope (v1, build order):**

1. **Site foundation:** Jekyll layout with a shared header/nav and footer, mobile-friendly base styles, and **light/dark mode**: follows the visitor's device setting by default, a toggle overrides it and is remembered in the browser (localStorage), a small script in `<head>` prevents a flash of the wrong theme, and every color is a CSS variable defined for both themes and checked for 4.5:1 contrast.
2. **About (home page):** about me, current projects, contact links: LinkedIn, GitHub, email shown as an image.
3. **Experience & Education:** education (schooling, certificates) and jobs. Each entry covers what + where + impact + dates + skills/tools tags. Schools and employers show their logo next to the name.
4. **Projects overview:** most notable / favorite projects first, then all projects, each tagged with complexity level (Beginner / Intermediate / Advanced, defined once in the Projects story and applied to every project on the site), hours, and skills.
5. **Off the keyboard:** a page about interests outside CS and what Marcus is like (surfing, BJJ, Maui, building things), photo-led. The home page shows a teaser strip linking to it.
6. **Project detail pages:** one per project from a shared template: 2–3 photos, and each project told as **action + what I did + how I did it + measurable impact + why**, plus what was hard and what I learned.
7. **Analytics:** Cloudflare Web Analytics (cookieless), weekly email summary if available.
8. **Game:** original 2-level platformer (HTML canvas + JavaScript), original or openly licensed art. Built last.

**Out of scope (v1):** blog, contact form, email on the mkbhl.com domain, Instagram, job references, third-party or Nintendo-IP games.

**Open:** resume PDF link (see Open questions).

## Constraints

- Static site only: no server code, database, logins, or forms.
- Hosted free on GitHub Pages; DNS on Cloudflare (DNS only, not proxied).
- Public repo: no secrets, phone number, home address, or photo location data ever committed.
- Marcus writes the code; Claude reviews, explains, and flags issues.
- Workflow: story with acceptance criteria → tasks → feature branch → code → checks → PR → self-review → merge. `main` is protected.

## Technical approach

**Modular structure (so changes are quick):**

| What you want to change | Where it lives | How many files to touch |
|---|---|---|
| Colors, fonts, spacing, corner radius (light and dark) | `assets/css/tokens.css`: CSS variables (design tokens) | 1 |
| Header, nav, footer | `_includes/header.html`, `_includes/footer.html`; nav links in `_data/navigation.yml` | 1 |
| Page shell (head, theme script, fonts) | `_layouts/default.html` | 1 |
| Add or edit a project | one Markdown file in `_projects/` with front matter (title, level, hours, skills, status, notable, photos, links); Projects page, home cards and detail page all build from it | 1 |
| Jobs, schools, certificates | `_data/experience.yml` | 1 |
| Reusable pieces (project card, tag, level badge, photo slot) | `_includes/components/` | 1 per piece |


- **Jekyll** (built into GitHub Pages): `_layouts/` for the page shell, `_includes/` for header/footer, project pages as Markdown files using one project layout.
- **Local preview:** Ruby via chruby + ruby-install (Homebrew), not macOS's built-in Ruby; Jekyll's macOS guide currently installs Ruby 3.4.1, then `gem install jekyll`.
- **Deploy method (decide in foundation story):** GitHub Pages' built-in branch build uses its own pinned Jekyll version and plugin list (believed to be Jekyll 3.x; verify), while deploying through a GitHub Actions workflow lets the site use current Jekyll 4 and run the PR checks in the same pipeline. Leaning: Actions.
- **PR checks (GitHub Actions):** build the site, then run an HTML validator, a broken-link checker, and an accessibility check. Exact tools to be chosen in the CI story (candidates: html-proofer for HTML/links, pa11y-ci for accessibility; not yet verified).
- **Deploy:** merge to `main` → GitHub Pages publishes.

## Security

| Area | Risk | Status / action |
|---|---|---|
| Public source code | Anyone can read and copy the code | Not something to worry about: a static site has no secrets or server logic to exploit. Security never relies on hiding code |
| Secrets in the repo | A token or password committed once stays in git history forever | Action: enable GitHub **secret scanning + push protection** (free on public repos); never commit secrets |
| Personal info | Phone, home address, exact location exposed | Action: never publish them; resume (later) is a public version; email shown as an image |
| Photo metadata | Photos carry GPS location (EXIF) | Action: strip metadata before committing (e.g. `exiftool -all= photo.jpg`) |
| Logos and images | School logos are trademarks; ripped images are copyrighted | Low risk: logos used only to identify the school, stored in the repo (not hotlinked). Not legal advice. Use only own photos or openly licensed art |
| Third-party scripts and fonts | An external script or font CDN can change or be compromised | Action: self-host fonts; only the Cloudflare analytics script is external; add a Content-Security-Policy meta tag limiting script sources |
| External links | Links opening in a new tab | Action: add `rel="noopener noreferrer"` to new-tab links |
| Dependencies (Jekyll gems) | Vulnerable gem versions | Action: enable **Dependabot alerts and updates** |
| GitHub Actions | A compromised third-party action could tamper with builds | Action: pin actions to exact versions, set workflow `permissions: contents: read` |
| Pull requests from strangers | Forks could try to run workflows | Not something to worry about: GitHub requires approval for first-time contributors' workflows; keep that default |
| Account takeover | Someone gains control of GitHub or Cloudflare | Done: 2FA on both, recovery codes saved, `main` protected |
| Domain takeover | DNS left pointing at GitHub after the site is disabled | Habit: if the site is ever unpublished, delete the DNS records; domain is verified on GitHub |
| No Cloudflare proxy | No Cloudflare DDoS shield | Not something to worry about: GitHub Pages serves and protects the site |
| Clickjacking / security headers | GitHub Pages can't set custom headers | Not something to worry about: no forms or logins to hijack |
| Game | Loading outside assets or code | Action: only own or openly licensed assets, credited, stored in the repo |

## Rough plan

| Phase | Output |
|---|---|
| 2. Blueprint | This PRD signed off; features as milestones; stories with acceptance criteria as Issues; labels + story template |
| 3. Design review (gate) | Mockups of each page layout reviewed and approved by Marcus before any page code. Goal: modern, uncluttered, well put together, impressive |
| 4. Foundation | Branch protection, security settings, Jekyll setup, CI checks, layout + nav + styles |
| 5. Pages | About → Experience & Education → Projects → project detail pages |
| 6. Extras | Analytics + weekly email, then the game |

Content to gather alongside: photos (location data stripped), school logos, certificate names/dates, job history, one write-up per project in the action/what/how/impact/why format, email image.

## Decisions (closed questions)

- **Resume PDF:** not in v1; later as its own story (public version, no phone/address).
- **Jobs and schools fields:** what + where + impact + **dates** + **skills/tools tags**; school logos stored in the repo.
- **Look:** direction A, Inter, neutrals from Marcus's logo palette (#CECECD, #9F9F9E, #686866, #232321, #111110, #050505, #010101), green used only as an accent (#15803D light / #4ADE80 dark).
- **Light/dark mode:** follows device setting, remembered toggle.
- **Complexity levels** (apply to projects shown on the site):
  - *Beginner:* one concept, clear spec (often coursework), one language, little outside research. Example: infix-to-postfix evaluator.
  - *Intermediate:* several parts working together, own design decisions, real data or new tools. Examples: World Data CSV Merger, Whack-A-Mole (MVC), mkbhl.com.
  - *Advanced:* integrates multiple systems (hardware + software, device + backend), real unknowns that needed research and debugging, original design. Examples: BJJ Roll Tracker, Wave Logger.
  - Hours are shown separately and don't decide the level.
  - Each tier gets its own color (proposed: Beginner blue, Intermediate amber, Advanced violet; text + tinted background, each passing 4.5:1).
- **Motion:** all animation (nav hover, scroll fade-ins, logo intro) is turned off for visitors with "reduce motion" set; no third-party animation libraries.
- **Off the keyboard sections:** The ocean, The mat, Home: Maui, Travel, Outdoors (Roots dropped). Family photos only with their OK; no home location or photo GPS data.

## Open questions

1. **Logo (one of the last things to plug in):** Logo.com logos are non-exclusive and non-commercial on the free plan, so the plan is to create an original logo Marcus owns (inspired by the plant-frame favorite). It will also be the favicon; intro on first visit, redraw on hover.
2. **More color?** A "more color, same layout" home variant is on the canvas for comparison.
3. **Nav rolling-text hover:** liked; keep as a possibility.
4. **Weekly analytics email:** wanted, later; whether Cloudflare offers it natively is unverified.
5. **Repo license:** decide when the site is near launch; explain options then.

## Sign-off

- [ ] Marcus approves scope, constraints and approach
