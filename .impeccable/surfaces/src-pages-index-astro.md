---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: []
---

# Landing page

Scope: the site's home route. Mode: Persuade.

Audience and job: operators (self-hosters, small teams) deciding whether LXC UI is safe enough for their host, then installing it. Action: copy the pinned install command (primary) or read the code on GitHub (secondary). Proof: the mechanism facts from the v0.1.1 README and real v0.1.1 console screenshots, captioned as dev-server test data. Constraints: every fact from lxc-ui README at v0.1.1 (not main: no LAN networking); no license claim until lxc-ui has a LICENSE file; no invented users, stars, audits or a real-Cloudflare install.

Chosen 2026-12-01 by Tista: layout A, "the product as a console page", over B (request path as the first screen) and C (privilege table). The request path becomes the section after the rights list.

Unresolved: deploy target and domain (ask before choosing).

## Direction contract

THESIS: The landing page is a console resource page whose resource is LXC UI itself: the security claim is shown as properties a reader can check, not as adjectives. It refuses the category default of a centred hero over a row of feature cards, and the split hero with a product shot beside the copy.

OWN-WORLD: The LXC UI console design system unchanged: cool grey ground, white surfaces, hairline borders, one blue primary action, system sans for sentences, ui-monospace for every value a person might copy, uppercase mono labels, status shapes, the `$` command line, dashed empty states. Light and dark follow the OS. Flat, no shadows.

STORY: The visitor learns that the web app runs as `lxcui` with no rights, behind Cloudflare Access, on a unix socket, with Incus enforcing each tenant project; believes it because every claim names its user, socket, port or check and links to the code; copies the install command or opens GitHub. Then reads the request path, install phases, the 19 checks and the v0.1 limits.

FIRST VIEWPORT: The console's top bar (mono `lxc-ui` wordmark, nav: Overview, Install, Day to day, Verify, Limits; right: `v0.1.1` and a GitHub button). Breadcrumb `sleek-inc / lxc-ui / v0.1.1`. A display headline of at most two lines at 1440 ("A container console whose web app has no rights of its own."), one lead paragraph, then the full-width command line holding the pinned `curl … | sudo bash` with a filled Copy button (primary action), and "Read install.sh" beside it (secondary). Below, a tab row (Rights, Request path, Install phases, 19 checks, Not in v0.1) and a three-column property list of six facts in large mono with a one-line sans explanation each. At 390 wide the command line scrolls horizontally inside itself, Copy stays visible, the property list stacks to one column.

FORM: Product as a console resource page, position 6 of 7 on the ordered list (dealt lead), seed:5f8fb99448af87d8. Raise from the declined sticker-album challenger: absence is information, so "Not in v0.1" renders each limit as the console's dashed empty state. Signature interaction: Copy on the command line flips to the console's "copied" state in ok green; tabs are in-page anchors that mark the section in view with the console's current-tab underline. Motion grammar: none beyond state changes; respect reduced motion.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
