# design.md — Portfolio Design System & Execution Spec

> Persona: **Design Engineer / Creative Technologist** — Software Developer × 2D Artist.
> Stack: React 19 + TypeScript + Vite + Tailwind CSS v4 + Framer Motion + lucide-react.
> Scope: visual concept, tokens, motion, component architecture, wireframes. No code changes in this document — it is the build contract.

---

## 1. Research Synthesis (2026)

What the research says, and what we take from it:

| Trend | Evidence | What we adopt | What we reject |
|---|---|---|---|
| **Blueprint / technical grid** is the dominant "engineer signal" | Blueprint graphic design returns as a calm, structured counter-trend to loud gradients; thin 1–2px lines, mono type, 2-color palettes, exploded diagrams, annotation markers | SYSTEM/X-RAY mode: blueprint grid, crosshairs, connector lines, dashed flows, mono annotations | Making grid visible first (keep ≤ 10–15% opacity); gratuitous "Vercel clone" hero |
| **Motion is a brand layer, not polish** | 2026 motion UX: spring physics on controls, scroll-linked reveals, choreographed state transitions, motion tokens; `prefers-reduced-motion` is mandatory | Named motion tokens, spring-based toggles/drawer, choreographed ART↔SYSTEM transition | Motion overload; animating layout properties; bounce on serious controls |
| **Dark mode with jewel/near-black depth** | Envato 2026: mid-tone blue/navy darks beat pure black and avoid halation | `#0B1120` canvas, layered surfaces `#111827` / `#0F172A` | Pure `#000` backgrounds |
| **Color branding (one owned accent)** | 2026 color branding: one signature hue + neutral cast | Royal Blue `#1D4ED8` + Hydro Cyan `#0284C7` as owned identity; cyan/sky is the X-ray echo | Multi-hue gradient soup, purple AI gradients |
| **Hybrid / human-made portfolios** | Envato 2026: work first, human craft, AI filler reads thin; illustration portfolios lead with the art | Real 2D artwork in StudioShowcase + Sketchbook drawer; art is the hero of ART mode | Emoji placeholders, stock-illustration filler |
| **Minimalism + texture** | Structured layouts, generous whitespace, subtle paper/grain texture | Art mode uses warm paper-tint surfaces and optional 2% noise; strict 12-col grid | Decorative cards inside cards, glassmorphism stacks |
| **Gamified navigation — lightly** | Micro-interactions guide attention; complex puzzles hurt UX | Hover X-ray on cards, coordinate readout, sketchbook as "tool drawer" | Blocking interactions or hidden nav |

**Trends intentionally avoided (anti-template guardrails):**
- Purple-to-pink AI gradients, floating glow blobs, generic "AI-powered" copy.
- Centered hero with two pill buttons and a 3-card feature row.
- Glassmorphism everywhere; oversized rounded `rounded-3xl` everything.
- Identical cards for Engineering and Art (the two disciplines must look *different*).
- Animation with no function; animations that don't have a reduced-motion variant.

**Positioning statement used across copy:**
> "Full-Stack Engineer // Visual Artist" — *Building reliable systems with expressive interfaces.*

---

## 2. Core Concept — Dual Mode

The portfolio is one document with two **visual operating modes**. The mode switch is the signature interaction, not a gimmick: it reframes the same content as either **artifact** (ART/UI) or **schematic** (SYSTEM/X-RAY).

### 2.1 Mode A — `ART / UI` (default, light)

- **Mood**: editorial studio, printed portfolio, crisp paper, confident ink.
- **Canvas**: `#F8FAFC`, white surfaces, hairline slate borders.
- **Accents**: Royal Blue `#1D4ED8` (primary action / identity), Hydro Cyan `#0284C7` (secondary / links / data), soft tint `#EFF6FF`.
- **Geometry**: generous radii (12–24px on media), soft elevation, images lead.
- **Typography balance**: Plus Jakarta Sans display + body; mono used as *editorial captions/coordinates*, not paragraphs.
- **Signature details**: section numbers (`01 //`), coordinate HUD on hero canvas, color swatch row, "LAYER 01: CHARACTER" tags, paper-grain overlay at 2–3%.

### 2.2 Mode B — `SYSTEM / X-RAY` (dark, blueprint)

- **Mood**: architectural cyanotype / CAD viewport / diagnostic overlay.
- **Canvas**: `#0B1120`; panels `#111827` and `#0F172A`; never pure black.
- **Accents**: Sky `#38BDF8` (primary lines/active), Blue `#60A5FA` (secondary), Deep Blue `#1E3A8A` (borders), Signal Green `#22C55E` (status).
- **Geometry**: radii tighten (card 8px, controls 4–6px), 1px luminous borders, inset highlight, glow elevation instead of drop shadows.
- **Texture**: blueprint grid — minor 24px lines at `rgba(56,189,248,0.07)`, major 120px at `rgba(56,189,248,0.12)`; crosshair registration marks at major intersections; corner brackets on cards; ruler ticks on section edges.
- **Typography balance**: mono becomes first-class for labels, metrics, node names, coordinates; sans stays for headings/body.
- **Signature details**: animated dashed data-flow connectors, node pulse rings, pointer spotlight, "SYSTEM ONLINE" status, x-ray buttons on cards.

### 2.3 Hard separation between Engineering and Art

The page is split into two numbered zones with a physical boundary:

| Zone | Sections | Visual language |
|---|---|---|
| **01 // ENGINEERING** | Hero, Selected Projects, Tech Stack | Structured, technical, mono-heavy, cards + diagrams, light grid |
| **The Seam** | `MarqueeDivider` | 1px rule + animated seam + scrolling mono keywords; marks mode boundary |
| **02 // ART STUDIO** | Illustration Showcase, Sketchbook | Expressive, image-first, warmer `#EFF6FF` tint band, larger media, fewer labels |

