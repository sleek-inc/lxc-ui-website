---
name: LXC UI
description: The marketing and docs site for LXC UI, set in the console's own design system.
colors:
  ground: "#f6f7f9"
  surface: "#ffffff"
  surface-sunk: "#eceff4"
  border: "#d5dae4"
  border-strong: "#8791a5"
  ink: "#111827"
  ink-muted: "#4b5568"
  accent: "#1f4fd8"
  on-accent: "#ffffff"
  accent-tint: "#e4ebfc"
  ok: "#0b7a5f"
  ok-tint: "#e3f4ee"
  warn: "#9a5b00"
  warn-tint: "#f8ecd6"
  danger: "#c22a4f"
  on-danger: "#ffffff"
  danger-tint: "#fbe6eb"
  ground-dark: "#0d1322"
  surface-dark: "#151c2e"
  surface-sunk-dark: "#0a0f1b"
  border-dark: "#2a3450"
  border-strong-dark: "#6b7896"
  ink-dark: "#e8ecf5"
  ink-muted-dark: "#9da8c0"
  accent-dark: "#8aaaff"
  on-accent-dark: "#0d1322"
  accent-tint-dark: "#1a2647"
  ok-dark: "#45d0ad"
  ok-tint-dark: "#12312d"
  warn-dark: "#f0b450"
  warn-tint-dark: "#33270f"
  danger-dark: "#ff7a96"
  on-danger-dark: "#0d1322"
  danger-tint-dark: "#3a1823"
typography:
  display:
    fontFamily: "system-ui, -apple-system, \"Segoe UI\", Roboto, \"Helvetica Neue\", sans-serif"
    fontSize: "clamp(2.25rem, 1.3rem + 3vw, 3.5rem)"
    fontWeight: 650
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "system-ui, -apple-system, \"Segoe UI\", Roboto, \"Helvetica Neue\", sans-serif"
    fontSize: "clamp(1.625rem, 1.2rem + 1.4vw, 2rem)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  title:
    fontFamily: "system-ui, -apple-system, \"Segoe UI\", Roboto, \"Helvetica Neue\", sans-serif"
    fontSize: "20px"
    fontWeight: 600
    lineHeight: "28px"
  lead:
    fontFamily: "system-ui, -apple-system, \"Segoe UI\", Roboto, \"Helvetica Neue\", sans-serif"
    fontSize: "clamp(1.0625rem, 1rem + 0.3vw, 1.1875rem)"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "system-ui, -apple-system, \"Segoe UI\", Roboto, \"Helvetica Neue\", sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "26px"
  body-ui:
    fontFamily: "system-ui, -apple-system, \"Segoe UI\", Roboto, \"Helvetica Neue\", sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "20px"
  fact:
    fontFamily: "ui-monospace, \"SF Mono\", \"Cascadia Mono\", Menlo, Consolas, monospace"
    fontSize: "20px"
    fontWeight: 500
    lineHeight: "28px"
  command:
    fontFamily: "ui-monospace, \"SF Mono\", \"Cascadia Mono\", Menlo, Consolas, monospace"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "24px"
  data:
    fontFamily: "ui-monospace, \"SF Mono\", \"Cascadia Mono\", Menlo, Consolas, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: "20px"
  label:
    fontFamily: "ui-monospace, \"SF Mono\", \"Cascadia Mono\", Menlo, Consolas, monospace"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: "16px"
    letterSpacing: "0.06em"
  control-large:
    fontFamily: "system-ui, -apple-system, \"Segoe UI\", Roboto, \"Helvetica Neue\", sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: "20px"
  mark:
    fontFamily: "ui-monospace, \"SF Mono\", \"Cascadia Mono\", Menlo, Consolas, monospace"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: "22px"
  title-small:
    fontFamily: "system-ui, -apple-system, \"Segoe UI\", Roboto, \"Helvetica Neue\", sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: "24px"
  caption:
    fontFamily: "system-ui, -apple-system, \"Segoe UI\", Roboto, \"Helvetica Neue\", sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: "20px"
  data-large:
    fontFamily: "ui-monospace, \"SF Mono\", \"Cascadia Mono\", Menlo, Consolas, monospace"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "22px"
  source:
    fontFamily: "ui-monospace, \"SF Mono\", \"Cascadia Mono\", Menlo, Consolas, monospace"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: "16px"
