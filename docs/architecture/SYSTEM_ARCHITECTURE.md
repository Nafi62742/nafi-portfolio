# SYSTEM_ARCHITECTURE.md — Nafi Ahmed Portfolio
> Angular 22 standalone portfolio (single-scroll home page + detail routes + Workstation lab). Read this before touching anything.
>
> **Last verified against code:** December 2026 (branch `dev`)

> [!IMPORTANT]
> **Developer Work Rules:**
> 1. **One Branch per Task:** Branch from `dev`, commit there, then merge the branch into `dev` and push `dev`. Stage only the task's own files. Never merge into or push to `live` or `main`: the owner merges `dev` into `live`. Steps: [git-branch.md](../../.agents/workflows/git-branch.md). `CLAUDE.md` is a local, git-ignored file, so never commit it.
> 2. **Do Not Build:** DO NOT run build commands (`npm run build` or `ng build`) during development unless explicitly requested or needed to check production bundle outputs.
> 3. **Run Lint After Every Change:** ALWAYS run the linter (`npm run lint` or `ng lint`) after making any code or styling changes to ensure zero warnings or errors are introduced.
> 4. **No Unnecessary Testing:** DO NOT test the project (e.g. running browser tests or launch tests) unless it is explicitly needed to debug a specific issue.

---

## Quick Start

```bash
npm install
npm run dev        # sync assets → ng serve --open  (http://localhost:4200)
npm start          # sync assets → ng lint → ng serve
npm run lint       # eslint "src/**/*.{ts,html}" --max-warnings=0
npm run build      # sync assets → production build → dist/portfolio/browser/
```