**Rules that make the split unmistakable:**
- Engineering sections sit on canvas `#F8FAFC`; Art Studio sits on a distinct `#EFF6FF` band (SYSTEM: `#0F172A` band with blueprint grid) with a visible top/bottom seam.
- Engineering cards are **rectangular with 1px border**; Artwork tiles are **image-forward with 2px border and hover lift**.
- Engineering uses left-aligned 12-col grids; Art gallery uses an asymmetric/editorial grid on desktop (e.g., one 2×2 feature tile + 4 square tiles).
- They never share a card component. Two separate card primitives: `ProjectCard` (technical) and `ArtworkTile` (studio).
- Mode toggle affects chrome and data presentation globally, but **Art Studio always remains image-first** — in SYSTEM mode the artwork gets a blueprint frame/annotation overlay, not a dark filter that hides the art.

### 2.4 Mode switching mechanics

- Single source of truth: `ViewMode = 'ART' | 'SYSTEM'` in `ViewModeContext`.
- Canonical DOM state: `<html data-mode="ART" | "SYSTEM">`. Existing `.dark-blueprint` class on `<html>` is kept as an alias so current `dark-blueprint:` utilities continue to work; new work should key off `data-mode`.
- Per-card local override on `ProjectCard` (`localOverride`) — independent of global mode; resets when global mode changes.
- Persist choice in `localStorage` (`synx.mode`), default `ART`. Do not auto-follow OS dark mode; the two modes are not light/dark themes of the same aesthetic.
- Transition: 420ms crossfade of color variables + 320ms content choreography (see §4.2). Respect `prefers-reduced-motion` (instant swap, no reveal).

---

## 3. Design Tokens

### 3.1 Color — `ART / UI`

| Token | Value | Use |
|---|---|---|
| `--art-canvas` | `#F8FAFC` | Page background |
| `--art-surface` | `#FFFFFF` | Cards, header, drawer |
| `--art-surface-muted` | `#F1F5F9` | Media wells, input wells |
| `--art-surface-tint` | `#EFF6FF` | Art Studio band, tag bg, hovers |
| `--art-ink` | `#0F172A` | Headings, primary text |
| `--art-ink-secondary` | `#475569` | Body text (≥ 4.5:1) |
| `--art-ink-muted` | `#64748B` | Captions, metadata (large text only) |
| `--art-border` | `#CBD5E1` | Hairlines, card borders |
| `--art-border-strong` | `#94A3B8` | Active/hover borders |
| `--art-border-tint` | `#BFDBFE` | Tag borders |
| `--art-accent` | `#1D4ED8` | Royal Blue — primary CTA, identity |
| `--art-accent-hover` | `#1E40AF` | CTA hover/pressed |
| `--art-accent-soft` | `#DBEAFE` | Accent tint bg |
| `--art-hydro` | `#0284C7` | Hydro Cyan — links, secondary, data |
| `--art-hydro-soft` | `#E0F2FE` | Hydro tint |
| `--art-signal` | `#16A34A` | Online/status dot, success |
| `--art-warn` | `#D97706` | Warnings |
| `--art-focus` | `#1D4ED8` | Focus ring |
| `--art-overlay` | `rgba(15, 23, 42, 0.40)` | Scrim |
| `--art-grid-line` | `rgba(15, 23, 42, 0.04)` | Optional subtle grid in engineering sections |

### 3.2 Color — `SYSTEM / X-RAY`

| Token | Value | Use |
|---|---|---|
| `--sys-canvas` | `#0B1120` | Page background (blueprint field) |
| `--sys-surface` | `#111827` | Cards, header |
| `--sys-surface-2` | `#0F172A` | Inset wells, diagrams, code blocks |
| `--sys-surface-3` | `#1E293B` | Hover wells, chips |
| `--sys-ink` | `#F8FAFC` | Headings, primary text |
| `--sys-ink-secondary` | `#CBD5E1` | Body text |
| `--sys-ink-muted` | `#94A3B8` | Mono labels, metadata |
| `--sys-border` | `#1E3A8A` | Card border, dividers |
| `--sys-border-bright` | `#2563EB` | Hover border |
| `--sys-border-hairline` | `rgba(56, 189, 248, 0.16)` | Inner hairlines |
| `--sys-accent` | `#38BDF8` | Sky — active, lines, node labels |
| `--sys-accent-2` | `#60A5FA` | Secondary accent |
| `--sys-accent-deep` | `#1D4ED8` | Filled active surfaces |
| `--sys-hydro` | `#38BDF8` | Data flow / links |
| `--sys-signal` | `#22C55E` | "SYSTEM ONLINE" |
| `--sys-warn` | `#F59E0B` | Warnings |
| `--sys-focus` | `#38BDF8` | Focus ring |
| `--sys-overlay` | `rgba(2, 6, 23, 0.72)` | Scrim |
| `--sys-grid-minor` | `rgba(56, 189, 248, 0.07)` | 24px blueprint grid |
| `--sys-grid-major` | `rgba(56, 189, 248, 0.12)` | 120px blueprint grid |
| `--sys-glow` | `rgba(56, 189, 248, 0.18)` | Card glow, active controls |

**Shared semantics**: `--bg`, `--surface`, `--ink`, `--ink-2`, `--border`, `--accent`, `--hydro`, `--focus` are remapped per `[data-mode]`, so components consume semantic tokens only. Raw `#1D4ED8` / `#0B1120` appear only in the token block.

**Contrast guardrails**
- Light: body text `#475569` on `#F8FAFC` (≥ 4.5:1); never use `#64748B` below 14px.
- Dark: `#94A3B8` on `#0B1120` for mono labels at 12px+; body ≥ 14px uses `#CBD5E1`.
- Accent on tint: `#1D4ED8` on `#EFF6FF` OK; `#0284C7` only for ≥ 14px semibold or links with underline.

### 3.3 Typography

Self-hosted or Google Fonts (already loaded): **Plus Jakarta Sans** (400/500/600/700) + **JetBrains Mono** (400/500/600).

