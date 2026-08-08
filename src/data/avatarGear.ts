export interface GearUnlock {
  id: string
  label: string
  emoji: string
  unlockAtKm: number
  choiceGroup?: string // milestones with the same group offer a choice between them
}

export const GEAR_PROGRESSION: GearUnlock[] = [
  { id: 'boots', label: 'Hiking boots', emoji: '🥾', unlockAtKm: 5 },
  { id: 'walking-stick', label: 'Walking stick', emoji: '🦯', unlockAtKm: 15, choiceGroup: 'tier1' },
  { id: 'badge-explorer', label: 'Explorer badge', emoji: '🎖️', unlockAtKm: 15, choiceGroup: 'tier1' },
  { id: 'rain-jacket', label: 'Rain jacket', emoji: '🧥', unlockAtKm: 30 },
  { id: 'binoculars', label: 'Binoculars', emoji: '🔭', unlockAtKm: 50, choiceGroup: 'tier2' },
  { id: 'badge-navigator', label: 'Navigator badge', emoji: '🧭', unlockAtKm: 50, choiceGroup: 'tier2' },
  { id: 'backpack-pro', label: 'Pro backpack', emoji: '🎒', unlockAtKm: 75 },
  { id: 'summit-flag', label: 'Summit flag', emoji: '🚩', unlockAtKm: 100 },
]
