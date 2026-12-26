# Fly Away: plan

A private tracker for university applications, scholarships and skilled migration, at `/fly-away`.

**Status (Dec 2026):** Part 1 is built. Part 2 (Supabase) is for later.

The repo is public, so this file, the code and the SQL must never contain real applications, notes or personal details.

---

## Design: one list, one form, simple info pages

```
← Portfolio            Fly Away                    ☾

[ Applications ] [ Scholarships ] [ Professors ] [ Migration ]  + Add

MSc Data Analytics                      12 days left
University A · Germany                      Preparing
-----------------------------------------------------
MSc Computer Science                    40 days left
University B · Canada                     Researching

                                    Export · Import
```

- Four tabs show the same kind of list. The nearest deadline is at the top; past deadlines and finished entries go to the bottom.
- Tapping a row opens its details page. **Edit** (on the row or the details page) and **Add** open the same form. Delete is inside the form and asks for confirmation.
- Every row says how many days are left. Only that text has colour: green over 30 days, yellow within 30, red within 7, and grey when there is no deadline, it has passed, or the entry was already submitted.
- Plain rows using the existing `var(--…)` colours, so light and dark both work. No cards, charts, dashboard or animations.
- The details page shows the entry's fields, checklist and notes. An entry with research also has its own subpages there (`/fly-away/<id>/professors` and so on). Each fact has a title, a short text and its source link. The menu has two rows, the groups and the subpages of the open group, and shows only what has content:

| Group | Subpages |
|---|---|
| Eligibility (migration) | Visa types, Points, Calculate, My estimate, Relatives |
| Process (migration) | Steps, Latest rounds, What is changing |
| Program | Overview, Courses, How to apply, Timeline |
| Money | Costs, Funding |
| Contacts | Professors, Emails |
| Moving | Study permit, Housing |
| Work | Part-time jobs, Careers |

- Amounts in other currencies also show in taka, at fixed Bangladesh Bank rates with their date.
- **Emails** holds draft emails with buttons that copy the address, the subject or the text. Nothing is sent from the page.

### Fields

All tabs use one model. Only the name is required.

| Field | Application | Scholarship, Professor, Migration |
|---|---|---|
| Name | Program | Scholarship name; professor; visa or program |
| Organisation | University | Provider; university; government office |
| Country | yes | yes |
| Intake | such as "Winter 2027" | same; not shown for migration |
| Opens on, Deadline | dates | dates |
| Amount | Fees | Award; funding; fees |
| Link | Portal | Official page |
| Status | Researching, Preparing, Submitted, Accepted, Rejected | same |
| Checklist | Documents to prepare | same |
| Notes | free text | free text |
| Info | Research and draft emails for the subpages. It comes from an import file and is not editable in the form | same |

On import, the newer version of an entry wins, so an old file never overwrites later edits. The research is the exception: the file's version always replaces the saved one.

---

## Part 1: without Supabase (built)

Entries are saved in the browser (`localStorage`). There is no login, because nothing leaves the device. General research on universities, scholarships, contacting professors and skilled migration is built in, so anyone who opens `/fly-away` sees that, but never your edits, notes or added entries.

Limits until Part 2: entries don't sync between phone and laptop, and clearing the browser's site data deletes them. **Export** saves a JSON backup and **Import** restores it.

| Step | Files |
|---|---|
| Model | `src/app/models/fly-away.models.ts` |
| Load, save, sort, export, import | `src/app/services/fly-away.service.ts` and its spec |
| Header | `src/app/pages/fly-away/fly-away.ts/.html/.scss` |
| List and form | `src/app/pages/fly-away/list/` and its spec |
| Info subpages | `src/app/pages/fly-away/info/`, routes in `fly-away.routes.ts` |
| Built-in research (public, general facts only), one file per tab | `src/app/pages/fly-away/data/` |
| Import files (personal, git-ignored) | `private/` |
| Lazy route | `FLY_AWAY` in `src/app/utils/constants.ts`, `src/app/routing/app.routes.ts` |
| Hide the portfolio navbar and footer | `src/app/app.component.ts/.html`: `isIsolatedPage` covers both areas |
| Faint plane icon beside the Workstation chip | `src/app/shared-components/footer/footer.html/.scss` |
| Text and labels | `src/app/i18n/en.ts` |
| Keep it out of search results | Set a `noindex` tag while on the page. Don't list the URL in `robots.txt` or `sitemap.xml` |

Checks: `npm run lint`, `npm run test:ci`, then update `SYSTEM_ARCHITECTURE.md` and your local `CLAUDE.md`.

---

## Part 2: connect Supabase (later)

This adds sync between devices and a login. It uses the Supabase project the site already has, so no new keys are needed.

### Your steps, in the Supabase dashboard

1. **Create the table.** In SQL Editor → New query, run:

   ```sql
   create table if not exists public.fly_away_items (
     id           uuid primary key default gen_random_uuid(),
     user_id      uuid not null default auth.uid() references auth.users (id) on delete cascade,
     kind         text not null check (kind in ('application', 'scholarship', 'professor', 'migration')),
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
     info         jsonb not null default '[]'::jsonb,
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

File uploads, email reminders, tracking replies from professors, and linking scholarships to applications. Add one only if you miss it in use.
