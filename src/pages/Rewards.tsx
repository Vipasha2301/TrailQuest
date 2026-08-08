import { useMemo, useState } from 'react'
import { useAuth } from '../auth/AuthContext'
import { addReward, getLedger, getRewards, redeemReward } from '../lib/repo'
import { totalLockedPoints } from '../lib/points'
import type { RewardItem } from '../types'

export default function Rewards() {
  const { family } = useAuth()
  const [rewards, setRewards] = useState<RewardItem[]>(() => getRewards())
  const [name, setName] = useState('')
  const [cost, setCost] = useState(20)
  const [share, setShare] = useState(false)

  const availablePoints = useMemo(() => {
    const earned = totalLockedPoints(getLedger())
    const spent = rewards.filter((r) => r.redeemed).reduce((sum, r) => sum + r.cost, 0)
    return earned - spent
  }, [rewards])

  return (
    <div className="flex flex-1 flex-col gap-4 p-5">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-[var(--tq-forest)] dark:text-[#8fe0b6]">Reward catalog</h1>
        <span className="rounded-full bg-[var(--tq-sun)] px-3 py-1 text-sm font-bold text-[#4a3200]">
          {availablePoints} pts
        </span>
      </div>

      <div className="flex flex-col gap-2">
        {rewards.map((r) => (
          <div key={r.id} className="flex items-center justify-between rounded-xl bg-white/60 p-3 dark:bg-white/5">
            <div>
              <p className="text-sm font-medium">{r.name}</p>
              <p className="text-xs opacity-60">{r.cost} pts · added by {r.createdBy}</p>
            </div>
            {r.redeemed ? (
              <span className="text-xs font-semibold text-[var(--tq-forest)]">Redeemed ✓</span>
            ) : (
              <button
                disabled={availablePoints < r.cost}
                onClick={() => setRewards(redeemReward(r.id))}
                className="rounded-lg bg-[var(--tq-forest)] px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-30"
              >
                Redeem
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="mt-2 flex flex-col gap-2 rounded-xl bg-white/60 p-4 dark:bg-white/5">
        <h3 className="text-sm font-semibold opacity-80">Add a family reward</h3>
        <input
          className="rounded-lg border border-black/15 px-3 py-2 text-sm dark:bg-white/5"
          placeholder="Reward name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          min={1}
          className="rounded-lg border border-black/15 px-3 py-2 text-sm dark:bg-white/5"
          placeholder="Point cost"
          value={cost}
          onChange={(e) => setCost(Number(e.target.value))}
        />
        <label className="flex items-center gap-2 text-xs opacity-80">
          <input type="checkbox" checked={share} onChange={(e) => setShare(e.target.checked)} />
          Share this with other families (goes to a moderation queue first)
        </label>
        <button
          disabled={!name.trim() || cost < 1}
          onClick={() => {
            setRewards(addReward(name.trim(), cost, family?.parentName ?? 'Parent', share))
            setName('')
            setCost(20)
            setShare(false)
          }}
          className="rounded-lg border border-[var(--tq-forest)] px-3 py-2 text-sm font-medium text-[var(--tq-forest)] disabled:opacity-30"
        >
          + Add reward
        </button>
      </div>
    </div>
  )
}
