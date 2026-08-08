export type AvatarOutfit = 'starter' | 'rain-jacket' | 'sun-explorer' | 'summit'

export interface AvatarConfig {
  outfit: AvatarOutfit
  gear: string[] // unlocked gear ids: 'boots', 'walking-stick', 'badge-3-hikes', ...
  colorway: string
}

export interface Kid {
  id: string
  name: string
  age: number
  avatar: AvatarConfig
}

export interface Family {
  id: string
  parentName: string
  kids: Kid[]
  createdAt: string
}

export type MissionType = 'spot-it' | 'do-it' | 'know-it' | 'conversation'

export interface Mission {
  id: string
  type: MissionType
  prompt: string
}

export interface MissionResult extends Mission {
  completedAt: string
  missionPoints: number
}

export interface HikeRecord {
  id: string
  kidIds: string[]
  startedAt: string
  endedAt: string | null
  distanceKm: number
  path: Array<{ lat: number; lng: number; t: number }>
  missions: MissionResult[]
  gamifiedMode: boolean
  realPointsEarned: number
  missionPointsEarned: number
}

export interface MonthlyLedgerEntry {
  month: string // 'YYYY-MM'
  points: number
  hikeCount: number
  lockedIn: boolean
  frozen: boolean // pause/freeze exception, requires both parents to agree
  consistencyBonusGranted: number
}

export interface RewardItem {
  id: string
  name: string
  cost: number
  createdBy: string
  redeemed: boolean
  sharedToGlobalPool: boolean
}

export interface Friend {
  id: string
  familyName: string
  location: string
  kidNames: string[]
  status: 'pending-sent' | 'pending-received' | 'accepted'
}

export interface LeaderboardEntry {
  familyName: string
  location: string
  totalKm: number
  totalHikes: number
  isYou?: boolean
}

export interface TrailComment {
  id: string
  trailName: string
  author: string
  text: string
  kidAppropriate: boolean
  createdAt: string
}

export interface TreasureBox {
  id: string
  trailName: string
  lat: number
  lng: number
  note: string
  hiddenBy: string
  pointsValue: number // capped at 5
  foundBy: string[] // kid/family names who found it
  createdAt: string
}

export interface ModerationItem {
  id: string
  kind: 'reward' | 'treasure'
  summary: string
  submittedBy: string
  status: 'pending' | 'approved' | 'rejected'
  createdAt: string
}