rounded:
  sm: "4px"
  md: "6px"
  lg: "10px"
spacing:
  space-1: "4px"
  space-2: "8px"
  space-3: "12px"
  space-4: "16px"
  space-5: "20px"
  space-6: "24px"
  space-8: "32px"
  space-12: "48px"
  space-16: "64px"
  space-24: "96px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.md}"
    padding: "0 12px"
    height: "32px"
  button-primary-large:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.md}"
    typography: "{typography.control-large}"
    padding: "0 18px"
    height: "44px"
  button-default:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 12px"
    height: "32px"
  button-default-hover:
    backgroundColor: "{colors.surface-sunk}"
  button-default-large:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.control-large}"
    rounded: "{rounded.md}"
    padding: "0 18px"
    height: "44px"
  button-copied:
    backgroundColor: "{colors.ok-tint}"
    textColor: "{colors.ok}"
  command-line:
    backgroundColor: "{colors.surface-sunk}"
    textColor: "{colors.ink}"
    typography: "{typography.command}"
    rounded: "{rounded.md}"
    padding: "8px 8px 8px 20px"
  command-line-block:
    backgroundColor: "{colors.surface-sunk}"
    textColor: "{colors.ink}"
    typography: "{typography.data-large}"
    rounded: "{rounded.md}"
    padding: "16px 8px 16px 20px"
  topbar:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-muted}"
    height: "56px"
  topbar-wordmark:
    textColor: "{colors.ink}"
    typography: "{typography.mark}"
  tab-site:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.control-large}"
    padding: "12px"
  tab-site-current:
    textColor: "{colors.ink}"
  fact:
    textColor: "{colors.ink}"
    typography: "{typography.fact}"
    padding: "20px 24px 20px 0"
  fact-source:
    textColor: "{colors.ink-muted}"
    typography: "{typography.source}"
  hop:
    textColor: "{colors.ink}"
    typography: "{typography.mark}"
    size: "9px"
  property-site:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
  table-site:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.data-large}"
    rounded: "{rounded.lg}"
    padding: "12px 16px"
  panel:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
  callout-info:
    backgroundColor: "{colors.accent-tint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "12px 16px"
  callout-info-site:
    backgroundColor: "{colors.accent-tint}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "16px 20px"
  screenshot-frame:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
  footer:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.data}"
    padding: "32px 16px"
---

# Design System: LXC UI

## Overview

**Creative North Star: "The Console, Read Aloud"**

The website is the LXC UI console speaking at reading scale. It uses the console's own design system (`lxc-ui/internal/web/static/bundle.css`, with `tokens.css` generated from `tokens.json`) and changes none of it. Where the console is dense because people operate it, the site keeps the same parts and gives them more room: a display size for the one headline, a lead paragraph, wider section spacing, a bigger command line. Every addition is additive, so the console could adopt any of them without changing a screen it already has.

The system's character comes from what the product is: a tool for operators who read install scripts before they pipe them into `sudo bash`. So the site states facts the way the console shows data, as labelled properties in monospace that a reader can copy and check. Colour is restrained: cool grey ground, white surfaces, hairline borders and one blue for the single primary action. Status colours mean what they mean in the console and nothing else.

