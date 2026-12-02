---
name: "CampusConnect Design System"
description: "A crisp, student-first light-mode design system for campus event discovery and registration built on an 8px grid, Violet accents, and high-contrast Slate surfaces."
---

## Overview

CampusConnect is a modern, clean campus event discovery and registration platform designed for university students. The interface balances academic clarity with approachable energy: generous whitespace, structured card grids, and clear status signals make browsing upcoming workshops, hackathons, and club meetups effortless.

The visual direction is **Corporate / Modern Minimalism**—crisp white elevated cards resting on a cool Light Slate canvas (`#F8FAFC`), anchored by Dark Navy typography (`#111827`) and a vibrant Violet (`#6D5EF8`) primary action color.

## Colors

The palette preserves CampusConnect's exact brand and semantic hex values while providing accessible companion tints and foreground pairs for badges, alerts, and disabled states.

- **Primary Brand (`primary` / `violet`):** `#6D5EF8` drives primary buttons, active filter chips, and key interactive highlights.
- **Canvas & Surfaces:** `#F8FAFC` forms the light slate page background, while `#FFFFFF` (`surface-card`) elevates event cards and modals.
- **Typography:** Dark Navy (`#111827`) for headings and primary labels; Slate (`#475569`) for metadata, descriptions, and secondary navigation.
- **Semantic Status:** Emerald Green (`#10B981`) signals confirmed registrations and available capacity; Coral (`#F97360`) signals full capacity warnings and urgent alerts.

```yaml
colors:
  primary: "#6D5EF8"
  on-primary: "#FFFFFF"
  primary-hover: "#5543DF"
  primary-container: "#F3EEFF"
  on-primary-container: "#2600A1"
  surface: "#F8FAFC"
  on-surface: "#111827"
  surface-card: "#FFFFFF"
  on-surface-card: "#111827"
  surface-muted: "#EFF1F3"
  on-surface-muted: "#475569"
  secondary-text: "#475569"
  outline: "#CBD5E1"
  outline-subtle: "#E2E8F0"
  success: "#10B981"
  on-success: "#052E16"
  success-container: "#ECFDF5"
  on-success-container: "#065F46"
  coral: "#F97360"
  on-coral: "#450A0A"
  coral-container: "#FFF1F0"
  on-coral-container: "#9A2414"
  disabled-bg: "#E2E8F0"
  disabled-text: "#475569"
```

## Typography

CampusConnect pairs **Red Hat Text** for geometric, friendly headings with **Instrument Sans** for crisp UI labels and readable event descriptions, and **Spline Sans Mono** for dates, seat counts, and email pills.

```yaml
typography:
  display-lg:
    fontFamily: "Red Hat Text"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Red Hat Text"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Red Hat Text"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Red Hat Text"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.15px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

The web app uses a **Fixed-Max-Width Grid** (`max-w-7xl` / `1200px` centered) on desktop and a **Fluid Grid** on mobile and tablet. All spacing adheres strictly to an **8px grid** (`8px`, `16px`, `24px`, `32px`), with a `4px` micro-step only for tight icon-to-label alignment. Event catalogs collapse from 3 columns on desktop (`lg:grid-cols-3`) to 2 columns on tablet (`sm:grid-cols-2`) and 1 column on mobile (`grid-cols-1`).

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  section: 48px
```

## Elevation & Depth

Hierarchy relies on **Low-Contrast Outlines** paired with **Subtle Ambient Shadows**—never heavy drop shadows or glassmorphic blurs. Cards sit on `#FFFFFF` with a `1px` `#E2E8F0` (`outline-subtle`) border and a soft `shadow-sm` lift, keeping the Light Slate `#F8FAFC` canvas airy and scannable.

## Shapes

Corner radii distinguish interactive controls from content containers: **12px** (`card` / `md`) for event cards, confirmation panels, and callout boxes; **8px** (`DEFAULT` / `button`) for buttons and search inputs; and **9999px** (`full`) for category filter chips, status pills, and user avatar badges.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are crisp and immediate (`150ms` `ease-out`) for button hovers, filter chip selection, and card border highlights. Only `transform`, `opacity`, and color properties animate; layout properties never animate.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone:** Friendly, clear, and campus-authentic—concise event titles, real hall names, and direct action verbs.
- **Capitalisation:** Sentence case for headings and descriptions ("Find your next campus experience."); Title Case for event titles, navigation links, and primary button labels ("Explore Events", "Register Now", "View Details →").
- **Status & Capacity:** Always pair semantic colors with explicit text labels and icons (e.g., "8 seats left", "Registration is full", "✓ Registered", "Confirmed").

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Searchbar** → `@components/searchbar.html` — `searchbar-standard`, `searchbar-with-suggestions`
