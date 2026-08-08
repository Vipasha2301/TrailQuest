# TrailQuest

A hiking companion app to get tween kids (10–13) excited about hiking, built around gamified missions, a real trail map, a family-defined reward economy, and a light social layer connecting families across continents.

Full product spec: [`trailquest-spec.md`](./trailquest-spec.md).

**Status:** Phase 1 prototype — full feature scaffold, first target users are three families (Denmark, LA, Australia).

## Stack

- **Frontend:** React + TypeScript + Vite, Tailwind CSS v4, [MapLibre GL JS](https://maplibre.org/) with OpenStreetMap tiles, `vite-plugin-pwa` for installability, React Router.
- **Backend/data:** not live yet. The data layer (`src/lib/repo.ts`) is shaped like future [Supabase](https://supabase.com) calls (free tier: Postgres + Auth + Storage + Realtime) but currently reads/writes `localStorage`, so the app runs with zero setup. See `src/lib/supabaseClient.ts` for the swap-over plan.
- **Auth:** mock/local only for now — a parent picks a name and adds kid profiles, no real accounts. Real Google/Apple SSO (per spec §4) plugs in via Supabase Auth once a project exists.
- **Hosting:** none yet — runs locally. Free-tier Vercel/Netlify recommended when ready to deploy.

Why this stack: it's the cheapest option that still supports the spec's cross-family requirements (friends, chat, global leaderboard, shared reward pool, geocache treasure boxes) without paying for or maintaining a server — Supabase's free tier covers that, and its Auth can swap in real OAuth later with minimal rework.

## What's real vs. mocked in this scaffold

| Feature | Status |
|---|---|
| Home screen, avatar, weather (Open-Meteo) | Fully working |
| Hike tracking (GPS + MapLibre map + distance/points math) | Fully working |
| Missions (Spot It / Do It / Know It / Conversation Starters) | Fully working |
| Points economy (km, hike bonus, consistency bonus, monthly lock-in) | Fully working, local to this device |
| Reward catalog (parent-defined, redeem) | Fully working, local to this device |
| Avatar gear progression + milestone choices | Fully working |
| Parent moderation queue | Fully working, local to this device |
| Friends, chat, global leaderboard, trail comments, geocache treasure boxes | UI + interactions work, but seeded from mock cross-family data (`src/data/mockSocial.ts`) — real cross-family sync needs the Supabase backend described above |

## Getting started

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`. GPS and weather features need location permission in the browser; MapLibre needs an internet connection to fetch OpenStreetMap tiles (attribution shown per OSM's usage terms).

## Project structure

```
src/
  auth/            mock parent/kid auth context
  components/      shared UI (map, nav, avatar, mission card, checklist)
  data/            static content: mission pool, starter rewards, avatar gear tiers, mock social data
  lib/             domain logic: points math, geo/distance, weather, storage, the data repo
  pages/           one file per screen/route
  types/           shared TypeScript types
```

## Not yet built

- Real Supabase project + swap-over from mock data to shared backend
- Real Google/Apple SSO
- DIY trail recording → OSM upload batch/queue flow (spec §2)
- iNaturalist species ID integration (spec §2)
- App store packaging (spec §3, optional/later)
