---
name: London Fibre Cabling
description: Specialist fibre optic installer for contractors and buildings in London and the South East; the trade-services category standard, executed with care.
colors:
  navy-950: "#0a1426"
  navy-900: "#0f1e36"
  navy-700: "#22416a"
  navy-600: "#2f5687"
  ink: "#12203a"
  body: "#3a4860"
  muted: "#56647c"
  line: "#dbe2ec"
  line-strong: "#c3cddb"
  surface: "#f3f6fa"
  white: "#ffffff"
  on-navy: "#ffffff"
  on-navy-2: "#b8c6db"
  on-navy-line: "rgba(184, 198, 219, 0.22)"
  amber: "#f6a823"
  amber-hover: "#ffb93f"
  amber-ink: "#8a4f00"
  ok: "#1f7a4d"
  error: "#b3261e"
typography:
  display:
    fontFamily: "Barlow, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(2.375rem, 5vw, 4rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Barlow, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.875rem, 3.4vw, 2.75rem)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Barlow, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  lede:
    fontFamily: "Barlow, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.125rem, 1.6vw, 1.3125rem)"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Barlow, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Barlow, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 700
    lineHeight: 1.4
rounded:
  sm: "6px"
  lg: "10px"
  pill: "999px"
  round: "50%"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  gutter: "clamp(16px, 4vw, 32px)"
  section: "clamp(64px, 9vw, 112px)"
  container: "1200px"
components:
  button-primary:
    backgroundColor: "{colors.amber}"
    textColor: "{colors.navy-950}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 24px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.amber-hover}"
    textColor: "{colors.navy-950}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.on-navy}"
    rounded: "{rounded.sm}"
    padding: "0 24px"
    height: "52px"
  button-outline:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0 24px"
    height: "52px"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "12px 14px"
    height: "50px"
  card-service:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.lg}"
    padding: "clamp(28px, 3vw, 40px)"
  panel-quote:
    backgroundColor: "{colors.white}"
    textColor: "{colors.body}"
    rounded: "{rounded.lg}"
    padding: "clamp(24px, 3vw, 36px)"
  card-aside-dark:
    backgroundColor: "{colors.navy-900}"
    textColor: "{colors.on-navy-2}"
    rounded: "{rounded.lg}"
    padding: "28px"
  nav-link:
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0 14px"
    height: "44px"
  nav-link-active:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.navy-900}"
  tag-urgent:
    backgroundColor: "#fff3dc"
    textColor: "{colors.amber-ink}"
    rounded: "{rounded.pill}"
    padding: "3px 10px"
---

# Design System: London Fibre Cabling

## Overview

**Creative North Star: "The Certified Handover"**

This is the trade-services category standard played straight, by the owner's choice: a sharp, conventional fibre-contractor site whose job is clarity and trust at a glance. Nothing in it is a concept to decode. Deep navy grounds the moments that sell (hero, closing call band, footer); white and a cool off-white carry the reading; one high-visibility amber is spent on the actions that win work and on a few marks of proof. The craft is in the execution: one typeface tuned tightly, hairline structure, soft shadows that only appear where something can be clicked or filled in, and a single authored line-icon family.

Density is moderate and practical. Sections breathe on a fluid vertical rhythm, content sits in a 1200px container, and every page closes on a phone number and a quote button. The one ornamental device is the fibre-route drawing: four smooth cable runs with two amber splice nodes, drawn behind navy grounds. It is the system's signature and stays in the background.

The site is static HTML with one stylesheet (tokens on `:root`) and self-hosted Barlow. Case-study, client-review and job-photo sections are **planned slots, not yet built**: the home page carries a marked insertion point between the kit section and the FAQ, and no placeholder or invented proof may fill it. When those sections are built they inherit this system (white or surface ground, `lg` cards, hairline borders) rather than introducing a new one.

**Key Characteristics:**
- Navy grounds for selling moments; white and cool off-white for reading.
- One amber accent, reserved for primary actions and proof marks, always with navy text on it.
- Barlow only, at two real weights (400, 700); headings heavy with tight negative tracking.
- Small radius (6px controls, 10px containers), hairline borders, soft navy-tinted shadows.
- Authored 24px line icons at one stroke weight (1.75), drawn inline.
- The fibre-route drawing as the single signature ornament.

