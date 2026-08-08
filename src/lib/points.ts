import type { MonthlyLedgerEntry } from '../types'

export const KM_TO_POINTS = 1
export const HIKE_COMPLETION_BONUS = 5
export const MISSION_TO_REAL_POINTS_RATIO = 30 // 30 mission points : 1 real point, per spec (not finalized)

/**
 * 3 hikes/month -> +5, 4 hikes -> +10, every 2 beyond 4 -> +5 more.
 */
export function consistencyBonus(hikeCountThisMonth: number): number {
  if (hikeCountThisMonth < 3) return 0
  if (hikeCountThisMonth === 3) return 5
  return 10 + Math.floor((hikeCountThisMonth - 4) / 2) * 5
}

export function realPointsForHike(distanceKm: number): number {
  return Math.round(distanceKm * KM_TO_POINTS) + HIKE_COMPLETION_BONUS
}

export function missionPointsToReal(missionPoints: number): number {
  return Math.floor(missionPoints / MISSION_TO_REAL_POINTS_RATIO)
}

export function currentMonthKey(date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
}

/**
 * A month's points lock in permanently only if at least one hike happened that month.
 * If a full month passes with zero hikes (and it isn't frozen), that month is lost.
 * Only applied when advancing past a month boundary, never to the current in-progress month.
 */
export function applyMonthlyLockRule(entries: MonthlyLedgerEntry[]): MonthlyLedgerEntry[] {
  const nowKey = currentMonthKey()
  return entries.map((e) => {
    if (e.month === nowKey) return e
    if (e.lockedIn || e.frozen) return e
    if (e.hikeCount > 0) return { ...e, lockedIn: true }
    return { ...e, points: 0, lockedIn: false }
  })
}

export function totalLockedPoints(entries: MonthlyLedgerEntry[]): number {
  return entries.reduce((sum, e) => sum + (e.lockedIn || e.month === currentMonthKey() ? e.points : 0), 0)
}
