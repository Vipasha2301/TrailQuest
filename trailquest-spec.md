# TrailQuest — Product Spec

A hiking companion app to get tween kids (10–13) excited about hiking, built around gamified missions, a real trail map, a family-defined reward economy, and a light social layer connecting families across continents.

**Status:** Planning spec, first target users are three families (Denmark, LA, Australia).
**Distribution goal:** Free-to-start, no app store initially — installable web app.

---

## 1. Core Philosophy

- Free and open-source foundations to start (no paid services, no licensing costs in phase 1).
- Habit-building over complexity — start simple, especially with mission difficulty.
- Parents hold control and accountability (accounts, moderation, pausing, notifications), kids get the fun and autonomy within that frame.
- Real human connection is a first-class goal, not just points — the social and geocaching features exist to bring families and generations closer, not just to gamify distance.

---

## 2. Trail Mapping (Free Stack)

### Trail data
- **OpenStreetMap**, queried via the **Overpass API**, for real hiking trail paths, free and open.
- Public Overpass usage guideline: ~10,000 requests/day and ~2 concurrent requests per IP. Fine for family/small-group use; would need a self-hosted instance if this ever scales to a large public user base.
- Caveats: crowd-sourced data can be incomplete/outdated in some areas; no uptime SLA (volunteer-run); **attribution to OpenStreetMap contributors is legally required** wherever trail data or maps are shown.

### Map display
- **MapLibre** (free, open-source) + OpenStreetMap tiles for the visual map.
- Respect OSM's tile usage policy (don't hammer the tile server; fine at family/small-group scale).

### Location
- Native phone browser GPS — free, built-in, just requires permission.

### DIY trail recording (for areas with no existing trail data)
- If no trail exists nearby, the app can record one: GPS drops a point every few seconds while hiking, points connect into a path.
- Recorded trails save locally/on your own backend for personal reuse (e.g., re-hike the same path next time).
- **Sharing to OpenStreetMap:**
  - Not fully silent/automatic — OpenStreetMap requires an account so contributions are tied to a real contributor.
  - Flow: app packages the recorded path into a standard file — hands off to the OSM upload process.
  - **Batch/queued model:** friends/family without their own OSM account just hike; their recorded trails sit in a local "not yet shared" queue. One account holder (you) reviews the queue at the end of the day and pushes everything up in a single batch — a natural quality/moderation checkpoint, which matches how OSM encourages contributions.

### Species ID
- **iNaturalist API** (free, nonprofit, no cost) — kids can photograph a strange bug/plant/mushroom on the trail and get an identification.

### Weather
- **Open-Meteo API** — free, no API key, no signup, ~10,000 calls/day free for non-commercial use. Powers the weather icon and avatar weather-reactivity (see §7).

