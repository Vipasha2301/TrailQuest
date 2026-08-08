import type { Mission, MissionType } from '../types'

export const MISSION_POOL: Mission[] = [
  // Spot It — nature scavenger hunt
  { id: 'spot-pinecone', type: 'spot-it', prompt: 'Find a pinecone' },
  { id: 'spot-tracks', type: 'spot-it', prompt: 'Spot animal tracks in the dirt' },
  { id: 'spot-bird', type: 'spot-it', prompt: 'Spot and name a bird' },
  { id: 'spot-mushroom', type: 'spot-it', prompt: 'Find a mushroom or fungus' },
  { id: 'spot-water', type: 'spot-it', prompt: 'Find a stream, pond, or puddle' },
  { id: 'spot-bug', type: 'spot-it', prompt: 'Find a bug you have never seen before' },
  { id: 'spot-leaf', type: 'spot-it', prompt: 'Collect a leaf shaped like a star' },
  // Do It — physical/sensory mini-challenges
  { id: 'do-jumpingjacks', type: 'do-it', prompt: 'Do 10 jumping jacks at the next viewpoint' },
  { id: 'do-silence', type: 'do-it', prompt: 'Stand still and listen in silence for 30 seconds' },
  { id: 'do-balance', type: 'do-it', prompt: 'Balance on a log or rock for 10 seconds' },
  { id: 'do-photo', type: 'do-it', prompt: 'Take a photo looking straight up through the trees' },
  { id: 'do-uphill', type: 'do-it', prompt: 'Race a family member up the next small hill' },
  { id: 'do-sketch', type: 'do-it', prompt: 'Quickly sketch the coolest thing you can see' },
  // Know It — nature trivia
  { id: 'know-treerings', type: 'know-it', prompt: 'Trivia: What do tree rings tell us?' },
  { id: 'know-moss', type: 'know-it', prompt: 'Trivia: Which side of a tree does moss usually grow on, and why?' },
  { id: 'know-echo', type: 'know-it', prompt: 'Trivia: Why do you hear an echo in a valley?' },
  { id: 'know-migration', type: 'know-it', prompt: 'Trivia: Name one animal that migrates and where it goes.' },
  { id: 'know-altitude', type: 'know-it', prompt: 'Trivia: Why does it get colder as you go up in elevation?' },
  // Conversation Starters
  { id: 'conv-memory', type: 'conversation', prompt: 'Tell the group your funniest memory' },
  { id: 'conv-scary', type: 'conversation', prompt: "What's the scariest moment of your life?" },
  { id: 'conv-superpower', type: 'conversation', prompt: 'If you had one superpower, what would it be and why?' },
  { id: 'conv-friend', type: 'conversation', prompt: 'What makes someone a good friend?' },
  { id: 'conv-future', type: 'conversation', prompt: 'What do you want to be doing in 10 years?' },
]

export const MISSION_POINT_VALUE: Record<MissionType, number> = {
  'spot-it': 10,
  'do-it': 10,
  'know-it': 15,
  conversation: 10,
}

export function drawMissionsForHike(count = 3): Mission[] {
  const shuffled = [...MISSION_POOL].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, count)
}
