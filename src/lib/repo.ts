/**
 * Local-first data repository. Every function here is shaped like it will look
 * once swapped for real Supabase calls (see src/lib/supabaseClient.ts) — same
 * signatures, same return shapes — so the mock-vs-real backend is an
 * implementation swap, not a rewrite. For now everything reads/writes
 * localStorage, which is enough for a single family testing on one device.
 * Cross-family features (friends, leaderboard, geocache, trail comments) use
 * mock data from src/data/mockSocial.ts until a shared backend exists.
 */
import type {
  AvatarConfig,
  Family,
  Friend,
  HikeRecord,
  Kid,
  ModerationItem,
  MonthlyLedgerEntry,
  RewardItem,
  TrailComment,
  TreasureBox,
} from '../types'
import { loadJSON, newId, saveJSON } from './storage'
import { STARTER_REWARDS } from '../data/rewardSeed'
import { MOCK_FRIENDS, MOCK_TRAIL_COMMENTS, MOCK_TREASURE_BOXES } from '../data/mockSocial'
import { applyMonthlyLockRule, consistencyBonus, currentMonthKey } from './points'

export function getFamily(): Family | null {
  return loadJSON<Family | null>('family', null)
}

export function createFamily(parentName: string): Family {
  const family: Family = { id: newId(), parentName, kids: [], createdAt: new Date().toISOString() }
  saveJSON('family', family)
  saveJSON('rewards', STARTER_REWARDS.map((r) => ({ ...r, id: newId(), redeemed: false })))
  return family
}

export function addKid(name: string, age: number): Family {
  const family = getFamily()
  if (!family) throw new Error('no family yet')
  const kid: Kid = {
    id: newId(),
    name,
    age,
    avatar: { outfit: 'starter', gear: [], colorway: 'forest' },
  }
  family.kids.push(kid)
  saveJSON('family', family)
  return family
}

export function getHikes(): HikeRecord[] {
  return loadJSON<HikeRecord[]>('hikes', [])
}

export function saveHikes(hikes: HikeRecord[]): void {
  saveJSON('hikes', hikes)
}

export function getRewards(): RewardItem[] {
  return loadJSON<RewardItem[]>('rewards', [])
}

export function saveRewards(rewards: RewardItem[]): void {
  saveJSON('rewards', rewards)
}

export function addReward(name: string, cost: number, createdBy: string, sharedToGlobalPool: boolean): RewardItem[] {
  const rewards = getRewards()
  rewards.push({ id: newId(), name, cost, createdBy, redeemed: false, sharedToGlobalPool })
  saveRewards(rewards)
  if (sharedToGlobalPool) {
    addModerationItem('reward', `"${name}" (${cost} pts) submitted by ${createdBy}`, createdBy)
  }
  return rewards
}

export function redeemReward(id: string): RewardItem[] {
  const rewards = getRewards().map((r) => (r.id === id ? { ...r, redeemed: true } : r))
  saveRewards(rewards)
  return rewards
}

export function getLedger(): MonthlyLedgerEntry[] {
  const entries = loadJSON<MonthlyLedgerEntry[]>('ledger', [])
  return applyMonthlyLockRule(entries)
}

export function saveLedger(entries: MonthlyLedgerEntry[]): void {
  saveJSON('ledger', applyMonthlyLockRule(entries))
}

/** Records a finished hike: saves it, updates the monthly points ledger (including any newly earned consistency bonus). */
export function recordHikeCompletion(hike: HikeRecord): { hikes: HikeRecord[]; ledger: MonthlyLedgerEntry[]; bonusJustEarned: number } {
  const hikes = getHikes()
  hikes.push(hike)
  saveHikes(hikes)

  const key = currentMonthKey()
  const entries = getLedger()
  const idx = entries.findIndex((e) => e.month === key)
  const prevEntry: MonthlyLedgerEntry = idx === -1
    ? { month: key, points: 0, hikeCount: 0, lockedIn: false, frozen: false, consistencyBonusGranted: 0 }
    : entries[idx]

  const newHikeCount = prevEntry.hikeCount + 1
  const newBonus = consistencyBonus(newHikeCount)
  const bonusJustEarned = newBonus - prevEntry.consistencyBonusGranted

  const updatedEntry: MonthlyLedgerEntry = {
    ...prevEntry,
    hikeCount: newHikeCount,
    points: prevEntry.points + hike.realPointsEarned + bonusJustEarned,
    consistencyBonusGranted: newBonus,
  }

  const nextEntries = idx === -1 ? [...entries, updatedEntry] : entries.map((e, i) => (i === idx ? updatedEntry : e))
  saveLedger(nextEntries)

  return { hikes, ledger: nextEntries, bonusJustEarned }
}