### Future scale (if going commercial/large-scale)
- Move off the shared public Overpass server to a self-hosted instance or licensed provider once usage grows past a small group (e.g. ~50 families).
- Add real user accounts with **Single Sign-On** (Google/Apple) — avoids storing passwords, simplifies identity.
- Add a proper backend database for multi-user accountability (who's using how much, usage logs).
- Address data privacy/compliance seriously — GPS + location history is sensitive, and this involves children specifically, so extra legal care is needed around children's data and consent.

---

## 3. Distribution

- **Phase 1: Progressive Web App (PWA).** No app store needed, no registration, no fees. Opens at a URL in the phone browser; includes an "Add to Home Screen" prompt so it installs as a full-screen icon indistinguishable from a native app (no browser bar, normal in-app navigation between screens).
- **App stores (later, optional):** Apple App Store requires a ~$99/year developer account + review process; Google Play requires a ~$25 one-time fee + review. Not needed for the initial free/family testing phase.

---

## 4. Accounts & Profiles

- **Parent-owned account**, using Single Sign-On (Google/Apple) — no passwords to manage.
- Parent can add **multiple kid profiles** under their account, each with age and a custom avatar/name.
- On any given hike, the parent/family selects which kid(s) actually joined, so stats and points only credit kids who were really there (handles "sometimes both kids hike, sometimes only one").
- **Kid profiles work on the kids' own phones too** — not locked to the parent's device.
- **Friends system:** closed/trusted only — no stranger contact. Friend requests sent between families (e.g. cousins across continents), accept/decline. Enables:
  - A lightweight chat between connected families.
  - A notification when a friend starts a hike ("X is heading out now").
  - Sending a cheer/sticker to a friend mid-hike.

---

## 5. Gamification — Missions

- Three (or more) mission types per hike, drawn from a randomized pool:
  - **Spot It** — nature scavenger hunt (find a pinecone, spot animal tracks, etc.)
  - **Do It** — physical/sensory mini-challenges (jumping jacks at a viewpoint, listen in silence, etc.)
  - **Know It** — nature trivia
  - **Conversation Starters** *(new)* — prompts for the group to talk while walking (e.g. "tell your funniest memory," "what's the scariest moment of your life") — encourages family/group interaction over screens.
- Missions are **optional** — kids/families can toggle gamified mode off entirely for a relaxed, non-scored hike.
- Mission difficulty: **same for all kids in the 10–13 range for now** (no age-tiering yet) — priority is building the habit, not precision-tuned difficulty.
- Completing a mission triggers small celebratory feedback (e.g. a "balloon pop" animation) — separate and more playful than the real-reward economy.
- Perfect-hike bonus (all missions completed) — flagged as a nice-to-have, not yet fully specced.

---

## 6. Points & Reward Economy

This is a **dual-currency system**:

### A. Mission Points (in-app fun currency)
- Earned by completing Spot It / Do It / Know It / Conversation Starter missions.
- Purely for in-the-moment fun/feedback (pop animations, etc.) — not the primary currency for real-world rewards.
- Converts down into real points at a ratio (proposed ~30 mission points : 1 real point) — exact ratio still to be tuned.

### B. Real Points (kilometers & hikes — the reward currency)
- **1 kilometer hiked = 1 point.**
- **Each hike completed = 5 bonus points**, regardless of distance.
- **Consistency bonus (formula-based, no cap):**
  - 3 hikes in a calendar month — +5 bonus points
  - 4 hikes in a calendar month — +10 bonus points
  - Every 2 additional hikes beyond 4 in that month — +5 more bonus points each
- Bonus milestones trigger a celebration moment (confetti, animation) — designed to feel like leveling up.
- **Monthly lock-in rule:** points earned in a given month become permanently locked in (never expire) **only if the family hikes at least once that month.** If a full month passes with zero hikes, that month's points are lost — previously locked-in months are safe forever. Goal: encourage at least one hike per month without punishing long-term saving toward big goals (e.g. "10,000 km = a trip to Australia").
- **Pause/freeze exception:** if a family can't hike for a month (travel, injury, etc.), the monthly lock rule can be paused — **requires both parents to agree.**

### Reward Catalog
- Fully **parent/kid defined**, not app-imposed pricing — a simple two-field form: **Reward name** + **Point cost**.
- Ships with **10–15 starter reward ideas** for inspiration (e.g. movie night, new hiking shoes, a bigger trip).
- Families can add their own custom rewards.
- **Optional sharing to a global pool:** when adding a reward, a parent can tick "share this with other families." Shared submissions go into a **moderation queue reviewed by the app owner (you)** before appearing in the public pool — light-touch moderation, mainly for age-appropriateness, not a heavy approval process.

---

## 7. Avatar System

- Each kid has a **customizable hiker avatar** (outfit, name) — feels personally theirs from day one.
- **Visual progression, not just numbers:** as kids rack up kilometers/hikes/levels, the avatar visibly evolves — new jacket, hiking boots, walking stick, badges — so experience level is visible at a glance, not buried in stats.
- **Unlock model:** milestones unlock automatically, but at each milestone the kid gets a **choice between a couple of options** (e.g. take a badge now, or hold out/save toward the boots) — adds a small layer of personal strategy.
- **Weather-reactive avatar:** the avatar's outfit reflects real current weather (rain jacket if drizzly, sunglasses if sunny) via the Open-Meteo integration — ties together the home screen weather icon and the avatar visually.
- **Pre-hike checklist as play, not chore:** instead of a standard to-do list, packing items (sunscreen, water bottle, snacks, mosquito cream) appear as tappable icons that "vanish" with a fun effect (poof/gloop) when marked done — plus small contextual reminders based on weather (e.g. "don't forget mosquito cream").

---

## 8. Home Screen (First Screen on Open)

- **Opens on the avatar**, not a dashboard or menu — avatar standing on a path, one clear prompt ("Ready for today's adventure?"), one big "Start Hike" button.
- Small **weather icon** in the corner reflecting current local conditions (via Open-Meteo).
- Avatar itself reflects the weather (see §7).
- Pre-hike checklist (tap-to-vanish icons) lives here or just after starting a hike.
- Everything else (leaderboard, rewards, badges, friends) is one tap away, not front-loaded.

---

## 9. Social Layer

- **Comments under each hike/trail** (Strava-style) — community members share notes, e.g. flagging whether a trail is kid-appropriate, difficulty notes, guidance. Crowd-sourced trust layer on top of raw trail data.
- **Off-trail nudge:** similar to AllTrails, the phone buzzes/reminds the kid if they've wandered off the marked trail path — self-contained device nudge, not a parent alert.
- **Monthly challenges / global leaderboard:**
  - Metrics: **total kilometers** and **number of hikes completed** (no elevation/difficulty normalization for now — raw numbers only).
  - Scope: **global**, not regional — first users are genuinely spread across continents (Denmark, LA, Australia), so a global leaderboard is the right fit.
- **Private stats view:** each kid/family also has their own **personal stats dashboard** (their own km, hikes, points, streaks) separate from the competitive leaderboard — both views exist side by side.

---

## 10. Geocaching-Style Hidden Kindness Rewards (Signature Feature)

- While hiking, a family can photograph something interesting on the trail (a strange tree, a small cave, etc.) and **hide a reward** at that exact GPS spot for the next family to discover.
- **Visible treasure box marker:** unlike traditional geocaching, the hidden reward shows up as a **visible treasure box icon on the trail map itself**, not a secret pin only the hider knows about. Kids/families can see roughly how many treasure boxes sit along a given trail before setting out.
- **Trail selection driver:** the number of visible treasure boxes on a trail becomes a factor in choosing which trail to hike — a trail with more treasures is more exciting/appealing, similar to how star ratings or difficulty influence trail choice on apps like AllTrails.
- Rewards are **not app points** — they're small human/kindness prompts, e.g. "buy your kid an ice cream today" or "give them a high five for making it this far." Genuinely meant to build cross-family community, including between families who've never met.
- **Point cap:** if a points value is attached at all, capped at **+5 points max** — keeps it sweet and low-stakes, not gameable.
- Light moderation applies here too, same spirit as the reward catalog.

---

## 11. Safety & Content Considerations

- Off-trail buzz reminder (see §9).
- Trail comments serve as a community-driven safety/appropriateness signal.
- *(Open question, not yet decided: whether a separate, faster-surfacing "flag as unsafe" mechanic is needed distinct from general comments.)*
- Reward catalog and geocaching notes both pass through light parent-side moderation before going public, specifically to catch anything not age-appropriate.
- Children's data (location, photos, activity) requires real privacy care as this scales beyond family/friends — treat as sensitive data from day one even if formal compliance work happens at the "going commercial" stage.

---

## 12. Notifications

- **Off by default logic, parent-controlled:** gentle nudges (e.g. "your streak expires in 2 days") only if parents opt in.
- Notify a kid's friends when they start a hike (see §4).

---

## 13. Open Questions / Not Yet Fully Decided

- Exact mission-points-to-real-points conversion ratio (proposed ~30:1, not finalized).
- Whether a "perfect hike" (all missions completed) deserves a distinct bigger bonus.
- Whether a separate, dedicated "flag trail as unsafe" mechanic is needed beyond general comments.
- Exact avatar unlock milestone thresholds and the full gear/badge progression list.
- Full list of starter reward catalog items (10–15 needed) and starter conversation-starter prompts.

---

## 14. Phase Summary

**Phase 1 (now — free, family/friends testing):**
PWA, OSM/Overpass + MapLibre trail map, DIY trail recording, iNaturalist ID, Open-Meteo weather, parent accounts with multiple kid profiles, mission-based gamification (toggleable), dual-currency points, parent-defined reward catalog, avatar system, friends/social layer, global leaderboard, geocaching kindness rewards.

**Phase 2 (going commercial/large-scale):**
Self-hosted or licensed trail data, SSO-based accounts at scale, dedicated backend with usage accountability, formal privacy/compliance work (especially for children's data), potential paid tiers, app store distribution if desired.
