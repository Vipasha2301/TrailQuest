import { useState } from 'react'
import type { Mission, MissionType } from '../types'

const TYPE_LABEL: Record<MissionType, { label: string; color: string }> = {
  'spot-it': { label: 'Spot It', color: 'bg-emerald-100 text-emerald-800' },
  'do-it': { label: 'Do It', color: 'bg-sky-100 text-sky-800' },
  'know-it': { label: 'Know It', color: 'bg-amber-100 text-amber-800' },
  conversation: { label: 'Talk It Out', color: 'bg-pink-100 text-pink-800' },
}

export default function MissionCard({
  mission,
  points,
  completed,
  onComplete,
}: {
  mission: Mission
  points: number
  completed: boolean
  onComplete: () => void
}) {
  const [popping, setPopping] = useState(false)
  const meta = TYPE_LABEL[mission.type]

  return (
    <div className={`relative flex items-center justify-between rounded-xl p-3 shadow-sm transition-opacity ${completed ? 'bg-white/40 opacity-60 dark:bg-white/5' : 'bg-white dark:bg-white/10'}`}>
      <div>
        <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${meta.color}`}>{meta.label}</span>
        <p className="mt-1 text-sm">{mission.prompt}</p>
      </div>
      {completed ? (
        <span className="text-xl">✅</span>
      ) : (
        <button
          className="shrink-0 rounded-lg bg-[var(--tq-forest)] px-3 py-1.5 text-xs font-semibold text-white"
          onClick={() => {
            setPopping(true)
            setTimeout(() => setPopping(false), 600)
            onComplete()
          }}
        >
          +{points}
        </button>
      )}
      {popping && <span className="pointer-events-none absolute right-2 top-0 animate-ping text-2xl">🎈</span>}
    </div>
  )
}