| Token | Family | Size (rem / px) | Line-height | Weight | Tracking | Use |
|---|---|---|---|---|---|---|
| `text-display-xl` | Sans | `clamp(2.75rem, 5vw + 1rem, 4.5rem)` | 1.05 | 700 | -0.03em | Hero H1 |
| `text-display-lg` | Sans | `2.25rem` / 36px | 1.10 | 700 | -0.02em | Section H2 |
| `text-display-md` | Sans | `1.875rem` / 30px | 1.15 | 700 | -0.015em | Sub-section H2 |
| `text-h3` | Sans | `1.25rem` / 20px | 1.30 | 600 | -0.01em | Card title |
| `text-body-lg` | Sans | `1.125rem` / 18px | 1.65 | 400 | 0 | Hero paragraph |
| `text-body` | Sans | `1rem` / 16px | 1.60 | 400 | 0 | Default body |
| `text-sm` | Sans | `0.875rem` / 14px | 1.55 | 400 | 0 | Card body, nav |
| `text-xs` | Sans | `0.75rem` / 12px | 1.50 | 500 | 0 | Captions |
| `text-mono-label` | Mono | `0.75rem` / 12px | 1.00 | 500 | 0.08em | `01 // ENGINEERING`, status, tags (uppercase) |
| `text-mono-code` | Mono | `0.8125rem` / 13px | 1.50 | 400 | 0 | Metrics, node labels, coordinates |
| `text-mono-metric` | Mono | `1.5rem` / 24px | 1.10 | 600 | -0.01em | Numbers in SYSTEM mode |

**Rules**
- Max body measure `65ch` (hero paragraph `56ch`).
- Headings: `text-wrap: balance`; body: `text-wrap: pretty`.
- Mono is always uppercase for labels/tags, sentence-case for metrics/code.
- No font sizes below 12px; no italics for decoration.

### 3.4 Spacing & Layout

Base unit **4px**. Allowed scale: `0, 1(4), 2(8), 3(12), 4(16), 5(20), 6(24), 8(32), 10(40), 12(48), 16(64), 20(80), 24(96), 32(128)`.

| Token | Value | Use |
|---|---|---|
| `--space-section-y` | `clamp(56px, 8vw, 96px)` | Vertical padding per section |
| `--space-section-y-tight` | `clamp(40px, 5vw, 64px)` | Marquee divider band |
| `--gutter` | `24px` desktop, `16px` mobile | Page side gutters |
| `--container` | `1280px` | Max content width (`max-w-7xl`) |
| `--container-narrow` | `960px` | Long-form blocks |
| `--header-h` | `64px` | Sticky header |
| `--grid-cols` | `12` (desktop), `6` (tablet), `4` (mobile) | Layout grid |
| `--card-pad` | `24px` desktop, `20px` mobile | Card internal padding |
| `--stack-sm` | `12px` | Title→meta |
| `--stack-md` | `20px` | Paragraph→actions |
| `--stack-lg` | `32px` | Header→grid |

**Breakpoints**: `sm 640`, `md 768`, `lg 1024`, `xl 1280`, `2xl 1536`.
**Grid**: 12 columns / 24px gap desktop; 6 / 16px tablet; 4 / 12px mobile.

### 3.5 Border Radius

Semantic tokens so the two modes can diverge without rewriting components:

| Token | ART/UI | SYSTEM/X-RAY | Use |
|---|---|---|---|
| `--radius-xs` | `4px` | `2px` | Tiny chips, ticks |
| `--radius-sm` | `6px` | `4px` | Buttons, inputs, tags |
| `--radius-md` | `8px` | `6px` | Small cards, diagram nodes, thumbnails |
| `--radius-card` | `16px` | `8px` | Project cards, panels |
| `--radius-media` | `24px` | `10px` | Hero canvas, lightbox, drawer media |
| `--radius-pill` | `9999px` | `9999px` | Only status dots, filter pills, badges |
| `--radius-full` | `50%` | `50%` | Avatars, dots, node circles |

**Rule**: SYSTEM mode never uses `--radius-media` above 10px; sharp corners are part of the blueprint signal.

### 3.6 Elevation

| Token | ART/UI | SYSTEM/X-RAY |
|---|---|---|
| `--elev-0` | `none` | `none` |
| `--elev-1` | `0 1px 2px rgba(15,23,42,0.06)` | `0 0 0 1px rgba(56,189,248,0.12)` |
| `--elev-2` | `0 8px 24px -8px rgba(15,23,42,0.12)` | `0 0 0 1px #1E3A8A, 0 0 32px rgba(56,189,248,0.08)` |
| `--elev-3` | `0 20px 40px -16px rgba(29,78,216,0.25)` | `0 0 0 1px #2563EB, 0 0 48px rgba(56,189,248,0.16)` |
| `--elev-inset` | `inset 0 1px 0 rgba(255,255,255,0.6)` | `inset 0 1px 0 rgba(255,255,255,0.04)` |
| `--focus-ring` | `0 0 0 2px #F8FAFC, 0 0 0 4px #1D4ED8` | `0 0 0 2px #0B1120, 0 0 0 4px #38BDF8` |

Elevation is never animated via `box-shadow`; hover elevates with `border-color` + `transform` + opacity only.

### 3.7 Motion Tokens

| Token | Value | Use |
|---|---|---|
| `--dur-instant` | `90ms` | Press feedback |
| `--dur-fast` | `150ms` | Hover color, chips |
| `--dur-base` | `220ms` | Reveals, card toggle |
| `--dur-slow` | `320ms` | Drawer, panels, card hover scale |
| `--dur-scene` | `480ms` | Hero entrance, lightbox |
| `--dur-mode` | `420ms` | ART↔SYSTEM variable crossfade |
| `--ease-standard` | `cubic-bezier(0.4, 0, 0.2, 1)` | Colors, opacity |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Entrances, reveals |
| `--ease-in` | `cubic-bezier(0.4, 0, 1, 1)` | Exits |
| `spring-gentle` | `{ type: 'spring', stiffness: 260, damping: 24, mass: 0.8 }` | Mode pill, cards, chips |
| `spring-snap` | `{ type: 'spring', stiffness: 420, damping: 30, mass: 0.6 }` | Buttons, icon swaps |
| `spring-soft` | `{ type: 'spring', stiffness: 160, damping: 22, mass: 1 }` | Drawer, lightbox |

