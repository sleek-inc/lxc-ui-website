# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The website speaks to **operators**: the person who owns a Linux host, runs the installer and administers the machine. Two kinds are primary:

- **Self-hosters and homelab owners** with one box who want to share isolated containers with friends, family or collaborators without handing out SSH or root.
- **Small teams and agencies** giving developers or clients their own sandboxed containers on a shared server.

Their job on the site: decide whether LXC UI is safe enough to put on their machine, then install it. They tend to read code and install scripts before piping anything into `sudo bash`.

**Tenants**, the people who only log in and use the web console, are a secondary audience. The site does not need to sell to them.

## Product Purpose

LXC UI (repo: `sleek-inc/lxc-ui`) is a multi-tenant web console for LXC containers on any Linux host. Each tenant logs in through Cloudflare Access and manages their own containers (launch, start, stop, snapshot, delete) inside one project, and sees nothing else. The operator adds and removes tenants, checks health and upgrades from a terminal, through Claude Code and one admin program, `lxc-uictl`.

This website is the product's marketing and documentation site. Success means a visitor **runs the installer** (the `curl … | sudo bash` line, or the "Let an agent do it" prompt pasted into Claude Code). **GitHub is the secondary path**, the trust route for people who read the code before they run it.

## Positioning

Lead with the **security architecture**, which neighboring tools (Incus UI, LXD UI, Proxmox, Portainer) cannot truthfully claim in this shape:

- **Cloudflare is the only door.** `cloudflared` dials out; the host has no inbound port besides SSH. Every request's `Cf-Access-Jwt-Assertion` is checked for signature, issuer, audience and expiry, mapped to exactly one project, and anything else gets 403.
- **The web app has no rights of its own.** It runs as user `lxcui` (no groups, no sudo, no shell) in a sandboxed systemd unit, listens only on a unix socket, and is a single Go binary built from the standard library alone, with no `os/exec`.
- **Incus is the engine and enforces the boundary.** Its daemon is the only root process. Each tenant is one restricted Incus project with its own bridge and its own restricted client certificate.
- **If the web app is taken over**, the attacker holds tenant certificates and nothing more. The daemon still refuses privileged containers, host paths, nesting and any other project.

Supporting points, after the security story: real per-tenant isolation; operations run through Claude Code and `lxc-uictl` instead of by hand; `lxc-uictl verify` runs 19 checks that ask procfs, cgroupfs, netlink, `/etc` and the Incus API directly, not the agent; releases are pinned, reproducible and SHA-256 checked.

## Operating Context

- Host: Debian 13 or Ubuntu 24.04 on x86_64 or aarch64, with systemd and cgroup v2 (the tested paths). Debian 12 and Ubuntu 22.04 take the same path but have not been run end to end. Incus 7.0 or newer is required (lxc-ui talks to Incus only over post-quantum TLS); the installer takes it from Zabbly's lts-7.0 repository when the distribution's package is older.
- Prerequisites: root through `sudo`; a domain on Cloudflare with Zero Trust enabled and a hostname for the console; a one-time, scoped Cloudflare API token that is stored nowhere; Claude Code on the host for day-to-day administration.
- Install: one command, `curl -fsSL https://github.com/sleek-inc/lxc-ui/releases/latest/download/install.sh | sudo bash`. It always fetches the installer from the latest GitHub release; each release ships `install.sh` pinned to itself, so the script installs exactly that release after checking its SHA-256. It asks for hostname, first admin email and API token, runs seven phases (Preflight, Packages, Engine, App, Edge, Claude Code kit, Verify), and is idempotent.
- Alternative install: paste the README's "Let an agent do it" prompt into Claude Code on the host.
- Day to day: Claude Code commands `/lxc-status`, `/lxc-verify`, `/lxc-tenant-add`, `/lxc-tenant-remove`, `/lxc-upgrade`, plus the read-only `lxc-ui-auditor` agent. One step always stays with the operator: adding or removing an email in the Cloudflare Access policy, printed as a `todo` line.
- The product repo lives next to this one at `../lxc-ui`; its README is the source of truth for every product fact on this site.

