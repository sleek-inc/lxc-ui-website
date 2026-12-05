# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

The marketing and documentation website for [LXC UI](https://github.com/sleek-inc/lxc-ui), a multi-tenant web console for LXC containers built on Incus. Astro 7 with TypeScript (`astro/tsconfigs/strict`), Node 22.23.4+. It is currently a bare scaffold: one route, `src/pages/index.astro`, and no layouts, components or styles yet.

## Commands

```sh
npm install
npm run dev       # dev server at localhost:4321
npm run build     # static build into dist/
npm run preview   # serve the built dist/
node scripts/render-assets.mjs   # re-render the share image, favicon.ico and app icons into public/
```

`scripts/render-assets.mjs` drives Chromium through Playwright, which is not a dependency (cloud sessions have it preinstalled). Run it after changing `public/favicon.svg` or the landing page's headline, lead or first three facts, and commit the images.

There are no tests, linter or formatter configured. `npm run astro check` would type-check, but `@astrojs/check` is not a dependency yet.

## Commits

Always use [Conventional Commits](https://www.conventionalcommits.org/): `<type>(<optional scope>): <description>`, e.g. `feat(landing): add install section`, `fix: correct pinned release tag`, `docs: mirror verify checks from README`, `chore: enable design detector hook`. Common types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`. Mark breaking changes with `!` after the type or a `BREAKING CHANGE:` footer.

## The product lives next door

The product repo is checked out at `../lxc-ui`. Treat it as the source of truth for everything this site says:

- `../lxc-ui/README.md` and the `docs/*.md` files it links to hold every product fact: architecture, requirements, the install command, install phases, the Claude Code kit commands, LAN networking, the 19 verify checks, and the current limits. Docs on this site mirror those files; they must not claim more than they do.
- The install command always fetches the installer from the latest GitHub release (`releases/latest/download/install.sh`, Tista's decision of 2026-12-02), so a new product release needs no change for install to work. The docs pages mirror the README and `docs/` at `DOCS_RELEASE` in `src/release.ts` (currently `v0.2.1`); each page's source file is in `src/components/docs/pages.ts`. Move it when the docs are re-mirrored from a newer release.
- The console's design system is binding for this site: `../lxc-ui/internal/web/static/bundle.css`, with `tokens.css` generated from `tokens.json` (the copy at `../lxc-ui/internal/web/testdata/tokens.json`). The user allows reworking it for the website, but the console and site should remain one brand.
- Real console screenshots can be taken by running the console's dev server from `../lxc-ui`: `LXCUI_DEV_ADDR=127.0.0.1:8099 go test -run TestDevServer -timeout 0 ./internal/web`.

## Product and design context

- `PRODUCT.md` is the confirmed product record: audience (self-hosters and small teams who operate the host), the lead claim (the security architecture), install as the primary action and GitHub as the secondary one, the MIT license, the voice, and the list of things that must not be fabricated (customers, testimonials, stars, audits, any real-Cloudflare install beyond what the README states). Read it before writing copy or building a page.
- Design work goes through the Impeccable skill (`.claude/skills/impeccable`, invoked as `/impeccable <command>`). `DESIGN.md` (with its sidecar `.impeccable/design.json`) records the site's design system: the console tokens unchanged plus the site's additions. Follow it, and record every change there. The landing page's approved direction is in `.impeccable/surfaces/src-pages-index-astro.md`, with the approved first-screen sketch in `.impeccable/reference/landing-direction/`.
- `.impeccable/config.json` turns the design detector hook on. It runs after edits to `.astro`, `.css` and similar files and reports findings. `.impeccable/live/config.json` points live mode at `src/pages/**/*.astro`; once a root layout exists, point it at that layout instead.
- `.impeccable/config.local.json` is per-developer and excluded via `.git/info/exclude`; do not commit it.
