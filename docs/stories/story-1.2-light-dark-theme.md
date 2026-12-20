## Story 1.2: Light/dark theme

> **Changed 2026-12-20:** the site is **light by default** and turns dark **only** when the visitor flips the footer switch; the device setting is no longer followed (DECISIONS #26).
>
> **Changed 2026-12-14:** the header toggle button became a **slider switch in the footer** (DECISIONS #24), and CodeQL moved here from Story 1.3 because this story adds the site's first JavaScript.

**User story**

As **Marcus (the site owner)**, I want both themes' colors defined once, side by side, in `tokens.css`, **so that** adding or changing a color updates light and dark mode together and no page needs its own theme code.

As **a visitor**, I want the site to open in light mode and to have a light/dark switch in the footer on every page, **so that** I can switch to dark if I prefer and my choice sticks as I move around the site.

**Acceptance criteria**

- [ ] On a first visit the site is light, whatever the device is set to. It is dark only after the visitor turns the switch on.
- [ ] A light/dark switch (sun · switch · moon) is in the footer on every page, coming from the footer include (no per-page code).
- [ ] Flipping the switch changes the theme immediately, and the choice is remembered (localStorage) across pages, reloads and later visits.
- [ ] No flash of the wrong theme when a page loads or reloads (a small inline script in `<head>` sets the theme before the page paints).
- [ ] Dark values live in `tokens.css` next to the light ones (e.g. under `[data-theme="dark"]`); no other CSS file contains theme-specific colors.
- [ ] All text passes 4.5:1 contrast in both themes (check with browser dev tools).
- [ ] The switch is a real `<button role="switch">` with `aria-checked` (on = dark) and a fixed accessible name "Dark mode"; reachable with Tab, visible focus ring, tap area at least 44×44 px. It is drawn in the opposite of the active theme (dark track + white knob in light mode, light track + dark knob in dark mode), matching the approved mockup.
- [ ] If localStorage is blocked (some private-browsing modes), the site still works (light by default, the switch still flips the current page); no errors in the console.
- [ ] With JavaScript turned off, the site is light and the switch is hidden (no control that does nothing).
- [ ] The theme transition animation is turned off when the visitor has "reduce motion" on.
- [ ] Icons are inline SVG (no icon library or external requests).
- [ ] CodeQL default setup is turned on for the repo (carried over from Story 1.3), and its first scan has no open alerts for `theme.js`.

**Tasks**

1. Add dark-theme values to `tokens.css` from the approved dark palette.
2. ~~Add `prefers-color-scheme` defaults~~ Replaced 2026-12-20: light is the default for everyone (DECISIONS #26).
3. Write the inline "no flash" script in `_layouts/default.html` `<head>`.
4. Build the switch as `_includes/components/theme-switch.html` and place it in the footer.
5. Write `assets/js/theme.js`: switch theme, save choice, update `aria-checked` (with try/catch around localStorage).
6. Add focus styles and the reduced-motion rule.
7. Contrast check of every text color in both themes; fix any that fail.
8. Test matrix: device light/dark (must not matter) × switch × reload × new page × private window × JavaScript off.
9. Turn on CodeQL default setup (Settings → Code security) and check its first scan.
10. Docs: `docs/stories/1.2-theme/` note on how the theme is chosen (light default → switch → saved choice) with a small flow diagram.

**Out of scope:** more color variants (pending feedback), animated logo, any page content.

**Definition of done:** branch `feature/theme-toggle` → PR linking this story and its tasks → criteria checked → PR checks pass → self-review → merge.

---

### #23 Contrast check results (2026-12-20)

Computed from `tokens.css` (WCAG formula), every text/background pair, both themes. Minimum for normal text: 4.5:1.

| Pair | Light | Dark | |
|---|---|---|---|
| Body text on page | 18.09 | 16.47 | ✅ |
| Muted text on page | 5.35 | 7.69 | ✅ |
| Links / accent on page | 4.80 | 11.70 | ✅ |
| Wordmark on header | 18.89 | 14.63 | ✅ |
| Nav links on header | 5.58 | 6.84 | ✅ |
| Active nav / logo dot on header | 5.02 | 10.39 | ✅ |
| Footer text + links on footer | 12.72 | 10.83 | ✅ |
| *Planned:* text / muted / status on cards | 18.89 / 5.58 / 5.58 | 15.27 / 7.13 / 7.13 | ✅ |
| *Planned:* muted text on chips | 4.85 | 6.57 | ✅ |
| *Planned:* button text on accent | 5.02 | 8.55 | ✅ |
| *Planned:* text on "Currently building" band | 17.77 | 14.44 | ✅ |
| *Planned:* tier color on its tint (Beginner / Intermediate / Advanced) | 5.89 / 4.61 / 6.25 | 7.87 / 9.54 / 8.94 | ✅ |
| *Planned:* tier color as text on cards | 6.70 / 5.02 / 7.10 | 9.19 / 11.32 / 10.23 | ✅ |

0 failures. Tightest: Intermediate chip in light mode (4.61) and links on the light page (4.80); don't darken those backgrounds.

**Kept honest by CI:** `.pa11yci.json` now tests every page twice: as loaded (light) and after clicking the footer switch (dark). Proven: a deliberately too-dark muted color made the dark run fail with 8 contrast errors while the light run passed.