export function totalKmForFamily(): number {
  return getHikes().reduce((sum, h) => sum + h.distanceKm, 0)
}

export function totalKmForKid(kidId: string): number {
  return getHikes()
    .filter((h) => h.kidIds.includes(kidId))
    .reduce((sum, h) => sum + h.distanceKm, 0)
}

export function updateKidAvatar(kidId: string, updater: (avatar: AvatarConfig) => AvatarConfig): Family | null {
  const family = getFamily()
  if (!family) return null
  family.kids = family.kids.map((k) => (k.id === kidId ? { ...k, avatar: updater(k.avatar) } : k))
  saveJSON('family', family)
  return family
}

// --- Friends / leaderboard / geocache / trail comments ---------------------
// Seeded from mock cross-family data (src/data/mockSocial.ts) and layered
// with local edits, until a real shared backend exists for these.

export function getFriends(): Friend[] {
  return loadJSON<Friend[]>('friends', MOCK_FRIENDS)
}

export function respondToFriend(id: string, accept: boolean): Friend[] {
  const friends = accept
    ? getFriends().map((f) => (f.id === id ? { ...f, status: 'accepted' as const } : f))
    : getFriends().filter((f) => f.id !== id)
  saveJSON('friends', friends)
  return friends
}

export function getTreasureBoxes(): TreasureBox[] {
  return loadJSON<TreasureBox[]>('treasureBoxes', MOCK_TREASURE_BOXES)
}

export function addTreasureBox(box: Omit<TreasureBox, 'id' | 'createdAt' | 'foundBy'>): TreasureBox[] {
  const boxes = getTreasureBoxes()
  boxes.push({ ...box, id: newId(), createdAt: new Date().toISOString(), foundBy: [] })
  saveJSON('treasureBoxes', boxes)
  addModerationItem('treasure', `Treasure on "${box.trailName}": "${box.note}" (${box.pointsValue} pts)`, box.hiddenBy)
  return boxes
}

export function markTreasureFound(id: string, familyName: string): TreasureBox[] {
  const boxes = getTreasureBoxes().map((b) =>
    b.id === id && !b.foundBy.includes(familyName) ? { ...b, foundBy: [...b.foundBy, familyName] } : b,
  )
  saveJSON('treasureBoxes', boxes)
  return boxes
}

export function getTrailComments(): TrailComment[] {
  return loadJSON<TrailComment[]>('trailComments', MOCK_TRAIL_COMMENTS)
}

export function addTrailComment(trailName: string, author: string, text: string, kidAppropriate: boolean): TrailComment[] {
  const comments = getTrailComments()
  comments.push({ id: newId(), trailName, author, text, kidAppropriate, createdAt: new Date().toISOString() })
  saveJSON('trailComments', comments)
  return comments
}

// --- Parent moderation queue -------------------------------------------------
// Light-touch review for anything submitted to a shared/global pool (spec §6, §10, §11).

export function getModerationItems(): ModerationItem[] {
  return loadJSON<ModerationItem[]>('moderationQueue', [])
}

export function addModerationItem(kind: ModerationItem['kind'], summary: string, submittedBy: string): ModerationItem[] {
  const items = getModerationItems()
  items.push({ id: newId(), kind, summary, submittedBy, status: 'pending', createdAt: new Date().toISOString() })
  saveJSON('moderationQueue', items)
  return items
}

export function resolveModerationItem(id: string, approve: boolean): ModerationItem[] {
  const items = getModerationItems().map((m) => (m.id === id ? { ...m, status: approve ? ('approved' as const) : ('rejected' as const) } : m))
  saveJSON('moderationQueue', items)
  return items
}
