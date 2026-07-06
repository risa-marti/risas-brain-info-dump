# risa's brain info dump

A private, installable PWA for daily morning/evening mental health check-ins.
Risa logs entries; parents get a read-only view they can export but not edit.
Works offline — anything logged without signal is saved locally and pushed
to the real database automatically once you're back online.

**Stack:** React + Vite (PWA) · Dexie/IndexedDB (offline queue) · Supabase
(Postgres database, auth, and API) · Vercel (free hosting). No server to run
or maintain yourself.

---

## 1. Create the database (Supabase — free)

1. Go to [supabase.com](https://supabase.com), sign up, and create a new project.
2. Once it's ready, open **SQL Editor** and paste in the contents of
   `supabase/schema.sql` from this project, then run it. This creates the
   `profiles`, `morning_entries`, and `evening_entries` tables with the
   read/write rules already described (everyone signed in can read, only
   the owner account can write).
3. Go to **Authentication > Users** and add accounts manually (no public
   sign-up in this app, on purpose):
   - One for you — e.g. `risa@yourdomain.com`
   - One for each parent
4. Go to **Table Editor > profiles** and add one row per account you just
   created, matching the `id` (copy it from the Users list) to a `role` of
   `'owner'` (you) or `'viewer'` (parents), and a `display_name`.
5. Go to **Settings > API** and copy your **Project URL** and **anon public
   key** — you'll need these next.

## 2. Configure the app

```
cp .env.example .env
```

Paste your Project URL and anon key into `.env`.

## 3. Run it locally

```
npm install
npm run dev
```

Open the printed local address. Sign in with the owner account to check
logging works, and the viewer account to check the read-only view.

## 4. Deploy (Vercel — free)

1. Push this project to a GitHub repo.
2. Go to [vercel.com](https://vercel.com), sign up, and import that repo.
3. In the project's Vercel settings, add the same two environment variables
   from your `.env` file (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`).
4. Deploy. Vercel gives you a `https://your-app.vercel.app` address.

## 5. Install it as an app

Open the Vercel URL on your phone:
- **iPhone (Safari):** Share button → "Add to Home Screen"
- **Android (Chrome):** menu (⋮) → "Install app" / "Add to Home screen"

Your parents do the same on their own phones, signed in with their viewer
accounts.

---

## How the offline sync works

- Every entry is saved to your phone's local storage (IndexedDB) the moment
  you hit save — this works with zero signal.
- In the background, the app tries to push anything unsent to Supabase
  whenever it detects a connection, and pulls the latest data back down.
- Supabase/Postgres is the permanent record. The local copy is just a
  waiting room for anything not yet synced, and a fallback so the app still
  shows your history if opened offline.

## Changing who can edit

Only accounts marked `role = 'owner'` in the `profiles` table can write.
This is enforced in the database itself (Row Level Security), not just
hidden in the interface — so it holds even if someone pokes at the API
directly.

## Extending it later

The `morning_entries` / `evening_entries` tables store raw values (numbers,
booleans, plain text) rather than pre-computed scores, so you can add new
charts or summaries later without touching how data is captured.