## Colors

A cool navy family with one hot amber signal and a disciplined ladder of blue-grey neutrals.

### Primary
- **Splice Amber** (`amber`): the high-visibility accent. Fills primary buttons, the urgent service icon, the final step marker, hero accent words, proof-row and phone icons on navy, list bullets in service cards, the active-nav underline, focus rings and text selection. Lightens to **Lit Amber** (`amber-hover`) on hover. **Amber Ink** (`amber-ink`) is the amber's text form on a pale amber tint, used for the urgent tag.

### Secondary
- **Riser Navy** (`navy-900`): the system's ground colour. Hero, page heroes, CTA band, dark aside cards, service icon tiles, numbered step outlines, the brand mark tile, and the browser theme colour.
- **Night Navy** (`navy-950`): footer ground, mobile call-bar ground, and the text colour on amber.
- **Link Navy** (`navy-700`): inline links, text links, focused field borders, hover borders on outline controls.
- **Icon Navy** (`navy-600`): line icons on light grounds (menus, kit list, details, FAQ toggles, related links) and field hover borders.

### Neutral
- **Ink** (`ink`): headings, labels, strong text, nav text.
- **Slate Body** (`body`): running text.
- **Muted Slate** (`muted`): supporting paragraphs, section-head intros, help text, small print.
- **Hairline** (`line`): default card and divider borders, header bottom border.
- **Hairline Strong** (`line-strong`): field borders, FAQ and kit rules, step connectors, hover borders.
- **Cool Paper** (`surface`): alternating section ground and hover fill for nav and menu items.
- **White** (`white`): page ground and every card, panel and field.
- **On-Navy** / **On-Navy Muted** (`on-navy`, `on-navy-2`): headings and body text on navy; `on-navy-line` is the hairline on navy.

### Status
- **Signal Green** (`ok`): check icons in benefit lists only.
- **Fault Red** (`error`): invalid field borders.

### Named Rules
**The Navy On Amber Rule.** Text on amber is always Night Navy (`navy-950`), never white. Amber never carries body text and never fills a section.

**The Spent Accent Rule.** Amber marks an action or a proof point. If a new element is neither, it does not get amber.

## Typography

**Display Font:** Barlow (with system-ui, -apple-system, Segoe UI, sans-serif)
**Body Font:** Barlow
**Label/Mono Font:** none distinct; Barlow with `font-variant-numeric: tabular-nums` on every phone number.

**Character:** a single grotesque with an engineered, signage-like plainness. Heavy 700 headings with tight negative tracking against a relaxed 400 body give the hierarchy all of its contrast; no second family is needed.

### Hierarchy
- **Display** (700, clamp(2.375rem, 5vw, 4rem), 1.02, -0.025em): the home hero H1 only. Inner-page hero H1s step down to clamp(2.25rem, 4.6vw, 3.5rem) with a 20ch measure.
- **Headline** (700, clamp(1.875rem, 3.4vw, 2.75rem), 1.12, -0.015em): section H2s. In-prose H2s use clamp(1.625rem, 2.6vw, 2.125rem); panel and card H2s are fixed (1.375rem to 1.75rem).
- **Title** (700, 1.375rem, 1.2): H3s. Card titles range 1.1875rem (kit items) to 1.75rem (audience columns); service card titles are 1.5rem.
- **Lede** (400, clamp(1.125rem, 1.6vw, 1.3125rem), 1.55, max 36em): hero and page-hero introductions. Section-head intros sit at 1.1875rem in Muted Slate; prose paragraphs at 1.125rem with a 70ch measure.
- **Body** (400, 1.0625rem, 1.6): running text. Headings use `text-wrap: balance`, paragraphs `text-wrap: pretty`.
- **Label** (700, 0.9375rem): form labels and the urgent tag (0.8125rem). Footer column headings are the one uppercase label (0.875rem, 0.08em tracking), plus the wordmark's tagline line (0.6875rem, 0.12em) as part of the logo lockup.

