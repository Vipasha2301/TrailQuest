import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import WeatherWidget from '../components/WeatherWidget'
import AvatarView from '../components/AvatarView'
import PackingChecklist from '../components/PackingChecklist'
import { getLedger, totalKmForFamily } from '../lib/repo'
import { currentMonthKey, totalLockedPoints } from '../lib/points'

export default function Home() {
  const { family } = useAuth()
  const navigate = useNavigate()
  const [joined, setJoined] = useState<string[]>(() => family?.kids.map((k) => k.id) ?? [])
  const [gamified, setGamified] = useState(true)

  const points = useMemo(() => totalLockedPoints(getLedger()), [])
  const km = useMemo(() => totalKmForFamily(), [])
  const month = currentMonthKey()

  if (!family) return null

  const featuredKid = family.kids.find((k) => joined.includes(k.id)) ?? family.kids[0]

  const toggleJoined = (id: string) =>
    setJoined((j) => (j.includes(id) ? j.filter((x) => x !== id) : [...j, id]))

  return (
    <div className="flex flex-1 flex-col gap-5 p-5">
      <div className="flex items-center justify-between">
        <span className="text-sm opacity-60">Hi, {family.parentName} 👋</span>
        <WeatherWidget />
      </div>

      <div className="flex flex-col items-center gap-2 py-2">
        {featuredKid && (
          <button onClick={() => navigate('/avatar')} aria-label="View avatar progress">
            <AvatarView avatar={featuredKid.avatar} size={128} />
          </button>
        )}
        <h1 className="text-xl font-semibold text-[var(--tq-forest)] dark:text-[#8fe0b6]">
          Ready for today's adventure?
        </h1>
      </div>

      {family.kids.length > 1 && (
        <div className="flex flex-col gap-2 rounded-xl bg-white/60 p-3 dark:bg-white/5">
          <span className="text-xs font-semibold uppercase tracking-wide opacity-60">Who's hiking today?</span>
          <div className="flex flex-wrap gap-2">
            {family.kids.map((k) => (
              <button
                key={k.id}
                onClick={() => toggleJoined(k.id)}
                className={`rounded-full border px-3 py-1 text-sm ${
                  joined.includes(k.id)
                    ? 'border-[var(--tq-forest)] bg-[var(--tq-forest)] text-white'
                    : 'border-black/15 opacity-60'
                }`}
              >
                {k.name}
              </button>
            ))}
          </div>
        </div>
      )}

      <PackingChecklist />

      <label className="flex items-center justify-between rounded-xl bg-white/60 px-4 py-3 text-sm dark:bg-white/5">
        <span>Gamified mode (missions + mission points)</span>
        <input type="checkbox" checked={gamified} onChange={(e) => setGamified(e.target.checked)} className="h-5 w-5" />
      </label>

      <button
        disabled={joined.length === 0}
        onClick={() => navigate('/hike/active', { state: { kidIds: joined, gamified } })}
        className="rounded-2xl bg-[var(--tq-sun)] py-4 text-lg font-bold text-[#4a3200] shadow-md disabled:opacity-40"
      >
        🥾 Start Hike
      </button>

      <div className="mt-auto grid grid-cols-2 gap-3 text-center text-sm">
        <div className="rounded-xl bg-white/60 p-3 dark:bg-white/5">
          <div className="text-lg font-bold text-[var(--tq-forest)] dark:text-[#8fe0b6]">{km.toFixed(1)} km</div>
          <div className="opacity-60">total hiked</div>
        </div>
        <div className="rounded-xl bg-white/60 p-3 dark:bg-white/5">
          <div className="text-lg font-bold text-[var(--tq-forest)] dark:text-[#8fe0b6]">{points} pts</div>
          <div className="opacity-60">this month ({month})</div>
        </div>
      </div>
    </div>
  )
}
