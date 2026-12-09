---
version: 1
slug: "src-layouts-docs-astro"
primary_target: "src/layouts/Docs.astro"
related_targets: ["src/pages/docs"]
---

# Docs

Scope: every route under `/docs/` (index, requirements, install, day to day, networking, verify) and the docs layout. Mode: Read.

Audience and job: operators checking, before or after they install, exactly what LXC UI needs, what the installer changes, what they run day to day, how containers reach the network and what `lxc-uictl verify` proves. Source: the lxc-ui README and the `docs/*.md` it links to, at `DOCS_RELEASE` in `src/release.ts` (v0.2.0 since 2026-12-02; first mirrored from the v0.1.1 README). Constraints: never claim more than those files; no limits page (removed 2026-12-02); no invented users, stars, audits or a real-Cloudflare install. Shared shell (Base layout, TopBar, tokens.css, site.css) belongs to the landing page thread; docs own `src/layouts/Docs.astro`, `src/components/docs/`, `src/styles/docs.css` and `src/pages/docs/`.

Chosen 2026-12-01 by Tista: B, "runbook", over A (margin manual, the dealt lead) and C (manual page). Sketches in `.impeccable/reference/docs-direction/`.

Recorded 2026-12-09: the layout now serves two page sets. `/docs/` mirrors lxc-ui at `DOCS_RELEASE` (v0.5.0). `/os/docs/` (download and check, install, answers file, first boot and login, updates) mirrors lxc-ui-distro at `OS_RELEASE`; the layout picks the set, the `os / ...` crumbs, the title and the footer from the page id. Both follow design system v2 as DESIGN.md records it (always dark, Inter and JetBrains Mono, 64px site top bar), which replaces the light-and-dark, system-font wording in the contract below. Tables on the OS pages stack below 640px.

Unresolved: none for the docs; deploy target and domain stay open site-wide.

## Direction contract

THESIS: The docs are an operator's runbook for one host: each page opens with a summary panel of console properties a reader can check, then runs as numbered steps where the order matters and as console tables, callouts and empty states where it does not. It refuses the three-pane docs template of a sidebar tree, prose under generic h2s and code fences.

OWN-WORLD: LXC UI console system unchanged: cool ground, white surfaces, hairline rules, one blue, system sans for reading, ui-monospace for labels, commands, paths and check names, the `$` command line with Copy, Label-style column headers, the console tab row, dashed empty states for limits, tinted callouts. Flat. Light and dark follow the OS.

STORY: The reader picks their page from the tab row, reads the one-line answer under the title, checks the summary panel, copies the command, follows the steps in order, and moves on with next and previous links. Pages carry no "this page mirrors" source line (removed 2026-12-02 at Tista's request).

FIRST VIEWPORT: Shared 56px top bar. Mono breadcrumb `docs / install`. The docs tab row (How it works, Requirements, Install, Day to day, Networking, What verify checks), current tab Ink with the 2px accent underline. Headline h1, one Lead paragraph at 62ch, the page's command line with Copy where it has one, a four-cell summary panel (Label over mono value, Hairline dividers, 10px Surface panel), then numbered steps: a 28px hollow number disc, a Title-weight step name, a 68ch body. At 390 the tab row scrolls inside itself, the panel goes two by two, steps keep their number column.

FORM: Runbook, position 4 of 7 on the ordered list (dealt, chosen by the user over the dealt lead), seed:6b29140b63619986. Signature interaction: Copy on every command line flips to "Copied" in Running Green; step and row headings are anchor targets. Motion grammar: none beyond state changes; respect reduced motion.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
