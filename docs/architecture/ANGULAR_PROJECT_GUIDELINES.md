# Angular Standalone Project Blueprint & Reference Guide

This document serves as an architectural blueprint and reference guide for bootstrapping and developing new lightweight, highly performant, standalone Angular (v17+) applications. It generalizes the design patterns, Signal-based state management, custom lightweight translation system, and viewport-driven animation systems used in the portfolio codebase.

> **Scope:** The folder layout, aliases and code conventions below are the ones this repository actually uses (verified December 2026). For how *this* app is wired — routes, services, Supabase, Workstation module — see [SYSTEM_ARCHITECTURE.md](./SYSTEM_ARCHITECTURE.md).

---

## 1. Project Initialization & Tooling

To start a new project following this template, initialize it using the Angular CLI:

```bash
# Initialize a new project with standalone components, SCSS, and routing
ng new <project-name> --standalone --routing --style=scss --prefix=app

# Install standard workspace linters
npm install -D @angular-eslint/builder @angular-eslint/eslint-plugin @angular-eslint/template-parser eslint
ng add @angular-eslint/schematics
```

### Essential Dev Rules
1. **Always Lint:** Run the linter (`npm run lint` or `ng lint`) after making changes to verify there are zero warnings or errors.
2. **Strict Typing:** Never use `any`. Define strong interfaces under `src/app/models/` and import them via `@models/*`.
3. **No Hidden State:** Rely on Angular Signals for UI states (theme, active paths, responsive state) and services for business data.
4. **Path Aliases Only:** Never use `../../` imports — use the aliases from `tsconfig.json` (`@pages/*`, `@shared-components/*`, `@services/*`, `@models/*`, `@utils/*`, `@routing/*`, `@i18n/*`, `@env/*`, `@app/*`).

### Code Conventions (as followed in this codebase)
- Explicit access modifiers on every class member (`public` / `private`) and `readonly` for injected services and signals.
- Dependency injection with `inject()` rather than constructor parameters.
- Explicit type annotations on fields and locals (`const items: Array<Project> = …`), `Array<T>` generic style.
- `null` instead of `''` as the empty/cleared value for optional strings (e.g. form fields).
- JSDoc on every class and method, with `@param` / `@returns`.
- Import order: Angular → RxJS → path aliases, alphabetized, blank line between groups.
- Built-in control flow (`@if`, `@for`) in templates.

> **Note:** `.eslintrc.json` currently enforces only `eslint:recommended`, `@typescript-eslint/recommended`, `@angular-eslint` recommended + template accessibility rules and the `app` selector prefix. The JSDoc, typedef, import-order and no-relative-import rules described in `.agents/workflows/fix-lint.md` are conventions, not yet configured lint rules (`eslint-plugin-jsdoc` and `eslint-plugin-import` are installed but not enabled).

---

## 2. Directory Structure

Keep a flat, role-based layout under `src/app/`: **services** (root-provided singletons), **models**, **utils**, **i18n**, **routing**, **shared-components** (reusable UI used across pages) and **pages** (route targets and home-page sections). Each folder has its own path alias.

```
src/
├── index.html                   # Entry HTML (Meta tags, CDN fonts/icons)
├── main.ts                     # Application bootstrap (standalone mode)
├── styles.scss                 # Global resets, base typography, and SCSS imports
│
├── styles/                     # Global SCSS Design System
│   ├── _variables.scss         # Design tokens (colors, fonts, transitions, breakpoints)
│   ├── _mixins.scss            # Reusable UI mixins (glassmorphism, buttons, grids)
│   └── _animations.scss        # CSS keyframes and Scroll Reveal classes
│
├── environments/
│   └── environment.ts          # Public runtime config (API URLs, publishable keys)   → @env/*
│
└── app/
    ├── app.config.ts           # Bootstrapping providers (routes, animations, HTTP)
    ├── app.component.ts        # Root layout wrapper (global background, navbar, footer)
    ├── app.component.html      # Outer template (<router-outlet>)
    │
    ├── routing/app.routes.ts   # Route table                                          → @routing/*
    ├── i18n/en.ts              # TranslationSchema + EN dictionary                    → @i18n/*
    ├── models/                 # Strictly typed interfaces and type definitions       → @models/*
    ├── services/               # Root singletons (Theme, Translate, Scroll, data)     → @services/*
    ├── utils/                  # Helpers (IntersectionObserver, animators, constants) → @utils/*
    │
    ├── shared-components/      # Reusable UI                                          → @shared-components/*
    │   ├── navbar/             # Sticky navigation with glassmorphism, scroll-tracking, theme toggle
    │   ├── footer/             # Global footer
    │   └── starfield/          # Global canvas background
    │
    └── pages/                  # Route targets and page sections                      → @pages/*
        ├── main-portfolio/     # Shell that stacks the home-page sections
        ├── hero/ about/ …      # One folder per section: <name>.ts / .html / .scss
        └── projects/
            └── project-details/  # Detail route nested beside its list section
```

