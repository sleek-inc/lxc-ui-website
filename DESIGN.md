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
rounded:
  sm: "4px"
  md: "6px"
  lg: "10px"
spacing:
  space-1: "4px"
  space-2: "8px"
  space-3: "12px"
  space-4: "16px"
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
  command-line:
    backgroundColor: "{colors.surface-sunk}"
    textColor: "{colors.ink}"
    typography: "{typography.command}"
    rounded: "{rounded.md}"
    padding: "8px 8px 8px 20px"
  topbar:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-muted}"
    height: "56px"
  panel:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
  callout-info:
    backgroundColor: "{colors.accent-tint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "12px 16px"
---

# Design System: LXC UI

## Overview

**Creative North Star: "The Console, Read Aloud"**

The website is the LXC UI console speaking at reading scale. It uses the console's own design system (`lxc-ui/internal/web/static/bundle.css`, with `tokens.css` generated from `tokens.json`) and changes none of it. Where the console is dense because people operate it, the site keeps the same parts and gives them more room: a display size for the one headline, a lead paragraph, wider section spacing, a bigger command line. Every addition is additive, so the console could adopt any of them without changing a screen it already has.

The system's character comes from what the product is: a tool for operators who read install scripts before they pipe them into `sudo bash`. So the site states facts the way the console shows data, as labelled properties in monospace that a reader can copy and check. Colour is restrained: cool grey ground, white surfaces, hairline borders and one blue for the single primary action. Status colours mean what they mean in the console and nothing else.

This file records the system as of the approved direction (2026-12-01). The console tokens are normative and match `lxc-ui` v0.1.1 byte for byte. The site additions (display, headline, lead, body, fact and command type; `space-12` to `space-24`; the 56px top bar; the 44px large button) are the approved direction and get confirmed or adjusted from the built landing page by `/impeccable document`.

**Key Characteristics:**
- One brand with the console: same tokens, same component vocabulary, same mono wordmark `lxc-ui`.
- Facts set as console properties: uppercase mono label, mono value, one sans line of explanation.
- One primary action per screen, in accent blue: on the landing page it is Copy on the pinned install command.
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

### Named Rules
**The Mono Is Data Rule.** Monospace sets things a reader could type, copy or compare: commands, paths, users, ports, check names. It never sets a sentence, a headline or decoration.

## Layout

Content sits in the console's 1200px column (`content-max`), centred, with a 16px gutter on phones and 24px from 768px up. The console's spacing scale (4, 8, 12, 16, 24, 32px) runs every component; the site adds 48, 64 and 96px for the gaps between landing-page sections, with more space above a heading than below it. The landing page is a single column of console-like blocks: top bar, breadcrumb, headline, lead, command line, then sections reached from a tab row. Property lists run three columns at 1024px and up, two at 640px, one below. Command lines never wrap: they scroll horizontally inside themselves with the Copy button kept in view. Nothing scrolls the page sideways at 390px.

## Elevation & Depth

Flat, with no shadows anywhere. Depth is tonal: Cool Ground at the back, Surface White for anything that holds content or controls, Sunk Grey for command lines and hover. Hairline borders outline panels and tables; Strong Hairline outlines controls. Real console screenshots sit in a 1px Hairline frame with the large radius and no device chrome.

### Named Rules
**The Flat Console Rule.** If something needs to stand out, give it the accent, a tint or a border. Never a shadow, a glow or a gradient.

## Shapes

Gently rounded and consistent: 4px for copy targets and keyboard hints, 6px for buttons, inputs, command lines and callouts, 10px for tables, panels, empty states and screenshot frames. Borders are 1px; the current tab and nav item use a 2px accent underline. Empty states use a 1px dashed Strong Hairline. Status markers are tiny geometric shapes (8px dot, hollow square, two bars, triangle), always beside their word.

## Components

The site reuses the console's components by their class vocabulary (`lx-` in the console). Site-only variants are noted.

### Buttons
- **Shape:** 6px radius, 32px tall, 12px side padding, Body UI medium (500).
- **Primary:** Console Blue fill, On Accent text. One per screen.
- **Primary large (site):** 44px tall, 18px padding, 15px text; used for Copy on the landing-page install line, so the primary action is a real touch target.
- **Default:** Surface White, Strong Hairline outline, Ink text; Sunk Grey on hover. "Read install.sh" and the GitHub button.
- **Quiet:** no fill or outline, Muted Ink text.
- **Focus:** 2px Console Blue outline, 2px offset, on every interactive element.

### Command line
The signature component. Sunk Grey, Hairline border, 6px radius, a muted `$ ` before the command, one line that scrolls rather than wraps, and a Copy button at the right end. On the site it uses Command type and the large primary button; the console's version uses Data type and a plain button. After copying, the button reads "Copied" in Running Green for two seconds.

