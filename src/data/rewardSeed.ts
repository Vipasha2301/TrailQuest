import type { RewardItem } from '../types'

export const STARTER_REWARDS: Omit<RewardItem, 'id' | 'redeemed'>[] = [
  { name: 'Movie night, your pick', cost: 20, createdBy: 'TrailQuest starter pack', sharedToGlobalPool: false },
  { name: 'Choose dinner this week', cost: 15, createdBy: 'TrailQuest starter pack', sharedToGlobalPool: false },
  { name: 'Stay up 30 minutes late', cost: 10, createdBy: 'TrailQuest starter pack', sharedToGlobalPool: false },
  { name: 'New hiking socks', cost: 25, createdBy: 'TrailQuest starter pack', sharedToGlobalPool: false },
  { name: 'New hiking shoes', cost: 200, createdBy: 'TrailQuest starter pack', sharedToGlobalPool: false },
  { name: 'Ice cream stop after the hike', cost: 5, createdBy: 'TrailQuest starter pack', sharedToGlobalPool: false },
  { name: 'Pick next weekend\'s trail', cost: 15, createdBy: 'TrailQuest starter pack', sharedToGlobalPool: false },
  { name: 'A new book', cost: 30, createdBy: 'TrailQuest starter pack', sharedToGlobalPool: false },
  { name: 'Friend sleepover', cost: 40, createdBy: 'TrailQuest starter pack', sharedToGlobalPool: false },
  { name: 'New water bottle or gear item', cost: 35, createdBy: 'TrailQuest starter pack', sharedToGlobalPool: false },
  { name: 'Day trip to a new trail', cost: 100, createdBy: 'TrailQuest starter pack', sharedToGlobalPool: false },
  { name: 'Camping trip weekend', cost: 300, createdBy: 'TrailQuest starter pack', sharedToGlobalPool: false },
  { name: 'Big trip goal (e.g. 10,000 km = Australia!)', cost: 10000, createdBy: 'TrailQuest starter pack', sharedToGlobalPool: false },
]
