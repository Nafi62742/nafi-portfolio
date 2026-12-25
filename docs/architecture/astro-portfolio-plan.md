# New portfolio in Astro: plan

A new portfolio with the same structure and main features as this one, built with Astro and TypeScript.

**Status (Dec 2026):** plan only, nothing is built. Package versions and Astro features were checked in December 2026 (Astro 7.5, which needs Node.js 22.23.4 or newer).

---

## Decisions

| Question | Choice | Why |
|---|---|---|
| Where | A new repository, not a folder in this one | Two frameworks in one repo would mix their builds, lint rules and deployments |
| Output | Static HTML | No server to run, and search engines and link previews can read every page |
| Content | Markdown and JSON files, checked by a schema | Adding a project means adding a file, not editing a 900-line service |
| Interactive parts | Small TypeScript files, no React or Angular | Only the menu, theme, search, gallery, form and canvas need scripts |
| Styles | SCSS with the CSS variables from this site, no Tailwind | The current look is already in SCSS, so one system is enough |
| Page transitions | CSS `@view-transition`, not Astro's `<ClientRouter />` | Normal page loads, so scripts and the theme need no special handling |
| Workstation and Fly Away | Stay on the current site; link to Workstation | They are apps, which suit Angular better |

## Features

| Current site | New site |
|---|---|
| Hero, About with skills, Experience, Projects, RunMate, Publications, Education, Contact | Same sections, same order |
| `/project/:id` and `/publication/:id` | Same URLs, built as real HTML pages |
| Light and dark theme, light by default | Same, saved in `localStorage` |
| Project search and work / personal filter | Same, on cards already in the page |
| Screenshot slider and lightbox | Same, using the browser's `<dialog>` |
| Scroll reveal, reading progress, scroll rail | Reveal and progress first. The rail is optional |
| Starfield and hero tech sphere | One of them, in the last phase |
| Location row with a **View full address** button | Same: the area first, the street address and map link on request |
| Contact form (Supabase and Web3Forms) | Web3Forms only, with the email address as the fallback |
| BibTeX copy and paper figures | Same |
| Screenshot map made by `sync:assets` | Not needed: each project lists its own images |
| Hand-written `sitemap.xml` | Made by `@astrojs/sitemap`, so its URLs can't go out of date |
| English dictionary in `en.ts` | Not needed for one language. Text goes in the components |

## Folders

```
new-portfolio/
├── astro.config.mjs          ← site URL, sitemap, fonts
├── public/                   ← copied as is: résumé PDF, favicon, robots.txt, og-cover.png
└── src/
    ├── content.config.ts     ← schemas of the collections
    ├── content/
    │   ├── projects/         ← one .md per project
    │   ├── publications/     ← one .md per paper
    │   ├── experience.json
    │   ├── education.json
    │   └── skills.json
    ├── assets/               ← images that Astro resizes and compresses
    │   ├── projects/<slug>/
    │   └── publications/<slug>/
    ├── data/site.ts          ← name, links, contact details, and the one list of sections
    ├── layouts/Base.astro    ← <head>, SEO, theme, navbar, footer
    ├── components/           ← Navbar, Footer, ProjectCard, Gallery, ThemeToggle
    ├── sections/             ← Hero, About, Experience, Projects, RunMate, Publications, Education, Contact
    ├── pages/
    │   ├── index.astro
    │   ├── project/[id].astro
    │   ├── publication/[id].astro
    │   └── 404.astro
    ├── scripts/              ← theme.ts, reveal.ts, project-search.ts, gallery.ts, contact.ts (form and address)
    └── styles/               ← global.scss and the partials copied from this repo
```

The navbar and scroll rail both read the section list in `data/site.ts`. On the current site that list is kept by hand in four places.

### Example: a project file

`src/content/projects/runmate.md`

```md
---
name: RunMate
summary: One sentence for the card.
category: office
tech: [Angular, Flutter, Node.js]
featured: true
order: 1
links:
  website: https://example.com
---

The longer description for the project page goes here.
```

### Example: the schema

`src/content.config.ts`

```ts
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    name: z.string(),
    summary: z.string(),
    category: z.enum(['office', 'personal']),
    tech: z.array(z.string()),
    featured: z.boolean().default(false),
    order: z.number(),
    links: z.object({ website: z.string().optional(), github: z.string().optional() }).default({})
  })
});

export const collections = { projects };
```

