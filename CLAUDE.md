# CLAUDE.md

Personal portfolio for Nafi Ahmed: an Angular 21 standalone SPA deployed on Vercel at https://nafi-ahmed.vercel.app/. It has a single-scroll home page, the detail routes `/project/:id` and `/publication/:id`, and a separate "Workstation" PC-build lab under `/workstation`.

The full reference is [docs/architecture/SYSTEM_ARCHITECTURE.md](docs/architecture/SYSTEM_ARCHITECTURE.md). It covers routes, data flow, Supabase, theming, the Workstation module and known issues. Read it before making larger changes. This file holds only the rules and the things that are easy to get wrong.

## Work rules (from the project owner)

1. **No git actions.** Don't run `git add`, `commit`, `push` or `pull`. The owner stages and commits by hand. Read-only commands such as `git status`, `git diff` and `git log` are fine.
2. **Don't build** (`npm run build` / `ng build`) unless asked, or unless you need to check the production bundle.
3. **Run `npm run lint` after every code or style change.** It must pass with zero warnings (`--max-warnings=0`).
4. **Don't run the app** unless you need it to debug a specific problem. Run `npm run test:ci` after changing code that has a spec.

## Commands

```bash
npm run dev          # sync assets, then ng serve --open (localhost:4200)
npm start            # sync assets, then ng lint, then ng serve
npm run lint         # eslint "src/**/*.ts" --max-warnings=0
npm test             # Karma + Jasmine in Chrome, watch mode
npm run test:ci      # run the specs once in headless Chrome
npm run sync:assets  # regenerate the project screenshot map (runs before dev/start/build automatically)
npm run g:page -- <name>             # scaffold src/app/pages/<name>/
npm run g:shared-component -- <name>
npm run g:service -- <name>
npm run compile:resume               # LaTeX → src/assets/PDF/Nafi_Ahmed_Resume.pdf (xelatex, else online fallback)
npm run md:pdf -- path/to/file.md    # Markdown → PDF via headless Chrome/Edge
```

Step-by-step recipes for agents are in `.agents/workflows/`: create-page, create-service, create-model, fix-lint and pre-merge. Ignore its `git-branch.md` commit steps, because rule 1 overrides them.

## Code conventions

- Standalone components only, with no NgModules. Don't write `standalone: true`: it is the default since Angular 19. Use the `@if` / `@for` control flow. Selectors use the `app-` prefix (lint enforces it).
- **Path aliases only, never `../`:** `@app/*`, `@pages/*`, `@shared-components/*`, `@services/*`, `@models/*`, `@utils/*`, `@routing/*`, `@i18n/*`, `@env/*`.
- State lives in Signals (`signal()`, `computed()`). Inject with `inject()`, not constructor parameters.
- Give every member an explicit `public` / `private` modifier. Mark injected services and signals `readonly`. Write explicit type annotations and use the `Array<T>` style. Never use `any`, because TS `strict` and `strictTemplates` are on.
- Use `null`, not `''`, as the cleared value for optional strings.
- Put JSDoc with `@param` / `@returns` on classes and methods. Order imports Angular → RxJS → aliases, with a blank line between groups. These are conventions that lint does not enforce yet.
- File names: pages, `navbar` and `footer` use `<name>.ts/.html/.scss` with no `.component` suffix. The canvas components (`starfield`, `hero-sphere`, `scroll-rail`) keep `.component.*`. Services are `<name>.service.ts`.
- Styles: SCSS with the CSS custom properties from `src/styles.scss`. Use `var(--…)` in components so that both themes work. The SCSS `$tokens` in `src/styles/_variables.scss` hold only the dark palette. Mixins are in `_mixins.scss` and the reveal classes in `_animations.scss`. Don't use inline styles.

## Where things live