This file records the system as built on the landing page (2026-12-01), refreshed from the approved direction. The console tokens are normative and match `lxc-ui` v0.2.0 byte for byte (unchanged since v0.1.1) (`src/styles/tokens.css` and `console.css` are copies of the console's `tokens.css` and `bundle.css`). The site additions live in `src/styles/site.css`: the display, headline, lead, body, fact and command type the direction set, confirmed by the build; the 15px Control Large and Mark steps, Title Small, Caption, Data Large and Source type the build added; `space-5` and `space-12` to `space-24`; the 56px top bar; the 44px large buttons; and the site variants under Components.

**Key Characteristics:**
- One brand with the console: same tokens, same component vocabulary, same mono wordmark `lxc-ui`.
- Facts set as console properties: uppercase mono label, mono value, one sans line of explanation.
- One primary action per screen, in accent blue: on the landing page it is Copy on the install command.
- Flat. Depth comes from ground, surface and sunk tones and hairline borders, never shadows.
- Light and dark follow the OS, exactly as the console does.
- System fonts only. No web fonts, no third-party assets.

## Colors

A cool, near-neutral palette with one working blue, inherited unchanged from the console. Each colour has a light and a dark value; the dark values switch in under `prefers-color-scheme: dark` unless `data-theme="light"` is set on the root, and `data-theme="dark"` forces them.

### Primary
- **Console Blue** (#1f4fd8 light, #8aaaff dark): links, the one primary action per screen, the current nav item and tab underline, the focus ring, and the console's FROZEN status. Text on ground, surface and accent-tint. Text on a blue fill uses **On Accent** (#ffffff light, #0d1322 dark).
- **Blue Wash** (#e4ebfc light, #1a2647 dark): the ground of an informational callout and of a highlighted table row.

### Status
- **Running Green** (#0b7a5f light, #45d0ad dark): the RUNNING status, passed checks and the "copied" confirmation. A blue-leaning green so it separates from danger without relying on red against green. Ground: #e3f4ee / #12312d.
- **Degraded Amber** (#9a5b00 light, #f0b450 dark): near-limit and degraded states, warning callouts. Ground: #f8ecd6 / #33270f.
- **Danger Rose** (#c22a4f light, #ff7a96 dark): ERROR status, destructive actions, the danger zone outline. Ground: #fbe6eb / #3a1823.

### Neutral
- **Cool Ground** (#f6f7f9 light, #0d1322 dark): the page ground behind every surface.
- **Surface White** (#ffffff light, #151c2e dark): top bar, tables, panels, inputs, default buttons.
- **Sunk Grey** (#eceff4 light, #0a0f1b dark): command lines, row hover, copy hover. Never a page ground.
- **Hairline** (#d5dae4 light, #2a3450 dark): dividers and panel outlines that carry no meaning of their own.
- **Strong Hairline** (#8791a5 light, #6b7896 dark): outlines of inputs and buttons; holds 3:1 on surface and ground.
- **Ink** (#111827 light, #e8ecf5 dark): primary text.
- **Muted Ink** (#4b5568 light, #9da8c0 dark): labels, secondary lines, inactive nav, the lead paragraph, and the console's STOPPED status.

### Named Rules
**The One Blue Rule.** A screen has one filled accent button. Everything else is a default button, a quiet button or a link.

**The Status Means State Rule.** Green, amber and rose mark real states and real checks, with the console's shape beside the word (dot, hollow square, bars, triangle). They are never decoration, and the site never shows a status the product did not report.

## Typography

**Sans:** `system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", sans-serif`
**Mono:** `ui-monospace, "SF Mono", "Cascadia Mono", Menlo, Consolas, monospace`

**Character:** The platform's own sans carries sentences and headlines; the platform's own mono carries everything a person might copy or compare. The pairing is the console's, and it reads as a tool, not as a brand campaign. The display voice comes from weight (650), tight tracking and size, not from a new face.

### Hierarchy
- **Display** (650, clamp(2.25rem → 3.5rem), 1.08, -0.025em): the one h1 on the landing page. At most two lines at 1440px wide.
- **Headline** (600, clamp(1.625rem → 2rem), 1.2, -0.015em): section headings on the landing page and docs page titles.
- **Title** (600, 20px/28px): the console's page title; sub-section headings and docs h2.
- **Lead** (400, clamp(17px → 19px), 1.55): one paragraph under the display headline, in Muted Ink, at most 62ch.
- **Body** (400, 16px/26px): site prose and docs, 65–75ch measure.
- **Body UI** (400, 14px/20px): the console's body size, for controls, captions and table explanations.
- **Fact** (mono 500, 20px/28px): the value of a landing-page property, such as `lxcui` or `/run/lxc-ui/http.sock`.
- **Command** (mono 400, 16px/24px): the install line and other command lines on the site; the console's command line uses Data.
- **Data** (mono 400, 13px/20px, tabular numerals): names, addresses, paths, table cells, inline code in docs tables.
- **Label** (mono 500, 11px/16px, 0.06em, uppercase): property names and column headers.

Site steps the build added:
- **Control Large** (500, 15px/20px): text of the 44px buttons and of the in-page tabs. The one 15px sans step; the console's controls stay at 13–14px.
- **Mark** (mono 600, 15px/22px): the top-bar wordmark and the hop names on the request path. The callout glyph also sits at 15px, on the callout's 26px line.
- **Title Small** (600, 16px/24px): no current use; it headed the limits grid, removed 2026-12-02.
- **Caption** (400, 13px/20px, Muted Ink): the line under a set of screenshots.
- **Data Large** (mono 400, 14px/22px): site table cells and the agent-prompt block.
- **Source** (mono 400, 12px/16px): the repository path and `verify:` lines under a fact.

The crumbs and the top-bar release link are set at 13px/20px on the site (the console's are 12px/16px), so they read beside the larger site type.

### Named Rules
**The Mono Is Data Rule.** Monospace sets things a reader could type, copy or compare: commands, paths, users, ports, check names. It never sets a sentence, a headline or decoration.

## Layout

Content sits in the console's 1200px column (`content-max`), centred, with a 16px gutter on phones and 24px from 768px up. The console's spacing scale (4, 8, 12, 16, 24, 32px) runs every component; the site adds 48, 64 and 96px for the gaps between landing-page sections, with more space above a heading than below it. The landing page is a single column of console-like blocks: top bar, breadcrumb, headline, lead, command line, then sections reached from a tab row. Property lists run three columns at 1024px and up, two at 640px, one below. From 640px up, command lines stay on one line and scroll horizontally inside themselves with the Copy button kept in view; below 640px they wrap, breaking anywhere, so the installer's URL and `| sudo bash` are visible before anyone copies (Tista's choice, 2026-12-01). Nothing scrolls the page sideways at 390px.

As built: the first screen opens 48px below the top bar (32px below 640px) with 20px between crumbs, headline, lead and the action row, and 32px before the tab row. The action row puts the command line (at least 32rem, the whole row below 640px) and the large default button side by side and wraps them when they do not fit. Sections start 96px apart (64px below 640px); within a section the heading block (12px between heading and its muted sentence) sits 24px above its content, and sub-blocks such as screenshots, the agent prompt and "After the install" start 32px further down. The site uses 20px (`space-5`) where a block's inner left edge needs to clear a Hairline: fact padding, the command line's left padding, the callout's sides, the hero gap. Breakpoints are 640px (phone layout), 768px (gutter, tabs), 900px (request path) and 1024px (three-column grids). Prose measures are 62ch for the lead, 68ch for body and captions, 72ch for property values and 78ch for callouts.

## Elevation & Depth

Flat, with no shadows anywhere. Depth is tonal: Cool Ground at the back, Surface White for anything that holds content or controls, Sunk Grey for command lines and hover. Hairline borders outline panels and tables; Strong Hairline outlines controls. Real console screenshots sit in a 1px Hairline frame with the large radius and no device chrome. The sticky tab row separates from the content scrolling under it by its Cool Ground fill and Hairline baseline alone, with no shadow.

### Named Rules
**The Flat Console Rule.** If something needs to stand out, give it the accent, a tint or a border. Never a shadow, a glow or a gradient.

## Shapes

Gently rounded and consistent: 4px for copy targets and keyboard hints, 6px for buttons, inputs, command lines and callouts, 10px for tables, panels, empty states and screenshot frames. Borders are 1px; the current tab and nav item use a 2px accent underline. Empty states use a 1px dashed Strong Hairline. Status markers are tiny geometric shapes (8px dot, hollow square, two bars, triangle), always beside their word. The request path's hop markers are hollow 9px circles on a 1px Strong Hairline; they are positions, not statuses, so they never take a status colour.

## Components

The site reuses the console's components by their class vocabulary (`lx-` in the console). Site-only variants are noted. Product facts that components display (the install URL and command, the latest-release link, links into the repository) all derive from `src/release.ts`. The install command always fetches `releases/latest/download/install.sh` and no component names the release people install (Tista, 2026-12-02), so a new product release changes nothing on the site. `DOCS_RELEASE` there names the product release whose README and `docs/` the docs pages mirror, and that source links and console captures point into (v0.2.0 since 2026-12-02); no page shows it as text.

### Buttons
- **Shape:** 6px radius, 32px tall, 12px side padding, Body UI medium (500).
- **Primary:** Console Blue fill, On Accent text. One per screen.
- **Primary large (site):** 44px tall, 18px padding, Control Large text (15px); used for Copy on the landing-page install line, so the primary action is a real touch target.
- **Default large (site):** the same 44px size as a default button. "Read install.sh", "Open on GitHub" and Copy on the agent prompt use it, so the secondary action matches the primary in height without taking the blue.
- **Default:** Surface White, Strong Hairline outline, Ink text; Sunk Grey on hover. The top-bar GitHub button.
- **Quiet:** no fill or outline, Muted Ink text.
- **Copied (site):** after a successful copy the button reads "Copied" for two seconds with a Running Green Wash fill, Running Green border and Running Green text, whatever its variant was, then returns. Where the clipboard is refused the source text is selected and the button says to copy it with the keyboard.
- **Hover / Focus:** background, colour and border change over 120ms ease-out, and not at all under reduced motion. Focus is a 2px Console Blue outline with a 2px offset on every interactive element.

### Command line
The signature component. Sunk Grey, Hairline border, 6px radius, a muted `$ ` before the command, one line that scrolls rather than wraps (on the site, from 640px up), and a Copy button at the right end. On the site it uses Command type, 8px padding with 20px on the left, a 16px gap and the large primary button; the code scrolls inside its own box while the button stays fixed in view. Below 640px the command drops to 14px/20px with 12px left padding and wraps, breaking anywhere, with Copy aligned to the top of the bar. The console's version uses Data type and a plain button.

**Block variant (site):** for multi-line text a person pastes, such as the agent prompt. Data Large type in a preformatted block that wraps, 16px vertical padding, the button aligned to the top, no `$` (it is a prompt, not a shell command), and a default large Copy button, so the screen keeps one blue fill.

### Property list
Uppercase mono Label over a mono value. In docs it is the console's two-column `dt`/`dd` list.

**Site variant:** the console's two-column list with a Hairline rule above and 24px padding, a 16px row gap and 32px column gap. Labels sit on the 26px line; values are sentences in Body type (sans 16px/26px, at most 72ch) with mono only on the words a reader could type. Below 640px it becomes one column, each label 12px below the previous value. Used for "Every request / Every tenant" and the install requirements.

### Facts grid (site)
The landing page's lead component: the security claim as properties. Each fact is a Label, then the value in Fact type 4px below, then one Body UI sentence in Muted Ink, then a source line: the repository path in Source type (mono 12px/16px), Muted Ink, linking to that file at the docs release and turning Console Blue on hover. A fact that a verify check covers adds a second Source line, `verify: <group>`, linking to that group in the checks table. Each fact has 20px vertical padding, 24px right padding and a Hairline rule below; the grid runs three columns at 1024px and up, two at 640px, one below. Values wrap anywhere so a long socket path never widens the page.

### Navigation
The console's top bar: Surface White, Hairline bottom border, mono `lxc-ui` wordmark at the left, nav links in Muted Ink that turn Ink on hover; the current item is Ink, semibold, with a 2px accent underline. The site's bar is 56px tall (the console's is 48px), its wordmark is Mark type (15px, the console's is 14px), and it ends with a "latest release" link to the product's latest GitHub release, in mono 13px/20px Muted Ink with a 44px hit area, turning Ink and underlined on hover (it replaced a static `v0.1.1` tag on 2026-12-02), and a default GitHub button. Below 640px the bar becomes two rows: wordmark, release link and GitHub on the 56px row, then the links on their own 44px row under a Hairline, bled to the screen edges and scrolling sideways with no visible scrollbar, the way the console's top bar scrolls.

### Tabs
The console's tab row: Muted Ink links on a Hairline baseline, the current one Ink with a 2px accent underline.

**In-page variant (site):** the tabs are anchors to the page's sections. The row sticks to the top of the viewport on a Cool Ground background, with 12px padding and Control Large type, and marks the section in view (the one whose top has passed 35% of the viewport, or the last at the bottom of the page) with the current-tab underline; the marked tab scrolls into view when the row overflows. Below 768px the row bleeds to the screen edges and scrolls sideways with no visible scrollbar. Jumps to a section land 72px below the top so the sticky row never covers a heading, and scroll smoothly only when reduced motion is off.

### Request path (site)
An ordered list of hops that shows one route through the system. Each hop is its name in Mark type (mono 600, 15px/22px) with up to three Body UI notes in Muted Ink beneath; a note that is a value (`uid 0`, `127.0.0.1:8443`) is in Data type. A 1px Strong Hairline runs through the hops with a hollow 9px circle at each one: Cool Ground fill, 1.5px Strong Hairline outline. The line stops at the last hop. At 900px and wider the hops run horizontally in equal columns with the line along their top; below 900px they stack vertically with the line down the left and 24px between hops. No arrows, no icons and no colour: the order is the meaning.

### Tables (site)
The console's table in a 10px Surface White panel with Label column headers. The site variant is for rows a person reads, not scans: 14px/22px cells, 12px by 16px padding, top-aligned, and wrapping. The first column stays mono and on one line; the explanation column is sans (at least 18rem, so it does not collapse on a phone) with mono only on the words a reader could type. The panel scrolls sideways inside itself when it must.

### Callouts
Tinted by meaning with a leading mono `i`, `!` or `×`, as in the console. The site variant sets its sentence in Body type with 16px by 20px padding, a 15px glyph on the 26px line, a 78ch measure and a semibold lead-in phrase.

### Empty states
As in the console: dashed Strong Hairline outline, Surface White, 10px radius. The site uses one, on the 404 page. The "Not in v0.1" limits grid that rendered each limit as one was removed on 2026-12-02 (Tista: a release-numbered section goes stale as releases bump), along with its landing section, its in-page tab, the Limits top-bar item and the `/docs/limits/` page.

### Footer (site)
Surface White with a Hairline top border, 96px below the last section. One row that wraps, in mono 13px/20px Muted Ink, 32px vertical padding and the page gutter at the sides: the wordmark in Ink, semibold, then links into the repository (repository, the latest release, install.sh from the latest release) plus the MIT license on `main` (the v0.1.1 tag has no LICENSE file), that turn Ink on hover, then the copyright line taken verbatim from LICENSE.

### Screenshots
Real captures of the console from the `lxc-ui` dev server at the docs release (`DOCS_RELEASE`), in the theme that matches the page, with a caption saying they show the dev server's test data. Never a drawn or mocked console. Each is a `picture` with four captures: 390px-wide captures below 640px, desktop captures above, and the dark capture of each under `prefers-color-scheme: dark`. The image sits on Surface White in a 1px Hairline frame with the large radius and no device chrome, loads lazily, and carries a full description as its alt text. One Caption (sans 13px/20px, Muted Ink, at most 68ch) follows a set of captures and names the release, the dev server and the test tenant.

### Docs pages (the runbook)
Approved 2026-12-01 (layout B, "runbook"); the contract is in `.impeccable/surfaces/src-layouts-docs-astro.md`, the classes in `src/styles/docs.css`. Every docs page is the same runbook, top to bottom:
- **Wayfinding:** mono breadcrumb (`docs / install`), then the console's tab row listing the six docs pages (How it works, Requirements, Install, Day to day, Networking, What verify checks), the current one Ink with the accent underline. On phones the tab row runs edge to edge and scrolls inside itself.
- **Opening:** Headline h1, one Lead paragraph that answers the page's question, then the page's command line where it has one. The page's main command (install, verify) takes the large primary Copy, so it is the screen's one blue button; any other copyable block (the agent prompt) uses a default Copy button. Copy buttons render only once the script runs. The command line follows the site rule (it scrolls inside itself from 640px up and wraps below); a multi-line block wraps, breaking long URLs. On phones the script scrolls the current tab into view.
- **Summary panel (`lx-panel`):** four console properties in a 10px Surface panel, divided by 1px Hairline gaps; Label over a Data-type value (Data at 14px). Four across from 900px, two by two below. Values are things a reader could check, from the README.
- **Steps (`lx-steps`):** numbered only where order matters (install phases, the request path, requirements, adding and removing a tenant). A 28px hollow number disc in Muted Ink with a Strong Hairline ring (accent when the step is the URL target), a step title, then body in Ink (not the sketch's Muted Ink: steps are the reading column). Hairline between steps. Step headings link to themselves, and a step title set in code keeps weight 600.
- **Step title (docs addition):** sans 600, 17px/24px, between Body and Title; used only for step names.
- **Body:** 880px column; prose at Body (16px/26px) and 68ch; callouts take Body type in docs; section headings are Title (20px) and link to themselves.
- **Tables:** the site table in the console panel. A row's first cell links to the row (kit commands, verify groups). Command cells do not wrap, except the Day to day table's Runs cells (`lx-cmd-cell`, at least 18.5rem wide), which break between words so the two long `lxc-uictl` LAN calls do not push Effect out of view (2026-12-02). A row with no kit command shows an em dash with a screen-reader label. Below 640px docs tables stack, each row a block and each cell led by its column's Label.
- **Flags (docs addition, 2026-12-02):** a flag such as `--range`, in a command line, a Runs cell or inline code, sits in `lx-flag` (`white-space: nowrap`) so a wrapping line never breaks it after its dashes. The copied text is unchanged.
- **Foot:** Previous and Next as Surface tiles with a Label over the page name. There is no source line: the "This page mirrors … in the lxc-ui README at v0.1.1" line was removed on 2026-12-02 (Tista: confusing and misleading). The file each page mirrors is recorded in `src/components/docs/pages.ts` only.

### Not found (site: `404.astro`)
The console's own not-found page, at reading scale: mono crumbs (`lxc-ui / not found`), a Headline h1 "Not found", then the console's empty state (dashed Strong Hairline, Surface White, 10px radius, 24px padding). Its heading is Title Small and names the address that was asked for in Data-type mono ("No page at `/docs/instal`"), wrapping anywhere; without the script it reads "No page at this address". Below it one Body sentence in Muted Ink, then, when an address is within three edits of a page's path or last segment, a "Closest match:" line with that page's link and its path in mono, then a default large "Go to the overview" button, as the console offers "Go to instances". No primary button and no status colour: a missing page is not an error state the product reported. Under it, "Pages on this site" (Title) lists every page as a Hairline-ruled row, the page's name as a link at the left and its path in Data type, Muted Ink, at the right. The column is 880px, like the docs body; the page opens 48px below the top bar (32px below 640px). It carries `noindex` and no canonical link.

### Icons and share image (site)
The favicon keeps the scaffold's mark, a square outline inside a rounded square, recoloured from `#111`/`#fff` to the tokens: an Ink (#111827) tile with a Surface White outline, and under `prefers-color-scheme: dark` an Ink dark (#e8ecf5) tile with a Cool Ground dark (#0d1322) outline, so it inverts with the OS the way the console does. `favicon.ico` (32px) is its light variant for clients that ignore SVG. `apple-touch-icon.png` (180px) and the manifest icons (192px, 512px, maskable) are the same mark full bleed on Ink, the square inside the central 50% so the platform's mask never clips it.

The share image (`social-preview.png`, 1200×630, light) is the landing page's first screen recomposed for a link preview: a Surface White bar with a 2px Hairline baseline holding the `lxc-ui` wordmark (mono 600, 32px) and `github.com/sleek-inc/lxc-ui` (mono 26px, Muted Ink; it showed the release until 2026-12-02); then on Cool Ground the landing h1 in Display weight and tracking at 70px, two lines; the lead's first sentence at 26px in Muted Ink; and three landing facts (Label over a mono 30px value) above a 2px Hairline. It shows no button and no command, since nothing in an image can be copied. `scripts/render-assets.mjs` renders every raster above from `favicon.svg` and `tokens.css`, so a new headline means running it again (a new release does not); the rasters bake in the rendering machine's system fonts.

### Page head (site)
Every page sets its title as `<page> · LXC UI`, its own description, and the same Open Graph and `summary_large_image` card tags pointing at the share image. `theme-color` follows the top bar: Surface White (#ffffff) in light, Surface dark (#151c2e) in dark. Canonical links, `og:url` and the absolute share image URL derive from `site` in `astro.config.mjs`, the production domain `https://lxc-ui.sleek-inc.app` (Tista's choice, 2026-12-01).

## Do's and Don'ts

### Do:
- **Do** take every token from the console's `tokens.json`; add site tokens only where the console has none, and record them here.
- **Do** set every security claim as a fact with its user, socket, port, file or check, in mono, with a link to where it can be confirmed.
- **Do** keep the install command one copy away, with Copy as the screen's only filled button.
- **Do** support light and dark through `prefers-color-scheme`, plus `data-theme` overrides, exactly like `tokens.css`.
- **Do** use real console screenshots from the dev server at the docs release, captioned as test data.

### Don't:
- **Don't** add web fonts, icon fonts or third-party assets without asking the user first.
- **Don't** use shadows, glows, gradients or glass.
- **Don't** put a kicker or eyebrow label above a heading.
- **Don't** use a row of same-size icon cards as the page structure, or a split hero with a product shot beside the copy.
- **Don't** show a status colour or shape for anything the product did not report.
- **Don't** use monospace for sentences or as a "technical" costume.
- **Don't** change a console token value for the site; propose the change for both, and record it here.