A missing or misspelled required field stops the build with an error, so a broken page can't go live. The file name becomes the page's `id`, so name each file after the slug the current site uses.

## What to reuse from this repo

| Take | From | Change |
|---|---|---|
| Colours and themes | `src/styles.scss` | Copy the `:root` and `[data-theme]` variables, leave out the page overrides |
| Tokens, mixins, animations | `src/styles/_variables.scss`, `_mixins.scss`, `_animations.scss` | None at first; delete what stays unused |
| Section styles | `src/app/pages/<section>/*.scss` | Paste into the section's `<style lang="scss">`; replace `:host` |
| Section markup | `src/app/pages/<section>/*.html` | `@for` becomes `.map()`, `@if` becomes `&&`, `t.t('…')` becomes plain text |
| Content | `src/app/services/portfolio.service.ts` | A one-time script writes the Markdown and JSON files |
| Scroll reveal | `src/app/utils/viewport.util.ts` | Move to `scripts/reveal.ts` |
| Starfield, sphere | `src/app/shared-components/` | Keep the drawing code, drop the Angular class around it |
| Images | `src/assets/images/` | Projects and papers go to `src/assets/`, icons to `public/` |

Don't copy `docs/applications/`, `latex/`, `bio/`, `private/` or `.git/`.

## Steps

Each step ends with something that works.

1. **Set up.** Create the project, add Sass and the sitemap, copy the styles, and build `Base.astro` with the theme, navbar and footer. *Done when* an empty page works in both themes on a phone.
2. **Content.** Write the schemas and move all projects, papers, jobs, education and skills. *Done when* the build passes and the counts match the current site (21 projects, 3 papers).
3. **Home page.** Build the eight sections with no scripts. *Done when* everything can be read with JavaScript turned off.
4. **Detail pages.** Build the project and publication pages, the gallery and the 404 page. *Done when* every card opens a page and Back returns to its section.
5. **Interactive parts.** Mobile menu, search and filter, contact form, **View full address**, copy buttons, scroll reveal. *Done when* a test message arrives and it all works with the keyboard.
6. **Search and sharing.** Title, description and preview image for each page, JSON-LD, sitemap, robots.txt. *Done when* a shared project link shows its own title and image.
7. **Deploy.** Connect the new repo to Vercel with its own address. A static Astro site needs no adapter.
8. **Polish.** The starfield or the sphere, page transitions, and the scroll rail if it still seems useful.

Steps 1 to 7 make a complete site. Step 8 can wait.

### Commands for step 1

Run the first one in the folder that holds your projects, not inside this repo.

```bash
npm create astro@latest new-portfolio
cd new-portfolio
npm install sass
npx astro add sitemap
npm run dev
```

Pick the empty template in the wizard.

## Checks

- `npx astro check` (types) and `npm run build` pass. Add `npm install -D @astrojs/check typescript` first.
- Works at 360 px, tablet and desktop, in both themes, with no sideways scrolling.
- Works with the keyboard and with reduced motion turned on.
- Lighthouse scores 95 or more on a phone for speed, accessibility and SEO.

## Watch out for

- **Images** in `public/` are not optimised. Put screenshots in `src/assets/` and show them with `<Image />` from `astro:assets`.
- **Theme flash:** set `data-theme` with a small inline script in `<head>`, before the page draws. A normal Astro script runs too late.
- **Contact form key:** the Web3Forms key is visible in the browser by design. Make a new one for the new site.
- **Full address:** Astro writes everything in the markup into the HTML, so hiding it with CSS or `<details>` would still leave it in the page source for search engines. Show the area in the HTML, and let `scripts/contact.ts` add the street address and map link when **View full address** is clicked. It stays readable in the script file, so this keeps it out of sight, not secret. Never put it in the JSON-LD.
- **Moving the address:** if the new site takes over `nafi-ahmed.vercel.app`, Workstation and Fly Away move away from it. Fly Away entries are saved per address, so use **Export** there first and **Import** at the new address.

## To decide before starting

1. **Replace or add?** Is the new site a replacement for this one, or a second site, for example for research or freelancing? Suggested: give it its own address and switch only when it is better.
2. **Same look or new?** Suggested: same colours and fonts, with a simpler layout.
3. **All 21 projects?** Suggested: feature the best 4 to 6 on the home page and list the rest on `/projects`.
