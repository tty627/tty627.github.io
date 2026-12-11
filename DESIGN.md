---
name: Tianye Tan (tty627.github.io)
description: Two-column technical monograph design system pairing a pinned cool-gray identity rail with tabular monospace engineering evidence.
colors:
  accent: "#2563eb"
  accent-hover: "#1d4ed8"
  canvas-white: "#ffffff"
  surface-rail: "#f8f9fa"
  ink-primary: "#111827"
  ink-body: "#374151"
  ink-muted: "#4b5563"
  ink-subtle: "#525b68"
  rule-hairline: "#e5e7eb"
  rule-strong: "#cbd5e1"
typography:
  display:
    fontFamily: "\"Asta Sans\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", \"PingFang SC\", \"Hiragino Sans GB\", \"Noto Sans SC\", sans-serif"
    fontSize: "clamp(26px, 2.53vw, 37px)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "\"Asta Sans\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", \"PingFang SC\", \"Hiragino Sans GB\", \"Noto Sans SC\", sans-serif"
    fontSize: "clamp(26px, 2.35vw, 34px)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "\"Asta Sans\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", \"PingFang SC\", \"Hiragino Sans GB\", \"Noto Sans SC\", sans-serif"
    fontSize: "clamp(16.5px, 1.42vw, 21px)"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body:
    fontFamily: "\"Asta Sans\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", \"PingFang SC\", \"Hiragino Sans GB\", \"Noto Sans SC\", sans-serif"
    fontSize: "clamp(14.5px, 1.15vw, 16px)"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "\"JetBrains Mono\", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "clamp(13px, 1.12vw, 16.5px)"
    fontWeight: 500
    lineHeight: 1.55
    letterSpacing: "0.04em"
  mono-data:
    fontFamily: "\"JetBrains Mono\", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "clamp(12.5px, 1.04vw, 15px)"
    fontWeight: 400
    lineHeight: 1.72
    fontFeature: "\"tnum\" 1"
rounded:
  focus: "3px"
  sm: "4px"
  avatar-inner: "7px"
  md: "8px"
  avatar-outer: "10px"
spacing:
  xs: "8px"
  sm: "14px"
  md: "20px"
  lg: "clamp(24px, 3.12vw, 56px)"
  xl: "clamp(32px, 3.35vw, 52px)"
  main-inset-left: "clamp(28px, 2.98vw, 56px)"
  main-inset-right: "clamp(24px, 2.83vw, 52px)"
components:
  route-nav-link:
    textColor: "{colors.ink-muted}"
    height: "36px"
  route-nav-link-active:
    textColor: "{colors.accent}"
    height: "36px"
  rail-index-link:
    textColor: "{colors.ink-muted}"
  rail-index-link-active:
    textColor: "{colors.ink-primary}"
  inline-action-link:
    textColor: "{colors.accent}"
  inline-action-link-hover:
    textColor: "{colors.accent-hover}"
  evidence-cell:
    backgroundColor: "{colors.surface-rail}"
    textColor: "{colors.ink-body}"
    typography: "{typography.mono-data}"
    rounded: "{rounded.md}"
    padding: "clamp(15px, 1.4vw, 21px) clamp(16px, 1.5vw, 23px)"
  avatar-frame:
    backgroundColor: "{colors.canvas-white}"
    rounded: "{rounded.avatar-outer}"
    padding: "2px"
    size: "clamp(88px, 8.04vw, 124px)"
  skip-link:
    backgroundColor: "{colors.ink-primary}"
    textColor: "{colors.canvas-white}"
    rounded: "{rounded.sm}"
    padding: "8px 14px"
  system-row:
    backgroundColor: "{colors.canvas-white}"
    textColor: "{colors.ink-muted}"
    padding: "clamp(21px, 1.9vw, 28px) 0 clamp(20px, 1.88vw, 28px)"
  experience-row:
    backgroundColor: "{colors.canvas-white}"
    textColor: "{colors.ink-primary}"
  spec-row:
    backgroundColor: "{colors.canvas-white}"
    textColor: "{colors.ink-body}"
    padding: "14px 0"
---

# Design System: Tianye Tan (tty627.github.io)

## Overview

**Creative North Star: "The Two-Column Engineering Monograph"**

