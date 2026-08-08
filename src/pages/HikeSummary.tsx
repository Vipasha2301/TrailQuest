import { useLocation, useNavigate } from 'react-router-dom'
import type { HikeRecord } from '../types'
import { HIKE_COMPLETION_BONUS } from '../lib/points'

interface NavState {
  hike: HikeRecord
  bonusJustEarned: number
}

export default function HikeSummary() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const { hike, bonusJustEarned } = (state as NavState) ?? {}

  if (!hike) {
    navigate('/', { replace: true })
    return null
  }

  const perfectHike = hike.gamifiedMode && hike.missions.length > 0

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
      <div className="text-5xl">🎉</div>
      <h1 className="text-2xl font-bold text-[var(--tq-forest)] dark:text-[#8fe0b6]">Hike complete!</h1>

      <div className="grid w-full grid-cols-2 gap-3 text-sm">
        <div className="rounded-xl bg-white/60 p-3 dark:bg-white/5">
          <div className="text-xl font-bold">{hike.distanceKm.toFixed(2)} km</div>
          <div className="opacity-60">distance</div>
        </div>
        <div className="rounded-xl bg-white/60 p-3 dark:bg-white/5">
          <div className="text-xl font-bold">+{hike.realPointsEarned}</div>
          <div className="opacity-60">real points</div>
        </div>
        <div className="rounded-xl bg-white/60 p-3 dark:bg-white/5">
          <div className="text-xl font-bold">{hike.missions.length}</div>
          <div className="opacity-60">missions done</div>
        </div>
        <div className="rounded-xl bg-white/60 p-3 dark:bg-white/5">
          <div className="text-xl font-bold">+{HIKE_COMPLETION_BONUS}</div>
          <div className="opacity-60">hike bonus</div>
        </div>
      </div>

      {perfectHike && (
        <div className="rounded-xl bg-[var(--tq-sun)]/30 p-3 text-sm">✨ Nice work finishing every mission today!</div>
      )}

      {bonusJustEarned > 0 && (
        <div className="w-full rounded-xl bg-[var(--tq-sun)] p-4 font-semibold text-[#4a3200]">
          🏆 Consistency bonus unlocked: +{bonusJustEarned} points this month!
        </div>
      )}

      <button
        onClick={() => navigate('/')}
        className="mt-4 w-full rounded-2xl bg-[var(--tq-forest)] py-3 font-semibold text-white"
      >
        Back to home
      </button>
    </div>
  )
}
