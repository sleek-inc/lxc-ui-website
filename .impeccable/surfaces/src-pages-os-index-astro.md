---
version: 1
slug: "src-pages-os-index-astro"
primary_target: "src/pages/os/index.astro"
related_targets: ["src/components/os", "src/pages/os/docs"]
---

# LXC UI OS

Scope: the `/os/` route, the second product on the site, with its schematic component (`src/components/os/Machine.astro`, data in `machine.ts`). Its docs under `/os/docs/` follow the docs brief (`src-layouts-docs-astro.md`) with their own page set, `OS_DOCS` in `src/components/docs/pages.ts`. Mode: Persuade.

Audience and job: operators with a bare machine or a VM and no Debian or Ubuntu host yet, deciding whether an ISO that installs the whole machine can be trusted, then downloading it and checking it. Action: download the ISO (primary), or copy the one line that downloads it and checks its signatures (`OS_GET_COMMAND`); all release files and GitHub are secondary. Proof: the post-quantum state of every network path the system owns, each with the setting that enforces it and the package that checks it, linked into `sleek-inc/lxc-ui-distro` at `OS_RELEASE`; the known gaps listed in full. Constraints: every fact from the distro's README, `docs/` and code at `OS_RELEASE`; never claim more than they do; no invented users, stars or audits; terminal output that is not a real capture is captioned as illustrative.

Recorded 2026-12-09 from the finished, approved build. The system is the site's own (DESIGN.md); nothing in it was changed for this page, and the additions are recorded there under Components.

Content rules for this surface:

- Never show a command that assumes a file is already on the visitor's machine. A command fetches what it needs, or follows a step on the same page that put the file there.
- A command shown to visitors is one short line they would actually paste.
- The post-quantum detail is shown in full: per-path key exchange, signatures, the enforcing setting, the status, and every known gap with its mitigation and the condition that takes it off the list. The six facts introduce it and never stand in for it.
- Release-specific strings come from `src/release.ts`: `OS_RELEASE`, `OS_ISO`, `OS_ISO_SIZE`, `OS_ISO_URL`, `OS_GET_COMMAND`, `ROOT_FINGERPRINT`, and `OS_HOLD` (a notice shown before the download when something stops fresh installs today; `null` hides it). Unlike the landing page, this page names its release, because a person downloads one specific ISO.
- A status colour names the real post-quantum state of a path (DESIGN.md, The Post-Quantum State Rule): blue wash is enforced, a blue ring is hybrid that cannot be refused, grey is outside the system or local, amber is a classical signature or a gap a third party must close.

Unresolved: none for this page. The 404 page's list of pages and the link-preview image do not cover LXC UI OS yet.

## Direction contract

THESIS: The page is the machine laid open: one drawing of the whole host in which every line and box can be asked what protects it, followed by the same answer as a table and by the list of places where post-quantum stops. The claim is shown path by path with its setting and its check, and the gaps are stated with the same weight as the strengths. It refuses the security page made of a few badges and adjectives, and it refuses a hero that hides what does not work yet.

OWN-WORLD: The LXC UI console design system v2 as the site already carries it, unchanged: near-black ground, surfaces a step lighter, translucent hairlines, one LXC UI blue, Inter at 400/510/590, JetBrains Mono for anything a person could copy, uppercase mono labels on properties, pill controls, quiet depth from the three shadow tokens. Always dark. The page reuses the landing page's hero, sticky tab row, facts grid, property lists, site tables, request path and callouts, and adds status pills, the machine schematic with its readout, the gaps list, the terminal figure and the disk layout. Inter's contextual alternates are off wherever an algorithm name is set, so `mlkem768x25519` keeps its x. One site, one brand: the top bar's product switch (`lxc-ui | os`) is the only thing that says there are two products.

STORY: The visitor learns that one ISO, based on Arch Linux, turns a bare machine into an LXC UI host; sees at once what to download and the one line that checks it, and any reason installs are held today. Believes it because the schematic shows every path, the table repeats it row by row, and the gaps section says plainly which signatures are still classical and who can change that. Then reads how the install goes (the answers file, what Validate checks, the disk, first boot), how updates and rollback work, and how the chain of signatures runs from the offline root key to the ISO. Leaves by downloading the ISO or opening the repository.

FIRST VIEWPORT: The site's top bar with the product switch showing `os` as current, the OS nav (Overview, Download, Install, Answers, Updates), the release number as the release link and a GitHub pill for the distro repository. Breadcrumb `sleek-inc / lxc-ui-distro / <release>`. A display headline ("One ISO turns a bare machine into an LXC UI host."), one lead paragraph in muted ink, then the action row: "Download the ISO" as the one filled blue button, "All release files" as a large default pill, and the file name, size and architecture in muted mono beside them. Under it the get command in the site's pill command line with a large default Copy, and one note: what the line does, that it only checks when the ISO is already there, and what it needs. When `OS_HOLD` is set, a warning callout with its title as the lead-in. Then the sticky, blurred tab row (The machine, Every path, Where PQ stops, Install, Updates, Signatures) and six facts as a hairline grid. At 390 wide the buttons wrap, the command line becomes a rounded panel and wraps, the facts stack, and further down the schematic scrolls sideways inside its own panel.

FORM: A resource page for a machine, in the landing page's layout; seed: none (recorded from the build, not dealt from the ordered list). Signature interaction: selecting any line or box in the schematic, or a row of the per-path table, fills the readout with that path's status, its enforcing setting and its check. Motion grammar: state changes as on the rest of the site, plus the site's one authored motion, in the schematic: the selected line's dashes flow, a dot travels the path, and "Tour the paths" steps through all of them every 4.2 seconds, starting when the drawing comes into view and stopping on any selection. Under reduced motion nothing flows, no dot is drawn and the tour does not start by itself.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