### Named Rules
**The Two Weights Rule.** Only 400 and 700 are loaded. Anything meant to read as emphasis is 700; nothing else is a real weight.

**The Tabular Phone Rule.** Every phone number is set in tabular figures and in Ink or On-Navy at 700.

## Layout

A centred 1200px container with a fluid gutter (clamp(16px, 4vw, 32px)). Sections stack vertically on a fluid rhythm (clamp(64px, 9vw, 112px)); white and Cool Paper sections alternate, and two consecutive white sections collapse the top padding of the second so they read as one block. Section heads cap at 760px, with a split variant that puts a secondary action at the right.

Grids are asymmetric where they pair text with an object: the hero and contact page split 7fr / 5fr, the kit section 5fr / 7fr, and inner service pages run prose (70ch) beside a 360px sticky aside (top 100px). Card collections run in even columns: services in 2, related links in 3, process steps in 4 with connector lines, audience columns in 2.

Breakpoints are 1040px (desktop nav gives way to a menu button; two-column splits stack; steps go to 2 columns; footer to 2) and 720px (every grid goes to one column; a fixed mobile call bar appears at the bottom once the hero's own actions scroll away). At 520px the header phone collapses to a 44px icon button. Touch targets stay at 44px or more throughout.

## Elevation & Depth

Hybrid and restrained: structure comes from hairline borders and the navy/white/Cool Paper alternation; shadows are soft, navy-tinted (rgba of `navy-950`) and diffuse, and they belong to things a visitor can act on.

### Shadow Vocabulary
- **Rest** (`box-shadow: 0 1px 2px rgba(10, 20, 38, 0.06), 0 8px 24px -8px rgba(10, 20, 38, 0.14)`): form cards and aside cards at rest; service cards and related links on hover.
- **Lifted** (`box-shadow: 0 2px 4px rgba(10, 20, 38, 0.08), 0 24px 48px -16px rgba(10, 20, 38, 0.32)`): the hero quote panel and the services dropdown, the two surfaces that float over other content.
- **Button** (`box-shadow: 0 1px 0 rgba(10, 20, 38, 0.12), 0 4px 12px -4px rgba(10, 20, 38, 0.35)`): primary buttons only.

### Named Rules
**The Soft Shadow Rule.** Shadows are blurred and navy-tinted, never hard offset blocks. Cards on a page are flat and bordered at rest unless they hold a form or a call to action.

## Shapes

Small, consistent radii: 6px (`sm`) on every control (buttons, fields, nav items, icon tiles, skip link) and 10px (`lg`) on every container (cards, panels, menus, related links). Pills (999px) are used only for the urgent tag; circles only for numbered step markers and list bullets. Borders are 1px hairlines on containers and 1.5px on fields; buttons carry a 2px border slot so filled and outlined variants share a size. The audience columns use a 3px Riser Navy top rule instead of a card.

## Components

### Buttons
Confident, plain and big enough for a thumb on site.
- **Shape:** gently rounded (6px), 52px tall, 24px horizontal padding; 44px tall in the header, 48px in the mobile call bar.
- **Primary:** Splice Amber fill, Night Navy 700 text, Button shadow. Often ends in a right-arrow line icon (20px).
- **Ghost:** for navy grounds only; transparent with a 40% white border, white text; border goes solid and a 6% white wash appears on hover.
- **Outline:** for light grounds; white fill, Hairline Strong border, Ink text; border turns Link Navy on hover.
- **Hover / Focus / Active:** colour transitions at 0.2s on the shared ease; active presses down 1px; focus is the global 3px amber outline at 2px offset. Disabled buttons drop to 60% opacity.
- **Text link:** 700 Link Navy with a trailing arrow that slides 4px right on hover.

### Cards / Containers
- **Service card:** white, 10px radius, Hairline border, padding clamp(28px, 3vw, 40px). Head pairs a 56px Riser Navy icon tile (amber icon) with the title. A hairline-topped feature list uses 6px amber dot bullets. The whole card is the link (stretched title link). Hover: border strengthens, Rest shadow, lifts 2px.
- **Urgent variant:** icon tile inverts to amber with a navy icon, and a pale amber pill tag sits top right (static above the head on mobile).
- **Quote panel:** white on the navy hero, Lifted shadow, 10px radius; holds a two-field quote starter that prefills the contact form.
- **Aside card:** white with Rest shadow; the dark variant is Riser Navy with no shadow and a large phone number.
- **Related link:** a bordered 10px row with title and arrow; hover adds the Rest shadow and slides the arrow.

### Inputs / Fields
- **Style:** white, 1.5px Hairline Strong border, 6px radius, 50px min height, 12px 14px padding, 1.0625rem Ink text. Labels sit above in 700 Ink at 0.9375rem; optional markers in 400 Muted Slate.
- **Hover:** border turns Icon Navy.
- **Focus:** border turns Link Navy with a 3px amber halo (`0 0 0 3px rgba(246, 168, 35, 0.55)`).
- **Error:** `:user-invalid` turns the border Fault Red. Form status messages appear as tinted green or red boxes with a 6px radius.
- **Select:** custom chevron drawn in Link Navy.

### Navigation
- **Header:** white, sticky, 76px (68px under 1040px), hairline bottom border, translucent with a light blur where supported. Wordmark left (navy tile mark with an amber fibre curve, plus two-line name), nav centre, phone and amber quote button right.
- **Links:** 44px tall, Ink, 6px radius. Hover and current page fill with Cool Paper; the current page also gets a 2px amber underline (inset shadow) with square bottom corners.
- **Services menu:** a 340px dropdown, white, 10px radius, Lifted shadow, items pairing an Icon Navy line icon with a title and one-line description. Opens on click, hover and keyboard; closes on Escape.
- **Mobile:** a menu button opens a full-width panel of hairline-separated links with service pages indented, ending in a full-width primary button. Under 720px a fixed Night Navy call bar offers Call and Get a quote side by side.

### Fibre-Route Drawing (signature)
An inline SVG of four smooth cable runs crossing the lower right of navy grounds: one amber run (2.5px stroke) and three receding navy-blue runs (1.5px), with two amber-ringed splice nodes. It sits behind content at 55% opacity in the home hero, 45% in page heroes and 40% in the CTA band. It is decorative, aria-hidden and never interactive.

### Numbered Steps
Horizontal on the home page (four columns, 44px circle markers with a 2px Riser Navy ring, joined by a Hairline Strong connector; the last marker fills amber to mark handover) and vertical on service pages (solid navy markers joined by a vertical connector).

### Proof Lists
The hero proof row (amber line icons on navy, two columns over a hairline) and the kit list (Icon Navy line icons in a ruled two-column grid) carry the four confirmed proof points. Benefit lists use Signal Green check icons.

## Do's and Don'ts

### Do:
- **Do** keep amber for primary actions, proof marks, focus and the final step; set navy (#0a1426) text on it.
- **Do** end every page with a navy band carrying the phone number and an amber quote button.
- **Do** draw new icons in the existing family: 24px viewBox, stroke-only, 1.75 stroke, round caps and joins, inline SVG.
- **Do** use 6px radius on controls and 10px on containers.
- **Do** set every phone number in tabular figures.
- **Do** build the planned case-study, review and job-photo sections only from real material, in the marked slot, on white or Cool Paper grounds with `lg` cards.
- **Do** animate entrances with transform only (rise 16px, 0.9s, staggered 80ms) and honour reduced motion.

### Don't:
- **Don't** put white text on amber, or use amber as a section ground.
- **Don't** use hard offset shadows; shadows stay soft and navy-tinted.
- **Don't** add a second typeface or a weight other than 400 or 700.
- **Don't** add uppercase eyebrow labels above headings; uppercase is limited to footer column headings and the wordmark tagline.
- **Don't** use emoji or icon-font glyphs in place of the line icons.
- **Don't** fill the case-study, review or photo slots with placeholder or invented content.
