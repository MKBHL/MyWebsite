# Feature: Site foundation

Everything every page shares. Split into three stories so each PR stays small and reviewable.

| Story | Summary | Status |
|---|---|---|
| **1.1 Site skeleton** | Jekyll structure, design tokens, shared layout, header, footer, nav from data | Written below (model) |
| 1.2 Light/dark theme | Follows device setting, remembered toggle, no flash | Marcus to write |
| 1.3 CI + deploy | GitHub Actions build + deploy, PR checks (HTML, links, accessibility), Dependabot, require checks in ruleset | Marcus to write |

---

## Story 1.1: Site skeleton

**User story**

As **Marcus (the site owner)**, I want the site's structure, colors, fonts, header, footer and navigation each defined in one place, **so that** a layout or color change is one quick edit and every page stays consistent.

As **a visitor**, I want every page to share the same header, navigation and footer, **so that** I always know where I am and how to get around.

**Acceptance criteria**

- [ ] `bundle exec jekyll serve` builds with no errors or warnings, and the site loads at `http://localhost:4000`.
- [ ] The repo has the structure from the PRD: `_config.yml`, `Gemfile` + `Gemfile.lock`, `_layouts/default.html`, `_includes/header.html`, `_includes/footer.html`, `_data/navigation.yml`, `assets/css/tokens.css`, `assets/css/main.css`, and `index.html` at the repo root.
- [ ] `tokens.css` defines every color (light theme for now), font, font size, spacing step and corner radius as CSS variables. No hex color appears in any other file (check: `grep -rn "#[0-9A-Fa-f]\{6\}" --include=*.css --include=*.html . | grep -v tokens.css` returns nothing).
- [ ] Changing one variable in `tokens.css` (e.g. the accent) changes it everywhere on the site.
- [ ] Nav links are generated from `_data/navigation.yml`. Adding one entry there adds the link to every page, with no HTML edits.
- [ ] The current page's nav link is visibly marked and has `aria-current="page"`.
- [ ] Header and footer match the approved mockup (direction A): wordmark placeholder `mkbhl.` top-left, nav right, footer with copyright and links.
- [ ] Inter is self-hosted from `assets/fonts/`; the browser makes no requests to Google Fonts (check in dev tools → Network).
- [ ] No horizontal scrolling at 375, 768, 1280 and 1920 px wide (check in Safari Responsive Design Mode); the nav wraps or stacks on phones.
- [ ] External links that open a new tab use `target="_blank" rel="noopener noreferrer"`.
- [ ] `.gitignore` also ignores `_site/`, `.jekyll-cache/`, `.sass-cache/`, `vendor/`, `.bundle/`.
- [ ] The empty `src/` placeholder is removed; `CNAME` is unchanged.
- [ ] `README.md` explains how to run the site locally, change a color, and add a nav link.

**Tasks** (each becomes a sub-issue)

1. Create Jekyll skeleton: `Gemfile`, `_config.yml`, `bundle install`, confirm `jekyll serve` works.
2. Write `tokens.css` from the approved palette (neutrals #111110 … #FAFAF9, accent #15803D, spacing and type scale).
3. Build `_layouts/default.html` (head, fonts, CSS links, `{{ content }}`).
4. Build `_includes/header.html` with nav loop over `_data/navigation.yml`.
5. Build `_includes/footer.html`.
6. Self-host Inter (download the font files, `@font-face` in CSS).
7. Placeholder `index.html` using the layout.
8. Responsive check at the four widths; fix any overflow.
9. Update `.gitignore` and `README.md`.
10. Docs: `docs/stories/1.1-site-skeleton/` with a short note and a diagram (image) of how layout, includes, data and CSS connect.

**Out of scope:** dark mode (1.2), CI and deploy (1.3), page content (later stories), logo (later).

**Definition of done:** branch `feature/site-skeleton` → PR that links this story and its tasks → all acceptance criteria checked → self-review → merge. The live site keeps working (note: until 1.3 switches deploy to Actions, GitHub's built-in build will try to build the Jekyll site on merge; check mkbhl.com after merging).
