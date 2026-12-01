# Deploying Borrow Buddy

A step-by-step guide to putting Borrow Buddy on the internet, free, using
[Supabase](https://supabase.com) for the database and [Vercel](https://vercel.com)
for hosting. Allow about 30 minutes end to end the first time.

You will need:

- Your GitHub account with this repository pushed to it
- An email address (for Supabase and Vercel accounts)
- No credit card — both services have free tiers big enough for the course

---

## 1. Create the Supabase project

The database, the logins and the photo storage all live on Supabase.

1. Go to [supabase.com](https://supabase.com) and sign up with GitHub.
2. Click **New project**.
   - **Name:** `borrow-buddy`
   - **Database password:** click **Generate** and save it somewhere you
     won't lose it (you don't need it for Borrow Buddy itself — Supabase
     stores it for you — but you'll need it if you ever reset the project).
   - **Region:** **North EU (Stockholm) — eu-north-1**
   - **Pricing plan:** Free
3. Click **Create new project** and wait about 2 minutes for it to spin up.

## 2. Create the database schema

The entire schema, security rules, workflow functions and photo buckets
are in [`supabase/setup.sql`](supabase/setup.sql).

1. In the Supabase sidebar, go to **SQL Editor → New query**.
2. Open `supabase/setup.sql` from this repo, copy the whole file, paste it
   into the editor and click **Run**.
3. You should see `Success. No rows returned`.

That one query creates everything: 8 tables, every security policy, the
borrowing workflow, and the photo buckets.

## 3. Configure Auth URLs

So that sign-up and password-reset emails link back to your site:

1. **Authentication → URL Configuration**
2. **Site URL:** leave as `http://localhost:3000` for now — you'll come
   back and change this to your Vercel URL at the end.
3. **Redirect URLs:** click **Add URL** and add each of these one by one:
   - `http://localhost:3000/**`
   - `https://*.vercel.app/**`

## 4. Copy your Supabase keys

1. **Project Settings → Data API** — copy the **Project URL**
   (looks like `https://abcdefghijklm.supabase.co`).
2. **Project Settings → API Keys** — copy the **Publishable key**
   (starts with `sb_publishable_…`).
3. **Never copy the secret / service_role key.** Borrow Buddy doesn't use
   it, and putting it in a Next.js app would expose the entire database.

## 5. Push your code to GitHub

If you haven't already:

```bash
git add .
git commit -m "Ready to deploy"
git push
```

Vercel pulls your code from GitHub, so it has to be there first.

## 6. Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign up with GitHub.
2. Click **Add New… → Project**.
3. Find `borrow-buddy` in your repository list and click **Import**.
4. **Framework Preset:** Next.js (should auto-detect).
5. **Root Directory:** leave as `./`.
6. **Build & Output Settings:** leave as defaults.
7. **Environment Variables** — add these three, from step 4 above:

   | Name | Value |
   | --- | --- |
   | `NEXT_PUBLIC_SUPABASE_URL` | your Supabase project URL |
   | `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | your Supabase publishable key |
   | `NEXT_PUBLIC_SITE_URL` | leave blank for now — you'll add this after the first deploy |

8. Click **Deploy** and wait about 2 minutes.

When it's done, Vercel gives you a URL like
`https://borrow-buddy-abc123.vercel.app`. Open it — the public pages
(home, Explore, About, item details) should work.

## 7. Finish wiring auth to your live URL

The sign-up and password-reset emails need to know the site's real
address. Two small updates:

### In Vercel

1. **Settings → Environment Variables → Add new**
2. Name: `NEXT_PUBLIC_SITE_URL`, value: your Vercel URL from step 6
   (e.g. `https://borrow-buddy-abc123.vercel.app`, no trailing slash).
3. Click **Save**.
4. Go to **Deployments → ⋯ → Redeploy** on the most recent deployment so
   it picks up the new variable.

### In Supabase

1. **Authentication → URL Configuration**
2. Change **Site URL** to your Vercel URL from step 6.
3. **Save**.

## 8. Try the live site

1. Open your Vercel URL.
2. Click **Sign up**, create an account.
3. Check your email for the confirmation link — click it.
4. You should land on the dashboard. Create a listing, add a photo.

Everything working? You're deployed 🎉

---

## Optional: a custom domain

1. Buy a domain (any registrar — Namecheap, Porkbun, Cloudflare).
2. Vercel: **Project → Settings → Domains → Add** and follow the DNS
   instructions.
3. Update **Site URL** in Supabase and `NEXT_PUBLIC_SITE_URL` in Vercel
   to the new domain.
4. Redeploy on Vercel once more.

## Optional: daily "return tomorrow" reminders

Sends a notification to borrowers the day before their loan is due back.

1. In Supabase: **Database → Extensions** — enable `pg_cron`.
2. **SQL Editor → New query** — paste
   [`supabase/optional/schedule_reminders.sql`](supabase/optional/schedule_reminders.sql)
   and **Run**.

---

## If something breaks

### The Vercel build fails

Open the build log in Vercel. The usual suspects:

- **"Supabase URL is invalid"** — you pasted the URL with a trailing
  slash, or forgot the `https://`. Fix in Vercel → Environment Variables.
- **"Type error"** — something changed between your local code and what's
  on GitHub. Run `npm run build` locally to see the same error.

### The site loads but login does nothing

- Check the browser's console for errors.
- In Supabase → **Authentication → URL Configuration**, make sure your
  Vercel URL is in **Redirect URLs** (`https://your-site.vercel.app/**`).

### Emails never arrive

- In Supabase → **Authentication → Providers → Email**, check that
  **Confirm email** is on.
- Supabase's free tier uses a shared sender, so emails sometimes land in
  spam. For a graded demo, log in with the test account at least once
  before the demo so you don't fight the inbox live.

### "Database error" on every page

- Check that `NEXT_PUBLIC_SUPABASE_URL` and
  `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in Vercel match what's in
  Supabase → Project Settings → API Keys (exactly, no spaces).

### The site works but no sample listings show

- You ran `setup.sql` against the wrong project. Open Supabase → **Table
  Editor → items** to confirm the sample rows are there.

---

## Quick reference

| What | Where |
| --- | --- |
| Live site | your Vercel URL |
| Deploy logs | Vercel → **Deployments** |
| Database | Supabase → **Table Editor** |
| Edit database | Supabase → **SQL Editor** |
| User list | Supabase → **Authentication → Users** |
| Uploaded photos | Supabase → **Storage** |
| Environment variables | Vercel → **Settings → Environment Variables** |