`prestart`, `predev` and `prebuild` all run `scripts/sync-project-assets.js` first (see [Scripts](#scripts)).

---

## Tech Stack

| Layer          | Choice                                                                 |
|----------------|------------------------------------------------------------------------|
| Framework      | Angular 22.3 — standalone components (the default), no NgModules, `@if`/`@for` control flow, zoneless change detection (`provideZonelessChangeDetection()`), OnPush in every component (the v22 default) |
| Builder        | `@angular/build:application` (esbuild); tests use `@angular/build:unit-test` (Vitest + jsdom) |
| Language       | TypeScript 6.0, `strict: true`, `strictTemplates: true`                |
| State          | Angular Signals (`signal()`, `computed()`)                             |
| Styling        | SCSS design system + CSS custom properties for theming; Tailwind 3 configured via PostCSS (tokens mapped to CSS vars) |
| Graphics       | Native 2D Canvas (hero sphere, starfield) — no Three.js / WebGL        |
| Animations     | CSS keyframes + IntersectionObserver utilities; View Transitions API for theme switch |
| i18n           | Custom `TranslateService` over a typed TS dictionary (`EN`)            |
| Backend (opt.) | Supabase PostgREST via native `fetch` (no SDK)                         |
| Contact        | Web3Forms API + Supabase insert (in parallel)                          |
| Icons / Fonts  | FontAwesome 6.6 (cdnjs) · Inter, Host Grotesk, Fira Code, Azeret Mono (Google Fonts) |
| Hosting        | Vercel (SPA rewrite, builds only from the `live` branch) + `@vercel/speed-insights` |
| Linting        | ESLint 10 flat config (`eslint.config.mjs`) + `angular-eslint` 22 + typescript-eslint 8 (TS + template accessibility rules, run on `.ts` and `.html`) |

---

## Path Aliases (`tsconfig.json`)

Always import through aliases, never deep relative paths.

| Alias                  | Resolves to                     |
|------------------------|---------------------------------|
| `@app/*`               | `src/app/*`                     |
| `@pages/*`             | `src/app/pages/*`               |
| `@shared-components/*` | `src/app/shared-components/*`   |
| `@services/*`          | `src/app/services/*`            |
| `@models/*`            | `src/app/models/*`              |
| `@utils/*`             | `src/app/utils/*`               |
| `@routing/*`           | `src/app/routing/*`             |
| `@i18n/*`              | `src/app/i18n/*`                |
| `@env/*`               | `src/environments/*`            |
| `@interceptors/*`      | `src/app/interceptors/*` (reserved — folder does not exist yet) |

---

## Project Structure

```
portfolio/
├── angular.json              ← application builder, assets, budgets (initial 1.2 MB warn / 2 MB error)
├── tsconfig.json             ← strict mode + path aliases
├── tailwind.config.js        ← Tailwind theme mapped to CSS custom properties
├── vercel.json               ← output dir + SPA rewrite to /index.html
├── vercel-ignore-build.sh    ← Vercel "Ignored Build Step": builds only branch `live`
├── eslint.config.mjs         ← app- prefix selectors, OnPush rule, template a11y rules
├── .agents/workflows/        ← step-by-step agent recipes (create-page, create-service, fix-lint, pre-merge…)
├── scripts/                  ← Node helper scripts (asset sync, generators, resume/PDF/DOCX tooling)
├── supabase/                 ← schema.sql + seed.sql for the optional backend
├── latex/ bio/ linkedin/     ← résumé sources, biodata, LinkedIn content (not part of the app build)
├── docs/                     ← this documentation
│
└── src/
    ├── index.html            ← SEO meta, JSON-LD Person schema, fonts, FontAwesome, data-theme="light"
    ├── main.ts               ← bootstrapApplication(AppComponent, appConfig)
    ├── styles.scss           ← theme tokens (dark + light CSS vars), global base, stage/hero overrides
    ├── styles/
    │   ├── _variables.scss   ← SCSS tokens (palette, type scale, spacing, breakpoints, layout)
    │   ├── _mixins.scss      ← breakpoints, glass, glass-card, buttons, tech-badge, container…
    │   ├── _animations.scss  ← keyframes + .reveal / .revealed / .delay-N
    │   └── workstation-chassis.scss ← global styles for the Workstation chassis SVGs (scoped under .chassis-svg; listed in angular.json "styles")
    ├── environments/environment.ts ← Supabase URL + publishable key + table names
    ├── robots.txt, sitemap.xml, googlec54f809aee227ae7.html (Search Console)
    ├── assets/
    │   ├── docs/             ← downloadable résumé PDFs
    │   ├── images/projects/<key>/   ← per-project screenshots (auto-discovered)
    │   ├── images/runmate/   ← RunMate showcase slides
    │   └── project-gallery-manifest.json ← generated
    │
    └── app/
        ├── app.config.ts     ← provideRouter (onSameUrlNavigation: 'reload'), provideAnimations, provideHttpClient
        ├── app.component.*   ← starfield + noise overlay + reading-progress bar + navbar/footer + <router-outlet>
        ├── routing/app.routes.ts
        ├── i18n/en.ts        ← TranslationSchema interface + EN dictionary (embeds workstation strings)
        ├── models/
        │   ├── portfolio.models.ts   ← SkillCategory, Experience, Project, Publication, Education,
        │   │                            Leadership, ContactForm, RunMateSlide/Feature/Data
        │   ├── fly-away.models.ts    ← entry, form draft, and the lists of tabs, statuses and info subpages
        │   └── workstation.models.ts ← PC rig, CPU/GPU/cooler/fan/RAM configs, airflow & thermal reports
        ├── services/
        │   ├── portfolio.service.ts   ← all portfolio content (local, hard-coded) + Supabase hydration hook
        │   ├── supabase.service.ts    ← fetch-based PostgREST client (read doc, insert inquiry, track event)
        │   ├── theme.service.ts       ← light/dark signal, localStorage, View Transitions ripple
        │   ├── scroll.service.ts      ← activeSection / isScrolled signals, scrollTo(), return-to-section
        │   ├── translate.service.ts   ← t(), tArray(), section()
        │   ├── fly-away.service.ts    ← Fly Away entries in localStorage: save, sort, export, import
        │   └── workstation.service.ts ← Workstation lab state (staged vs applied config, computed thermals); static data lives in pages/workstation/data/
        ├── utils/
        │   ├── constants.ts           ← AppRoutes path map
        │   ├── viewport.util.ts       ← initRevealObserver, observeNewElements, initSectionStageObserver, initScrollSpotlight
        │   ├── date.util.ts           ← isIsoDate, daysUntil, formatIsoDate (YYYY-MM-DD dates)
        │   ├── animations.util.ts     ← startTypingAnimation, clamp, debounce
        │   └── project-assets.generated.ts ← GENERATED — do not edit by hand
        ├── shared-components/
        │   ├── navbar/        ← fixed top bar, sliding active underline, mobile menu, theme toggle
        │   ├── footer/        ← copyright, back-to-top
        │   ├── starfield/     ← global 2D-canvas star background (fixed, behind everything)
        │   ├── hero-sphere/   ← 2D-canvas "3D" tech sphere with orbiting satellites
        │   └── scroll-rail/   ← right-edge vertical scroll journey with section waypoints
        └── pages/
            ├── main-portfolio/ ← shell that stacks every home-page section
            ├── hero/ about/ experience/ projects/ runmate/ publications/ education/ contact/
            ├── projects/project-details/         ← /project/:slug
            ├── publications/publication-details/ ← /publication/:slug
            ├── fly-away/      ← private application, scholarship + migration tracker (own header; list/, info/ and the shared due/ label)
            └── workstation/   ← isolated PC-build lab (own navbar, footer, i18n, 4 child routes)
```

---

## Routing

Defined in `src/app/routing/app.routes.ts`; path strings come from `AppRoutes` in `@utils/constants`.

| Path                         | Component                         | Notes |
|------------------------------|-----------------------------------|-------|
| `''`                         | `MainPortfolioComponent`          | Single-scroll home page |
| `project/:id`                | `ProjectDetailsComponent`         | `:id` is a slug of `Project.name` |
| `publication/:id`            | `PublicationDetailsComponent`     | `:id` is a slug of `Publication.title` |
| `workstation`                | `WorkstationComponent` (shell)    | Redirects to `simulation` |
| `workstation/simulation`     | `WorkstationSimulationComponent`  | Airflow simulator |
| `workstation/specs`          | `WorkstationSpecsComponent`       | Hardware matrix |
| `workstation/pressure`       | `WorkstationPressureComponent`    | Chassis pressure / CFM |
| `workstation/benchmarks`     | `WorkstationBenchmarksComponent`  | Build/AI/thermal benchmarks |
| `fly-away`                   | `FlyAwayComponent`                | Private application, scholarship, professor and migration tracker (list and form). `?tab=` is the open tab, `?edit=<id>` opens the form |
| `fly-away/:id/:section`      | `FlyAwayInfoComponent`            | Details of one entry: its fields, checklist and notes, then research such as costs, professors, draft emails or visa points. `:section` is optional |
| `pc_config`                  | → `workstation`                   | Legacy alias |
| `**`                         | → `''`                            | Catch-all |

**Slug rule** (used by `getProjectBySlug` / `getPublicationBySlug`):
`name.toLowerCase().replace(/[^a-z0-9]+/g, '-')` — e.g. `"KEIAI Order App"` → `keiai-order-app`. Renaming a project changes its URL.

Only `MainPortfolioComponent` is eager. The project and publication detail pages use `loadComponent`. `/workstation` and `/fly-away` use `loadChildren` to pull in `pages/workstation/workstation.routes.ts` (`WORKSTATION_ROUTES`) and `pages/fly-away/fly-away.routes.ts` (`FLY_AWAY_ROUTES`), so each is a separate chunk. The initial bundle is about 713 kB (about 167 kB over the wire).

### Workstation isolation
`AppComponent.isIsolatedPage` is true when the URL contains `/workstation`, `/pc_config` or `/fly-away`. In that case the portfolio navbar, footer and reading-progress bar are hidden. The Workstation shell renders its own navbar/footer, and Fly Away renders its own header. The starfield and noise overlay stay.

---

## Home Page Composition

`main-portfolio.html` renders, in order:

```
<app-scroll-rail>
hero → about → experience → projects → runmate → publications → education → contact
```

Each section element gets `id="<section>"` and class `portfolio-stage`. After a 180 ms delay `MainPortfolioComponent` starts:

- `initRevealObserver()` — adds `.revealed` to `.reveal` elements on entry.
- `initSectionStageObserver()` — toggles `stage-entered` / `stage-active` on `.portfolio-stage` sections.
- `initScrollSpotlight()` — scroll-linked spotlight effect; its cleanup function runs in `ngOnDestroy`.

There is no separate Skills section on the page — skills are rendered as tabs inside **About** (`<div id="skills" class="merged-skills-block">`).

### Navigation surfaces (keep in sync when adding/removing a section)

| Place | What it lists |
|-------|---------------|
| `NavbarComponent.navLinks` | about, experience, projects, publications (highlight + badge `'3'`), contact |
| `ScrollService.sections` | hero, about, experience, projects, publications, contact — drives `activeSection` |
| `ScrollRailComponent` waypoints | about, experience, projects, runmate, publications, education, contact (numbered 01–07) |
| `main-portfolio.html` | the actual DOM order above |

`ScrollService` also restores position when navigating back: returning to `/` from `/project/*` scrolls to `#projects`, from `/publication/*` to `#publications`.

---

## Data Flow

```
                    ┌──────────────────────────────┐
                    │ PortfolioService (local data)│──► page components (inject)
                    └──────────────┬───────────────┘
                                   │ hydrateFromSupabase()  (AppComponent.ngOnInit)
                                   ▼
SupabaseService ── GET portfolio_documents?id=eq.main ──► remoteDocument signal (not yet consumed)
       │
       ├── POST research_inquiries   ◄── ContactComponent.onSubmit()
       └── POST portfolio_views      ◄── Publications, PublicationDetails (trackEvent)

en.ts (EN) ──► TranslateService.t('a.b') / tArray() / section() ──► templates
ThemeService (signal) ──► <html data-theme="light|dark"> + localStorage 'portfolio-theme'
ScrollService (signals) ──► navbar active link, isScrolled, scroll-rail
WorkstationService (signals) ──► /workstation/* pages only
```

### PortfolioService
Returns hard-coded arrays — this is the **source of truth for what is rendered**:
`getSkillCategories()`, `getExperiences()`, `getProjects()` (21 projects, `office` | `personal`; an optional `logo` image replaces the FontAwesome `icon` on the card and detail header; logos come from the app stores, the live sites' web manifests or the project repos), `getProjectBySlug()`, `getPublications()`, `getPublicationBySlug()`, `getEducation()`, `getLeadership()`, `getRunMateData()`.

The Projects section (`pages/projects/`) has a search box (every typed word must match the name, type, description, tech or platforms; tab counts follow the search and all matches are shown) and the origin filter. Cards use a per-card scroll reveal: an `IntersectionObserver`, created outside Angular, adds `.is-shown` when a card enters the viewport and removes it when the card fully leaves, so the entrance replays in both directions (`.from-top` when the page scrolled up within the last 250 ms). Cards entering together are staggered through `--d`. Each card carries `data-key` (filter + slug) because Angular's `@for` can reuse a card element for another project; a mismatch with the stored `shownKey` resets the card so it animates again.

Project screenshots are resolved with `getProjectScreenshots(key)` from the generated asset map, so dropping images into `src/assets/images/projects/<key>/` is enough (after the asset sync runs).

### SupabaseService
- Configured when both `environment.supabaseUrl` and `environment.supabaseAnonKey` are non-empty; otherwise every method is a silent no-op / `null` / `false`.
- `fetchPortfolioDocument<T>(rowId = 'main')` — reads the `data` JSONB column; sets `connected` on success.
- `submitInquiry(payload)` — inserts into `research_inquiries` (topic defaults to `Portfolio Contact`).
- `trackEvent(eventType, target)` — fire-and-forget insert into `portfolio_views`; appends the visitor's IANA time zone to `target`.
- Tracked event types: `research_section_view`, `paper_link_click`, `bibtex_copy`, `paper_view`.

### Contact details
The location row shows only the area. **View full address** (`addressShown` in `ContactComponent`) adds the street address and the map link to the page, and hides them again. They are still in the public JavaScript and repo, so this keeps them out of sight, not secret.

### Contact form
`ContactComponent.onSubmit()` sends to Supabase **and** Web3Forms (`api.web3forms.com/submit`) in parallel. It reports success if either succeeds; the form clears and a success state shows for 5 s. The email row copies the address to the clipboard and opens Gmail compose.

---

## Supabase Backend (optional)

Set up once via the Supabase SQL editor: run `supabase/schema.sql`, then `supabase/seed.sql`.

| Table                 | Columns                                                         | Public (anon) access |
|-----------------------|-----------------------------------------------------------------|----------------------|
| `portfolio_documents` | `id text PK`, `data jsonb`, `updated_at`                        | SELECT only          |
| `research_inquiries`  | `id uuid`, `name`, `email`, `organization`, `topic`, `message`, `created_at` (length checks) | INSERT only |
| `portfolio_views`     | `id uuid`, `event_type` (≤60), `target` (≤200), `created_at`     | INSERT only          |

RLS is enabled on all three. The frontend only ever uses the **publishable/anon** key — never place a `service_role` key in `environment.ts`. Inquiries and analytics are read from the Supabase dashboard.

To run fully offline, blank `supabaseUrl` / `supabaseAnonKey`; the site keeps working on local data and Web3Forms.

---

## Theming

- Two themes, both defined as CSS custom properties in `src/styles.scss`:
  - `:root, [data-theme="dark"]` — deep navy surfaces, indigo → cyan accents.
  - `[data-theme="light"]` — white / slate surfaces with emerald accents (`--hero-accent: #047857`).
- **Default is light**: `index.html` ships `data-theme="light"` and `ThemeService.init()` falls back to `'light'` when nothing is saved.
- Preference key: `localStorage['portfolio-theme']`.
- `ThemeService.toggle(event)` uses `document.startViewTransition` to animate a circular clip-path ripple from the toggle button (reversed when going dark → light). Skipped when the API is missing or `prefers-reduced-motion` is set.
- SCSS `$tokens` in `_variables.scss` hold the dark palette for mixins; component styles should prefer `var(--…)` so both themes work.

---

## Workstation Module (`/workstation`)

A self-contained interactive "PC build lab" for the author's desktop, unrelated to the main portfolio content.

- **Shell:** `pages/workstation/workstation.ts`, which renders, in order:
  - the workstation navbar: a "Portfolio" link back to `/`, the module brand and the theme toggle. It has no tabs or apply buttons;
  - the page header: the "Active Build" rig dropdown (the only rig picker), a spec strip and the four section tabs (the only section navigation, a 2×2 grid on mobile);
  - one sticky staged-change bar with **Apply Changes / Discard**, the only place staged changes are applied;
  - `<router-outlet>`;
  - the workstation footer.

  Subpages stage changes and show "Staged" tags, but have no apply buttons of their own. Don't add second copies of these controls.
- **State:** `WorkstationService` holds signals for the active rig preset (`darkflash-leo`, `deepcool-matrexx40`, `maxcool-mc5`), selected CPU / cooler / GPU / fan model / RAM, and a **staged vs applied** pattern for airflow layout, fan speed profile and top-fan directions (`stage…()` → `apply…()` / `applyAllPendingChanges()` / `discardPendingChanges()`). Computed signals derive fan RPM, intake/exhaust CFM, net pressure, condition reports and trade-off analysis.
- **Models:** `models/workstation.models.ts`.
- **Data and calculations:** `WorkstationService` only holds signals and the stage/apply actions. Its `get…()` methods delegate to plain functions: hardware tables in `pages/workstation/data/*.data.ts` (rig presets, specs and vitals, airflow layouts and speed profiles, hardware options, benchmarks) and the condition-report maths in `pages/workstation/utils/workstation-thermals.util.ts`. Edit hardware data there, not in the service.
- **Simulation page:** `simulation/workstation-simulation.*` keeps the toolbar, the `<svg class="chassis-svg">` with its gradient `<defs>`, and the hardware dropdowns. Child components render the rest: one per chassis layout in `simulation/chassis/` (attribute selectors on SVG `<g>`, such as `g[appWsChassisStandardMesh]`), `simulation-inspector/` and `condition-report/`. All of them extend `WorkstationSimulationBase` (`workstation-simulation.base.ts`), so templates share the same bindings. Chassis styles are global, in `src/styles/workstation-chassis.scss`, because emulated encapsulation cannot reach across the four components.
- **Strings:** `pages/workstation/i18n/workstation.i18n.ts` (`WorkstationI18n`, `WORKSTATION_I18N`), embedded into `EN.workstation`.

---

## Fly Away (`/fly-away`)

A private tracker for university applications, scholarships, professors and skilled migration, reached by URL or by the faint plane icon in the footer. The plan, including the later Supabase login and sync, is in [fly-away-plan.md](./fly-away-plan.md).

- **Shell:** `pages/fly-away/fly-away.*` has the header and the router outlet. It sets a `noindex` robots tag while open and restores the old one on leaving.
- **List and form:** `pages/fly-away/list/` shows either the list (one tab per `FLY_AWAY_KINDS`) or the form, depending on the `draft` signal. The open tab is in the URL (`?tab=`), so Back returns to it, and `FlyAwayService.listScroll` returns to the same place in the list. Tapping a row opens its details page, and its **Edit** button opens the form. Each row says how many days are left, in green, yellow, red or grey (`due/fly-away-due.ts`, shared with the details page).
- **Phone layout (under 540px):** the `phone` mixin in `_fly-away-shared.scss`. Rows stack in one column, the tabs stick to the top, Add floats at the bottom right, and Save sticks to the bottom of the form.
- **Details page:** `pages/fly-away/info/` shows an entry's filled-in fields, Edit and website buttons, a checklist that can be ticked there, and notes. Edit opens the form with `?edit=<id>`, and Save or Cancel returns to the details. Below that is the entry's `info` array, one section per URL. `FLY_AWAY_GROUPS` sets the two-row menu, and only sections with content are shown. Draft emails have copy buttons. This content ships with the site or is imported, not typed: the form keeps it but does not edit it.
- **Import files** hold personal data, so they live in the git-ignored `private/` folder.
- **Built-in entries:** general research ships with the site in `pages/fly-away/data/`, with one file for each tab (universities, scholarships, professors, migration), plus the facts that both Swedish entries share (`fly-away-sweden.ts`), joined in `fly-away-entries.ts` and built with the helpers in `fly-away-builder.ts`, so a new device is not empty. `FlyAwayService` merges it with the saved entries by `id`: edits are saved locally, while the shipped research is always the latest. Deleted ones are remembered in `localStorage['fly-away-hidden']`. Export leaves out entries that were not edited. Specs replace the data through the `FLY_AWAY_BUILT_IN` token.
- **Taka amounts:** the details page shows every amount in taka under it, worked out by `takaAmounts()` in `data/fly-away-taka.ts`. A plain `$` is read by the entry's country. The rates are typed in, not fetched: to refresh them, change `TAKA_RATES` and `TAKA_RATES_DATE` there. Write amounts as `$1,000`, `A$1,000`, `€1,000` or `SEK 1,000` so they are found. Every university has a "First year in all" fact.
- **State:** `FlyAwayService` keeps every added or edited entry in `localStorage['fly-away-items']`. Nothing is sent to a server, so there is no login. Each change re-reads storage first, so two open tabs don't overwrite each other.
- **Backup:** Export downloads a JSON file. Import merges by id and keeps whichever version was edited last.
- **Privacy:** the repo is public. Never commit real entries, and don't list the URL in `robots.txt` or `sitemap.xml`.

---

## Shared Visual Components

| Component | Where used | Notes |
|-----------|-----------|-------|
| `StarfieldComponent` | `AppComponent` (global) | One fixed 2D canvas, ~65–130 stars + shooting stars, ~30–40 fps throttle, DPR 1.0, pauses when tab hidden or reduced motion, theme-aware colours |
| `HeroSphereComponent` | `hero.html` | Canvas sphere with gold + cyan rings and 6 satellites (Angular, TypeScript, Node.js, AWS, Flutter, Docker); pointer parallax + drag-to-rotate; pauses offscreen via IntersectionObserver |
| `ScrollRailComponent` | `main-portfolio.html` | Right-edge scroll depth + clickable waypoints |

---

## Adding / Editing Content

| Task | Edit |
|------|------|
| Projects, experience, publications, education, leadership, skills, RunMate data | `src/app/services/portfolio.service.ts` |
| Paper figures | Put images in `src/assets/images/publications/<paper>/`, then add `figures` (src, alt, caption, width, height), `figureCredit` and `figureLicense` to the paper in `getPublications()`. Only use figures whose licence allows reuse (the two journal papers are CC BY-NC 4.0; IEEE figures need the author-reuse citation) |
| Project logo | Put a small square image (about 192 px) in `src/assets/images/project-logos/` and set `logo` on the project. Keep it out of `projects/<key>/`, or the asset sync will treat it as a screenshot |
| Project screenshots | Add images to `src/assets/images/projects/<key>/`, then `npm run sync:assets` (also runs automatically before dev/start/build). New folder names may need an alias in `ALIASES` inside `scripts/sync-project-assets.js` |
| UI labels / copy | `src/app/i18n/en.ts` (update `TranslationSchema` first when adding keys). All visible UI text and `aria-label`/`title` attributes go through `t.t()`. There is one section per home section, plus `common` (shared slider and lightbox labels), `project_details` and `publication_details`. Brand names (GitHub, LinkedIn, Google Play…) may stay literal. Portfolio content (projects, roles, papers) lives in `portfolio.service.ts` and is not translated |
| Workstation strings | `src/app/pages/workstation/i18n/workstation.i18n.ts` |
| Contact details / socials | `src/app/pages/contact/contact.ts` |
| Hero pillars, CTAs, socials | `src/app/pages/hero/hero.ts` (copy lives under `hero.*` in `en.ts`). Keep hero and About content non-overlapping: role/location/availability/stats/skills belong to About only. The name and role are typed out once per load (delays are constants at the top of `hero.ts`); `prefers-reduced-motion` shows them at once |
| Résumé PDFs | The download file is `src/assets/PDF/Nafi_Ahmed_Resume.pdf`: the one-page compact résumé from `latex/compact/Nafi_Ahmed_Latex.tex`, linked from the navbar, hero and footer. `npm run compile:resume` writes it there (and the 5y variant to `src/assets/docs/`). Other PDFs in `assets/PDF/` and `assets/docs/` are not linked |
| SEO | `src/index.html` (meta + JSON-LD), `src/sitemap.xml`, `src/robots.txt` |
| Link preview image (LinkedIn, WhatsApp, X) | `src/assets/images/og-cover.png`, 1200 × 630. It is referenced by `og:image`, `twitter:image` and the JSON-LD `image` in `src/index.html`. If you replace it, keep the size, then re-scrape the URL in LinkedIn Post Inspector |
| Theme colours | `src/styles.scss` (CSS vars), `src/styles/_variables.scss` (SCSS tokens), `tailwind.config.js` |
| Animations | `src/styles/_animations.scss`, `src/app/utils/viewport.util.ts` |

### Add a new home-page section
1. `npm run g:page -- my-section` (creates `src/app/pages/my-section/` with `.ts/.html/.scss`). See `.agents/workflows/create-page.md`.
2. Add data to `PortfolioService` and interfaces to `@models/portfolio.models` if needed.
3. Add i18n keys to `TranslationSchema` **and** `EN` in `en.ts`.
4. Import the component in `MainPortfolioComponent.imports` and add `<app-my-section id="my-section" class="portfolio-stage">` in `main-portfolio.html` at the right position.
5. Update the navigation surfaces listed above (`ScrollService.sections`, `NavbarComponent.navLinks`, `ScrollRailComponent` waypoints) as appropriate.
6. `npm run lint`.

### Add a new language
1. Create `src/app/i18n/bn.ts` exporting a `TranslationSchema` object.
2. Widen `TranslateService._lang` beyond `'en'`, register the dictionary in `_translations`, and add a setter.
3. Add a language switch in the navbar.
4. Portfolio content in `portfolio.service.ts` stays English unless it is also moved into the dictionaries.

---

## Scripts

| npm script | File | Purpose |
|------------|------|---------|
| `sync:assets` (+ pre-hooks) | `scripts/sync-project-assets.js` | Scans `assets/images/projects/` and `assets/images/runmate/`, writes `utils/project-assets.generated.ts` and `assets/project-gallery-manifest.json` |
| `g:page` | `scripts/generate-page.js` | Scaffold a page under `src/app/pages/` |
| `g:shared-component` | `scripts/generate-shared-component.js` | Scaffold under `src/app/shared-components/` |
| `g:service` | `scripts/generate-service.js` | Scaffold `src/app/services/<name>.service.ts` |
| `compile:resume` | `scripts/compile-resumes.js` | Compile `latex/compact/Nafi_Ahmed_Latex.tex` and `_5y.tex` to PDFs in `src/assets/docs/` (local `xelatex` if available, otherwise online LaTeX services). See `latex/README.md` for what each résumé version is for |
| `md:pdf` | `scripts/md-to-pdf.js` | Markdown → styled PDF via headless Chrome/Edge (`npm run md:pdf -- path/to/file.md`) |
| `md:doc` | `scripts/generate-biodata-docx.js` | Build `bio/biodata.docx` with the `docx` library |

---

## Deployment

- Vercel serves `dist/portfolio/browser` with a catch-all rewrite to `/index.html` (`vercel.json`).
- `vercel-ignore-build.sh` is the Ignored Build Step: **only pushes to the `live` branch deploy**; `dev`, `main` and others are skipped.
- Canonical URL: `https://nafi-ahmed.vercel.app/`.

---

## Known Limitations / TODOs

- **Supabase document is fetched but unused.** `PortfolioService.remoteDocument` is set by `hydrateFromSupabase()`, but no getter reads it — the page always renders the hard-coded data. In addition, `seed.sql` uses keys `skillCategories` / `experiences` / `profile`, while `RemotePortfolioDocument` expects `skills` / `experience`. Align the keys before wiring the getters to the remote document.
- **Navigation lists drift:** navbar, `ScrollService.sections` and the scroll rail each keep their own section list (e.g. `runmate` and `education` are not in `ScrollService.sections`, so the navbar never highlights them).
- **Hard-coded keys:** the Web3Forms access key and the Supabase publishable key are committed in source. Both are public-by-design, but rotate them if abuse appears.
- **Test coverage is thin.** Vitest runs through `@angular/build:unit-test` in jsdom (`npm test`, `npm run test:ci`, config in `tsconfig.spec.json` and the `test` target in `angular.json`). Specs cover `PortfolioService` slugs, the `WorkstationService` stage/apply flow, `FlyAwayService`, the Fly Away list and its navigation, the date helpers and the contact form's success and error states. Other pages and the canvas components have none.
- **`docs/googlec54f809aee227ae7.html`** is a stray copy of the Search Console token; only `src/googlec54f809aee227ae7.html` is served.