File naming: pages, `navbar` and `footer` use `<name>.ts` / `.html` / `.scss` with no `.component` suffix, and that is what the generators produce. The canvas and scroll components (`starfield`, `hero-sphere`, `scroll-rail`, `live-telemetry`) still use `<name>.component.*`. Services are `<name>.service.ts`. Scaffold them with `npm run g:page`, `npm run g:shared-component` and `npm run g:service`.

---

## 3. The Design System & SCSS

To ensure consistent UI/UX, do not use ad-hoc utility classes or inline styles. Declare design variables and abstract components as mixins.

### A. Design Tokens (`src/styles/_variables.scss`)
Define HSL or HEX tokens for colors, spacing, and transitions. Implement CSS Custom Properties so themes can be switched dynamically.

```scss
// Theme-independent variables
$font-sans: 'Inter', sans-serif;
$font-mono: 'Fira Code', monospace;
$transition-smooth: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
$transition-bounce: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);

// Breakpoints
$breakpoint-sm: 640px;
$breakpoint-md: 768px;
$breakpoint-lg: 1024px;
$breakpoint-xl: 1280px;

// Theme specific colors mapping (scoped in :root / [data-theme="dark"])
:root {
  --bg-base: #ffffff;
  --bg-surface: #f8fafc;
  --bg-card: #ffffff;
  --primary: #4f46e5; // Indigo
  --accent: #06b6d4;  // Cyan
  --text-primary: #0f172a;
  --text-secondary: #475569;
  --text-muted: #94a3b8;
  --border-color: #e2e8f0;
  --shadow-color: rgba(0, 0, 0, 0.05);
}

[data-theme="dark"] {
  --bg-base: #080d1a;
  --bg-surface: #0f1629;
  --bg-card: #141e33;
  --primary: #6366f1;
  --accent: #06b6d4;
  --text-primary: #f1f5f9;
  --text-secondary: #94a3b8;
  --text-muted: #64748b;
  --border-color: #1e293b;
  --shadow-color: rgba(0, 0, 0, 0.3);
}
```

### B. Mixins (`src/styles/_mixins.scss`)
Create reusable decorators to encapsulate premium styles like Glassmorphism and gradients.

```scss
@mixin glass() {
  background: rgba(var(--bg-card), 0.7);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid var(--border-color);
}

@mixin glass-card() {
  @include glass;
  border-radius: 16px;
  box-shadow: 0 4px 30px var(--shadow-color);
  transition: $transition-smooth;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 10px 40px var(--shadow-color);
  }
}

@mixin heading-gradient() {
  background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

@mixin responsive($limit) {
  @media (max-width: $limit) {
    @content;
  }
}
```

---

## 4. Signal-Based Global States

Use Angular Signals (`signal`, `computed`, `effect`) inside services to manage global state with minimal change detection footprint.

### A. Theme Management (`src/app/services/theme.service.ts`)