This design system establishes a formal, zero-gimmick technical monograph for Tianye Tan (`谭天晔 / @tty627`). Every primary route (`/`, `/projects/`, `/about/`) shares one quiet structural split: a full-height cool-gray left identity rail containing a sticky inner stack—holding the framed GitHub avatar, affiliation summary, scroll-spied section index, and direct profile links—divided by a continuous `1px` hairline from a pure white evidence column where engineering work leads immediately without a promotional banner.

The system is intentionally light-mode-only (`color-scheme: light`), high-legibility, and flat. Rather than leaning on SaaS hero gradients, pill badges, drop shadows, or glass blur, it organizes dense engineering claims through harmonized typographic hierarchy, crisp `1px` neutral hairlines, and vertically centered tabular monospace evidence cells seated directly beside each featured system. A matching Hexo Fluid override stylesheet and theme config carry the same neutral palette (`#ffffff`, `#f8f9fa`, `#e5e7eb`), hairline dividers, and self-hosted fonts onto fallback `/404.html` and future `/notes/` routes so the entire static site speaks one visual language.

Confirmed visual rejections include all discarded anime backdrops, art galleries, novelty quote switchers, and easter-egg chrome, alongside generic marketing hero sections, decorative shadows, gradients, raw Unicode link glyphs, icon fonts, and ornamental scroll animations.

**Key Characteristics:**
- Asymmetric two-column monograph shell (`32.59%` full-height cool-gray rail with a `100vh` sticky inner column / `minmax(0, 1fr)` white evidence field) unified across `/`, `/projects/`, and `/about/`.
- Single chromatic accent—Action Cobalt (`#2563eb`)—confined strictly to interactive links, active route state, text selection, and focus outlines.
- Self-hosted variable `Asta Sans` paired with `JetBrains Mono` (`tabular-nums`) across tightly harmonized fluid `clamp()` bands separating narrative prose from dates, section headings, benchmarks, and CI counts.
- Flat, zero-shadow depth architecture relying exclusively on tonal plane separation (`#ffffff` vs. `#f8f9fa`) and `1px` structural hairlines (`#e5e7eb` → `#cbd5e1` on hover).
- Sub-200ms deceleration micro-motion (`150ms–180ms`, `cubic-bezier(0.16, 1, 0.3, 1)`), inline SVG directional arrows everywhere, bottom-aware scroll-spy, full `prefers-reduced-motion: reduce` collapse, and WCAG AA contrast across every ink tier.

## Colors

A strictly light-mode neutral palette calibrated along a single cool slate-blue hue axis (`248°–265°` OKLCH), anchored by pure white paper, cool-gray inset planes, four calibrated slate-ink weights, `1px` neutral structural hairlines (`#e5e7eb` resting, `#cbd5e1` interactive), and one cobalt blue accent reserved solely for interaction.

### Primary
- **Action Cobalt** (`#2563eb`): Interactive utility links in the identity rail, inline repository and artifact links, archive CTA, active top-route navigation indicator (`aria-current="page"`), specification-list hyperlinks, inline prose links, text selection background, text caret, and `2px` keyboard `:focus-visible` outlines. Achieves `5.17:1` contrast on Pure Paper White and `4.95:1` on Cool Monograph Gray (WCAG AA).
- **Deep Cobalt** (`#1d4ed8`): Hover state for Action Cobalt links alongside a `1px` underline offset by `4px`.

### Neutral
- **Pure Paper White** (`#ffffff`): Right-hand monograph content field, inner `2px` mat around the framed avatar, reversed text on selection highlights and the keyboard skip link, Hexo Fluid content board background, and white monogram strokes in the site favicon.
- **Cool Monograph Gray** (`#f8f9fa`): Full-height left identity rail plane, bordered tabular monospace evidence cells, custom scrollbar track, inline code fills, and Hexo Fluid navbar and header surfaces.
- **Deep Slate Ink** (`#111827`): Primary identity display name, subpage `<h1>` headlines, experience and system titles, active left-rail section index, keyboard skip-link container fill, and favicon background tile (`≥16.9:1` contrast on both surface planes).
- **Charcoal Body Ink** (`#374151`): Identity rail affiliation stack, tabular evidence cell lines, specification-list values, and long-form biographical prose (`≥9.8:1` contrast).
- **Muted Slate Ink** (`#4b5563`): Inactive top-route and rail-index links, experience summaries, system descriptions, detail bullets, and footer navigation links (`≥7.2:1` contrast).
- **Quiet Metadata Ink** (`#525b68`): Secondary Chinese/handle subtitle, uppercase monospace `<h2>` section headings, right-aligned monospace date spans, specification-list terms, section notes, and footer copyright (`≥6.58:1` contrast).
- **Structural Hairline** (`#e5e7eb`): Continuous `1px` full-height vertical rail divider, horizontal rail divider, route-bar bottom border, section and system row dividers, specification row dividers, resting evidence-cell border, avatar outer frame border, and synced Hexo Fluid board/code/theme borders.
- **Interactive Hairline** (`#cbd5e1`): Deepened `1px` border on tabular evidence cells when hovering their parent system row, and custom scrollbar thumb fill.

