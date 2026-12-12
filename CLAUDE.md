# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

The marketing and documentation website for [LXC UI](https://github.com/sleek-inc/lxc-ui), a multi-tenant web console for LXC containers built on Incus. Astro 7 with TypeScript (`astro/tsconfigs/strict`), Node 22.23.4+. Two products share the site: LXC UI at `/` with its docs under `/docs/`, and LXC UI OS (the Arch-based distro, [lxc-ui-distro](https://github.com/sleek-inc/lxc-ui-distro)) at `/os/` with its docs under `/os/docs/`. `src/layouts/Base.astro` takes a `product` prop; `src/layouts/Docs.astro` picks the page set from `DOCS` or `OS_DOCS` in `src/components/docs/pages.ts`.

The official LXC UI website is `https://lxc-ui.sleek-inc.app` (Tista, 2026-12-10), set as `site` in `astro.config.mjs` and named in every footer. GitHub Pages only serves signed downloads; never call it the website.

## Commands

```sh
npm install
npm run dev       # dev server at localhost:4321
npm run build     # static build into dist/
npm run preview   # serve the built dist/
node scripts/render-assets.mjs   # re-render the share image, favicon.ico and app icons into public/
```

`scripts/render-assets.mjs` drives Chromium through Playwright, which is not a dependency (cloud sessions have it preinstalled). Run it after changing `public/favicon.svg`, the landing page's headline, lead or first three facts, or the `/os/` page's headline, lead or first three facts (it has its own share image, `social-preview-os.png`), and commit the images.

There are no tests, linter or formatter configured. `npm run astro check` would type-check, but `@astrojs/check` is not a dependency yet.

## Commits

Always use [Conventional Commits](https://www.conventionalcommits.org/): `<type>(<optional scope>): <description>`, e.g. `feat(landing): add install section`, `fix: correct pinned release tag`, `docs: mirror verify checks from README`, `chore: enable design detector hook`. Common types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`. Mark breaking changes with `!` after the type or a `BREAKING CHANGE:` footer.

## The product lives next door

The product repo is checked out at `../lxc-ui`. Treat it as the source of truth for everything this site says:

- `../lxc-ui/README.md` and the `docs/*.md` files it links to hold every product fact: architecture, requirements, the install command, install phases, the Claude Code kit commands, LAN networking, the 19 verify checks, and the current limits. Docs on this site mirror those files; they must not claim more than they do.
- The install command always fetches the installer from the latest GitHub release (`releases/latest/download/install.sh`, Tista's decision of 2026-12-02), so a new product release needs no change for install to work. The docs pages mirror the README and `docs/` at `DOCS_RELEASE` in `src/release.ts` (currently `v0.6.0`); each page's source file is in `src/components/docs/pages.ts`. Move it when the docs are re-mirrored from a newer release.
- The console's design system is binding for this site: `../lxc-ui/internal/web/static/bundle.css`, with `tokens.css` generated from `tokens.json` (the copy at `../lxc-ui/internal/web/testdata/tokens.json`). The user allows reworking it for the website, but the console and site should remain one brand.
- Real console screenshots can be taken by running the console's dev server from `../lxc-ui`: `LXCUI_DEV_ADDR=127.0.0.1:8099 go test -run TestDevServer -timeout 0 ./internal/web`.

## LXC UI OS lives in lxc-ui-distro

`/os/` and `/os/docs/` mirror the `sleek-inc/lxc-ui-distro` repository (README, `docs/*.md`, `examples/user-data`, the Go packages under `internal/`) at `OS_RELEASE` in `src/release.ts`. They must not claim more than that repository does.

- After a distro release: move `OS_RELEASE`, check `OS_ISO_SIZE`, and re-read the pages against the release's docs.
- `/os/docs/agent/` is the exception: it mirrors the `lxc-ui-os` Claude Code plugin in the lxc-ui repository (`plugins/lxc-ui-os/README.md`, `AGENTS.md` and `skills/`) on main, which is where the plugin installs from. Its install lines and the any-agent prompt are `OS_PLUGIN_*` and `OS_AGENT_PROMPT` in `src/release.ts`.
- `OS_HOLD` is a notice shown on `/os/` and the download page while fresh installs are held (for example by a broken Arch package). Set it to `null` when the hold lifts.
- The download line is `OS_GET_COMMAND`: `get.sh` on the distro's GitHub Pages site is `scripts/verify-iso.sh` from that repository, published by its `scripts/site.sh`.
- The machine schematic's content (boxes, wires, the 14 paths, the gaps) is data in `src/components/os/machine.ts`. Keep its wording public: no names of people and no working notes.
- Never show a command that assumes a file is already on the visitor's machine, and keep any command a visitor is meant to paste to one short line (Tista, 2026-12-09).

## Product and design context

- `PRODUCT.md` is the confirmed product record: audience (self-hosters and small teams who operate the host), the lead claim (the security architecture), install as the primary action and GitHub as the secondary one, the MIT license, the voice, and the list of things that must not be fabricated (customers, testimonials, stars, audits, any real-Cloudflare install beyond what the README states). Read it before writing copy or building a page.
- The 2026-12-11 redesign that joined the two products into one site (one top bar with an install menu, one footer, one docs sidebar, the shared start choice and close) was made with the Hallmark skill (`.claude/skills/hallmark`) at Tista's request. Its stamp, critique and waivers head `src/styles/site.css`, and `.hallmark/log.json` logs the run; keep them when editing that file.
- Design work goes through the Impeccable skill (`.claude/skills/impeccable`, invoked as `/impeccable <command>`). `DESIGN.md` (with its sidecar `.impeccable/design.json`) records the site's design system: the console tokens unchanged plus the site's additions. Follow it, and record every change there. The landing page's approved direction is in `.impeccable/surfaces/src-pages-index-astro.md`, with the approved first-screen sketch in `.impeccable/reference/landing-direction/`.
- `.impeccable/config.json` turns the design detector hook on. It runs after edits to `.astro`, `.css` and similar files and reports findings. `.impeccable/live/config.json` points live mode at `src/pages/**/*.astro`; once a root layout exists, point it at that layout instead.
- `.impeccable/config.local.json` is per-developer and excluded via `.git/info/exclude`; do not commit it.