| Change | File |
|---|---|
| Projects, experience, publications, education, skills, leadership, RunMate content | `src/app/services/portfolio.service.ts`. This hard-coded data is what the site renders |
| Interfaces | `src/app/models/portfolio.models.ts`, `workstation.models.ts` |
| UI text and `aria-label` / `title` | `src/app/i18n/en.ts`. Update the `TranslationSchema` interface **and** the `EN` object, then use `t.t('a.b')` in templates. Portfolio content is not translated |
| Workstation strings | `src/app/pages/workstation/i18n/workstation.i18n.ts` (embedded into `EN.workstation`) |
| Routes | `src/app/routing/app.routes.ts`, with path strings from `AppRoutes` in `@utils/constants` |
| Project screenshots | `src/assets/images/projects/<key>/`, then `npm run sync:assets`. New folder names may need an entry in `ALIASES` in `scripts/sync-project-assets.js` |
| Project logos | `src/assets/images/project-logos/`, never inside `projects/<key>/` (the sync would treat them as screenshots) |
| Paper figures | `src/assets/images/publications/<paper>/` plus `figures` / `figureCredit` / `figureLicense` in `getPublications()`. Only use figures whose licence allows reuse |
| Contact details | `src/app/pages/contact/contact.ts`. Hero CTAs and socials are in `src/app/pages/hero/hero.ts` |
| SEO / OG image | `src/index.html`, `src/sitemap.xml`, `src/robots.txt`, `src/assets/images/og-cover.png` (keep it 1200×630) |

## Gotchas

- **Generated file:** `src/app/utils/project-assets.generated.ts` and `src/assets/project-gallery-manifest.json` are written by `scripts/sync-project-assets.js`. Don't edit them by hand.
- **Slugs come from names:** `name.toLowerCase().replace(/[^a-z0-9]+/g, '-')`. Renaming a project or publication changes its URL, so check `src/sitemap.xml` too.
- **Each home section is listed in four places,** and they must be kept in sync by hand: the DOM order in `pages/main-portfolio/main-portfolio.html`, `NavbarComponent.navLinks`, `ScrollService.sections` and the `ScrollRailComponent` waypoints. Skills render inside About (`#skills`), not as their own section.
- **Workstation isolation:** when the URL contains `/workstation` or `/pc_config`, `AppComponent` hides the portfolio navbar, footer and progress bar. The Workstation shell (`pages/workstation/workstation.ts`) owns the only rig picker, the section tabs and the single Apply / Discard bar. Subpages only *stage* changes through `WorkstationService`. Don't add a second copy of these controls.
- **Workstation data:** hardware tables are in `pages/workstation/data/` and the thermal maths in `pages/workstation/utils/`. `WorkstationService` only delegates to them. The chassis drawings in `simulation/chassis/` are SVG `<g>` attribute components styled by the global `src/styles/workstation-chassis.scss`, not by their own SCSS.
- **Supabase is optional and only partly wired.** `SupabaseService` uses plain `fetch` against PostgREST and becomes a no-op when the URL or key in `src/environments/environment.ts` is blank. The fetched `remoteDocument` is not used yet. Only put the publishable (anon) key in the frontend, never `service_role`. The schema and seed are in `supabase/`.
- **Zone.js is still on.** Angular 21 defaults to zoneless, so `app.config.ts` has `provideZoneChangeDetection()` on purpose. UI that updates from `setTimeout` (contact banners, Workstation notifications) relies on it. Remove it only as part of a zoneless migration.
- **Contact form** posts to Supabase and Web3Forms in parallel, and it counts as a success if either one succeeds.
- **Default theme is light** (`data-theme="light"` in `index.html`, saved in `localStorage['portfolio-theme']`). The theme toggle uses the View Transitions API and respects `prefers-reduced-motion`.
- **Deployment:** Vercel builds only the `live` branch (`vercel-ignore-build.sh`). `dev` and `main` don't deploy. The output directory is `dist/portfolio/browser` with an SPA rewrite.

## Non-app folders

`latex/` (résumé sources, see `latex/README.md`), `bio/`, `docs/` and `linkedin/` are personal or content material. They are not part of the build, and `.vercelignore` excludes them. `latex/private/` holds the version with full personal details and is git-ignored. Never commit it or copy it into `src/assets/`. The only résumé published on the site is `src/assets/PDF/Nafi_Ahmed_Resume.pdf`.
