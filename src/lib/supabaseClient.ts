/**
 * Placeholder for the future shared backend (Phase 1 §2/§4/§9 in the spec:
 * friends across families, chat, global leaderboard, geocache treasure
 * boxes, reward-sharing moderation queue — all need a real multi-user store).
 *
 * When ready: `npm install @supabase/supabase-js`, create a free project at
 * supabase.com, drop the URL/anon key into a .env file, and swap the
 * function bodies in src/lib/repo.ts to call `supabase.from(...)` instead of
 * localStorage. Auth swaps from the mock parent/kid picker (src/auth) to
 * Supabase Auth's Google/Apple OAuth providers at the same time.
 *
 * Left unimplemented on purpose — no live project is configured yet.
 */
export const SUPABASE_CONFIGURED = false
