---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: []
---

# Landing page

Scope: the site's home route. Mode: Persuade.

Audience and job: operators (self-hosters, small teams) deciding whether LXC UI is safe enough for their host, then installing it. Action: copy the install command (primary), which always fetches the installer from the latest GitHub release (`releases/latest/download/install.sh`, Tista, 2026-12-02), or read the code on GitHub (secondary). Proof: the mechanism facts from the lxc-ui README and `docs/` at `DOCS_RELEASE` in `src/release.ts` (v0.5.0), each linked to its file there, and real dark captures of the console's dev server, captioned as test data. Constraints: every fact from those files; the MIT license as LICENSE on `main` states it; no invented users, stars, audits or a real-Cloudflare install; no LXC UI release number on the page. The LXC UI OS start panel is the one exception: its download is a versioned ISO, so it names `OS_RELEASE` (2026-12-09).

Chosen 2026-12-01 by Tista: layout A, "the product as a console page", over B (request path as the first screen) and C (privilege table). The request path is the section after the rights list. Still holds.

Chosen 2026-12-02 by Tista: the install command and the top bar point at the latest release, not a pinned tag; the "Not in v0.1" limits section, its tab and the Limits nav item were removed (a release-numbered section goes stale).

Chosen 2026-12-09 by Tista: "Full direction as recommended", then "I like it" on the sketch. The console's design system moves to version 2 (lxc-ui v0.5.0: dark-first, Inter and JetBrains Mono self-hosted, pills with quiet depth, translucent blurred bars), and the site adopts it byte for byte and is always dark. On the landing page it adds a framed product shot under the hero, facts as a hairline grid, the pill command line, sections 160px apart and a sticky blurred tab row under a sticky top bar. Background: the owner's proposal doc (claude.ai artifact Q1JkKLST6Q1BQQhSPZkE3i). Layout A is unchanged.

Unresolved: deploy target (the domain is `https://lxc-ui.sleek-inc.app`, Tista, 2026-12-01).

## Direction contract

THESIS: The landing page is a console resource page whose resource is LXC UI itself: the security claim is shown as properties a reader can check, not as adjectives. It refuses the category default of a centred hero over a row of feature cards, and the split hero with a product shot beside the copy; the one product shot sits under the hero, as evidence, not beside it as decoration.

OWN-WORLD: The LXC UI console design system v2 unchanged (`tokens.css` and `bundle.css` from lxc-ui v0.5.0): a near-black ground with surfaces a step lighter, 8%-white translucent hairlines, ink in four steps, one LXC UI blue primary action (never Linear's indigo), Inter at 400/510/590 with tight tracking for sentences, JetBrains Mono for every value a person might copy, uppercase mono labels, status shapes, the `$` command line, pill controls. The site is always dark; the console's light palette stays for the console. Quiet depth: surface steps, translucent hairlines and the Raised, Overlay and Frame shadow tokens; no gradients or glows. Fonts self-hosted at `/static/`, nothing from another origin.

STORY: The visitor learns that the web app runs as `lxcui` with no rights, behind Cloudflare Access, on a unix socket, with Incus enforcing each tenant project; believes it because every claim names its user, socket, port or check and links to the code, and because the product shot shows the real console; copies the install command or opens GitHub. Then reads the request path, the install phases and the 19 checks.

FIRST VIEWPORT: The console's top bar, 64px, translucent and blurred, sticky from 641px, its contents on the 1280px column: mono `lxc-ui` wordmark, nav Overview, Install, Day to day, Verify; at the right a "latest release" link and a GitHub pill. Breadcrumb `sleek-inc / lxc-ui / latest`. A display headline of at most two lines at 1440 ("A container console whose web app has no rights of its own."), one lead paragraph in muted ink, then the action row: the install command (`curl -fsSL …/releases/latest/download/install.sh | sudo bash`) in a raised Surface pill with the filled Copy button (primary action), and "Download install.sh" beside it as a large default pill (secondary). One note under it: always the latest release, checked by SHA-256, safe to run again, or let an agent do it. Below, the framed product shot (the Instances page, dark, Frame elevation, 16px radius) with its test-data caption. Then the sticky, blurred tab row (Rights, Request path, Install phases, 19 checks) and the six facts as a hairline grid of Surface cells, three across. At 390 wide the top bar takes two rows and scrolls with the page, the command line becomes a rounded panel and wraps so the whole command is visible with Copy at its top right, and the facts stack to one column.

FORM: Product as a console resource page; seed: none (pinned). The direction is pinned by the owner: layout A (2026-12-01) in the console's v2 system (2026-12-09), not dealt from the ordered list. Signature interaction: Copy on the command line flips to the console's "copied" state in ok green for two seconds; tabs are in-page anchors that mark the section in view with the console's current-tab underline, and the script keeps the marked tab visible by setting the row's `scrollLeft` (never `scrollIntoView`, which also scrolled the page). Motion grammar: state changes only, 100ms for colour and 160ms for other properties on the token ease; smooth anchor scrolling; none under reduced motion.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
