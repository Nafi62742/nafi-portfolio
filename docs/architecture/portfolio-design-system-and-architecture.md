# Nafi Ahmed — Portfolio Design System & Architecture Guide

> **Version:** 2.1  
> **Last Updated:** December 2026  
> **Author:** Nafi Ahmed  
> **Application:** [nafi-ahmed.vercel.app](https://nafi-ahmed.vercel.app/)  
> **Companion doc:** [System Architecture](./SYSTEM_ARCHITECTURE.md) (routing, services, data flow, Supabase)

---

## 1. Executive Summary & Design Philosophy

The portfolio of **Nafi Ahmed** is engineered as a high-performance, immersive single-page web application (SPA) built with **Angular 22 (Standalone, zoneless, OnPush)**, **SCSS + CSS custom properties** (with Tailwind available via PostCSS), and **native 2D Canvas** graphics — no Three.js or WebGL dependency. 

The visual design is grounded in an **editorial luxury tech aesthetic** inspired by modern design studios, characterized by:
- **Light Mode by Default** (crisp white & slate with emerald highlights), with a deep-space **Dark Mode** one click away via an animated circular "eclipse" ripple.
- **Global Cosmic Backdrop**: A single fixed canvas starfield with shooting stars sits behind every section; sections alternate between transparent and translucent surfaces so the stars show through at different strengths.
- **Interactive Pseudo-3D Hero Graphic**: A Canvas-2D metallic core sphere with dual orbit rings and six tech satellites (Angular, TypeScript, Node.js, AWS, Flutter, Docker).
- **Glassmorphism & Optical Depth Bloom**: Subtle semi-transparent surfaces with backdrop blur, glowing borders on hover, and smooth scroll reveals.

---

## 2. Color Palette & Design Tokens

The application utilizes a CSS Custom Property architecture defined in `src/styles.scss`, supporting Light Mode (default — set by `data-theme="light"` in `index.html` and by `ThemeService.init()`) and Dark Mode. The user's choice is persisted in `localStorage['portfolio-theme']`.

```mermaid
graph TD
    A[Root Design System] --> B[Dark Theme]
    A --> C[Light Theme - Default]
    B --> B1[Base: #090d16]
    B --> B2[Surface: #0e1424]
    B --> B3[Card: #131c2e]
    B --> B4[Primary Accent: #6366f1 Indigo]
    B --> B5[Secondary Accent: #06b6d4 Cyan]
    C --> C1[Base: #ffffff]
    C --> C2[Surface: #f8fafc]
    C --> C3[Card: #ffffff]
    C --> C4[Accent: #047857 Emerald]
    C --> C5[Text: #0f172a Slate]
```

### 2.1 Dark Mode Tokens (`:root, [data-theme="dark"]`)

| Token | Value | Visual Purpose |
| :--- | :--- | :--- |
| `--bg-base` | `#090d16` | Deep obsidian base canvas for odd sections and root background |
| `--bg-surface` | `#0e1424` | Midnight navy background for even sections and container panels |
| `--bg-card` | `#131c2e` | Elevated glass card background surface |
| `--bg-card-hover` | `#19243b` | Interactive card hover state |
| `--text-primary` | `#f8fafc` | Pure bright text for headings and primary content |
| `--text-secondary`| `#94a3b8` | Slate text for body paragraphs and descriptions |
| `--text-muted` | `#64748b` | Muted slate for metadata, tags, and microcopy |
| `--border-color` | `rgba(255, 255, 255, 0.08)` | Subtle translucent border for structural division |
| `--gradient-primary` | `linear-gradient(135deg, #6366f1, #06b6d4)` | Signature Indigo-to-Cyan gradient for titles & CTAs |
| `--hero-accent` | `#38bdf8` | Luminous sky blue accent |

### 2.2 Light Mode Tokens (`[data-theme="light"]`, default)

| Token | Value | Visual Purpose |
| :--- | :--- | :--- |
| `--bg-base` | `#ffffff` | Crisp white canvas |
| `--bg-surface` | `#f8fafc` | Slate-50 surface for alternating sections |
| `--bg-card` | `#ffffff` | Pure white elevated cards |
| `--bg-card-hover` | `#ecfdf5` | Mint-tinted hover state |
| `--text-primary` | `#0f172a` | Deep slate for strong contrast typography |
| `--text-secondary`| `#334155` | Slate-700 for body copy |
| `--text-muted` | `#64748b` | Slate-500 for metadata |
| `--border-color` | `rgba(15, 23, 42, 0.09)` | Hairline borders |
| `--gradient-primary` | `linear-gradient(135deg, #0f172a 0%, #047857 55%, #059669 100%)` | Slate-to-emerald gradient for titles & CTAs |
| `--hero-accent` | `#047857` | Deep emerald accent |

> SCSS `$tokens` in `src/styles/_variables.scss` (and the hard-coded hex values in `tailwind.config.js`) mirror the **dark** palette. Component styles should use `var(--…)` so both themes render correctly.

---

## 3. Typography & Font Hierarchy

The portfolio employs a curated four-tier font system to establish visual hierarchy and technical authority:

```
┌────────────────────────────────────────────────────────────────────────┐
│ Host Grotesk (700-800)  → Section Titles, Hero Name, Card Headers     │
├────────────────────────────────────────────────────────────────────────┤
│ Inter (300-600)          → Body Copy, Paragraphs, UI Text, Navigation │
├────────────────────────────────────────────────────────────────────────┤
│ Fira Code (400-500)      → Tech Badges, Code Snippets, Dates, Period   │
├────────────────────────────────────────────────────────────────────────┤
│ Azeret Mono (500-700)    → Status Pills, Badges, Metrics & Numbers     │
└────────────────────────────────────────────────────────────────────────┘
```

1. **Host Grotesk** (`Host Grotesk`, system-ui, sans-serif): Contemporary geometric display typeface used for `h1`, `h2`, `h3`, and major title anchors.
2. **Inter** (`Inter`, -apple-system, sans-serif): Clean, neutral grotesque font optimized for high legibility across desktop and mobile screens.
3. **Fira Code** (`Fira Code`, monospace): Developer monospace typeface for tech stack chips, timestamps, terminal references, and technical attributes.
4. **Azeret Mono** (`Azeret Mono`, monospace): Stylized industrial monospace used for status capsule pills and metrics.

---

## 4. Layout Architecture & Section Rhythm

The homepage is organized into a rhythm of transparent sections (starfield fully visible, `background: transparent`) and translucent sections (`var(--bg-surface-translucent)`: 62% navy in dark mode, 90% slate-50 in light mode) that provides visual variety while preserving content hierarchy:

```
┌────┬─────────────────┬──────────────────┬─────────────────────────────┐
│ #  │ Section         │ Background Type  │ Visual Characteristic       │
├────┼─────────────────┼──────────────────┼─────────────────────────────┤
│ 00 │ Hero            │ Global Starfield │ Canvas Sphere, Intro, CTAs  │
│ 01 │ About & Stack   │ Translucent Surf │ Bio, Stats, Skill Tabs      │
│ 02 │ Experience      │ Translucent Surf │ Grouped Career Timeline     │
│ 03 │ Projects        │ Global Starfield │ Keyvo Inset Cards & Links   │
│ 04 │ RunMate Club    │ Translucent Surf │ Device Slider Showcase      │
│ 05 │ Publications    │ Global Starfield │ Academic Research Cards     │
│ 06 │ Education       │ Translucent Surf │ Degree & Leadership Grid    │
│ 07 │ Contact         │ Global Starfield │ Glassmorphism Form & Links  │
│ —  │ Footer          │ Translucent Surf │ Signature, Quote, Icons     │
└────┴─────────────────┴──────────────────┴─────────────────────────────┘
```

Numbers match the waypoints on the right-edge **Scroll Rail** (`01`–`07`). Skills are no longer a standalone section — they are merged into About as a tabbed block (`#skills`). Each section host carries the `portfolio-stage` class; `initSectionStageObserver()` adds `stage-entered` / `stage-active` as sections scroll into view, and `initScrollSpotlight()` drives a scroll-linked highlight.

---

## 5. Core Visual Elements & Key Components

### 5.0 Hero Layout (Profile-Driven)

The hero (`src/app/pages/hero/`) uses a 7 / 5 column split on desktop and stacks on mobile. **Rule:** the hero and About never show the same content. About owns the bio, the stats, the current role, location, time zone, availability, education and the skills list. The hero owns identity, pitch, outcomes, CTAs, socials and the interactive sphere.

1. **Name & Headline**: Host Grotesk display name with the theme hero gradient, and a Fira Code gradient headline (*Software Developer & Data Specialist*).
2. **Pitch**: one sentence about turning real-time data into dependable apps and publishing the ML research behind them, with a highlighter mark on "machine-learning research".
3. **Three Outcome Pillars** describe results, not tech stacks:
   - *Store-Ready Apps*: live on the App Store & Google Play (→ Projects)
   - *Real-Time Data*: streams for race telemetry & live bidding (→ Experience)
   - *Applied ML*: food vision, face-based BMR, drought forecasting (→ Publications)

   Each card has its own tone colour (indigo / sky / amber in dark mode; emerald / teal / amber-brown in light mode) and a top accent line that extends on hover.
4. **CTAs**: View Projects (primary), Download CV (outline, `assets/PDF/Nafi_Ahmed_Resume.pdf`), Get in touch (ghost).
5. **Socials**: a "Find me on" label with GitHub, LinkedIn, WhatsApp and Email (copy-to-clipboard with toast).

Content blocks enter with a staggered `fadeInUp` (70 ms steps), disabled under `prefers-reduced-motion`.

### 5.1 Interactive Technology Sphere (Hero Section)

The hero graphic is a lightweight native HTML5 Canvas 2D interactive component (`src/app/shared-components/hero-sphere/`) built with pure JavaScript trigonometry (replacing Three.js for optimal 60fps performance on low-end devices):

- **Metallic Core**: Central metallic sphere with theme-adaptive radial gradients, specular highlights, and a rotating 3D wireframe lattice on the front hemisphere.
- **Architectural Orbital Rings**:
  - Primary **Gold Ring** rotated at `68°` with metallic golden specular response and inner guide orbit.
  - Secondary **Cyan Tech Ring** rotated at `-45°` with luminous neon glow.
  - Depth-filtered rendering (Painter's algorithm) ensuring true 3D occlusion behind and in front of the core sphere.
- **Orbiting 3D Satellites**: 6 tech nodes (**Angular**, **TypeScript**, **Node.js**, **AWS**, **Flutter**, **Docker**) orbiting on distinct planes with brand-colored glowing badges and depth scaling.
- **Interactivity**: Pointer parallax tilt and touch/mouse drag-to-rotate with smooth momentum damping.
- **Performance**: Zero external 3D libraries. Static geometry (tilted rings, lattice lines, satellite planes) is precomputed once, and each frame only applies the view rotation, whose cos/sin are computed once per frame. Each ring and satellite is projected once per frame into reused typed arrays, which the back and front passes share, so nothing is allocated per frame. Satellite badges (glow + monogram) are cached sprites, so there is no per-frame `shadowBlur` or text drawing, and the core gradients are cached until the size or theme changes. Motion is time-based, so it keeps the same speed when frames drop, and drawing is capped near 60 fps. DPR is clamped (`<= 1.5`), the loop runs outside the Angular zone, it pauses offscreen via `IntersectionObserver`, and with reduced motion it sleeps once the sphere is still.

```
                  ┌──────────────────────────────┐
                  │      3D Tech Satellites      │
                  │   [NG] [TS] [JS] [AWS] [FL]  │
                  └──────────────┬───────────────┘
                                 │
                     ┌───────────▼───────────┐
                     │   Gold & Cyan Rings   │
                     │  (Dual Orbit Planes)  │
                     └───────────┬───────────┘
                                 │
                     ┌───────────▼───────────┐
                     │ Metallic Core Sphere  │
                     │ (Icosahedron Lattice) │
                     └───────────────────────┘
```

---

### 5.2 Cosmic Starfield Engine

The starfield is a global component (`src/app/shared-components/starfield/`) mounted once in `AppComponent`, so it sits behind every route — including the Workstation module. It replaced the earlier pure-CSS layered starfield.

- **Single fixed 2D canvas** covering the viewport, rendered outside the Angular zone.
- **Adaptive density**: roughly 65 stars on mobile up to 130 on large screens (`area / 14000`, clamped).
- **Twinkling stars + occasional shooting-star streaks**, with colours that transition between dark and light themes.
- **Performance**: ~30–40 fps throttled loop, DPR clamped to 1.0, pauses when the tab is hidden (`visibilitychange`) and respects `prefers-reduced-motion`.
- A subtle `.noise-overlay` film grain sits on top (`--noise-opacity`: 0.025 dark / 0.01 light).

---

### 5.3 Project Cards (Projects Section)

The projects section (`src/app/pages/projects/`) uses clean, accent-tinted cards built around how the work was delivered: client products at XORGeek vs personal builds, shipped to different platforms.

- **Live subtitle**: "*N* client products shipped at XORGeek and *M* personal builds", with counts computed from `category`.
- **Origin filter**: text tabs (All · XORGeek · Personal) with muted counts and an underline that grows under the active tab. Changing the filter collapses the list back to 6 and replays the entrance.
- **Card anatomy** (14px radius, hairline border, no images). Every card is tinted by its project `color` (`--accent`):
  1. Static accent wash in the top-right corner (radial gradient) and a 2px accent line along the top edge (30% width at rest).
  2. Header: accent icon tile, plus an origin pill (XORGeek in indigo, Personal in emerald) with a dot.
  3. Project name (Host Grotesk) and project type (Fira Code, accent-tinted).
  4. 2-line description.
  5. Dashed divider, then a footer with platform pills (`Android`, `iOS`, `Web`, `Cloud`…, derived from store links and the tech stack) and a round arrow button.
- **Navigation**: the project name is a `routerLink` stretched over the whole card. Store, GitHub and live links live on the detail page.

**Motion:**
- Entrance: once the grid is in view, cards fade, rise 16px and scale from 0.98, with a 70 ms stagger (shorter on mobile). It uses `backwards` fill so it never blocks hover transforms.
- Hover (fine pointers only): lift 4px, soft shadow in the accent colour, the top line extends to full width, the icon tilts, and the arrow button fills with the accent colour.
- `prefers-reduced-motion` turns all motion off.

**Mobile performance:** no `backdrop-filter`, images or infinite animations. The decoration is static gradients and only transform and opacity are animated. Hover effects never run on touch devices.

---

### 5.4 Illuminated Timeline Spine (Experience Section)

The experience section (`src/app/pages/experience/`) presents a continuous vertical timeline:

- **Grouped Roles**: Multiple roles at the same company are grouped under one employer entry (`ExperienceGroup`) with dynamically computed tenure, in reverse-chronological order.
- **Current Role Highlight**: The current employer group is flagged (`isCurrent` → `.is-current`) and shows "Present" instead of an end date.
- **Gradient Spine Line**: Connects timeline nodes seamlessly with a top-to-bottom gradient.
- **Insight Items**: Interactive bullet points with micro-chevron boxes that highlight and translate slightly on hover.
- **Tech Stack Footer**: Dedicated chip list showcasing the specific engineering stack utilized during each tenure.

---

### 5.5 Academic Research Showcase (Publications Section)

The publications section (`src/app/pages/publications/`) provides an editorial research layout:

- **Type Ribbon**: Badges classifying papers as `IEEE Conference Paper` or `Journal Article`.
- **Inset Abstract Block**: Highlighted abstract quote with a colored left accent border (`borderLeftColor`).
- **Venue & Indexing Box**: Displays publication citations, volume numbers, and publishing houses clearly.
- **Research Keywords**: Quick-access tags for domains such as Machine Learning, Computer Vision, and Climate Modeling.
- **Dual Action Bar**: Links to the internal deep-dive page and the official DOI/IEEE publication link.
- **Figures on the detail page** (`/publication/:slug`): papers with a `figures` array get a numbered "Figures" section between the overview and the BibTeX block. It shows a 2-column grid of white-framed thumbnails (1 column on phones) with captions and a credit line with the licence link. Clicking a thumbnail opens a full-size viewer with previous/next, Escape to close, and focus returned to the thumbnail. Images are lazy-loaded with fixed width/height, and the viewer has no backdrop blur.

---

### 5.6 Academic Credentials & Leadership (Education Section)

The education section (`src/app/pages/education/`) utilizes a responsive two-column grid:

- **Left Column (Academic Background)**: Glassmorphism credential cards for B.Sc. Computer Science (AUST), HSC, and SSC with core coursework tags (Data Structures, OOP, Database Systems, Operating Systems, Networks, Software Engineering). **All GPA/CGPA displays are removed for clean professional presentation.**
- **Right Column (Leadership & Extracurriculars)**: Vertical leadership timeline showcasing society organizing, innovation club memberships, and workshop facilitation.

---

### 5.7 RunMate Club — Featured Mobile Application

The RunMate section (`src/app/pages/runmate/`) presents the flagship app the author co-built as Core Developer. All content comes from `PortfolioService.getRunMateData()`; screenshots live in `src/assets/images/runmate/`.

- **Header**: "Featured Mobile Application" label, a **Core Developer** pill (shown when Nafi is listed in `coreDevelopers`), the gradient app name, tagline, description and collaboration credit. Store buttons (Google Play, App Store) and text links (runmate.club, Organizer Admin Hub) sit on the right on desktop and below on mobile.
- **Showcase** (5 / 7 split on desktop, stacked on mobile):
  - **Phone mockup** with dynamic island. Only the active screenshot is rendered and it cross-fades in on each change. An accent halo behind the phone shifts to the active slide's colour (a `background-color` transition with a radial mask, no blur). A floating chip shows the active feature, and tapping the screen opens the fullscreen lightbox. Swiping left/right changes slides on touch.
  - **Feature list as slide picker**: six rows (icon, title, index). The active row expands with its description and stat pills, takes the slide's accent colour, and shows a thin autoplay progress bar (`transform: scaleX`, synced to the 5.5 s timer). This replaces the old pills + dots + arrow controls.
- **Metrics strip**: four hairline-divided engineering metrics (battery resilience, live sync, anti-cheat, platforms).
- **Footer**: tech-stack pills and a single "Read the full case study" link to `/project/runmate-club`.

**Behaviour & performance:**
- Autoplay runs only while the section is ≥25% visible (IntersectionObserver). It pauses on mouse hover (touch taps are ignored), while the lightbox is open, and never runs under `prefers-reduced-motion`.
- The old `blur(120px)` glow orbs and the blurred `.glass-card` footer were replaced by static radial gradients. The only `backdrop-filter` left is on the lightbox, which exists only while open.
- Only one screenshot request per slide. All motion is transform and opacity, and the floating chip only animates on fine-pointer devices.

---

### 5.8 Scroll Journey Rail & Reading Progress

- **Scroll Rail** (`src/app/shared-components/scroll-rail/`): Fixed to the right edge of the home page; shows scroll depth, the active section and clickable numbered waypoints (01 About & Stack → 07 Contact).
- **Reading Progress Bar**: A thin bar at the very top (`AppComponent.scrollProgress`), updated in a `requestAnimationFrame`-throttled passive scroll listener. Hidden on Workstation routes.

---

### 5.9 Eclipse Theme Toggle

`ThemeService.toggle(event)` uses the native View Transitions API to reveal the new theme through a circular `clip-path` that expands from the toggle button (light → dark) or contracts back into it (dark → light, via the `theme-transition-reverse` class). Duration 820 ms, easing `cubic-bezier(0.22, 1, 0.36, 1)`. Browsers without the API, or users with `prefers-reduced-motion`, get an instant switch.

---

### 5.10 Workstation Lab (`/workstation`)

A separate, full-page engineering showcase with its own navbar, footer and i18n dictionary. The portfolio navbar, footer and reading-progress bar are hidden on these routes; the starfield stays.

| Tab | Component | Content |
| :--- | :--- | :--- |
| Simulation | `workstation-simulation` | Case airflow simulator with triple-fan GPU flow, configurable top fans, stage-and-apply workflow and condition reports |
| Specs | `workstation-specs` | Hardware matrix, category filters, system vitals, component inspection modal |
| Pressure | `workstation-pressure` | Positive/negative pressure simulator and intake/exhaust CFM calculator |
| Benchmarks | `workstation-benchmarks` | Build speeds, local AI inference, thermal stress curves, power-rail distribution |

All state is held in `WorkstationService` signals with a **staged vs applied** pattern, so users can preview changes before committing them.

Every control appears once:

| Control | Where |
| :--- | :--- |
| Back to the portfolio | Navbar ("Portfolio" link) |
| Rig preset | Header "Active Build" dropdown |
| Section navigation | Header tabs (2×2 grid on mobile; no hamburger drawer) |
| Apply / discard staged changes | One sticky bar under the navbar (`position: sticky; top: 84px`); subpages only show "Staged" tags |
| Component details (Specs) | Expand in place on the card ("N more specs · N highlights"); there is no separate popup |
| Show a part in the simulation (Specs) | "Show in simulation" on each card. It maps the category to the inspector target: motherboard→VRM, storage→NVMe, cooler→CPU, fans→case |

**Specs page:**
- **Heading:** `specs_title` / `specs_subtitle`.
- **Vitals strip.**
- **Filter chips:** with live counts; empty categories are hidden; they scroll sideways on phones.
- **Cards:** compact, showing 4 key specs, with highlights and the thermal role revealed on expand.
- **Trade-off studio:** opens on **Rigs & Chassis**, one table group at a time ("All" renders every table).

---

### 5.11 Site Footer

A minimal, single slim row, shown on the home page and the project-detail pages; hidden on `/workstation`.

- **Left**: "Built by Nafi Ahmed", with a small italic quote under it (Martin Fowler, "Any fool can write code that a computer can understand…").
- **Right**: icon-only links with `aria-label` and `title`: GitHub, LinkedIn, résumé PDF, Workstation Lab (microchip icon, `routerLink="/workstation"`), a hairline divider, then back to top.
- **Styling**: hairline top border, translucent surface, about 0.85rem vertical padding. Icons are muted and switch to the primary text colour on hover (fine pointers only) or on keyboard focus. Nothing else animates.
- **Mobile**: the row wraps and centres below 480px.
- **Copy**: `footer.built_by`, `footer.quote`, `footer.quote_author`, `footer.resume`, `footer.workstation`, `footer.back_to_top`. To change the quote, edit `footer.quote` and `footer.quote_author` in `en.ts`.

---

## 6. Micro-Interactions & Animation Guidelines

All animations follow strict timing and easing curves for a cohesive, natural feel:

```scss
// Standard Easing Curves
$ease-spring: cubic-bezier(0.16, 1, 0.3, 1);    // Fast out, slow settle (Reveal & Cards)
$ease-bounce: cubic-bezier(0.34, 1.56, 0.64, 1); // Playful snap (Icons & Badges)
$ease-smooth: cubic-bezier(0.4, 0, 0.2, 1);     // Standard material transition

// Standard Durations
$duration-fast:   150ms; // Button active states, badges
$duration-medium: 250ms; // Hover transitions, color shifts
$duration-slow:   400ms; // Card hover elevations, theme toggle
$duration-reveal: 700ms; // Scroll reveal blur bloom
```

### Optical Depth Bloom (Scroll Reveal)
Elements marked with `.reveal` enter the viewport with zero opacity, a soft `8px` Gaussian blur, and a subtle scale shift (`0.96` to `1.0`), smoothly focusing into view when triggered by the IntersectionObserver.

---

## 7. Performance & Accessibility Standards

- **Zero Layout Shift (CLS = 0)**: Fixed aspect ratios and explicit SVG bounding boxes prevent content jumping during load.
- **Color Contrast (WCAG AA Compliant)**: Text colors ensure minimum 4.5:1 contrast ratios in both light and dark modes.
- **Zero Heavy Image Placeholders**: Clean vector icons (`FontAwesome 6`), CSS radial gradients, and real application assets are utilized exclusively.
- **No Theme Flash**: Root `<html>` ships with `data-theme="light"`; `ThemeService.init()` then applies any saved preference before first paint of the app content.
- **Reduced Motion**: Starfield and theme ripple respect `prefers-reduced-motion`.
- **Off-thread Canvas Work**: Hero sphere and starfield animate outside the Angular zone and pause when hidden or offscreen.
- **TypeScript & Linting**: Built with strict typing (`strict: true`, `strictTemplates: true`) and verified via `npm run lint` (`--max-warnings=0`), including `@angular-eslint` template accessibility rules.
- **Bundle Budgets**: Production build warns above 1.2 MB initial / 60 kB per component stylesheet and fails above 2 MB / 80 kB.
- **SEO**: Canonical URL, Open Graph/Twitter meta and a JSON-LD `Person` schema in `index.html`, plus `sitemap.xml` and `robots.txt`.

---

## 8. Summary of File Locations

| Feature / System | Key Files |
| :--- | :--- |
| **Global Theme & Tokens** | `src/styles.scss`, `src/styles/_variables.scss`, `src/app/services/theme.service.ts`, `tailwind.config.js` |
| **Scroll Reveal & Stage Effects** | `src/styles/_animations.scss`, `src/app/utils/viewport.util.ts` |
| **Scroll Rail** | `src/app/shared-components/scroll-rail/` |
| **Global Starfield Background** | `src/app/shared-components/starfield/` |
| **Hero & Interactive Canvas Sphere** | `src/app/pages/hero/`, `src/app/shared-components/hero-sphere/` |
| **Navigation & Header** | `src/app/shared-components/navbar/` |
| **Project Cards** | `src/app/pages/projects/`, `src/app/pages/projects/project-details/` |
| **Experience Timeline** | `src/app/pages/experience/` |
| **Research Publications** | `src/app/pages/publications/`, `src/app/pages/publications/publication-details/` |
| **Education & Leadership** | `src/app/pages/education/` |
| **RunMate Product Showcase**| `src/app/pages/runmate/` |
| **Contact & Form** | `src/app/pages/contact/` |
| **Footer Component** | `src/app/shared-components/footer/` |
| **Workstation Lab** | `src/app/pages/workstation/`, `src/app/services/workstation.service.ts`, `src/app/models/workstation.models.ts` |
| **Data Service** | `src/app/services/portfolio.service.ts` |
| **Supabase Integration** | `src/app/services/supabase.service.ts`, `supabase/schema.sql`, `supabase/seed.sql` |
