# Fly Away: plan

A private tracker for university applications and scholarships, at `/fly-away`.

**Status (Dec 2026):** Part 1 is built. Part 2 (Supabase) is for later.

The repo is public, so this file, the code and the SQL must never contain real applications, notes or personal details.

---

## Design: one page, one list, one form

```
← Portfolio            Fly Away                    ☾

[ Applications ]  [ Scholarships ]            + Add

MSc Data Analytics                         in 12 days
University A · Germany                      Preparing
-----------------------------------------------------
MSc Computer Science                       in 40 days
University B · Canada                     Researching

                                    Export · Import
```

- Two tabs show the same kind of list. The nearest deadline is at the top; past deadlines and finished entries go to the bottom.
- Clicking a row, or **Add**, opens the same form. Delete is inside the form and asks for confirmation.
- Only the deadline has colour: red within 7 days, amber within 30.
- Plain rows using the existing `var(--…)` colours, so light and dark both work. No cards, charts, dashboard, animations or separate detail pages.

### Fields

Both tabs use one model. Only the name is required.

| Field | Application | Scholarship |
|---|---|---|
| Name | Program | Scholarship name |
| Organisation | University | Provider |
| Country | yes | yes |
| Intake | such as "Winter 2027" | same |
| Opens on, Deadline | dates | dates |
| Amount | Fees | Award |
| Link | Portal | Official page |
| Status | Researching, Preparing, Submitted, Accepted, Rejected | same |
| Checklist | Documents to prepare | same |
| Notes | free text | free text |

---

## Part 1: without Supabase (built)

Entries are saved in the browser (`localStorage`). There is no login, because nothing leaves the device: anyone else who opens `/fly-away` sees an empty list.

Limits until Part 2: entries don't sync between phone and laptop, and clearing the browser's site data deletes them. **Export** saves a JSON backup and **Import** restores it.

| Step | Files |
|---|---|
| Model | `src/app/models/fly-away.models.ts` |
| Load, save, sort, export, import | `src/app/services/fly-away.service.ts` and its spec |
| Page (list and form) | `src/app/pages/fly-away/fly-away.ts/.html/.scss` |
| Lazy route | `FLY_AWAY` in `src/app/utils/constants.ts`, `src/app/routing/app.routes.ts` |
| Hide the portfolio navbar and footer | `src/app/app.component.ts/.html`: `isIsolatedPage` covers both areas |
| Faint plane icon beside the Workstation chip | `src/app/shared-components/footer/footer.html/.scss` |
| Text and labels | `src/app/i18n/en.ts` |
| Keep it out of search results | Set a `noindex` tag while on the page. Don't list the URL in `robots.txt` or `sitemap.xml` |

Checks: `npm run lint`, `npm run test:ci`, then update `SYSTEM_ARCHITECTURE.md` and `CLAUDE.md`.

---

## Part 2: connect Supabase (later)

This adds sync between devices and a login. It uses the Supabase project the site already has, so no new keys are needed.

### Your steps, in the Supabase dashboard

1. **Create the table.** In SQL Editor → New query, run:

   ```sql
   create table if not exists public.fly_away_items (
     id           uuid primary key default gen_random_uuid(),
     user_id      uuid not null default auth.uid() references auth.users (id) on delete cascade,
     kind         text not null check (kind in ('application', 'scholarship')),
     name         text not null check (char_length(trim(name)) between 1 and 200),
     organisation text,
     country      text,
     intake       text,
     opens_on     date,
     deadline     date,
     amount       text,
     link         text,
     status       text not null default 'researching'
                  check (status in ('researching', 'preparing', 'submitted', 'accepted', 'rejected')),
     checklist    jsonb not null default '[]'::jsonb,
     notes        text,
     created_at   timestamptz not null default now(),
     updated_at   timestamptz not null default now()
   );

   alter table public.fly_away_items enable row level security;

   -- Visitors who are not signed in get no access at all.
   revoke all on public.fly_away_items from anon;
   grant select, insert, update, delete on public.fly_away_items to authenticated;

   -- A signed-in user can only see and change their own rows.
   drop policy if exists "Owner manages own items" on public.fly_away_items;
   create policy "Owner manages own items"
   on public.fly_away_items
   for all
   to authenticated
   using (user_id = (select auth.uid()))
   with check (user_id = (select auth.uid()));
   ```

2. **Create your user.** In Authentication → Users → Add user, enter your email and a strong password, and mark the email as confirmed.
3. **Turn off sign-up.** In the Authentication sign-in settings, turn off new user sign-ups. It is on at the moment.
4. **Say it's done.** Don't put the password or the `service_role` key in the code or in chat.

### Code changes after that

- Add a small email and password form that shows until you sign in.
- Switch `FlyAwayService` from `localStorage` to the table, using plain `fetch` like `SupabaseService`. The page doesn't change.
- Copy the SQL above into `supabase/fly-away.sql`.
- Move existing entries over: **Export** before the switch, then **Import** after signing in.

**Done when:** an entry added on one device shows on another, and a request without signing in is refused.

---

## Not included

File uploads, email reminders, professor contact tracking, and linking scholarships to applications. Add one only if you miss it in use.
