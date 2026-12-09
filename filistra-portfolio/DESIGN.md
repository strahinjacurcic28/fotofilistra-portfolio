---
name: "Foto Filistra — Studio za umetničku i editorijalnu fotografiju"
description: "Light, gallery-inspired editorial minimalism for an independent photography studio from Titel, pairing warm ivory surfaces with Cormorant Garamond and Manrope."
---

## Overview

Foto Filistra je nezavisan studio za umetničku i editorijalnu fotografiju iz Titela, specijalizovan za portrete, venčanja, proslave, pejzaže, komercijalne proizvode i arhitektonske prostore. Vizuelni jezik oslanja se na savremene galerije, luksuzne monografije i butik studije — postavljajući fotografiju u centar svakog ekrana uz dovoljno negativnog prostora, mirnu tipografsku hijerarhiju i tople, taktilne neutralne tonove.

The interface avoids dark themes, decorative gradients, SaaS-style card chrome, and excessive corner rounding. Instead, hierarchy comes from scale, proportion, thin 1px hairline rules, and unhurried editorial pacing.

## Colors

Warm neutral tones anchor the studio's visual identity, preserving the exact studio palette:
- **Primary Background (`#F8F6F1`)**: Warm gallery ivory used for the main canvas and negative space.
- **Secondary Background (`#EAE5DC`)**: Subtle linen-stone surface for alternating editorial bands, image mats, and quiet contrast areas.
- **Accent (`#C7B9A5`)**: Warm travertine sand used sparingly for editorial highlights, active states, and subtle interactive accents.
- **Primary Text (`#34332F`)**: Deep charcoal-umber for headlines, primary copy, and high-contrast buttons.
- **Secondary Text (`#888477`)**: Muted warm taupe for large editorial numerals and decorative metadata; paired with `#635D55` (`on-surface-variant`) where small body or caption text requires full 4.5:1 legibility.
- **Borders (`#D8D1C6`)**: Hairline stone rules separating sections, navigation bars, and tabular pricing rows.

```yaml
colors:
  primary-background: "#F8F6F1"
  secondary-background: "#EAE5DC"
  accent: "#C7B9A5"
  on-accent: "#34332F"
  primary-text: "#34332F"
  secondary-text: "#888477"
  border: "#D8D1C6"
  surface: "#F8F6F1"
  on-surface: "#34332F"
  surface-container: "#EAE5DC"
  on-surface-container: "#34332F"
  on-surface-variant: "#635D55"
  primary: "#34332F"
  on-primary: "#F8F6F1"
  secondary: "#EAE5DC"
  on-secondary: "#34332F"
  outline: "#D8D1C6"
  scrim: "#1D1B1A"
```

## Typography

A classic editorial pairing of **Cormorant Garamond** for oversized serif headlines and **Manrope** for restrained sans-serif body copy and subtle uppercase labels. Display and headline levels above `32px` include `-mobile` counterparts for responsive scaling.

```yaml
typography:
  display-xl:
    fontFamily: "Cormorant Garamond"
    fontSize: 64px
    fontWeight: 400
    lineHeight: 68px
    letterSpacing: -0.5px
  display-xl-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 38px
    letterSpacing: -0.25px
  display-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 48px
    fontWeight: 400
    lineHeight: 54px
    letterSpacing: -0.25px
  display-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 36px
    fontWeight: 500
    lineHeight: 42px
    letterSpacing: -0.2px
  headline-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: -0.15px
  headline-md:
    fontFamily: "Cormorant Garamond"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Cormorant Garamond"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 28px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Manrope"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Manrope"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Manrope"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Manrope"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 1.2px
  label-sm:
    fontFamily: "Manrope"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 1.6px
```

## Layout & Spacing

The layout uses a 12-column editorial grid within a `1360px` max-width container, paired with asymmetrical two-column splits and generous vertical breathing room. Spacing follows an 8px base rhythm, keeping internal component padding distinct from wide section margins (`section: 96px` on desktop, `64px` on smaller viewports).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  gutter-2xl: 48px
  section: 96px
  page-margin: 48px
```

## Elevation & Depth

Hierarchy is established purely through **tonal layering** (`#F8F6F1` primary ground alternating with `#EAE5DC` secondary bands) and **1px hairline borders** (`#D8D1C6`). Drop shadows, heavy blurs, and glassmorphism are omitted so photographs read like mounted prints on gallery walls. Only the full-screen lightbox overlay uses a deep neutral scrim (`#1D1B1A` at 95% opacity) to isolate inspected photographs.

## Shapes

Sharp, architectural edges honor the proportions of photographic prints and editorial book plates. Buttons, image frames, and containers use `0px` or subtle `2px` corners. Pill shapes and excessive corner rounding are avoided.

```yaml
rounded:
  none: 0px
  DEFAULT: 2px
  sm: 2px
```

## Motion & Micro-interaction

Motion is restrained, tactile, and unhurried. Interactive links and buttons respond within `200ms`, while gallery photographs reveal a subtle `scale(1.02)` zoom over `500ms` on hover without shifting layout geometry. Modal and lightbox transitions decelerate smoothly over `250ms`.

```yaml
motion:
  state-change:
    duration: 200ms
    delay: 0ms
    timingFunction: ease-out
  image-hover:
    duration: 500ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice**: Poised, observant, warm, and unhurried—like a gallery monograph or a personal note from a principal photographer. Avoids hype, buzzwords ("elevate", "reimagine", "seamless"), and generic marketing clichés.
- **Capitalization**: Sentence case for editorial headlines and body copy; restrained uppercase with wide tracking (`label-lg`, `label-sm`) for category tags, metadata, and navigation links.
- **Button and action labels**: Clear, verb-led phrases ("Explore Portfolio", "Get in Touch", "View Collection", "Inquire About Dates").
- **Numbers & dates**: Clean editorial numerals (`tabular-nums` on pricing and years), written naturally (e.g., `2016–2026`, `$3,800`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