### Named Rules
**The Cobalt-For-Action Rule.** Action Cobalt (`#2563eb`) is reserved strictly for clickable links, active top-level route indicators (`aria-current="page"`), text selection, and keyboard focus rings—never for decorative pills, filled banners, or static headings.

**The Two-Plane Neutral Split Rule.** Separate structural zones by shifting only between Pure Paper White (`#ffffff`) and Cool Monograph Gray (`#f8f9fa`) across a `1px` Structural Hairline (`#e5e7eb`), never via saturated color fills or background gradients.

## Typography

**Display Font:** `Asta Sans` (self-hosted variable WOFF2, Latin, weights `300–800`, `font-display: swap`; fallback: `-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", sans-serif`)
**Body Font:** `Asta Sans` (same self-hosted neo-grotesque stack, pairing Latin precision with clean CJK system fallbacks for `谭天晔`)
**Label/Mono Font:** `JetBrains Mono` (self-hosted variable WOFF2, Latin and Latin-Ext, weights `300–700`, `font-display: swap`; fallback: `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`)

**Character:** Crisp neo-grotesque prose balanced against strictly utilitarian tabular monospace across harmonized fluid `clamp()` caps so wide desktop viewports stay calm and proportionate. Tight negative display tracking (`-0.02em`) anchors identity and page titles, while generous line-height (`1.72`) and tabular figures (`font-variant-numeric: tabular-nums`) keep stacked benchmark and stack metrics effortlessly scannable.

### Hierarchy
- **Display** (`700`, `clamp(26px, 2.53vw, 37px)`, `1.15`, `-0.02em`): Primary identity name (`Tianye Tan`) in the left rail (`<h1>` on `/`, linked `<p>` on subpages).
- **Headline** (`700`, `clamp(26px, 2.35vw, 34px)`, `1.2`, `-0.02em`): Subpage `<h1>` lead titles (`Projects`, `About`) sitting directly above concise `66ch` lead intros.
- **Title** (`600`, `clamp(16.5px, 1.42vw, 21px)`, `1.3`–`1.32`, `-0.01em`): Experience roles and featured system titles (`<h3>`). Secondary internship sub-headings (`<h4>`) step down to `clamp(15px, 1.2vw, 16.5px)` at weight `600`.
- **Body** (`400`, base `clamp(14.5px, 1.15vw, 16px)` at `1.55`): Base page body, subpage intros (`1.65`), and long-form biographical paragraphs (`1.68`, `max-width: 68ch`). Experience summaries, system descriptions (`max-width: 39ch`), and specification values sit harmoniously at `clamp(14px, 1.14vw, 16.5px)` (`1.5`–`1.55`); detail bullets and sub-item prose sit at `clamp(14px, 1.12vw, 15.5px)` (`1.6`); identity rail copy and primary navigation sit at `clamp(14px, 1.18vw, 17px)` (`1.38`–`1.46`); inline artifact links sit at `clamp(13px, 1.05vw, 15.5px)`.
- **Label** (`500`, `clamp(13px, 1.12vw, 16.5px)`, `1.55`, `0.04em`, uppercase `JetBrains Mono`): Structural `<h2>` section headings (`EXPERIENCE`, `SELECTED SYSTEMS`, `SKILLS & INTERESTS`, `FEATURED SYSTEMS`, `BACKGROUND`). Key-value specification terms (`<dt>`) use sentence-case `JetBrains Mono` at `clamp(12.5px, 1vw, 14.5px)`, weight `500`, and section notes sit at `clamp(13.5px, 1.08vw, 14.5px)`.
- **Mono Data** (`400`, `clamp(12.5px, 1.04vw, 15px)`, `1.72`, `tabular-nums`): Tabular evidence cell metrics, stack labels, and scope boundaries. Experience date spans sit at `clamp(13.5px, 1.12vw, 16.5px)` (`tabular-nums`), and monograph footer copyright uses `clamp(12.5px, 1vw, 13.5px)` (`tabular-nums`).