Stagger: `60ms` per item, max 5 items. Entrance offset `16px` Y.

### 3.8 Tailwind v4 Token Wiring

Tailwind v4 is installed via `@tailwindcss/postcss`; the JS `tailwind.config.js` is **not picked up automatically**. Tokens must be declared CSS-first in `src/index.css`:

```css
@import "tailwindcss";

:root, [data-mode="ART"] {
  --bg: #F8FAFC;
  --surface: #FFFFFF;
  --surface-muted: #F1F5F9;
  --tint: #EFF6FF;
  --ink: #0F172A;
  --ink-2: #475569;
  --ink-muted: #64748B;
  --border: #CBD5E1;
  --border-strong: #94A3B8;
  --accent: #1D4ED8;
  --accent-hover: #1E40AF;
  --hydro: #0284C7;
  --signal: #16A34A;
  --focus: #1D4ED8;
  --radius-card: 16px;
  --radius-media: 24px;
  --elev-2: 0 8px 24px -8px rgba(15,23,42,0.12);
  --dur-mode: 420ms;
}

[data-mode="SYSTEM"] {
  --bg: #0B1120;
  --surface: #111827;
  --surface-muted: #0F172A;
  --tint: #0F172A;
  --ink: #F8FAFC;
  --ink-2: #CBD5E1;
  --ink-muted: #94A3B8;
  --border: #1E3A8A;
  --border-strong: #2563EB;
  --accent: #38BDF8;
  --accent-hover: #60A5FA;
  --hydro: #38BDF8;
  --signal: #22C55E;
  --focus: #38BDF8;
  --radius-card: 8px;
  --radius-media: 10px;
  --elev-2: 0 0 0 1px #1E3A8A, 0 0 32px rgba(56,189,248,0.08);
}

@theme inline {
  --color-bg: var(--bg);
  --color-surface: var(--surface);
  --color-surface-muted: var(--surface-muted);
  --color-tint: var(--tint);
  --color-ink: var(--ink);
  --color-ink-2: var(--ink-2);
  --color-ink-muted: var(--ink-muted);
  --color-line: var(--border);
  --color-line-strong: var(--border-strong);
  --color-accent: var(--accent);
  --color-hydro: var(--hydro);
  --color-signal: var(--signal);
  --radius-card: var(--radius-card);
  --radius-media: var(--radius-media);
  --font-sans: "Plus Jakarta Sans", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;
}
```

Usage in components: `bg-bg`, `bg-surface`, `text-ink`, `text-ink-2`, `text-ink-muted`, `border-line`, `text-accent`, `text-hydro`, `rounded-card`, `rounded-media`.
Legacy `dark-blueprint:` selectors remain valid but are replaced progressively by semantic tokens — do **not** double-maintain both in new components.

---

## 4. Interactions & Micro-Animations

All motion is functional: it signals state, mode, or structure. Every item has a reduced-motion fallback. Only `transform`, `opacity`, `stroke-dashoffset`, and color variables are animated. `prefers-reduced-motion: reduce` collapses all durations to `1ms`/crossfade and disables loops, parallax, tilt, marquee, and spotlight.

### 4.1 Mode toggle (Header pill)

- **Control**: segmented pill, two buttons `ART / UI` and `SYSTEM / X-RAY`, `role="group"`, each with `aria-pressed`. Active thumb slides via shared layout (`layoutId="mode-thumb"`, `spring-gentle`). Keyboard: `←/→` switches; optional shortcut `M` when focus is not in input.
- **Transition**: on change, set `data-mode` on `<html>`. CSS token colors crossfade over `--dur-mode` (420ms). Simultaneously:
  - Border/radius/surface crossfade (no layout reflow — radius is a token, not a width/height animation).
  - Blueprint grid fades in `0 → 1` (200ms, 80ms delay).
  - Hero canvas crossfades between character render (ART) and annotated schematic (SYSTEM) over 320ms; the frame does not resize.
  - If `document.startViewTransition` exists and motion is allowed, use a circular clip-path reveal originating from the toggle (420ms, `--ease-out`); otherwise plain crossfade. No scroll reset, no layout jump.
- **Reduced motion**: instant token swap, opacity-only 120ms, no clip-path, no grid fade.

### 4.2 Hero — interactive character canvas

- **Container**: 40% column on desktop (≥ 1024px), full-width square on mobile after copy; `rounded-media`, 1px `--border`, overflow hidden. No box-shadow animation.
- **Pointer tilt**: on `pointer: fine` only. Track pointer relative to canvas center; `rotateX = -dy * 5deg`, `rotateY = dx * 5deg`, `perspective(1000px)`; lerp factor `0.12` inside one `requestAnimationFrame` loop; clamp ±5°, reset to 0 on pointer leave with `spring-soft`.
- **Parallax layers** (translate only, opposite to tilt, disabled on reduced motion):
  1. Grid/crosshair backdrop — 0.15×
  2. Accent geometric shapes (ART: 3 color-swatch dots; SYSTEM: dimension lines) — 0.4×
  3. Character artwork — 1× (counter-translate 2px max)
- **HUD readout** (mono, bottom-left): `POS: {x}, {y} • ZOOM: 100%`. Coordinates throttled to rAF; hidden on touch. Top-right label: `LAYER 01: CHARACTER` (ART) / `VIEW: ELEVATION // NODE 0x1A` (SYSTEM).
- **Idle motion** (ART only): character subtle sway, `translateY ±3px`, 4s ease-in-out infinite alternate; paused when tab hidden or offscreen (`IntersectionObserver`). No emoji placeholder in production — real illustration asset (`/artwork/hero-character.webp` + fallback).
- **SYSTEM mode**: same canvas frame renders blueprint version — outline/silhouette image, crosshair reticle, dimension ticks, 2–3 annotation callouts with leader lines (`1px`, `#38BDF8`), corner brackets. Crossfade only; no 3D flip.
- **Entrance**: copy children fade/slide up 16px, stagger 70ms, `--dur-scene`; canvas fades + scale `0.98 → 1`, 600ms `--ease-out`.

