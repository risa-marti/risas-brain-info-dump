# risa's brain info dump

A private, offline-first PWA for daily mental health tracking. Log your mood, sleep, emotions, and coping strategies each morning and evening. Your parents get read-only access — they can view your history and export data, but can't edit anything. Everything syncs to a database, and everything works offline.

## Why this exists

Mental health tracking is useful for spotting patterns, but it only works if:
1. You can log instantly, without fighting a connection
2. You don't lose the data if your phone dies or your browser crashes
3. The people supporting you can see how you're actually doing without needing access to edit (which feels like surveillance)
4. It's private — just you and the people you trust

This app does all of that.

## How it works

**The offline bit:** When you log an entry, it saves to your phone instantly using IndexedDB. The app quietly syncs it to the real database (Supabase) in the background whenever there's a connection. If you're offline for days, that's fine — everything stays on your phone until you're back online.

**The access control:** You get an "owner" account (you log and edit). Your parents get "viewer" accounts (they see everything but can't change anything). This is enforced in the database itself, not just hidden buttons — so it actually holds.

**The history:** Morning and evening logs are separate, so you can skip one without breaking the other. Each entry stores raw values (numbers, text, booleans) so you can build new charts or summaries later without changing how you log.

## What you log

**Morning:**
- Sleep quality (1–10) and hours slept
- Energy level (1–10)
- Mood (0–20, where 10 is your baseline)
- Primary and secondary emotions
- To-do for the day

**Evening:**
- Medication taken (yes/no)
- Short diary of the day
- Mood and emotions (same as morning)
- Intrusive thought severity (1–10)
- Urges (yes/no) and description if yes
- Coping strategies used
- Exercise/movement (yes/no)
- Any notable context (appointment, argument, good news)

**What you see:**
- A dashboard with today's entries at a glance
- Line charts for mood, sleep quality, and intrusive thought severity over the last week/month
- Flagged days (where you reported urges or high intrusive thought severity)
- Full history you can export as CSV

## The design

Pink, soft, deliberately cute but still sleek. The app opens with an animated blob that shifts colour based on your latest mood — an at-a-glance feel before numbers. Everything's rounded, accessible, and works on mobile from the ground up.

## Get it on your phone

Once deployed, you can add it to your home screen:
- **iPhone:** Open in Safari, tap Share, hit "Add to Home Screen"
- **Android:** Open in Chrome, tap the menu (⋮), hit "Install app"

It works like a proper app — opens full screen, has an icon, works offline.

## Privacy

All data stays in your Supabase project (you own it). The app never talks to any analytics, advertising, or third-party service. Your parents' access is read-only and enforced in the database layer. If you ever want to revoke someone's access, you just delete their account from Supabase.

## Tech

- **Frontend:** React + Vite (PWA with service worker)
- **Offline:** Dexie.js (IndexedDB wrapper) with automatic background sync
- **Backend:** Supabase (Postgres database + auth)
- **Hosting:** Vercel (free, auto-deploys from GitHub)
- **No server to run or maintain yourself**

---

Made for Risa and her parents. Adaptable if you want to fork it for yourself.