### Named Rules
**The Tabular Evidence Rule.** Use `JetBrains Mono` with `font-variant-numeric: tabular-nums` exclusively for structural metadata and verifiable facts—uppercase `<h2>` section headings, right-aligned date spans, specification keys, benchmark/CI evidence cells, and footer copyright—keeping narrative prose in `Asta Sans`.

**The Constrained Measure Rule.** Cap narrative prose and summaries at `66ch–68ch` (`39ch` in left system descriptions beside evidence cells and `24vw` for desktop rail affiliations, expanding to `56ch` on mobile) so wide viewports never stretch sentences into fatiguing horizontal runs.

## Layout

The site runs on a full-bleed asymmetric CSS Grid without a boxed outer wrapper: on desktop (`>960px`), the left identity rail spans `32.59%` of viewport width beside a `minmax(0, 1fr)` white content column. To keep the cool-gray rail plane and `1px` vertical hairline unbroken down tall pages while keeping identity controls pinned on scroll, the outer rail stretches the full document height (`align-self: stretch; background: #f8f9fa; border-right: 1px solid #e5e7eb`) and wraps a sticky inner container (`position: sticky; top: 0; min-height: 100vh`) across `/`, `/projects/`, and `/about/`. (The shipped `32.59%` track matches the approved comp's proportion rather than the approximate `28%` estimate in the initial surface brief.)

Fluid viewport-clamped insets govern horizontal and vertical breathing room:
- **Sticky rail padding**: `clamp(28px, 3.2vw, 48px)` top, `clamp(24px, 3.12vw, 56px)` horizontal, `clamp(28px, 2.9vw, 44px)` bottom; internal horizontal divider inset by `clamp(22px, 2.2vw, 32px)` vertically.
- **Main column padding**: `clamp(28px, 2.98vw, 56px)` left, `clamp(24px, 2.83vw, 52px)` right, `clamp(56px, 5vw, 84px)` bottom.
- **Top route bar**: Fluid height `clamp(65px, 6.77vw, 102px)`, right-aligned links with `clamp(22px, 2.55vw, 40px)` gap, bounded by a `1px` bottom hairline.
- **Document sections**: Each major section band uses `clamp(32px, 3.35vw, 52px)` top padding, `clamp(32px, 3.52vw, 54px)` bottom padding, and a `1px` bottom hairline omitted on the last section.
- **System rows**: Internal two-column grid (`minmax(0, 1fr) 48.8%`) with `align-items: center`, `clamp(20px, 2.4vw, 38px)` horizontal gap, symmetric vertical padding (`clamp(21px, 1.9vw, 28px)` top, `clamp(20px, 1.88vw, 28px)` bottom; first row `padding-top: 0`, `padding-bottom: clamp(16px, 1.45vw, 24px)`), and `1px` bottom hairlines between items.
- **Specification lists**: Key-value `<dl>` grid (`minmax(140px, 26%) minmax(0, 1fr)`) with `12px clamp(20px, 2.4vw, 36px)` gap and `14px` vertical padding (`padding-top: 0` on the first row; `border-bottom: 0` while preserving `padding-bottom: 14px` on the last row).
- **Scroll & anchor cadence**: Smooth anchor scrolling (`scroll-behavior: smooth`, disabled under reduced motion) with `scroll-padding-top: 28px`, slim `8px` custom scrollbars, and `IntersectionObserver` scroll-spy (`rootMargin: "-10% 0px -65% 0px"`, `threshold: 0`) paired with a passive bottom-of-page scroll guard (`window.scrollY + window.innerHeight >= doc.scrollHeight - 24`) so final sections always activate reliably.

### Responsive Behavior (`max-width: 960px`)
Below `960px`, the monograph collapses cleanly into a single-column document (`grid-template-columns: 1fr`):
- The outer identity rail drops its right border in favor of a `1px` bottom hairline, while the inner sticky column unsticks (`position: static; min-height: auto; padding: 28px 20px 24px`) and shrinks the square avatar to `84px × 84px`.
- Both the section index and external utility links switch from vertical stacks to wrapping horizontal rows (`gap: 10px 20px`).
- Main column padding tightens to `0 20px 56px`; the route bar left-aligns at `56px` height with `24px` link spacing.
- Experience headers, system rows (`1fr`, `12px` gap, `20px` vertical padding), and key-value specification rows (`1fr`, `4px` gap) stack vertically so tabular evidence cells remain full-width and legible without horizontal overflow.

### Named Rules
**The Asymmetric Monograph Split Rule.** Desktop viewports (`>960px`) hold a full-height `32.59%` cool-gray identity rail (housing a `100vh` sticky inner column) beside a `minmax(0, 1fr)` white evidence column separated by one continuous `1px` hairline, collapsing at `960px` into a single-column document where the rail unsticks and horizontal rules take over.

## Elevation & Depth

This system uses **zero drop shadows** (`box-shadow: none`), zero blur or backdrop filters, and zero elevated floating cards. All content lives on a single calm z-plane where hierarchy is conveyed purely through flat tonal layering (`#f8f9fa` cool-gray planes seated beside or inset into `#ffffff` paper) and `1px` hairline strokes (`#e5e7eb` at rest, shifting to `#cbd5e1` on interactive hover).

The sole positioned overlay in the entire system is the keyboard-accessible skip link (`position: fixed; z-index: 100`), which stays translated off-canvas (`translateY(-180%)`) until keyboard `:focus` slides it cleanly into the top-left corner (`top: 12px; left: 12px`).

### Named Rules
**The Zero-Shadow Hairline Rule.** Every surface sits flat on a single z-plane with zero `box-shadow`, gradient depth, or backdrop blur; visual separation and hover response come strictly from tonal plane contrast (`#ffffff` vs. `#f8f9fa`) and `1px` hairline deepening (`#e5e7eb` → `#cbd5e1`).

## Shapes

Structural planes are razor-sharp (`0px` radius on the full-bleed identity rail, content column, route bar, and horizontal dividers), while self-contained insets receive restrained, calibrated corner radii:

- **Focus outline** (`3px` radius): Applied to `a:focus-visible` and `button:focus-visible` alongside `2px solid #2563eb` and `3px` outline offset.
- **Compact utility surfaces** (`4px` radius): Keyboard skip link, custom scrollbar thumb, and Hexo Fluid inline `<code>` spans.
- **Bordered inset panels** (`8px` radius): Tabular monospace evidence cells and the Hexo Fluid content board (`#board`).
- **Concentric avatar frame** (`10px` outer / `7px` inner): Square avatar container with `1px solid #e5e7eb` border, `2px` white inner mat, and `7px` inner image radius so outer and inner arcs stay concentric (`10px - 3px = 7px`).
- **Site monogram icon**: Rounded dark slate tile (`#111827`, `rx="14"` on `64×64` favicon; `rx="36"` on `180×180` touch icon) carrying a white geometric `TT` glyph.
- **Directional arrows**: Every external and directional action across `/`, `/projects/`, and `/about/` uses an inline `11px–12px` stroke SVG (`viewBox="0 0 12 12"`, `stroke="currentColor"`, `stroke-width="1.35"`, round linecap and linejoin)—diagonal outward for external destinations and right-pointing for internal route jumps—nudging `translate(1.5px, -1.5px)` over `160ms cubic-bezier(0.16, 1, 0.3, 1)` on link hover. No Unicode link glyphs, icon libraries, emojis, or decorative illustrations.

### Named Rules
**The Concentric Corner Rule.** Keep layout planes sharp-edged (`0px`), reserve modest rounding for self-contained insets (`8px` evidence cells, `4px` utility chips/code), and match nested container radii mathematically (`10px` outer frame over a `2px` mat and `1px` border wrapping a `7px` inner image).

## Components

The system purposefully omits filled marketing buttons, pill tag clouds, and form inputs—none exist in the shipped site. Interaction is delivered through typographic navigation links, inline cobalt repository actions, bordered tabular evidence cells, and structured monograph rows. All interactive transitions use `cubic-bezier(0.16, 1, 0.3, 1)` across `150ms–180ms` and collapse to `0.01ms` (`scroll-behavior: auto`) under `@media (prefers-reduced-motion: reduce)`.

### Navigation
Quiet, border-anchored text navigation separated into route-level, section-level, and footer tiers.
- **Top Route Bar**: Right-aligned flex row (`Overview`, `Projects`, `About`) inside a `clamp(65px, 6.77vw, 102px)` header above a `1px solid #e5e7eb` rule. Links maintain a `36px` minimum hit height, sit in Muted Slate Ink (`#4b5563`, weight `400`), transition to Deep Slate Ink (`#111827`) over `150ms` on hover, and mark the current page (`aria-current="page"`) in Action Cobalt (`#2563eb`, weight `500`). Left-aligns at `56px` height below `960px`.
- **Identity Rail Section Index**: Vertical anchor stack (`gap: clamp(11px, 1.05vw, 16px)`) inside the sticky rail below its horizontal divider. Inactive anchors use `#4b5563`; the scroll-spied active section (`.is-active` / `aria-current="location"`, backed by `IntersectionObserver` plus a `24px` bottom-of-page scroll guard) shifts to Deep Slate Ink (`#111827`, weight `600`). Wraps horizontally below `960px`.
- **Monograph Footer Navigation**: Flex-wrap footer bar topped by a `1px solid #e5e7eb` hairline, pairing a `JetBrains Mono` copyright line (`#525b68`) with `#4b5563` utility links that shift to `#2563eb` with underline on hover.
- **Hexo Fluid Bridge**: Fallback `/404.html` and future `/notes/` templates inherit a flat `#f8f9fa` navbar (`min-height: 64px`, `1px solid #e5e7eb` bottom rule, `box-shadow: none`) and `#ffffff` bordered reading board (`8px` radius, `1px solid #e5e7eb`).

### Links & Action Controls
Unboxed cobalt typographic controls paired with crisp stroke SVGs—no filled button chrome anywhere outside the keyboard-only skip link.
- **Rail Utility Links & Inline Artifact Links**: Inline-flex text links (`gap: 4px–5px`) in Action Cobalt (`#2563eb`), transitioning over `150ms` to Deep Cobalt (`#1d4ed8`) with a `1px` underline (`text-underline-offset: 4px`). Directional links append an `11px–12px` inline stroke SVG arrow that translates `(1.5px, -1.5px)` over `160ms` on hover.
- **Archive CTA Link**: Border-top separated footer link beneath Selected Systems (`weight: 500`, `#2563eb` → `#1d4ed8` with inline forward arrow SVG).
- **Keyboard Skip Link**: Solid Deep Slate Ink (`#111827`) rectangle (`4px` radius, `8px 14px` padding, `#ffffff` `13px` weight `500` text, `1px solid #111827` border), translated `-180%` off-screen until keyboard `:focus` reveals it over `160ms`.

### Tabular Evidence Cell
The system's signature proof container: a calm, boxed engineering ledger entry sitting vertically centered beside every featured system claim.
- **Corner Style**: Modestly rounded (`8px` radius).
- **Background**: Cool Monograph Gray (`#f8f9fa`).
- **Border**: `1px solid #e5e7eb` at rest, transitioning over `180ms` to `#cbd5e1` when hovering the enclosing system row.
- **Shadow Strategy**: Flat, zero shadow (see Elevation & Depth).
- **Internal Padding & Type**: `clamp(15px, 1.4vw, 21px) clamp(16px, 1.5vw, 23px)` around stacked block lines (`JetBrains Mono`, `clamp(12.5px, 1.04vw, 15px)`, `tabular-nums`, line-height `1.72`, Charcoal Body Ink `#374151`).

### System Monograph Row
Two-column evidence-beside-claim row organizing featured projects and internship artifacts.
- **Layout**: Asymmetric grid (`minmax(0, 1fr) 48.8%`, `align-items: center`, `clamp(20px, 2.4vw, 38px)` gap, `clamp(21px, 1.9vw, 28px)` top / `clamp(20px, 1.88vw, 28px)` bottom padding) separated by `1px solid #e5e7eb` bottom hairlines (omitted on the final row).
- **Left Column**: Flex-wrap header pairing a plain `600`-weight system title (`#111827`) with primary inline cobalt repository/artifact links (for single-repo systems like `AI Airlock`, `Octopus`, and `Pintos`), followed by a `39ch`-capped description (`#4b5563`, line-height `1.52`). Multi-repository systems (`DeepSeek Harness Plugins`, `LLM Model Audit Toolkit`) and secondary commit/methodology actions sit neatly in a wrapping sub-link row (`margin-top: 10px`, `gap: 8px 16px`) beneath the description.
- **Right Column**: Tabular Evidence Cell carrying stack, frozen benchmark numbers, CI counts, or explicit scope limits. Stacks below the description at `≤960px`.

### Experience Row & Key-Value Specification List
Structured typographic rows for work history, education, skills, and contact records.
- **Experience Row**: Baseline-aligned flex header pairing a `600`-weight role title (`#111827`) with a right-aligned non-shrinking `JetBrains Mono` date range (`#525b68`, `tabular-nums`), followed by an optional `68ch` summary (`#4b5563`) or sub-item detail blocks (`<h4>` + `18px`-indented bullet lists). Stacks header vertically at `≤960px`.
- **Key-Value Specification List**: Semantic `<dl>` grid (`minmax(140px, 26%) minmax(0, 1fr)`) pairing `JetBrains Mono` `<dt>` keys (`#525b68`, weight `500`) with `Asta Sans` `<dd>` values (`#374151`, inline-flex cobalt links `#2563eb` with `5px` icon gap), separated by `1px solid #e5e7eb` hairlines (`14px` vertical padding; final row drops the border while keeping `padding-bottom: 14px`). Stacks to `1fr` at `≤960px`.

### Framed Identity Avatar
Understated personal identifier anchored at the top-left of the sticky identity rail.
- **Dimensions**: `clamp(88px, 8.04vw, 124px)` square on desktop (`84px × 84px` below `960px`).
- **Treatment**: `1px solid #e5e7eb` border, `2px` Pure Paper White inner mat, concentric `10px` outer / `7px` inner border radii, `object-fit: cover`. Serves as the sole personal raster image across the entire site.

### Named Rules
**The Evidence-Beside-Claim Rule.** Every featured system row pairs concise technical scope on the left with a vertically centered, bordered tabular monospace evidence cell on the right (`48.8%` track on desktop), keeping measured benchmarks, CI results, and verification boundaries scannable beside the claim.

## Do's and Don'ts

### Do:
- **Do** enforce **The Cobalt-For-Action Rule** by restricting `#2563eb` (and `#1d4ed8` on hover) exclusively to links, active route indicators (`aria-current="page"`), text selection, caret, and `2px` `:focus-visible` outlines.
- **Do** set every benchmark metric, CI count, date span, specification key, and uppercase `<h2>` section heading in self-hosted `JetBrains Mono` with `font-variant-numeric: tabular-nums`.
- **Do** pair every featured system description (`max-width: 39ch`) beside a vertically centered, bordered Cool Monograph Gray (`#f8f9fa`) Tabular Evidence Cell (`1px solid #e5e7eb`, `8px` radius) that states concrete outcomes alongside explicit scope boundaries.
- **Do** use inline `11px–12px` stroke SVGs (`stroke-width="1.35"`) for every directional link arrow so hover micro-motion (`translate(1.5px, -1.5px)`, `160ms`) and stroke crispness remain consistent across every route and platform.
- **Do** preserve the unified two-column monograph shell (`32.59%` full-height rail with sticky inner column / `1fr` white column, stacking cleanly at `max-width: 960px`) across all top-level routes and mirror its tokens (`#ffffff`, `#f8f9fa`, `#e5e7eb`, `#111827`, `#2563eb`) in the Hexo Fluid bridge stylesheet and config.
- **Do** maintain WCAG AA contrast (`≥4.5:1`) on every ink tier, keep bottom-of-page scroll-spy active for terminal sections, and respect `@media (prefers-reduced-motion: reduce)` by collapsing transitions to `0.01ms` and disabling smooth scrolling.

### Don't:
- **Don't** add `box-shadow`, glassmorphism (`backdrop-filter`), background gradients, or floating elevated cards—depth belongs exclusively to flat tonal plane contrast (`#ffffff` vs. `#f8f9fa`) and `1px` hairlines (`#e5e7eb` → `#cbd5e1`).
- **Don't** introduce filled pill buttons, colored tech-stack tag clouds, promotional hero banners, or decorative eyebrow kickers above headings.
- **Don't** use raw Unicode arrow glyphs (`↗`, `→`), emojis, or external icon font packages in place of the crisp `11px–12px` inline stroke SVG arrow on interactive links.
- **Don't** reintroduce anime backdrops, decorative illustrations, quote switchers, or easter-egg animations; the framed GitHub avatar is the sole personal raster identifier.
- **Don't** add dark-mode toggles, secondary saturated accent colors, or page-load entrance animations that break the calm monograph reading cadence.
- **Don't** place `/notes/` in the primary top navigation bar while zero posts are published, or expose unpublished personal details outside the approved public boundaries.
