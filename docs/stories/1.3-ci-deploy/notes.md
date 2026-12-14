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
