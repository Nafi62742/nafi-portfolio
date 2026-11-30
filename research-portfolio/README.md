# Data Analyst & Applied ML Researcher Portfolio

A standalone, zero-dependency portfolio tailored for **Data Analyst**, **Applied ML**, and **Graduate Research (PhD / MSc)** applications — designed as an academic journal paired with an interactive analytics workspace.

Built with plain HTML, CSS, and JavaScript (no Angular, no build step, no `npm install`), with optional **Supabase** backend integration for both CMS content and incoming research inquiries.

## Features

- **Academic Journal + Dark Analyst Mode:** Warm editorial paper theme by default with a persisted **Dark / Light** toggle in the top bar.
- **Peer-Reviewed Publications (Section 02):** Chronological publication cards with highlighted author name, real evaluation metrics (`98.50%` Face-ete CNN accuracy, `44-year` SPI hydrology record), expandable **Methodology** notes, direct DOI / IEEE links, and one-click **Copy BibTeX**.
- **Interactive Data Systems & Cross-Filtering (Section 04 & 05):** Filter projects by organisation (`All`, `XORGeek`, `Personal`) or click any bar in the **Technology Frequency** chart to cross-filter matching systems.
- **Interactive Academic & Career Timeline (Section 06):** Inline SVG aligning education, industry tenure, and publications on one time axis with hover/tap detail inspection.
- **Supabase-Backed Inquiry Form (Section 07):** Saves inquiries straight into `public.research_inquiries` when Supabase is configured, or falls back cleanly to a pre-filled `mailto:` draft offline.
- **One-Click Print / Save as PDF:** Clicking **PDF** (or pressing `Ctrl+P`) prints in clean academic white-paper layout even if you are currently in dark mode.

## Run Locally

Double-click `research-portfolio/index.html` in your browser, or serve the folder locally:

```bash
npx serve research-portfolio
```

## Edit Your Content

All local content lives in [`data/portfolio-data.js`](./data/portfolio-data.js). Edit it and refresh — the KPI figures, technology frequency chart, and timeline update automatically.

## Connect Supabase (Optional)

The portfolio works 100% locally without Supabase. When you want to manage content and receive inquiries through Supabase:

1. Open your Supabase project's **SQL Editor** and run [`supabase/schema.sql`](./supabase/schema.sql).
   - Creates `portfolio_documents` (read-only for public `anon` key).
   - Creates `research_inquiries` (insert-only for public `anon` key).
2. Generate and run [`supabase/seed.sql`](./supabase/seed.sql) in the SQL Editor:
   ```bash
   node research-portfolio/scripts/export-seed.js
   ```
3. Add your project URL and **public anon key** in [`config.js`](./config.js):
   ```js
   window.PORTFOLIO_CONFIG = {
     supabaseUrl: 'https://YOUR-PROJECT.supabase.co',
     supabaseAnonKey: 'YOUR-ANON-KEY',
     table: 'portfolio_documents',
     rowId: 'main',
     inquiriesTable: 'research_inquiries'
   };
   ```
   *(Never put a `service_role` key in `config.js`.)*

If Supabase is unreachable, the page automatically falls back to `data/portfolio-data.js` and notes the active source in the footer.

## Verify Locally

```bash
node research-portfolio/scripts/render-check.js
```

## Files

| File | Purpose |
|---|---|
| `index.html` | Page shell, Google Fonts, SVG favicon |
| `styles.css` | Light Academic & Dark Analyst themes, charts, responsive + print styles |
| `app.js` | Rendering, BibTeX copy, cross-filtering, timeline inspector, Supabase REST loader/submit |
| `data/portfolio-data.js` | Structured portfolio & publication data (local fallback) |
| `config.js` | Optional Supabase URL, anon key, and table names |
| `supabase/schema.sql` | PostgreSQL tables and Row Level Security policies |
| `supabase/seed.sql` | Upsert SQL generated from `data/portfolio-data.js` |
| `scripts/export-seed.js` | Regenerates `supabase/seed.sql` from local data |
| `scripts/render-check.js` | Automated headless verification script |