### 4.3 Hero actions

- **Primary CTA** (e.g., "View Work" / "Copy Email"): filled `--accent` in ART; in SYSTEM filled `--accent` with dark text `#0B1120`. Hover: `translateY(-1px)` + brightness; press: `scale(0.98)` 90ms; `spring-snap` on release.
- **Secondary buttons** (GitHub, LinkedIn): 1px `--border`, transparent/surface bg; hover border → `--accent`, text → `--accent`, 150ms; trailing lucide arrow translates `2px` right.
- **Copy email**: click → Clipboard API → icon swaps `Mail → Check` with `spring-snap` scale/rotate; label becomes `COPIED` for 2000ms then reverts; `aria-live="polite"` announcement "Email copied". Failure falls back to selecting the text.
- **Focus**: all controls use `--focus-ring` (2px offset), visible only on `:focus-visible`.

### 4.4 Selected Projects (Engineering cards)

- **Card hover** (ART): border → `--accent` (150ms); elevation `elev-1 → elev-2` via border/opacity; cover image `scale(1.03)` 320ms `--ease-out`; optional arrow nudge. No card jump.
- **Per-card mode toggle** (`X-RAY` / `UI` button, top-right): switches card media only, not global mode.
  - ART view: key-art image / gradient well with mono caption `[PROJECT KEY ART]`.
  - SYSTEM view: `ArchitectureDiagram` SVG on `--sys-surface-2` with grid backdrop.
  - Transition: crossfade 220ms + slight `scale(0.985 → 1)`; the button label swaps with a 150ms crossfade; use `layout` only if the card height change is intended (prefer fixed media aspect `16/9` so height stays stable and metrics expand below with height animation only if needed — default: reserve metrics area or allow card to grow with `layout` + `AnimatePresence`).
- **Animated SVG data flow**:
  - Nodes: `120×40` rounded rect (`rx 4`), fill `#0B1120`, stroke `#1E3A8A` 1.5–2px; label in JetBrains Mono 11–12px, fill `#38BDF8`. Node type icon tick in the corner (client/server/service/db).
  - Edges: straight or 45° segments, `stroke #38BDF8`, `stroke-width 1.5`, arrow marker; dashed `6 6` with `stroke-dashoffset` animating to `-12` over `1.2s linear infinite` (flows along the arrow direction).
  - On card entering viewport: draw-in via `pathLength 0 → 1` (opacity + dash reveal, 600ms, `--ease-out`), staggered per edge 80ms; nodes fade/scale `0.96 → 1` with `spring-gentle`.
  - Node "packet" dot: optional 4px circle traveling along the edge using SVG `offset-path` or `animateMotion`, 2.4s linear, one at a time, only when the card is in view and not reduced.
  - Reduced motion: fully drawn static diagram.
- **Metrics list** (SYSTEM only): mono rows `→ metric`; reveal with stagger 40ms.
- **Tech tags**: mono 11–12px; ART: bg `#EFF6FF`, border `#BFDBFE`, text `#0F172A`; SYSTEM: bg `#0F172A`, border `#1E3A8A`, text `#CBD5E1`. Hover: border-accent.
- **Focus-within**: card gets accent border; links keep underline on hover.

### 4.5 Tech Stack

- Three category cards (`Frontend & UI`, `Backend & Systems`, `Tools & Art`), 12-col grid: `lg:grid-cols-3`, `md:grid-cols-2`, mobile stacked.
- Hover: card border → accent, icon container tint fills; each list row translates `2px` X and the `→` marker turns `--accent` (150ms, stagger not needed).
- SYSTEM mode: cards become "inventory modules" — a mono index (`MOD-01`, `MOD-02`, `MOD-03`), left connector spine connecting the three cards on desktop (SVG line with dashed flow), small corner brackets. Reveal: rows stagger 30ms.
- Icons: lucide only, 20px, stroke 1.75, inside a 40px rounded-sm well.

### 4.6 Marquee Divider (The Seam)

- Full-bleed band `border-y`; content: `// SYSTEM ARCHITECTURE`, `// 2D CHARACTER ILLUSTRATION`, `// FULL-STACK ENGINEERING`, `// VISUAL CRAFT` repeated, mono 13px semibold.
- Two duplicated tracks for seamless loop; `translateX 0 → -50%` over 30s linear infinite. Pause on hover and focus-within (`animation-play-state: paused`); pause when offscreen; reduced motion: static wrapped row.
- Center/label overlay optional: small pill `01 → 02` or ruler markers at edges to imply a boundary/transition; 1px rule with a slow-moving highlight segment (2.5s) in SYSTEM mode.
- ART: text `#1D4ED8`, band gradient transparent → `#EFF6FF` → transparent. SYSTEM: text `#38BDF8`, bg `#0B1120` with grid.

### 4.7 Art Studio Showcase

- Section band on `--tint` (`#EFF6FF` / `#0F172A`) with top/bottom seam; heading `02 // The Studio & Illustration Showcase`; status mono line with `sparkles` icon: `COMMISSIONS: OPEN` (green dot pulse in SYSTEM).
- **Editorial gallery** (desktop): 12-col grid — tile A spans 6 cols × 2 rows (feature), tiles B–E span 3 cols each (or a 2×2 block); mobile 1 col / 2 cols.
- **ArtworkTile hover**: image `scale(1.04)` + `saturate(1.05)` 320ms; 2px border → `--accent`; overlay caption slides up 8px; in SYSTEM mode, blueprint corner brackets + dimension label (`4000 × 3000 px`) appear on hover; in ART, show category pill top-left and title bottom.
- **Reveal**: `whileInView`, opacity `0 → 1`, y `20 → 0`, 320ms, stagger 80ms, `once: true`.
- **Discipline difference**: no metrics, no tech tags, no diagrams here; artwork and year/category only.
- **CTA**: `FULL SKETCHBOOK` → opens drawer; filled accent; hover `translateY(-1px)` + icon rotate `-8deg` with `spring-snap`.

### 4.8 Sketchbook Drawer + Lightbox

