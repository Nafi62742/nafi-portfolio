# Documentation Index

Docs for the Nafi Ahmed portfolio (Angular 22 standalone, zoneless, deployed on Vercel). Start with **System Architecture**.

## Architecture & Engineering — `architecture/`

| Document | What it covers |
|----------|----------------|
| [SYSTEM_ARCHITECTURE.md](./architecture/SYSTEM_ARCHITECTURE.md) | **Read first.** Developer work rules, stack, path aliases, folder map, routes, data flow, Supabase backend, theming, Workstation module, scripts, deployment, known issues |
| [portfolio-design-system-and-architecture.md](./architecture/portfolio-design-system-and-architecture.md) | Visual design system: light/dark tokens, typography, section rhythm, key visual components, motion, performance & a11y standards |
| [portfolio-design-system-and-architecture.pdf](./architecture/portfolio-design-system-and-architecture.pdf) | PDF export of the design system doc (regenerate with `npm run md:pdf -- docs/architecture/portfolio-design-system-and-architecture.md`) |
| [ANGULAR_PROJECT_GUIDELINES.md](./architecture/ANGULAR_PROJECT_GUIDELINES.md) | Reusable blueprint: folder layout, code conventions, signals, typed i18n, reveal animations, feature checklist |
| [keyvo-card-redesign-plan.md](./architecture/keyvo-card-redesign-plan.md) | Historical design analysis (Sept 2026) of the Keyvo website and the card redesign plan; the shipped result is described in the design system doc §5.3 |
| [fly-away-plan.md](./architecture/fly-away-plan.md) | Plan for `/fly-away`, a private tracker for university applications, scholarships, professors and skilled migration. Part 1 is built; it also has the steps for the later Supabase setup |
| [astro-portfolio-plan.md](./architecture/astro-portfolio-plan.md) | Plan for a new portfolio in Astro with the same structure: decisions, folders, what to reuse and the build steps |

Step-by-step agent recipes (create page / service / model, fix lint, pre-merge, git workflow) live in [`../.agents/workflows/`](../.agents/workflows/).

## Research — `research/`

| Document | What it covers |
|----------|----------------|
| [canada-masters-research.md](./research/canada-masters-research.md) | Master's in computer science at Windsor and Memorial: entry, courses, costs, funding, professors, housing and jobs |
| [skilled-migration-analysis.md](./research/skilled-migration-analysis.md) | Skilled migration to Canada (Express Entry) and Australia (189, 190, 491): point tables, sample scores and recent rounds |

## Profile — `profile/`

| Document | What it covers |
|----------|----------------|
| [Nafi_Ahmed_Detailed_Profile.md](./profile/Nafi_Ahmed_Detailed_Profile.md) | Long-form professional profile |
| [airwork-profile-description.md](./profile/airwork-profile-description.md) | Airwork talent profile copy |
| [github.md](./profile/github.md) | GitHub profile README |

## Projects & Case Studies — `projects-and-case-studies/`

| Document | What it covers |
|----------|----------------|
| [koyama shokai.md](./projects-and-case-studies/koyama%20shokai.md) | Koyama Shokai system overview |
| [runmate_linkedin_post.md](./projects-and-case-studies/runmate_linkedin_post.md) | RunMate Club retrospective / LinkedIn post |
| [ab-testing-guide.md](./projects-and-case-studies/ab-testing-guide.md) (+ PDF) | A/B testing guide |
| [design-inspiration-nahin-abrar.md](./projects-and-case-studies/design-inspiration-nahin-abrar.md) (+ PDF) | Design inspiration case study |

## Other

- [project-icons-todo.md](./project-icons-todo.md) — checklist of the projects that still need an app icon, with where to look and how to add one.
- `professor-emails/` — outreach email drafts (personal, not related to the codebase).
- `googlec54f809aee227ae7.html` — stray copy of the Google Search Console token; the served file is `src/googlec54f809aee227ae7.html`.

Related folders outside `docs/`: [`../linkedin/`](../linkedin/) (LinkedIn toolkit), `../latex/` (résumé sources), `../bio/` (biodata), `../supabase/` (database schema + seed).
