# MyWebsite

Personal portfolio site of Marcus Hauen-Limkilde, a Computer Science student at Cal Poly San Luis Obispo working on embedded systems, wearables, and software projects.

Live at **https://mkbhl.com** (also `www.mkbhl.com`).

> Status: in progress. Story 1.1 (site skeleton) is being built: layout, header, footer, design tokens and self-hosted font. Pages and content come in later stories, tracked in this repo's **Issues**.

## What it is

A static website built with **[Jekyll](https://jekyllrb.com/)** 4.4: plain HTML templates, CSS and (later) a little JavaScript, assembled into a finished site at build time. No framework, no database, no backend. Built by hand on purpose, to learn how the web works and to own every file.

Why Jekyll over plain HTML: the header, footer and nav are written once and reused on every page. See `docs/DECISIONS.md` for this and every other design choice, with the alternatives considered.

## Site map (blueprint)

| Page | Contents |
|---|---|
| **About** (home) | Intro, current projects, links to GitHub and LinkedIn |
| **Experience** | Education (schooling, certificates) and jobs |
| **Projects** | All projects, color-coded by tier (Beginner / Intermediate / Advanced). Each links to its own detail page |
| **Project detail pages** | What it is, how it was built, what was hard, what I learned, photos |
| **Off the keyboard** | Life outside code: ocean, the mat, Maui, travel, outdoors |
| **Game** | A small original browser game |

## Project structure

```
.
├── _config.yml          # site settings (title, URL, defaults); restart the server after editing
├── _data/
│   ├── navigation.yml   # header nav links
│   └── footer_links.yml # footer links
├── _includes/
│   ├── header.html      # shared header (loops over navigation.yml)
│   ├── footer.html      # shared footer (loops over footer_links.yml)
│   └── components/      # reusable pieces, e.g. theme-switch.html
├── _layouts/
│   └── default.html     # the frame every page is placed into
├── assets/
│   ├── css/
│   │   ├── tokens.css   # ALL colors, fonts, sizes, spacing (design tokens)
│   │   └── main.css     # styles; uses tokens only, never raw values
│   ├── fonts/           # self-hosted Inter (variable) + its OFL license
│   └── js/theme.js      # footer light/dark switch
├── .github/
│   ├── workflows/       # checks.yml (every PR), deploy.yml (every push to main)
│   └── dependabot.yml   # weekly dependency update PRs
├── docs/                # PRD, design decisions, user stories (not published)
├── index.html           # home page
├── Gemfile / Gemfile.lock  # Ruby dependencies (like requirements.txt + a lockfile)
├── package.json / package-lock.json  # Node tools used only by the checks
├── .htmlvalidate.json / .pa11yci.json  # check settings (.pa11yci.json lists the pages to test)
├── .ruby-version        # Ruby version for CI and local
├── CNAME                # tells GitHub Pages the custom domain (do not delete)
└── README.md
```

Generated, never edit, never committed: `_site/` (the built site) and `.jekyll-cache/`.

## Run it locally

Needs Ruby 3.4 (installed via `ruby-install` + `chruby`) and Bundler.

```bash
bundle install              # first time, or after the Gemfile changes
bundle exec jekyll serve
```

Then open **http://127.0.0.1:4000**. Leave the terminal running; `Ctrl-C` stops the server. Edits to pages, CSS and `_data/` reload on refresh; edits to `_config.yml` need a server restart.

## Common changes

**Change a color (or font, size, spacing):** edit the value in `assets/css/tokens.css`. Every page picks it up. Example, the accent green:
```css
--green-700: #15803D;
```
Components use *role* names (`--color-accent`, `--tier-advanced`, …), so to change what a role uses, point it at a different palette entry in the "Roles" block. Never put a hex color in any other file. Check with:
```bash
grep -rn "#[0-9A-Fa-f]\{6\}" --include=*.css --include=*.html . | grep -v -e tokens.css -e _site
```
(no output = good)

**Add a nav link:** add two lines to `_data/navigation.yml`. No HTML edits:
```yaml
- title: New page
  url: /new-page/
```
The order in the file is the order on the site. Footer links work the same way in `_data/footer_links.yml` (add `external: true` for links to other sites; they open in a new tab safely).

**Light/dark theme:** the site is light by default; dark only when a visitor turns on the footer switch (remembered per browser). Every color in `tokens.css` is written once as `light-dark(<light>, <dark>)`, so a new color needs both values on one line. How it works: `docs/stories/1.2-theme/notes.md`.

## Troubleshooting

| Symptom | Cause / fix |
|---|---|
| `cannot load such file -- bigdecimal` | Ruby 3.4 no longer bundles it. `bundle add bigdecimal` (already in the Gemfile) |
| Browser can't connect; terminal shows `bad Request-Line '\x16\x03\x01…'` | Browser is using https. Open **http://127.0.0.1:4000** explicitly |
| "Index of /" page | No `index.html` was built: check it exists and `_config.yml` is valid |
| A CSS edit "disappears" | You edited the copy in `_site/`. Edit `assets/css/` instead |
| `_config.yml` change does nothing | Restart the server; also check spelling (Jekyll ignores unknown keys silently) |
| `npm run a11y`: `ERR_CONNECTION_REFUSED` on every page | The site isn't running. Start `bundle exec jekyll serve` in another tab, or `bundle exec jekyll serve --detach` (stop it later with `pkill -f "jekyll serve"`) |
| Theme switch not visible | It's hidden until `assets/js/theme.js` runs: check the browser console for errors, and that JavaScript is on |

## Workflow

Every change follows the same loop, even though this is a small project:

1. **User story** written as an Issue, with acceptance criteria
2. **Tasks** broken out as sub-issues
3. **Feature branch** off `main` (never commit straight to `main`; a ruleset enforces this)
4. Code, then check it locally
5. **Pull request** that links its story and tasks
6. Self-review, then merge

Branch names: `feature/<short-name>`, `fix/<short-name>`, `docs/<short-name>`.

## Checks on every pull request

`.github/workflows/checks.yml` builds the site and runs three checks. Any failure blocks the merge (the `main` ruleset requires them).

| Check | Tool | What fails it |
|---|---|---|
| Links, images, https | html-proofer | Broken internal or external link, image without `alt`, `http://` link |
| HTML validity | html-validate (`standard`) | Unclosed or mis-nested tags, invalid attributes |
| Accessibility | pa11y-ci (WCAG 2 AA) | Missing text alternatives, empty links, low contrast, missing labels, … |

**Run the same checks locally** (first time: `bundle install` and `npm install`):
```bash
bundle exec jekyll build
bundle exec htmlproofer ./_site --ignore-status-codes 999   # 999 = LinkedIn blocking bots
npm run validate                                            # prints nothing when valid
# accessibility needs the site running: in a second tab run `bundle exec jekyll serve`, then:
npm run a11y
```
**Adding a page?** Also add its URL to `.pa11yci.json`, or it won't be accessibility-tested.

Dependabot (`.github/dependabot.yml`) opens weekly PRs for gem, npm and action updates; they run the same checks.

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site with the exact gem versions in `Gemfile.lock` and publishes it to GitHub Pages. To redeploy without a change: Actions tab → "Deploy to GitHub Pages" → Run workflow. Diagram and details: `docs/stories/1.3-ci-deploy/notes.md`.

## Hosting

| Piece | Service |
|---|---|
| Domain `mkbhl.com` | Cloudflare Registrar |
| DNS | Cloudflare (records set to "DNS only") |
| Hosting + HTTPS | GitHub Pages |

The domain is verified on GitHub so no other account can publish to it. The domain does not send or receive email.

## Security notes

- Static site: no server code, database, logins, or forms, so very little attack surface.
- Fonts are self-hosted, so visitors' browsers make no requests to Google or other third parties.
- External links use `rel="noopener noreferrer"`.
- This repo is public. Never commit passwords, API keys, tokens, or personal documents (for example a resume with a phone number or address). Git history is public too.
- Strip location data (EXIF) from photos before committing them.
- Third-party code, fonts, assets, or games are only added if their license allows it, and are credited (Inter: SIL Open Font License, see `assets/fonts/Inter-LICENSE.txt`).

## License

No license yet: all rights reserved. Photos and written content are mine; please ask before reusing them. Inter is © The Inter Project Authors, under the SIL OFL 1.1.
