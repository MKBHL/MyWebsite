# Story 1.3: CI checks and deploy, build notes

Story and acceptance criteria: [`../story-1.3-ci-deploy.md`](../story-1.3-ci-deploy.md) · Story issue #16 · Tasks #26–#35

## #26 Research: deploying Pages with a custom Actions workflow (checked 2026-12-14)

Sources: GitHub Docs, "Using custom workflows with GitHub Pages"; GitHub's official Jekyll starter workflow (`actions/starter-workflows`, `pages/jekyll.yml`); each action's release tags, read directly from its repository.

| Action | Job | Docs example | Latest release | Pinned commit |
|---|---|---|---|---|
| `actions/checkout` | Get the repo onto the runner | v6 | v7.0.1 | `3d3c42e5aac5ba805825da76410c181273ba90b1` |
| `ruby/setup-ruby` | Ruby + `bundle install` + gem cache | pinned SHA | v1.349.0 | `d04e0ade5751d863a3a446549819cebffb0a6973` |
| `actions/configure-pages` | Read Pages settings (base URL) | v5 | v6.0.0 | `45bfe0192ca1faeb007ade9deae92b16b8254a0d` |
| `actions/upload-pages-artifact` | Package `_site/` | v4 | v5.0.0 | `fc324d3547104276b827a68afc52ff2a11cc49c9` |
| `actions/deploy-pages` | Publish to Pages | v4 | v5.0.1 | `368f82528645a54fb793d4d04e342629a3f51346` |

Findings:
- The docs' examples lag the latest releases; we use the latest, pinned to full commit SHAs (a tag can be moved, a commit can't). Dependabot (#34) proposes updates.
- The deploy job needs `pages: write` + `id-token: write`; everything else stays `contents: read`.
- The starter workflow uses Ruby 3.1; `.ruby-version` (3.4.1) makes CI match local. `setup-ruby` installs the Bundler version from `BUNDLED WITH` in `Gemfile.lock` (4.1.2).
- Once Pages' source is "GitHub Actions", only the workflow deploys; the custom domain lives in repo settings (the `CNAME` file no longer controls it). Switch the source right before merging this story's PR, then verify HTTPS on both hostnames.

## How it fits together

![PR checks and deploy pipeline](pipeline.svg)

- **Every PR into `main`** runs `checks.yml`: one `site-checks` job builds the site, then html-proofer (internal + external links, image alt text, https; LinkedIn's bot-block status 999 ignored), html-validate (`standard` preset: valid HTML), pa11y-ci (WCAG 2 AA via axe + HTML_CodeSniffer, against the built site served on port 4000). Any failing step fails the PR.
- **The `main` ruleset** requires `site-checks` to pass before a merge (#33).
- **Every push to `main`** runs `deploy.yml`: a read-only build job (Ruby from `.ruby-version`, gems from `Gemfile.lock`, `JEKYLL_ENV=production`) uploads `_site/`; a separate deploy job, the only one with `pages: write` + `id-token: write`, publishes it.
- **Dependabot** opens weekly grouped PRs for gems, npm tools and the SHA-pinned actions; they go through the same checks.

## Tools chosen (DECISIONS #22)

| Check | Tool | Version | Verified how |
|---|---|---|---|
| Links, alt text, https | html-proofer (Ruby, `test` group) | 5.2.3 | Release tags + gemspec in its repo (Ruby ≥3.1, <5) |
| HTML validity | html-validate, `standard` preset | 11.29.0 | Tested on the built site: passes; planted `<p><Placeholder` → parser error |
| Accessibility | pa11y-ci, WCAG2AA, axe + htmlcs | 5.0.0 | Tested on the built site: 5/5 pass; planted missing alt + empty link → 4 errors |

Placeholder nav pages (`/experience/`, `/projects/`, `/off-the-keyboard/`, `/game/`) are "Coming soon" stubs so the link check stays honest and the live site has no 404s. Each new page must also be added to `.pa11yci.json`.

## Problems hit

| Problem | Cause | Fix |
|---|---|---|
| html-proofer alone wouldn't satisfy "HTML validity" | It dropped HTML validation in an earlier major version | Added html-validate |
| html-validate `recommended` flagged 16 errors on a valid page | That preset also enforces style (trailing whitespace from Liquid output) | Use the `standard` preset |
| Nav links to pages that don't exist yet would fail every PR (and 404 live) | Pages come in later stories | Stub pages (option A) |
| Chrome needs `--no-sandbox` on GitHub's Ubuntu runners | OS restriction on Chrome's sandbox | Set in `.pa11yci.json`; only our own local pages are loaded |
| rubygems.org unreachable from Claude's workspace | Network allowlist | Read versions from the gem's GitHub repo instead |