- **Drawer**: right sheet, `min(600px, 100vw)`, full height, sticky sub-header, scrollable grid. Enter: `x: 100% → 0`, `spring-soft` or 320ms `--ease-out`; scrim opacity `0 → 1` 200ms. Exit 200ms `--ease-in`. Focus trap; `Esc` closes; return focus to trigger; `aria-modal="true"`, `role="dialog"`.
- **Filter chips** (`ALL`, `CHARACTER ART`, `SKETCH`, `CONCEPT`): active pill bg accent; indicator via `layoutId="filter-pill"`; grid items use `layout` + `AnimatePresence` for 220ms reflow; filter changes announce count via `aria-live`.
- **Lightbox**: scrim `rgba(2,6,23,0.80)` blur 8px; panel scale `0.96 → 1` + opacity 360ms; image `object-contain`; caption mono; close `X`, click scrim, `Esc`; arrow keys navigate prev/next.
- Reduced motion: opacity only, no slide/scale.

### 4.9 Header & Footer

- **Header**: sticky, 64px, backdrop blur 8px, background `color-mix` at 80%; on scroll > 24px, border appears and height stays fixed (no layout shift). Left: `SYNX` mono wordmark + status LED (`animate-pulse` 2s; text `STUDIO OPEN` in ART, `SYSTEM ONLINE` in SYSTEM). Center: mode toggle. Right: `SKETCHBOOK` button with count badge.
- **Footer**: 3-col (identity, connect, colophon); link hover → accent + 2px underline reveal; `Engineered with precision & craft` mono accent line. In SYSTEM mode, add top ruler ticks.

### 4.10 Global scroll & reveal

- Sections reveal with `whileInView` (`amount: 0.2`, `once: true`): opacity `0→1`, y `16px→0`, 320ms `--ease-out`; children stagger ≤ 60ms.
- Section labels (`01 // ENGINEERING`) have a 24px tick line that draws in from left (scaleX 0→1, 280ms).
- No scroll hijacking, no scroll-jacked horizontal sections, no custom cursor replacement (only the subtle SYSTEM spotlight).
- SYSTEM pointer spotlight: fixed radial gradient `400px` at pointer position, `rgba(56,189,248,0.06)`, requestAnimationFrame lerp; `pointer: fine` + motion allowed only; fades out on leave.

### 4.11 Motion budget & performance

- One rAF loop per pointer-driven effect; combine tilt + spotlight into one listener when possible.
- No animation of `width`, `height`, `top`, `left`, `box-shadow`, `filter: blur()` (except fixed static backdrop blur).
- `will-change: transform` only on hero layers and drawer; remove after animation.
- All infinite loops pause offscreen (`IntersectionObserver`) and on `document.hidden`.
- Target 60fps on mid-tier Android; all effects degrade under reduced motion.
- WCAG: focus-visible everywhere, 4.5:1 text contrast, 44×44px min touch targets, keyboard-operable drawer/lightbox/mode toggle, `aria-live` for copy and filter count.

---

## 5. Component Architecture

### 5.1 Component tree

```
App
└─ ViewModeProvider (mode, setMode, toggleMode; <html data-mode>; localStorage)
   └─ AppContent
      ├─ SkipLink
      ├─ Header
      │   ├─ Wordmark + StatusLed
      │   ├─ ModeToggle (ART/UI | SYSTEM/X-RAY)
      │   └─ SketchbookButton (count badge)
      ├─ main
      │   ├─ Hero
      │   │   ├─ HeroCopy (eyebrow, H1, lead, actions)
      │   │   │   └─ ActionCluster (CopyEmailButton, ButtonLink)
      │   │   └─ HeroCharacterCanvas
      │   │       ├─ CrosshairBackdrop
      │   │       ├─ ParallaxLayer ×3
      │   │       ├─ CharacterArtwork / BlueprintOverlay
      │   │       └─ HudReadout
      │   ├─ SectionHeader (01 // ENGINEERING, Selected Projects)
      │   ├─ ProjectsSection
      │   │   └─ ProjectCard ×N
      │   │       ├─ CardMedia (ArtKeyArt | ArchitectureDiagram)
      │   │       │   └─ ArchitectureDiagram: ArchNode, FlowEdge, ArrowMarker
      │   │       ├─ CardHeader (title, tagline, ModeChip)
      │   │       ├─ TechTagList
      │   │       ├─ MetricsList (SYSTEM)
      │   │       └─ CardActions (demo, repo)
      │   ├─ TechStackSection
      │   │   └─ StackCard ×3 → StackItem ×5
      │   ├─ MarqueeDivider (seam)
      │   ├─ StudioShowcase
      │   │   ├─ SectionHeader (02 // ART STUDIO)
      │   │   └─ ArtworkTile ×N (feature + grid)
      │   └─ Footer
      └─ SketchbookDrawer
          ├─ DrawerHeader
          ├─ FilterChips
          ├─ ArtworkGrid → ArtworkThumb ×N
          └─ Lightbox (AnimatePresence)
```

### 5.2 File mapping

| Existing file | Role | Changes specified |
|---|---|---|
| `src/context/ViewModeContext.tsx` | Mode state | Set `data-mode` on `<html>`, keep `.dark-blueprint` alias, persist `synx.mode`, stable `useCallback` handlers |
| `src/components/Header.tsx` | Sticky chrome | Semantic tokens, `ModeToggle` extraction, status text per mode, scroll border |
| `src/components/Hero.tsx` | Hero copy + actions | Real CTA hierarchy, copy state machine, semantic tokens, dark text variants |
| `src/components/HeroCharacterCanvas.tsx` | Tilt/parallax canvas | Replace emoji with artwork, add SYSTEM blueprint overlay, rAF lerp, reduced-motion, touch disable |
| `src/components/ProjectCard.tsx` | Engineering card | Local mode persistence per card, animated SVG flow, reveal, fixed 16/9 media |
| `src/components/TechStack.tsx` | Stack | Card hover, SYSTEM module index + connector spine, dark tokens |
| `src/components/MarqueeDivider.tsx` | Seam | Duplicated tracks, pause on hover/offscreen, reduced-motion static |
| `src/components/StudioShowcase.tsx` | Art studio | Editorial grid, hover overlay, blueprints bracket in SYSTEM, reveal stagger |
| `src/components/SketchbookDrawer.tsx` | Drawer + lightbox | AnimatePresence, focus trap, Esc, filter pill `layoutId`, keyboard arrows |
| `src/components/Footer.tsx` | Footer | Semantic tokens, dark variants, link hover underline |
| `src/data/portfolio.ts` | Content | Add `imageUrl`/alt text for hero + artwork, diagram node positions in a 600×300 viewBox |
| `src/index.css` | Tokens | Replace hardcoded vars with §3.8 single source of truth + blueprint grid utilities + `.dark-blueprint` alias |
| `src/types/portfolio.ts` | Types | Add `alt?: string`, `aspect?: 'square' | 'wide' | 'portrait'`, `order?: number` if needed; `ViewMode` unchanged |