> Simplified pattern. The real service in this repo defaults to **light**, stores the choice under `portfolio-theme`, exposes `toggle(event)` with a View Transitions circular-reveal animation, and is initialised explicitly from `AppComponent.ngOnInit()` via `init()`.
```typescript
import { Injectable, signal, effect } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  readonly themeSignal = signal<'light' | 'dark'>('dark');

  constructor() {
    // Read cached theme or system preferences
    const cached = localStorage.getItem('theme');
    if (cached === 'light' || cached === 'dark') {
      this.themeSignal.set(cached);
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      this.themeSignal.set(prefersDark ? 'dark' : 'light');
    }

    // Reactively update HTML document attribute
    effect(() => {
      const activeTheme = this.themeSignal();
      document.documentElement.setAttribute('data-theme', activeTheme);
      localStorage.setItem('theme', activeTheme);
    });
  }

  toggleTheme() {
    this.themeSignal.update(current => current === 'dark' ? 'light' : 'dark');
  }

  isDark() {
    return this.themeSignal() === 'dark';
  }
}
```

### B. Viewport Scroll Observer (`src/app/services/scroll.service.ts`)

> Simplified pattern. The real service uses a throttled RxJS `fromEvent(window, 'scroll')` stream (100 ms), tracks `activeSection` against an ordered `sections` array, and restores the scroll position when returning from detail routes.
Track navbar background changes and current active section in standard single-page sites.

```typescript
import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ScrollService {
  readonly activeSection = signal<string>('hero');
  readonly isScrolled = signal<boolean>(false);

  constructor() {
    window.addEventListener('scroll', () => {
      this.isScrolled.set(window.scrollY > 50);
    });
  }

  setActiveSection(sectionId: string) {
    this.activeSection.set(sectionId);
  }

  scrollTo(sectionId: string) {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
```

---

## 5. Lightweight Typed Translation (i18n)

Instead of loading dynamic JSON files over HTTP, use strongly typed TypeScript dictionaries for static content. This guarantees build-time validation, autocomplete, and instant loading.

### A. Language Dict Constants (`src/app/i18n/en.ts`)
Declare a schema interface first, then the dictionary that implements it. Additional languages implement the same interface, so missing keys fail at compile time:

```typescript
export interface TranslationSchema {
  nav:  { home: string; about: string; projects: string };
  hero: { title: string; subtitle: string };
}

export const EN: TranslationSchema = {
  nav: {
    home: 'Home',
    about: 'About',
    projects: 'Projects'
  },
  hero: {
    title: 'Hello, World!',
    subtitle: 'Building responsive applications using clean architectures.'
  }
};


```

### B. Translation Service (`src/app/services/translate.service.ts`)
```typescript
import { Injectable, signal } from '@angular/core';

import { EN, TranslationSchema } from '@i18n/en';

type TranslationNode = TranslationSchema | Record<string, unknown> | string | Array<string> | undefined;

@Injectable({ providedIn: 'root' })
export class TranslateService {
  private readonly _lang = signal<'en'>('en');
  private readonly _translations: Record<string, TranslationSchema> = { en: EN };

  /**
   * Resolves a dot-notation key (e.g. 'nav.about'); returns the key itself when missing.
   *
   * @param key - Dot-notation translation key
   * @returns The translated string, or the key if not found
   */
  public t(key: string): string {
    let node: TranslationNode = this._translations[this._lang()];
    for (const part of key.split('.')) {
      if (typeof node !== 'object' || node === null || Array.isArray(node)) return key;
      node = (node as Record<string, TranslationNode>)[part];
      if (node === undefined) return key;
    }
    return typeof node === 'string' ? node : key;
  }

  /**
   * Returns a whole top-level section, fully typed.
   *
   * @param key - Top-level key of the schema
   * @returns The section object
   */
  public section<K extends keyof TranslationSchema>(key: K): TranslationSchema[K] {
    return this._translations[this._lang()][key];
  }
}
```

The real service also exposes `tArray(key)` for string-array values (e.g. rotating hero roles). Feature modules can own their own dictionary and plug it into the root schema — the Workstation module does this with `WorkstationI18n` / `WORKSTATION_I18N` embedded as `EN.workstation`.

---

## 6. Viewport Reveal Animations