### Property list
Uppercase mono Label over a mono value. On the landing page each value is Fact type with one Body UI sentence in Muted Ink beneath, set in a grid separated by Hairline rules. In docs it is the console's two-column `dt`/`dd` list.

### Navigation
The console's top bar: Surface White, Hairline bottom border, mono `lxc-ui` wordmark at the left, nav links in Muted Ink that turn Ink on hover; the current item is Ink, semibold, with a 2px accent underline. The site's bar is 56px tall (the console's is 48px) and ends with the release tag in Data type and a default GitHub button. Below 640px the links move to their own horizontally scrolling row under the wordmark and GitHub, the way the console's top bar scrolls; the landing build confirms this.

### Tabs
The console's tab row: Muted Ink links on a Hairline baseline, the current one Ink with a 2px accent underline. On the landing page the tabs are in-page anchors to sections.

### Tables, callouts, empty states
As in the console: tables in a 10px Surface White panel with Label column headers and Data cells; callouts tinted by meaning with a leading mono `i`, `!` or `×`; empty states with a dashed outline, a Title heading and a muted sentence. The site renders each "Not in v0.1" limit as an empty state.

### Screenshots
Real captures of the console from the `lxc-ui` dev server at the pinned release, in the theme that matches the page, with a caption saying they show the dev server's test data. Never a drawn or mocked console.

### Docs pages (the runbook)
Approved 2026-12-01 (layout B, "runbook"); the contract is in `.impeccable/surfaces/src-layouts-docs-astro.md`, the classes in `src/styles/docs.css`. Every docs page is the same runbook, top to bottom:
- **Wayfinding:** mono breadcrumb (`docs / install`), then the console's tab row listing the six docs pages (How it works, Requirements, Install, Day to day, What verify checks, Not in v0.1), the current one Ink with the accent underline. On phones the tab row runs edge to edge and scrolls inside itself.
- **Opening:** Headline h1, one Lead paragraph that answers the page's question, then the page's command line where it has one. The page's main command (install, verify) takes the large primary Copy, so it is the screen's one blue button; any other copyable block (the agent prompt) uses a default Copy button. Copy buttons render only once the script runs. The command line keeps the site rule and scrolls inside itself on phones; a multi-line block wraps, breaking long URLs. On phones the script scrolls the current tab into view.
- **Summary panel (`lx-panel`):** four console properties in a 10px Surface panel, divided by 1px Hairline gaps; Label over a Data-type value (Data at 14px). Four across from 900px, two by two below. Values are things a reader could check, from the README.
- **Steps (`lx-steps`):** numbered only where order matters (install phases, the request path, requirements, adding and removing a tenant). A 28px hollow number disc in Muted Ink with a Strong Hairline ring (accent when the step is the URL target), a step title, then body in Ink (not the sketch's Muted Ink: steps are the reading column). Hairline between steps. Step headings link to themselves, and a step title set in code keeps weight 600.
- **Step title (docs addition):** sans 600, 17px/24px, between Body and Title; used only for step names.
- **Body:** 880px column; prose at Body (16px/26px) and 68ch; callouts take Body type in docs; section headings are Title (20px) and link to themselves.
- **Tables:** the site table in the console panel. A row's first cell links to the row (kit commands, verify groups). Command cells never wrap; below 640px docs tables stack, each row a block and each cell led by its column's Label.
- **Limits:** each "Not in v0.1" item is a dashed empty state, two columns from 768px.
- **Foot:** a muted line naming the README section the page mirrors, linked at the pinned release, then Previous and Next as Surface tiles with a Label over the page name.

## Do's and Don'ts

### Do:
- **Do** take every token from the console's `tokens.json`; add site tokens only where the console has none, and record them here.
- **Do** set every security claim as a fact with its user, socket, port, file or check, in mono, with a link to where it can be confirmed.
- **Do** keep the pinned install command one copy away, with Copy as the screen's only filled button.
- **Do** support light and dark through `prefers-color-scheme`, plus `data-theme` overrides, exactly like `tokens.css`.
- **Do** use real console screenshots from the dev server at the pinned release, captioned as test data.

### Don't:
- **Don't** add web fonts, icon fonts or third-party assets without asking the user first.
- **Don't** use shadows, glows, gradients or glass.
- **Don't** put a kicker or eyebrow label above a heading.
- **Don't** use a row of same-size icon cards as the page structure, or a split hero with a product shot beside the copy.
- **Don't** show a status colour or shape for anything the product did not report.
- **Don't** use monospace for sentences or as a "technical" costume.
- **Don't** change a console token value for the site; propose the change for both, and record it here.