New small primitives (co-located in `components/ui/`): `Button.tsx`, `ModeToggle.tsx`, `SectionHeader.tsx`, `TechTag.tsx`, `StatusDot.tsx`. Avoid generic component library sprawl — only these shared atoms.

### 5.3 Data → UI mapping

- `projects[]`: `title`, `tagline`, `description`, `techStack`, `imageUrl`, `demoUrl`, `repoUrl`, `architecture[]` (`x,y` in 600×300 viewBox), `metrics[]`.
- `artwork[]`: `title`, `category`, `imageUrl`, `dimensions`, `year`; categories `CHARACTER_ART | SKETCH | CONCEPT`.
- `contact`: email (copy), GitHub, LinkedIn, Twitter.
- `ViewMode`: `'ART' | 'SYSTEM'`.

### 5.4 Accessibility of the dual mode

- Mode toggle is a group of two `aria-pressed` buttons (or `role="radiogroup"` with arrow-key support); label `"View mode"`.
- Mode is reflected in `aria-label` of sections where content changes (e.g., project media alt text: "Hermes Agent interface" vs "Hermes Agent architecture diagram").
- SVG diagrams get `role="img"` + `<title>`/`<desc>`; decorative grids `aria-hidden="true"`.
- Drawer/lightbox: focus trap, `Esc`, restore focus, background `inert`/`aria-hidden`.
- `prefers-reduced-motion` honored globally; no flashing > 3Hz; marquee is pausable.

---

## 6. Wireframes

### 6.1 Desktop (≥ 1024px, container 1280px, 12 cols)

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ HEADER 64px  [SYNX ● STUDIO OPEN]        [ ART/UI | SYSTEM/X-RAY ]  [SKETCHBOOK 12] │
├──────────────────────────────────────────────────────────────────────────────┤
│ 01 // ENGINEERING                                                              │
│                                                                              │
│  ┌──────────────────────────── 60% ─────────────┐  ┌──────── 40% ─────────┐  │
│  │ FULL-STACK ENGINEER // VISUAL ARTIST         │  │  LAYER 01: CHARACTER │  │
│  │                                              │  │  ● ● ●               │  │
│  │ Building reliable systems                    │  │                      │  │
│  │ with expressive interfaces                   │  │   [ 2D CHARACTER      │  │
│  │                                              │  │     ARTWORK + TILT ] │  │
│  │ Lead paragraph (max 56ch)                    │  │                      │  │
│  │                                              │  │                      │  │
│  │ [ GitHub ] [ LinkedIn ] [ ✉ email@…  COPY ]  │  │ POS: 214, 88 • 100%  │  │
│  └──────────────────────────────────────────────┘  └──────────────────────┘  │
│                                                                              │
│ ──────────────────────────────────────────────────────────────────────────── │
│ SELECTED ENGINEERING PROJECTS                     Toggle: global ↔ per-card    │
│ ┌──────────────────────────────┐ ┌──────────────────────────────┐            │
│ │ ┌─ 16:9 MEDIA ────────────┐ │ │ ┌─ 16:9 MEDIA ────────────┐ │            │
│ │ │  ART: key art image     │ │ │ │  SYSTEM: node → node     │ │            │
│ │ │  SYSTEM: SVG flow graph │ │ │ │  dashed flow, metrics    │ │            │
│ │ └─────────────────────────┘ │ │ └─────────────────────────┘ │            │
│ │ Title            [X-RAY]     │ │ Title            [UI]        │            │
│ │ tagline (mono accent)        │ │ tagline                      │            │
│ │ description (sm)             │ │ description                  │            │
│ │ → metric rows (SYSTEM)       │ │ → metric rows (SYSTEM)       │            │
│ │ [tag][tag][tag]              │ │ [tag][tag][tag]              │            │
│ │ Live Demo   Repository       │ │ Live Demo   Repository       │            │
│ └──────────────────────────────┘ └──────────────────────────────┘            │
│                                                                              │
│ TECHNICAL STACK & ARCHITECTURE                                               │
│ ┌────────────────┐ ┌────────────────┐ ┌────────────────┐                    │
│ │ </> Frontend   │ │ CPU Backend    │ │ 🎨 Tools & Art │                    │
│ │ → React        │ │ → Node.js      │ │ → Figma        │                    │
│ │ → TypeScript   │ │ → PostgreSQL   │ │ → SVG Anim     │                    │
│ │ → Tailwind     │ │ → Nginx        │ │ → Design Sys   │                    │
│ └────────────────┘ └────────────────┘ └────────────────┘                    │
├══════════════════ THE SEAM — MARQUEE DIVIDER (01 → 02) ══════════════════════┤
│ // SYSTEM ARCHITECTURE   // 2D CHARACTER ILLUSTRATION   // FULL-STACK …      │
├──────────────────────────────────────────────────────────────────────────────┤
│ 02 // THE STUDIO & ILLUSTRATION SHOWCASE          [ FULL SKETCHBOOK ]        │
│ ✦ COMMISSIONS: OPEN                                                          │
│ ┌───────────────────────────────┐ ┌─────────────┐ ┌─────────────┐            │
│ │                               │ │  ARTWORK 02 │ │  ARTWORK 03 │            │
│ │        FEATURED ARTWORK       │ │   [4000×3000]│ │             │            │
│ │         (6 cols × 2 rows)     │ └─────────────┘ └─────────────┘            │
│ │         ARTWORK 01            │ ┌─────────────┐ ┌─────────────┐            │
│ │                               │ │  ARTWORK 04 │ │  ARTWORK 05 │            │
│ └───────────────────────────────┘ └─────────────┘ └─────────────┘            │
│                                                                              │
├──────────────────────────────────────────────────────────────────────────────┤
│ FOOTER  [SYNX + bio]     [CONNECT: GitHub/LinkedIn/Email]  [COLOPHON: stack] │
└──────────────────────────────────────────────────────────────────────────────┘

