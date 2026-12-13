# Story 1.1: Site skeleton, build notes

Story and acceptance criteria: [`../story-1.1-site-skeleton.md`](../story-1.1-site-skeleton.md) · Story issue #4 · Tasks #5–#14

## What was built

The shared frame every page sits in: Jekyll config, design tokens, one layout, a header and footer driven by data files, and a self-hosted font. The only page is a placeholder home page; real pages come in later stories.

## How it connects

![How layout, includes, data and CSS connect](how-it-connects.svg)

- A page (e.g. `index.html`) holds only its own content. `_config.yml` `defaults` gives every page the `default` layout, so pages don't repeat it.
- `_layouts/default.html` is the frame: `<head>` (font preload, `tokens.css`, then `main.css`), the header include, `{{ content }}`, the footer include.
- The header and footer loop over `_data/navigation.yml` and `_data/footer_links.yml`. Adding a link = adding two lines of YAML.
- `tokens.css` holds every raw value (palette → roles). `main.css` only uses `var(--…)`. Changing a color is a one-line edit.
- `jekyll build/serve` writes the finished site into `_site/`, which is what the browser sees. `_site/` is generated and never edited or committed.

## Decisions made during this story

See [`../../DECISIONS.md`](../../DECISIONS.md): #7 (amended: "more color" site-wide), #13 (tier colors confirmed), #20 (tier owns card color, status is neutral shape + word), #21 (one self-hosted variable Inter file).

## Problems hit (and fixes)

Full detail in the README's Troubleshooting table. In short:

| Problem | Cause | Fix |
|---|---|---|
| `bundle install` couldn't find a Gemfile | File saved as `requirements.txt` | Renamed to `Gemfile` |
| `jekyll serve` crashed: `bigdecimal` | Ruby 3.4 no longer bundles it; Liquid needs it | `bundle add bigdecimal` |
| Browser couldn't connect, `bad Request-Line \x16\x03\x01` | Browser upgraded to https; dev server is http only | Open `http://127.0.0.1:4000` |
| "Index of /" listing | `index.html` deleted, layout in a nested folder, `default:` instead of `defaults:` | Restore file, move layout, fix YAML key |
| Footer CSS vanished | Edited the generated copy in `_site/` | Edit `assets/css/main.css` |
| zsh `command not found: #`, odd `git status`, `no matches found: --include=*.css` | zsh treats `#` and `*` specially in an interactive shell | `setopt interactivecomments`; quote globs |
| Stuck in `git diff` | Output opened in the `less` pager | Press `q` |

## Verification

- Responsive check (#12): built site rendered at 375 / 768 / 1280 / 1920 px in headless Chromium. No horizontal overflow; nav wraps to two rows at 375; footer pinned to the bottom; Inter loads on a machine without Inter installed. Safari not separately verified.
- No hex colors outside `tokens.css` (grep check in the README).
- Network tab: `InterVariable.woff2` served from the site; no Google Fonts requests.
- External links carry `rel="noopener noreferrer"`; current nav link has `aria-current="page"`.

## Left for later stories

Dark theme and toggle (1.2) · CI, Actions deploy, PR checks (1.3) · page content · logo · hamburger-menu question for the next feedback round.
