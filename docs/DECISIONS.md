# Design decisions: mkbhl.com

Every significant choice, written as a question, with the routes considered and why one won. New decisions go at the bottom with the next number. If a decision is reversed, don't delete it: mark it **Superseded by #N** and add the new one.

Status key: **Accepted** (in effect) · **Proposed** (leaning, not final) · **Superseded**.

---

## 1. How should the site be built: plain HTML, a site generator, or a framework/CMS?

**Status:** Accepted · 2026-12-12

**Decision:** Jekyll (static site generator), deployed to GitHub Pages.

**Routes considered**

| Route | What it is | Why not chosen |
|---|---|---|
| **Jekyll** ✅ | Ruby static site generator; you write layouts, includes and Markdown, it outputs plain HTML | **Chosen** |
| Plain HTML/CSS/JS | Hand-write every page | Header, nav and footer would be copied into every page; ~10+ project pages with the same shape means every change is many edits. Fails the "modular, easy to change" goal |
| JavaScript includes | Load header/footer with JS at runtime | Breaks with JS off, flashes on load, and is a workaround rather than a real tool |
| Hugo / Eleventy / Astro | Other static site generators | All viable. Jekyll was picked because GitHub Pages has built-in support and documentation for it, and its Liquid templates are small to learn. Eleventy (JavaScript) and Hugo (Go, very fast) would be equally good choices; Astro leans toward component frameworks, which is more than this site needs |
| React / Next.js | JavaScript app frameworks | Large toolchain (npm dependencies, build config) for a content site; more attack surface via dependencies; slower to learn the basics of the web through |
| WordPress / other CMS | Database-backed site | Logins, plugins and a database are the main way small sites get hacked; needs paid hosting |
| Framer / site builders | Hosted visual builder | No official code export, so the site isn't owned outright |

**Why Jekyll won:** it keeps the output a plain static site (nothing on the server to attack) while letting shared pieces live in one place: one layout, one header, one footer, one template for all project pages, and one data file per section. Project pages become one Markdown file each, which directly serves the goal of adding projects easily.

**Tradeoffs accepted:** a Ruby toolchain to install locally (chruby + Ruby 3.4.1); a small templating language (Liquid) to learn.

**Revisit if:** the site needs heavy interactivity (a JS framework would fit better) or Jekyll's ecosystem stops being maintained.

---

## 2. Where should the site be hosted?

**Status:** Accepted · 2026-11-05

**Decision:** GitHub Pages.

| Route | Why not chosen |
|---|---|
| **GitHub Pages** ✅ | Free, HTTPS included, deploys from the repo Marcus already uses |
| Self-hosting on a home PC | Site goes down whenever the PC sleeps or the network drops; home/campus networks block inbound connections; exposes a home machine to the internet |
| Cloudflare Pages / Netlify | Equally good free static hosts. GitHub Pages won because the code, issues, PRs and hosting stay in one place |
| Framer hosting | Lock-in; see #1 |

