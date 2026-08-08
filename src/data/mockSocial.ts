import type { Friend, LeaderboardEntry, TrailComment, TreasureBox } from '../types'

// Placeholder cross-family data until a real shared backend (Supabase) is wired up.
// Reflects the app's first target users: families in Denmark, LA, and Australia.

export const MOCK_FRIENDS: Friend[] = [
  { id: 'f1', familyName: 'The Petersens', location: 'Aarhus, Denmark', kidNames: ['Freja'], status: 'accepted' },
  { id: 'f2', familyName: 'The Nguyens', location: 'Los Angeles, USA', kidNames: ['Mia', 'Leo'], status: 'accepted' },
  { id: 'f3', familyName: 'The Websters', location: 'Sydney, Australia', kidNames: ['Jack'], status: 'pending-received' },
]

export const MOCK_LEADERBOARD: LeaderboardEntry[] = [
  { familyName: 'The Nguyens', location: 'Los Angeles, USA', totalKm: 142, totalHikes: 21 },
  { familyName: 'The Petersens', location: 'Aarhus, Denmark', totalKm: 98, totalHikes: 15 },
  { familyName: 'The Websters', location: 'Sydney, Australia', totalKm: 76, totalHikes: 11 },
]

export const MOCK_TRAIL_COMMENTS: TrailComment[] = [
  {
    id: 'c1',
    trailName: 'Marselisborg Forest Loop',
    author: 'The Petersens',
    text: 'Great for younger kids, mostly flat and shaded. Watch for bikes on weekends.',
    kidAppropriate: true,
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
  },
  {
    id: 'c2',
    trailName: 'Runyon Canyon',
    author: 'The Nguyens',
    text: 'Steeper than it looks from photos, bring extra water in summer.',
    kidAppropriate: true,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
]

export const MOCK_TREASURE_BOXES: TreasureBox[] = [
  {
    id: 't1',
    trailName: 'Marselisborg Forest Loop',
    lat: 56.13,
    lng: 10.19,
    note: 'Give your kid a high five for making it this far!',
    hiddenBy: 'The Petersens',
    pointsValue: 3,
    foundBy: [],
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
  },
  {
    id: 't2',
    trailName: 'Runyon Canyon',
    lat: 34.11,
    lng: -118.35,
    note: 'Buy your kid an ice cream today!',
    hiddenBy: 'The Nguyens',
    pointsValue: 5,
    foundBy: ['The Websters'],
    createdAt: new Date(Date.now() - 86400000 * 10).toISOString(),
  },
]