SYSTEM/X-RAY overlay: blueprint grid minor 24px / major 120px, crosshairs at
major intersections, corner brackets on cards, dashed cyan flows, pointer spotlight.
```

### 6.2 Studio drawer + lightbox

```
                          ┌─ SKETCHBOOK 600px ─────────────────┐
                          │ Sketchbook                    [X]  │
                          │ Personal artwork & illustrations   │
                          │ [ALL][CHARACTER ART][SKETCH][CONCEPT] │
                          │ ┌────────┐ ┌────────┐              │
                          │ │ thumb  │ │ thumb  │              │
                          │ └────────┘ └────────┘              │
                          │ ┌────────┐ ┌────────┐              │
                          │ │ thumb  │ │ thumb  │              │
                          │ └────────┘ └────────┘              │
                          └────────────────────────────────────┘
Lightbox:  [scrim blur]  ┌──────────── image (contain) ────────────┐
                         │ Title • CATEGORY • year            [X]  │
                         └─────────────────────────────────────────┘
```

### 6.3 Mobile (< 768px)

```
┌──────────────────────────────┐
│ SYNX ●        [ART|SYS] [☰]  │  ← mode toggle compact, Sketchbook in sheet
├──────────────────────────────┤
│ 01 // ENGINEERING            │
│ FULL-STACK ENGINEER //       │
│ VISUAL ARTIST                │
│ Building reliable systems    │
│ with expressive interfaces   │
│ Lead paragraph…              │
│ [GitHub] [LinkedIn] [Copy]   │  ← wrap, 44px min height
│ ┌──────────────────────────┐ │
│ │  CHARACTER CANVAS (1:1)  │ │  ← tilt off on touch, parallax off
│ └──────────────────────────┘ │
│ PROJECTS (1 col, stacked)    │
│ ┌──────────────────────────┐ │
│ │ 16:9 media + [X-RAY]     │ │
│ └──────────────────────────┘ │
│ …                            │
│ TECH STACK (1 col)           │
│ ≈≈ MARQUEE (static, wrapped) │
│ 02 // ART STUDIO             │
│ Gallery 1–2 col, feature full│
│ FOOTER stacked               │
└──────────────────────────────┘
```

### 6.4 Section rhythm checklist

| # | Section | Bg (ART / SYSTEM) | Key components | Mode behavior |
|---|---|---|---|---|
| 0 | Header | `#F8FAFC/80` / `#111827/80` | Wordmark, StatusLed, ModeToggle, SketchbookBtn | Status copy changes |
| 1 | Hero | canvas / canvas+grid | HeroCopy, ActionCluster, HeroCharacterCanvas | Character ↔ blueprint overlay + HUD |
| 2 | Projects | canvas / canvas+grid | SectionHeader, ProjectCard ×3 | Art image ↔ flow diagram + metrics |
| 3 | Tech Stack | canvas / canvas+grid | StackCard ×3 | Cards ↔ indexed modules + spine |
| 4 | Seam | tint band / grid band | MarqueeDivider | Cyan variant + moving seam |
| 5 | Studio | `#EFF6FF` / `#0F172A`+grid | ArtworkTile grid, CTA | Image-first in both; brackets/dims overlay |
| 6 | Footer | canvas / canvas+grid | Colophon, links | Ticks in SYSTEM |
| — | Drawer | surface / surface | Drawer, chips, lightbox | Tokens follow mode |

---

## 7. Execution Order (for the next coding pass)

1. Token block in `src/index.css` (§3.8) + `data-mode` handling in `ViewModeContext` + grid utility classes.
2. Header: `ModeToggle` + status + scroll border; semantic tokens.
3. Hero: replace placeholder with real artwork asset, tilt/parallax, blueprints overlay, CTA states.
4. `ProjectCard`: animated SVG flow, local mode toggle, fixed media ratio, reveal.
5. `TechStack` + `MarqueeDivider` (seam) polish.
6. `StudioShowcase` editorial grid + `SketchbookDrawer` motion and accessibility.
7. `Footer`, global reduced-motion, focus pass, contrast audit, 60fps check.

**Definition of done**: all hardcoded hex values outside the token block removed; both modes pass keyboard-only navigation; `prefers-reduced-motion` disables all loops/tilt/parallax; Lighthouse accessibility ≥ 95; no layout shift on mode toggle; artwork and hero use real assets.

---

## Sources

- [Blueprint grid design and the Vercel aesthetic, explained — Setproduct](https://www.setproduct.com/blog/complete-guide-to-blueprint-grid-design)
- [Blueprint graphic design: The utilitarian aesthetic returns in 2026 — Kittl](https://www.kittl.com/blogs/blueprint-graphic-design-trend-stl/)
- [Design Systems in 2026: From Component Libraries to Motion Tokens — Creative Alive](https://creativealive.com/design-systems-2026-component-libraries-to-motion-tokens/)
- [Micro-Interactions in 2026: The New Rules of Motion UX — Creative Alive](https://creativealive.com/micro-interactions-2026-motion-ux-rules/)
- [Portfolio design trends for 2026: From AI builds to gamified portfolios — Envato](https://elements.envato.com/learn/portfolio-trends)
- [Portfolio 2026 — Creative Technologist — Dribbble](https://dribbble.com/shots/27606603-Portfolio-2026-Creative-Technologist)