Use `IntersectionObserver` to trigger entrance animations. This technique avoids heavy third-party animation libraries.

### A. Utilities (`src/app/utils/viewport.util.ts`)

> Generalized version. In this repo `initRevealObserver()` takes no arguments; the same file also exports `observeNewElements(container)`, `initSectionStageObserver()` (adds `stage-entered` / `stage-active` to `.portfolio-stage`) and `initScrollSpotlight()` (returns a cleanup function).
```typescript
/**
 * Observes DOM elements with a given selector and toggles class on enter
 */
export function initRevealObserver(selector: string = '.reveal', activeClass: string = 'revealed') {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add(activeClass);
        // Stop observing once animated
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  document.querySelectorAll(selector).forEach((el) => observer.observe(el));
  return observer;
}
```

### B. SCSS Reveal Styling (`src/styles/_animations.scss`)
```scss
// Animation classes
.reveal {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94),
              transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  will-change: opacity, transform;

  &.revealed {
    opacity: 1;
    transform: translateY(0);
  }

  // Stagger delays (80ms steps)
  @for $i from 1 through 12 {
    &.delay-#{$i} {
      transition-delay: #{$i * 80}ms;
    }
  }
}
```

### C. Usage in Component
1. Add `.reveal` class to HTML markup with an optional `.delay-X` helper:
```html
<div class="card reveal delay-3">
  <h3>Card Title</h3>
  <p>Animates gracefully when scrolled into view.</p>
</div>
```
2. Initialize observer in the main parent page component:
```typescript
import { Component, OnInit } from '@angular/core';
import { initRevealObserver } from '@utils/viewport.util';

@Component({
  selector: 'app-main-page',
  standalone: true,
  templateUrl: './main-page.component.html',
  styleUrls: ['./main-page.component.scss']
})
export class MainPageComponent implements OnInit {
  ngOnInit() {
    // Run observer setup when viewport is ready
    setTimeout(() => initRevealObserver(), 100);
  }
}
```

---

## 7. Adding New Features: Step-by-Step

Follow these steps when creating a new page section or feature:

1. **Generate Component:**
   ```bash
   npm run g:page -- my-new-section              # → src/app/pages/my-new-section/
   npm run g:shared-component -- my-widget       # → src/app/shared-components/my-widget/
   npm run g:service -- my-data                  # → src/app/services/my-data.service.ts
   ```
2. **Declare Content Interfaces:**
   Add interfaces to `src/app/models/` (e.g. `portfolio.models.ts`) and import via `@models/*`.
3. **Register i18n Translation Strings:**
   Add keys to `TranslationSchema` and the `EN` object in `src/app/i18n/en.ts`.
4. **Wire State to Services:**
   Expose data from a service (e.g. `PortfolioService`) and, for home-page sections, add the section ID to `ScrollService.sections`, the navbar `navLinks` and the scroll-rail waypoints as needed.
5. **Import/Nest in Parent Shell:**
   Import standard component classes directly inside the `imports` array of the parent Component decorator:
   ```typescript
   import { MyNewSectionComponent } from '@pages/my-new-section/my-new-section';

   @Component({
     imports: [MyNewSectionComponent],
     standalone: true
     // ...
   })
   ```

---

## 8. Development Verification Checklist

Before creating a pull request or requesting code reviews, run these validation steps:
- [ ] **Linter Check:** Execute `npm run lint` and ensure there are no style or type issues.
- [ ] **AOT Build Check:** Run `ng build --configuration production` to ensure AoT template compilation passes (only when a build check is actually needed — see the work rules in `SYSTEM_ARCHITECTURE.md`).
- [ ] **Lightweight State Review:** Confirm all signal mutations are encapsulated inside services and templates only call getters/signals.
- [ ] **Responsive Visuals:** Test on viewport layouts ($breakpoint-sm, $breakpoint-md, $breakpoint-lg).
- [ ] **Performance Review:** Ensure static SVGs are used instead of custom font-kits, Google fonts use `display=swap`, and dynamic images have modern fallback dimensions.