**Revisit if:** a Raspberry Pi self-hosting side project is wanted (as a learning project, not the portfolio's home).

---

## 3. Which domain, and from which registrar?

**Status:** Accepted · 2026-11-05

**Decision:** Buy `mkbhl.com` at Cloudflare Registrar, auto-renew on.

| Route | Why not chosen |
|---|---|
| **Cloudflare Registrar** ✅ | At-cost pricing; same price at renewal |
| Porkbun | Also good, similar price; Cloudflare chosen for at-cost renewals and DNS in the same account |
| Namecheap | Cheap first year, noticeably higher renewal |
| Free subdomain (`mkbhl.github.io`, `is-a.dev`) | Borrowed, not owned |
| GitHub Student Pack free `.me` | Free for one year only; renewal price unknown |

**Note:** a domain can't be bought "for life" (registrations max out at 10 years); auto-renew plus a valid card keeps it.

---

## 4. Should Cloudflare proxy the site (orange cloud) or only do DNS?

**Status:** Accepted · 2026-11-05

**Decision:** DNS only (grey cloud) on all records.

**Alternative:** proxied, which adds Cloudflare caching and DDoS protection.

**Why DNS only:** proxying can stop GitHub Pages from issuing the site's HTTPS certificate. GitHub Pages already serves and protects a static site, and there are no forms or logins to attack, so the proxy's extras aren't needed.

**Revisit if:** the site ever needs Cloudflare-only features; test HTTPS carefully if switched.

---

## 5. Should the domain have email (e.g. m@mkbhl.com)?

**Status:** Accepted · 2026-11-09

**Decision:** No email on the domain. DNS says "nobody may send mail as mkbhl.com": SPF `v=spf1 -all`, DMARC `p=reject`, no MX records.

**Alternative:** Cloudflare Email Routing to receive + Gmail "Send mail as" to send.

**Why not now:** not needed yet, and the "send from Gmail" part relies on community guides and loosened SPF/DMARC. The current records block anyone from spoofing the domain.

**Revisit if:** a custom address is wanted; the steps are in the project log.

---

## 6. What visual direction should the site take?

**Status:** Accepted · 2026-12-12

**Decision:** Direction A: clean and minimal (Inter, lots of white space, rounded cards).

| Route | Why not chosen |
|---|---|
| **A · Clean & minimal** ✅ | Closest to the liked Framer reference; ages well; content-first |
| B · Dark technical | Strong "engineer" feel, but narrower in tone |
| C · Ocean editorial | Most personal, but serif editorial style felt less like a CS portfolio |
| D · Bold grid | Attention-grabbing, but louder than wanted |

**Borrowed from others:** D's bio line as the lead sentence.

---

## 7. How much color, and which?

**Status:** Accepted · 2026-12-12 · amended 2026-12-13 (see "Update" below)

**Decision:** Neutrals from the logo palette (#CECECD … #010101) + one green accent (#15803D light, #4ADE80 dark), used only for accents: top strip, active nav, main button, status dots.

| Route | Why not chosen |
|---|---|
| Teal/blue accent | Tried first; Marcus preferred green |
| Green-tinted backgrounds, headers and footers | Tried; "too green" on a phone. Color reads better as an accent |
| Pure black header/footer | Felt heavy; lightened to #232321 |

**Update 2026-12-13: "more color" adopted site-wide.** Green stays the only *brand/action* color (top strip, active nav, main button, logo dot). Added three supporting hues, each with a soft tint: blue #1D4ED8, amber #B45309, violet #6D28D9 (dark-mode versions recorded in the HomeColor mockup for Story 1.2). They color-code project cards, skill chips and photo placeholders, plus a pale green band behind "Currently building".

| Route | Why not chosen |
|---|---|
| Stay neutral + green only | Marcus found it too plain; cards were hard to tell apart at a glance |
| Supporting colors on the home page only | Inconsistent; the projects page would then look like a different site |
| Bright/saturated fills | Cuts against direction A; tints keep it calm and keep text contrast high |

**Why:** color now carries meaning (which tier a project is) instead of decoration, and it all lives in `tokens.css`, so it can be dialed back in one file.
**Follows from this (to confirm):** tier colors = Beginner blue, Intermediate amber, Advanced violet (decision 13).

---

## 8. Light mode, dark mode, or both?

**Status:** Accepted · 2026-12-12

**Decision:** Both. Follow the device setting by default; a header toggle overrides it and is remembered.

| Route | Why not chosen |
|---|---|
| Light only | Simpler, but ignores visitors who use dark mode |
| Toggle only (always start light) | Fights the visitor's own device setting |
| **Device setting + remembered toggle** ✅ | Respects the device, still gives control |

**Tradeoff:** every color is designed twice and contrast-checked twice; needs a small script to avoid a flash of the wrong theme.

---

## 9. Load fonts from Google Fonts or host them in the repo?

**Status:** Accepted · 2026-12-12

**Decision:** Self-host Inter in `assets/fonts/`.

**Alternative:** Google Fonts link (easier).

**Why self-host:** no third-party request on every page view (privacy + one less outside dependency), and it lets a Content-Security-Policy block outside scripts and styles.

---

## 10. How should visitors contact Marcus?

**Status:** Accepted · 2026-11-09

**Decision:** LinkedIn, GitHub, and an email address shown as an image. No contact form. Instagram left out.

| Route | Why not chosen |
|---|---|
| Contact form | Needs a backend or third-party service; spam target; against "static only" |
| Plain `mailto:` text | Scraped by spam bots |
| Instagram link | Personal account; not aimed at recruiters |

---

## 11. Which game goes on the Game page?

**Status:** Accepted · 2026-11-09

**Decision:** An original 2-level platformer in JavaScript + canvas, built last.

| Route | Why not chosen |
|---|---|
| Mico27/SuperMarioBrosMini | Game Boy ROM needing an emulator; Nintendo characters; no license on the repo |
| mukeshkmr776/super-mario | Not a game (a CSS animation); hotlinked Nintendo sprites |
| **Original game** ✅ | No legal risk, and it's a portfolio project itself |

---

## 12. Use a Logo.com logo or create an original one?

**Status:** Proposed · 2026-12-12 (one of the last things to plug in)

**Decision (leaning):** Create an original logo inspired by the plant-frame favorite, so Marcus owns it fully.

**Why not Logo.com as-is:** its license is non-exclusive (others can get the same design parts), the free plan is non-commercial and PNG-only, and the terms forbid making your own vector version, which the planned animations, favicon and hover effect need. The Brand plan adds SVGs but costs about $180/year and is still non-exclusive.

---

## 13. How should project difficulty be shown?

**Status:** Accepted · 2026-12-12

**Decision:** Beginner / Intermediate / Advanced by what the project involved (number of systems, unknowns, own design decisions), with hours shown separately; each tier color-coded.

**Alternative:** rank by hours spent. Rejected because hours also measure setup problems (e.g. IDE crashes), not just difficulty.

**Update 2026-12-13:** tier colors confirmed: Beginner blue, Intermediate amber, Advanced violet (see #20).

---

## 14. Use the full professional workflow on a solo personal site?

**Status:** Accepted · 2026-11-09

**Decision:** Yes: PRD → stories with acceptance criteria → tasks → feature branch → PR → checks → merge, enforced by a ruleset on `main`.

**Alternative:** commit straight to `main` (faster for one person).

**Why:** the point is repetition of real engineering practice; the history also documents the work for recruiters.

---

## 15. Protect `main` with a classic branch rule or a ruleset?

**Status:** Accepted · 2026-12-12

**Decision:** Ruleset "main": restrict deletions, block force pushes, require a PR (0 approvals). Classic rule deleted.

**Why:** GitHub is moving to rulesets; one place for all rules avoids confusion. 0 approvals because a solo owner can't approve their own PR.

---

## 16. How should Ruby be installed on the Mac?

**Status:** Accepted · 2026-12-12

**Decision:** chruby + ruby-install (Ruby 3.4.1), per Jekyll's macOS guide.

| Route | Why not chosen |
|---|---|
| macOS system Ruby (2.6) | Old; Jekyll's docs advise against it; installing gems into it can need `sudo` and touch system files |
| Homebrew `ruby` directly | Works, but harder to switch versions later |
| rbenv / asdf / rvm | All valid version managers; chruby is what Jekyll's docs recommend as the simplest |

---

## 17. Deploy with GitHub's built-in Pages build or a GitHub Actions workflow?

**Status:** Proposed · 2026-12-12 (decided in Story 1.3)

**Decision (leaning):** GitHub Actions workflow.

**Why:** the built-in build uses its own pinned Jekyll version and plugin list (believed to be Jekyll 3.x; to verify), while Actions builds with the exact versions in `Gemfile.lock` (Jekyll 4.4) and runs the PR checks in the same pipeline.

---

## 18. Keep project logs in the repo or outside it?

**Status:** Accepted · 2026-11-05

**Decision:** In `logs/`, ignored by git (never pushed), plus a copy in the CS Projects Claude project.

**Alternative:** commit them. Rejected because the repo is public and logs contain private context (accounts, setup details, personal notes).

**Note:** this decisions file *is* committed: it's useful public documentation and contains nothing private.

---

## 19. How should the code be organized so changes are quick?

**Status:** Accepted · 2026-12-12

**Decision:** Design tokens in one CSS file; header, footer and nav defined once (`_includes/`, `_data/navigation.yml`); one Markdown file per project in a Jekyll collection (`_projects/`); experience in `_data/experience.yml`; reusable pieces in `_includes/components/`.

**Alternative:** styles and content written directly into each page. Rejected: every color or layout tweak would mean editing many files.

---

## 20. Which project attribute gets the color: tier, status, or category?

**Status:** Accepted · 2026-12-13

**Problem:** colors were doing double duty. Amber meant both "Exploring" and Intermediate; green meant both "click here/brand" and "In progress". A visitor couldn't tell which meaning applied.

**Decision:** one meaning per color.
- **Tier owns the card color** (blue / amber / violet), always paired with the text label.
- **Status is neutral gray with a shape + word:** ● In progress, ◐ Exploring, ✓ Shipped.
- **Green is only brand + actions.**

| Route | Why not chosen |
|---|---|
| Status gets the color, tier as a gray meter | Status changes over time; the strongest visual signal should carry the permanent attribute |
| Category (hardware / software / web) gets the color | Marcus: tier is the better way to sort and compare projects |
| Color both tier and status with separate hues | Five+ meaningful hues on one card; too noisy, and hard to tell apart for color-blind visitors |

**Why:** tier is fixed per project and is what Marcus wants visitors to compare. Shape + word keeps status readable without color, which also covers color-vision deficiency (~1 in 12 men).


---

## 21. Which Inter font files should the site self-host?

**Status:** Accepted · 2026-12-13 (Marcus: smaller, one file for all weights)

**Decision:** one variable font file, `InterVariable.woff2` from the official Inter v4.1 release (352 KB), covering every weight 100–900. No italic file until the site actually uses italics. The OFL license file ships next to it.

| Route | Why not chosen |
|---|---|
| Google Fonts link | Sends every visitor's IP to Google; PRD requires self-hosting |
| Five static files (400/500/600/700/800, ~112 KB each ≈ 560 KB) | More files and requests, bigger in total, and each new weight means another download |
| Subset the variable font (Latin only) | Smaller, but needs extra tooling; worth revisiting in a performance pass |
| Include the italic variable file (388 KB) | No italics in the design yet; the browser can fake italics if one slips in |

**Why:** one request, every weight the design uses (400–800), and any weight tweak later is a CSS-only change.

---

## 22. Which tools check each pull request?

**Status:** Accepted · 2026-12-14

**Decision:** html-proofer 5.2 (Ruby) for internal/external links, image alt text and https; html-validate 11 with its `standard` preset (npm) for HTML validity; pa11y-ci (npm) for accessibility (#30). All run in one `site-checks` job in `.github/workflows/checks.yml`.

| Route | Why not chosen |
|---|---|
| html-proofer alone | It no longer validates HTML; it only covers links, images and scripts |
| W3C Nu checker (`vnu-jar`) for validity | The official W3C checker, but needs Java in CI and on the Mac; html-validate runs with `npx`, offline |
| html-validate `recommended` preset | Also enforces style (e.g. trailing whitespace from Liquid output: 16 errors on a valid page); `standard` checks spec validity only and still caught the `<p><Placeholder` bug in a test |
| Separate jobs per tool | Clearer status names, but needs the built site passed between jobs (two more actions to pin); one job keeps one required check |

**Also decided:** LinkedIn's status 999 (bot block) is ignored; every other external link is checked. Future nav pages exist as "Coming soon" stubs so links stay honest and the live site has no 404s.

---

## 23. Which Ruby version should the site build with?

**Status:** Accepted · 2026-12-14 (supersedes the 3.4.1 pin from #16)

**Decision:** Ruby **3.4.13**, pinned in `.ruby-version`, used both by CI and on the Mac (via chruby).

**Why it changed:** the first real CI run failed: GitHub's `ubuntu-latest` image (Ubuntu 26.04) only provides the newest patch of each Ruby series, so 3.4.1 was unavailable. 3.4.13 is also ~a year of bug and security fixes newer.

| Route | Why not chosen |
|---|---|
| Stay on 3.4.1 | Not available on GitHub's current runner image; CI can't run |
| `.ruby-version` = `3.4` (always newest 3.4.x) | CI and Mac could silently drift apart on patch versions |
| Ruby 4.0.10 (newest stable, checked 2026-12-14) | A major version; Ruby 3.4 already broke Jekyll once (`bigdecimal`), and Jekyll 4.4.1 on Ruby 4.0 is unverified. Too big a change to bundle into a CI fix |

**Revisit:** upgrade to Ruby 4.0 as its own chore PR: change `.ruby-version` on a branch, let the PR checks prove it works. Also bump the patch version when the runner image moves past 3.4.13.

---

## 24. Where does the light/dark control go, and what does it look like?

**Status:** Accepted · 2026-12-14 (changes Story 1.2, which had a header button)

**Decision:** a **slider switch in the footer** (sun · switch · moon), drawn in the **opposite of the active theme**: dark track + white knob in light mode, light track + dark knob in dark mode. No green. Built as `<button role="switch" aria-checked>` named "Dark mode".

| Route | Why not chosen |
|---|---|
| Icon button in the header (original plan) | Takes header space next to the nav, which is already tight on phones; the switch is a rarely used override because the site follows the device setting by default |
| Green "on" color | Green is reserved for brand + actions (DECISIONS #20); a contrasting neutral reads as "the other theme" |
| Three-way control (device / light / dark) | More honest, but more UI for a portfolio; the two-way switch shows the current theme and saving a choice overrides the device |

**Tradeoff accepted:** a footer control is less discoverable, and once a visitor flips it there is no way back to "follow device" short of clearing site data. Revisit if feedback says people can't find it.
**Mockup:** design canvas → "Feedback round 2" → Footer theme switch.

---

## 25. How are the two themes' colors written?

**Status:** Accepted · 2026-12-14 · amended by #26 (no longer follows the device; `light-dark()` itself stays)

**Decision:** each color role is defined **once** as `light-dark(<light>, <dark>)` in `tokens.css`. `color-scheme: light dark` on `<html>` makes the browser follow the device; `data-theme="light"|"dark"` on `<html>` (set by the footer switch) pins it.

| Route | Why not chosen |
|---|---|
| A separate dark block (`[data-theme="dark"] { … }`) plus a copy inside `@media (prefers-color-scheme: dark)` | The usual pattern, but every dark color is written twice (once for the device setting, once for the switch); easy to update one and forget the other |
| Only `[data-theme]`, set by JavaScript | Breaks the "works with JavaScript off" criterion |

**Why:** light and dark values sit side by side on one line, which is exactly Story 1.2's goal, and the device setting works with no JavaScript. `color-scheme` also makes scrollbars and form controls match the theme. `light-dark()` is supported in current Chrome, Safari and Firefox (since 2024).
**Verified 2026-12-14:** headless Chromium, built site: device light/dark × no attribute / `light` / `dark` → all six combinations picked the right colors.

---

## 26. Should the site follow the visitor's device light/dark setting?

**Status:** Accepted · 2026-12-20 (amends #25 and Story 1.2 task #18)

**Decision:** **No.** The site opens **light** for everyone. It is dark **only** when the visitor turns the footer switch on, and that choice is remembered. `color-scheme: light` by default; `data-theme="dark"` (set by the switch, or by the head script from a saved choice) flips it.

| Route | Why not chosen |
|---|---|
| Follow the device (`prefers-color-scheme`), switch overrides (previous plan) | Marcus wants light to be the site's identity; dark is an opt-in |
| Dark by default | Same reason, reversed |

**Tradeoff accepted:** visitors whose device is in dark mode first see the light site (bright at night) until they find the footer switch.
**Side benefit:** the switch is now a true two-state control (light/dark), which removes the "no way back to follow-device" limitation noted in #24.
**Still true from #25:** every color is written once as `light-dark(light, dark)`; only what picks the side changed.
**Verified 2026-12-20 (headless Chromium):** device light and dark both open light; switch → dark, remembered across reload; switch again → light, remembered; storage blocked → switch works for the page, no errors; JavaScript off → light, switch hidden.


---

## 27. CodeQL: GitHub's default setup or our own workflow?

**Status:** Accepted · 2026-12-20

**Decision:** **advanced setup**: `.github/workflows/codeql.yml` lists the languages explicitly (`javascript-typescript`, `ruby`, `actions`), runs on PRs, pushes to `main`, and weekly; actions pinned to commit SHAs like the other workflows.

**Why:** default setup only analyzed Ruby and Actions, even after `theme.js` was merged to `main` and after disabling/re-enabling it. GitHub's language stats for the repo (checked via the API) still listed only CSS, HTML and Ruby, so default setup had no JavaScript to detect. Linguist's vendor/documentation rules do not exclude `assets/js/theme.js`, so this looks like a lag in GitHub's language detection (unverified). Our own workflow doesn't depend on that detection.

| Route | Why not chosen |
|---|---|
| Keep default setup and wait | Unknown how long detection takes; `theme.js` stays unscanned meanwhile |
| Default setup only | Can't add a language from the UI |

**Cost:** one more workflow to keep updated (Dependabot already bumps its actions weekly). Default setup must be **turned off**, or GitHub rejects the workflow's uploads.
