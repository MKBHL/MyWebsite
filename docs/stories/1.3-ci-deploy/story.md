## Story 1.3: CI checks and deploy

**User story**

As **Marcus (the site owner)**, I want every pull request automatically checked for broken HTML, dead links and accessibility problems, and every merge to `main` deployed automatically, **so that** mistakes are caught before they go live and I never deploy by hand.

As **a visitor**, I want the site to have no broken links or missing image descriptions, **so that** everything works, including with a screen reader.

**Acceptance criteria**

- [ ] A workflow (`.github/workflows/deploy.yml`) builds the site with the versions in `Gemfile.lock` and deploys it to GitHub Pages on every push to `main`.
- [ ] Pages' source is switched to **GitHub Actions**; after the switch mkbhl.com and www.mkbhl.com still load over HTTPS with the custom domain.
- [ ] A workflow (`.github/workflows/checks.yml`) runs on every pull request and: builds the site; checks HTML validity, internal and external links, and image alt text; runs an accessibility check on the built pages. Any failure fails the PR.
- [ ] Proven to work: a test PR with a deliberately broken link fails the checks (then the test is reverted).
- [ ] Third-party actions are pinned to exact versions (ideally commit SHAs), and workflows use `permissions: contents: read` by default; only the deploy job gets the extra Pages permissions.
- [ ] The `main` ruleset has **Require status checks to pass** turned on, listing the check jobs.
- [ ] `.github/dependabot.yml` checks Bundler gems and GitHub Actions for updates weekly.
- [ ] CodeQL default setup is turned on once the repo contains JavaScript (after Story 1.2).
- [ ] `README.md` explains what the checks do and how to run the same checks locally.

**Tasks**

1. Read GitHub's current docs on deploying Pages with a custom Actions workflow; confirm the official action names and versions (don't trust memory).
2. Write `deploy.yml` (build with Ruby + Bundler, upload the site, deploy to Pages).
3. Switch Pages source to GitHub Actions; confirm the custom domain and HTTPS still work.
4. Write `checks.yml` with the build step and the HTML/link/alt-text checker (candidate: html-proofer, to verify).
5. Add the accessibility check (candidate: pa11y-ci, to verify).
6. Pin action versions and set least-privilege `permissions`.
7. Test with a deliberately broken PR, then revert.
8. Turn on "Require status checks to pass" in the `main` ruleset.
9. Add `.github/dependabot.yml`.
10. Docs: `docs/stories/1.3-ci-deploy/` note with a diagram of PR → checks → merge → deploy; update README.

**Out of scope:** analytics, performance budgets, visual regression tests.

**Definition of done:** branch `feature/ci-deploy` → PR linking this story and its tasks → checks pass on the PR itself → self-review → merge → live site confirmed working.
