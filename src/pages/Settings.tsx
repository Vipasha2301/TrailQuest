import { useState } from 'react'
import { useAuth } from '../auth/AuthContext'
import { getModerationItems, resolveModerationItem } from '../lib/repo'
import type { ModerationItem } from '../types'

export default function Settings() {
  const { family } = useAuth()
  const [items, setItems] = useState<ModerationItem[]>(() => getModerationItems())
  const [streakNotif, setStreakNotif] = useState(false)
  const [friendNotif, setFriendNotif] = useState(false)

  const pending = items.filter((i) => i.status === 'pending')

  return (
    <div className="flex flex-1 flex-col gap-5 p-5">
      <h1 className="text-xl font-semibold text-[var(--tq-forest)] dark:text-[#8fe0b6]">Settings</h1>

      <div className="rounded-xl bg-white/60 p-4 text-sm dark:bg-white/5">
        <p className="font-medium">{family?.parentName}</p>
        <p className="opacity-60">{family?.kids.length ?? 0} kid profile(s)</p>
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="text-sm font-semibold opacity-80">Notifications (off by default)</h3>
        <label className="flex items-center justify-between rounded-xl bg-white/60 px-4 py-3 text-sm dark:bg-white/5">
          <span>Streak-expiry reminders</span>
          <input type="checkbox" checked={streakNotif} onChange={(e) => setStreakNotif(e.target.checked)} className="h-5 w-5" />
        </label>
        <label className="flex items-center justify-between rounded-xl bg-white/60 px-4 py-3 text-sm dark:bg-white/5">
          <span>Notify me when a friend starts a hike</span>
          <input type="checkbox" checked={friendNotif} onChange={(e) => setFriendNotif(e.target.checked)} className="h-5 w-5" />
        </label>
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="text-sm font-semibold opacity-80">
          Parent moderation queue {pending.length > 0 && <span className="text-[var(--tq-berry)]">({pending.length})</span>}
        </h3>
        <p className="text-xs opacity-60">
          Shared rewards and hidden treasures wait here before appearing to other families (spec §6, §10, §11).
        </p>
        {pending.length === 0 && <p className="text-xs opacity-50 italic">Nothing waiting for review.</p>}
        {pending.map((item) => (
          <div key={item.id} className="flex flex-col gap-2 rounded-xl bg-white/60 p-3 text-sm dark:bg-white/5">
            <p>
              <span className="mr-2 rounded-full bg-black/10 px-2 py-0.5 text-[10px] uppercase dark:bg-white/10">{item.kind}</span>
              {item.summary}
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setItems(resolveModerationItem(item.id, true))}
                className="flex-1 rounded-lg bg-[var(--tq-forest)] py-1.5 text-xs font-semibold text-white"
              >
                Approve
              </button>
              <button
                onClick={() => setItems(resolveModerationItem(item.id, false))}
                className="flex-1 rounded-lg border border-black/15 py-1.5 text-xs"
              >
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-auto text-center text-xs opacity-40">
        TrailQuest — Phase 1 prototype. Data stored locally on this device only.
      </p>
    </div>
  )
}