## Capabilities and Constraints

- **Site stack:** Astro (TypeScript), Node 22.23.4+. Two products share the site: LXC UI at `/` with docs under `/docs/`, and LXC UI OS at `/os/` with docs under `/os/docs/`.
- **Docs scope for now:** mirror the README and the `docs/*.md` files it links to. How it works, requirements, install, day to day, networking, what verify checks.
- **Install command follows the latest release (decided 2026-12-02 by Tista, replacing the earlier per-tag pin):** the site's install command, agent prompt and install.sh links use `releases/latest/download/install.sh`, and the site names no release as the one people install (top bar, breadcrumb, footer, 404 and share image say "latest" or nothing). A new product release needs no site change for install to keep working.
- **Docs release:** the docs pages, fact source links and console screenshots mirror the README and `docs/*.md` at v0.5.0 (`DOCS_RELEASE` in `src/release.ts`, moved from v0.1.1 to v0.2.0 on 2026-12-02, to v0.2.1 on 2026-12-05 and to v0.5.0 on 2026-12-09). Pages do not say what they mirror (Tista, 2026-12-02: a "this page mirrors … at v0.1.1" line was confusing and misleading); the source file of each page is recorded in `src/components/docs/pages.ts`. The v0.2.0 console captures were pixel-identical to the v0.1.1 ones; v0.2.1 added a Sign out link to the console top bar, so the captures were retaken from the v0.2.1 dev server; v0.5.0 (the dark-first design system) retook them dark only from its dev server.
- **Known limits (the README's "Current limits" at v0.5.0; decided 2026-12-02 by Tista: the site has no limits section, because a release-numbered section like "Not in v0.1" goes stale as releases bump):** installed against a real Cloudflare account once, on an Ubuntu 26.04 host, where all 19 checks passed; on the supported hosts (Debian 13, Ubuntu 24.04) the tunnel, Access application and login are tested against stand-ins only; Ubuntu 26.04 is not a supported host yet (`debian/13` containers got no network address there; the docs Requirements page states it); no in-browser console (use `incus exec`); Volumes is an empty state; `dir` storage driver with no per-instance disk quota; `upgrade` does not cover unit, firewall or install-step changes; from v0.2.x to v0.3.0 the v0.3.0 installer is re-run instead of `upgrade`; Debian and Ubuntu only, with Incus 7.0 or newer (a host on Incus 6.0 must upgrade it first; the docs Requirements page states it); LAN networking is IPv4 only, and the host reaches only LAN containers whose address is in the range (the docs Networking page states both, as part of how LAN networking works).
- **Terminology:** LXC UI (product), `lxc-ui` (web app binary), `lxc-uictl` (admin program), Incus (engine), tenant, project, operator, the kit (Claude Code skill, commands and auditor agent), verify, Cloudflare Access, `cloudflared`.
- **LXC UI OS (decided 2026-12-09 by Tista):** the Arch-based distro that installs LXC UI from one ISO has its own home at `/os/`, not a section of the landing page. Its public name is LXC UI OS, described as "based on Arch Linux"; Arch's trademark policy does not allow a product name that begins with "Arch". Both landing pages route visitors by where they are installing, with the same "Where are you installing it?" choice: a Debian or Ubuntu host gets the install command, a bare machine or VM gets LXC UI OS, each page opening on its own way. One top bar (LXC UI, LXC UI OS, Docs) and one footer serve both products, the docs share one sidebar, and the bar's install menu puts the install command and the ISO one step away on every page (Tista, 2026-12-11).
- **LXC UI OS source of truth:** the `sleek-inc/lxc-ui-distro` repository (README, `docs/*.md`, `examples/user-data`, and the Go packages under `internal/`). `/os/` and `/os/docs/` mirror it at `OS_RELEASE` in `src/release.ts` and must not claim more than it does. `OS_HOLD` in the same file carries a current install hold as a notice on the page; set it to `null` when the hold lifts (the sqlite 3.55 hold of 2026-12-09 lifted on 2026-12-10, when v0.1.5 shipped a fixed cowsql that the installer and updater install).
- **Commands shown to visitors (Tista, 2026-12-09):** never show a command that assumes a file is already on the visitor's machine, and never a long pinned-hash line. The download is a button plus one short line, `curl -fsSL https://sleek-inc.github.io/lxc-ui-distro/get.sh | bash`, which downloads the latest ISO and checks its signatures up to the offline root (or only checks an ISO already in the folder).
- **Post-quantum detail is shown in full (Tista, 2026-12-09):** `/os/` carries the machine schematic, every path with its key exchange and signatures, the setting that enforces each, and the known gaps with their mitigations. It is not reduced to a few facts.
- **Official website (Tista, 2026-12-10):** `https://lxc-ui.sleek-inc.app` is the official LXC UI website, for LXC UI and LXC UI OS alike. Every page's footer and the product and distro repositories say so. GitHub Pages (`sleek-inc.github.io/lxc-ui`, `sleek-inc.github.io/lxc-ui-distro`) only serves signed release files, the keyring and `get.sh`; never present it as the website.
- **Undecided:** deploy target for this website.

## Brand Commitments

- **License: MIT** (confirmed by the user, 2026-12-01). The `../lxc-ui` repo has no LICENSE file yet; one should be added before the site states the license.
- **Design system is binding:** the website follows the LXC UI design system, the same one the console uses (`../lxc-ui/internal/web/static/bundle.css`, `tokens.css` generated from `tokens.json`). The user explicitly allows adjusting or reworking the system where the website needs it; changes should stay one brand across console and site.
- **Voice, as the product README writes it:** plain, specific and declarative. Short sentences that name the real mechanism (user, socket, port, check) instead of adjectives. States limits outright. No marketing superlatives.

## Evidence on Hand

- `../lxc-ui/README.md` and the `docs/` it links to (`install.md`, `operating.md`, `networking.md`, `security.md`, `development.md`): architecture diagram, requirements, install phases, agent install prompt, day-to-day commands, LAN networking, verify checks, limits.
- `../lxc-ui/kit/`: the skill, five commands and the auditor agent.
- The real console: `LXCUI_DEV_ADDR=127.0.0.1:8099 go test -run TestDevServer -timeout 0 ./internal/web` in `../lxc-ui` serves the real handlers against a fake daemon, so real screenshots can be taken.
- `../lxc-ui/dist/`: release binaries for amd64 and arm64, `SHA256SUMS`, installer, kit tarball.
- `../lxc-ui` git history and CI: the live install test and the 25 cross-tenant and policy attacks in `tests/live/`.
- **LXC UI OS evidence:** installs and first boots were run end to end in virtual machines, with a real Cloudflare zone and Tailscale, and each release's ISO is verified against the offline root after it is published. There is no bare-metal test record to cite, so the site does not claim one.
- **Absent, and not to be fabricated:** users, customers, testimonials, logos, star counts, download numbers, benchmarks, security audits or certifications, pricing, and any claim about real-Cloudflare installs beyond the README's own words (at v0.5.0: one install, on an Ubuntu 26.04 host, all 19 checks passed; supported hosts still tested against stand-ins only).

## Product Principles

1. **Show the mechanism, not the adjective.** Every security claim names the user, socket, port, certificate or check that makes it true, and links to where a reader can confirm it.
2. **Trust is earned by reading.** The visitor's next step after the install line is the code: the script, the checks, the repo. Make reading it easy.
3. **Honest about the release.** Nothing on the site claims more than the README; the site does not carry a separate limits section (Tista, 2026-12-02).
4. **One source of truth.** Product facts come from `../lxc-ui`'s README and release; the site never runs ahead of what the product has tested.
5. **Install is the primary action.** The install command is always one copy away; GitHub is the path for those who want to check first.
