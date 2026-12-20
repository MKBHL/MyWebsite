# Story 1.2: Light/dark theme, build notes

Story and acceptance criteria: [`../story-1.2-light-dark-theme.md`](../story-1.2-light-dark-theme.md) · Story issue #15 · Tasks #17–#25, #39

## How the theme is chosen

![How the light/dark theme is chosen](theme-flow.svg)

- **Light by default, for everyone.** The device's light/dark setting is ignored on purpose (DECISIONS #26).
- **Dark only by choice:** the footer switch adds `data-theme="dark"` to `<html>` and saves `"dark"` in `localStorage`. Switching back removes the attribute and saves `"light"`.
- **No flash:** a tiny inline script in `<head>` applies a saved `"dark"` before the page is drawn, so returning dark-mode visitors never see a white flash.
- **One color definition:** every color role in `tokens.css` is `light-dark(<light>, <dark>)`; `color-scheme` (light by default, dark under `data-theme="dark"`) decides which side the browser uses (DECISIONS #25).
- **The switch** (`_includes/components/theme-switch.html`) is a real `<button role="switch" aria-checked>` named "Dark mode", drawn in the opposite of the active theme (DECISIONS #24). It starts `hidden`; `assets/js/theme.js` shows it, so visitors without JavaScript never get a dead control.

## Files

| File | Role |
|---|---|
| `assets/css/tokens.css` | Dark paint + every role as `light-dark()`; `color-scheme` rules; switch colors |
| `_layouts/default.html` | Inline no-flash script in `<head>`; loads `theme.js` with `defer` |
| `_includes/components/theme-switch.html` | Switch markup (inline SVG sun/moon) |
| `_includes/footer.html` | Places the switch next to the footer links |
| `assets/js/theme.js` | Show the switch, match it to the theme, flip + save on click, survive blocked storage |
| `assets/css/main.css` | Switch styles, focus ring, reduced-motion rule, shorter footer |
| `.pa11yci.json` | Every page tested twice: light, and dark (after clicking the switch) |

## Verification

- **Automated (headless Chromium):** device light/dark × first visit / switch / reload / switch back / reload; storage blocked; JavaScript off; Tab reaches the switch and Space flips it; reduced motion → transitions ~0 s. All pass.
- **#23 contrast:** every text/background pair, both themes, computed from tokens: 0 below 4.5:1 (table in the story doc). CI now runs pa11y on both themes; proven to catch a dark-only contrast bug.
- **#24 manual (Marcus, Safari, 2026-12-20):** opens light with the Mac in Dark mode; dark remembered across pages and restarts; private window opens light; at phone width the name sits on its own row and links + switch share the row below.
- **#39 CodeQL:** default setup; first scan of `theme.js` runs on this story's PR.

## Problems hit

| Problem | Cause | Fix |
|---|---|---|
| Couldn't see the switch from the console | It's `hidden` until `theme.js` exists (by design); console command likely in the wrong tab or stale page | Verified in the built-in browser; resolved by #21 |
| Light-by-default attempt: switch stuck on, dark device still dark | `currentTheme()` hard-coded "light"; CSS still had `color-scheme: light dark` | Default moved into CSS (`color-scheme: light`), JS only handles the switch (DECISIONS #26) |
| `npm run a11y`: `ERR_CONNECTION_REFUSED` ×10 | Jekyll server wasn't running | Run `bundle exec jekyll serve` (or `--detach`) first |
