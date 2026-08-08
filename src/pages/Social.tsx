import { useMemo, useState } from 'react'
import { useAuth } from '../auth/AuthContext'
import { getFriends, respondToFriend, totalKmForFamily, getHikes } from '../lib/repo'
import { MOCK_LEADERBOARD } from '../data/mockSocial'
import type { Friend } from '../types'

export default function Social() {
  const { family } = useAuth()
  const [friends, setFriends] = useState<Friend[]>(() => getFriends())
  const [tab, setTab] = useState<'friends' | 'leaderboard'>('friends')

  const leaderboard = useMemo(() => {
    const you = {
      familyName: family ? `${family.parentName}'s family (you)` : 'You',
      location: 'Your family',
      totalKm: totalKmForFamily(),
      totalHikes: getHikes().length,
      isYou: true,
    }
    return [...MOCK_LEADERBOARD, you].sort((a, b) => b.totalKm - a.totalKm)
  }, [family])

  const accepted = friends.filter((f) => f.status === 'accepted')
  const pending = friends.filter((f) => f.status === 'pending-received')

  return (
    <div className="flex flex-1 flex-col gap-4 p-5">
      <h1 className="text-xl font-semibold text-[var(--tq-forest)] dark:text-[#8fe0b6]">Social</h1>

      <div className="flex gap-2">
        <button
          onClick={() => setTab('friends')}
          className={`flex-1 rounded-lg py-2 text-sm font-medium ${tab === 'friends' ? 'bg-[var(--tq-forest)] text-white' : 'bg-white/60 dark:bg-white/5'}`}
        >
          Friends
        </button>
        <button
          onClick={() => setTab('leaderboard')}
          className={`flex-1 rounded-lg py-2 text-sm font-medium ${tab === 'leaderboard' ? 'bg-[var(--tq-forest)] text-white' : 'bg-white/60 dark:bg-white/5'}`}
        >
          Leaderboard
        </button>
      </div>

      {tab === 'friends' && (
        <div className="flex flex-col gap-3">
          {pending.length > 0 && (
            <div className="flex flex-col gap-2">
              <h3 className="text-xs font-semibold uppercase opacity-60">Friend requests</h3>
              {pending.map((f) => (
                <div key={f.id} className="flex items-center justify-between rounded-xl bg-white/60 p-3 dark:bg-white/5">
                  <div>
                    <p className="text-sm font-medium">{f.familyName}</p>
                    <p className="text-xs opacity-60">{f.location}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setFriends(respondToFriend(f.id, true))}
                      className="rounded-lg bg-[var(--tq-forest)] px-2 py-1 text-xs font-semibold text-white"
                    >
                      Accept
                    </button>
                    <button
                      onClick={() => setFriends(respondToFriend(f.id, false))}
                      className="rounded-lg border border-black/15 px-2 py-1 text-xs"
                    >
                      Decline
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <h3 className="text-xs font-semibold uppercase opacity-60">Your friends</h3>
          {accepted.map((f) => (
            <div key={f.id} className="flex flex-col gap-2 rounded-xl bg-white/60 p-3 dark:bg-white/5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">{f.familyName}</p>
                  <p className="text-xs opacity-60">{f.location} · {f.kidNames.join(', ')}</p>
                </div>
                <button className="rounded-lg bg-[var(--tq-sun)] px-2 py-1 text-xs font-semibold text-[#4a3200]">
                  👋 Send cheer
                </button>
              </div>
              <p className="rounded-lg bg-black/5 px-2 py-1 text-xs italic opacity-70 dark:bg-white/10">
                (Chat coming with the shared backend — say hi when {f.familyName.split(' ')[1] ?? 'they'} start a hike.)
              </p>
            </div>
          ))}
        </div>
      )}

      {tab === 'leaderboard' && (
        <div className="flex flex-col gap-2">
          <p className="text-xs opacity-60">Global · total km &amp; hikes, no difficulty weighting (spec §9)</p>
          {leaderboard.map((entry, i) => (
            <div
              key={entry.familyName}
              className={`flex items-center justify-between rounded-xl p-3 text-sm ${entry.isYou ? 'bg-[var(--tq-sun)]/40 font-semibold' : 'bg-white/60 dark:bg-white/5'}`}
            >
              <span>#{i + 1} {entry.familyName}</span>
              <span>{entry.totalKm.toFixed(1)} km · {entry.totalHikes} hikes</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
