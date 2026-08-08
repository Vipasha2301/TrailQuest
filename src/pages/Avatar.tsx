import { useEffect, useMemo } from 'react'
import { useAuth } from '../auth/AuthContext'
import AvatarView from '../components/AvatarView'
import { GEAR_PROGRESSION } from '../data/avatarGear'
import { totalKmForKid, updateKidAvatar } from '../lib/repo'
import type { Kid } from '../types'

function eligibleGear(km: number) {
  return GEAR_PROGRESSION.filter((g) => g.unlockAtKm <= km)
}

function KidProgress({ kid, onChange }: { kid: Kid; onChange: () => void }) {
  const km = useMemo(() => totalKmForKid(kid.id), [kid])
  const eligible = eligibleGear(km)

  // Auto-unlock ungrouped gear the kid has already earned but doesn't have yet.
  useEffect(() => {
    const missingAuto = eligible.filter((g) => !g.choiceGroup && !kid.avatar.gear.includes(g.id))
    if (missingAuto.length > 0) {
      updateKidAvatar(kid.id, (avatar) => ({ ...avatar, gear: [...avatar.gear, ...missingAuto.map((g) => g.id)] }))
      onChange()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [km])

  const choiceGroups = Array.from(new Set(eligible.filter((g) => g.choiceGroup).map((g) => g.choiceGroup)))
  const nextMilestone = GEAR_PROGRESSION.find((g) => g.unlockAtKm > km)

  return (
    <div className="flex flex-col gap-3 rounded-xl bg-white/60 p-4 dark:bg-white/5">
      <div className="flex items-center gap-4">
        <AvatarView avatar={kid.avatar} size={80} />
        <div>
          <p className="font-semibold">{kid.name}</p>
          <p className="text-sm opacity-60">{km.toFixed(1)} km hiked</p>
          {nextMilestone && (
            <p className="text-xs opacity-50">
              {(nextMilestone.unlockAtKm - km).toFixed(1)} km to {nextMilestone.emoji} {nextMilestone.label}
            </p>
          )}
        </div>
      </div>

      {kid.avatar.gear.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {kid.avatar.gear.map((gid) => {
            const g = GEAR_PROGRESSION.find((x) => x.id === gid)
            if (!g) return null
            return (
              <span key={gid} className="rounded-full bg-white px-2 py-1 text-xs shadow-sm dark:bg-white/10">
                {g.emoji} {g.label}
              </span>
            )
          })}
        </div>
      )}

      {choiceGroups.map((group) => {
        const options = GEAR_PROGRESSION.filter((g) => g.choiceGroup === group)
        const alreadyChosen = options.some((o) => kid.avatar.gear.includes(o.id))
        if (alreadyChosen) return null
        return (
          <div key={group} className="rounded-lg border border-dashed border-[var(--tq-forest)] p-3">
            <p className="mb-2 text-xs font-semibold opacity-80">Milestone reached — pick one:</p>
            <div className="flex gap-2">
              {options.map((o) => (
                <button
                  key={o.id}
                  onClick={() => {
                    updateKidAvatar(kid.id, (avatar) => ({ ...avatar, gear: [...avatar.gear, o.id] }))
                    onChange()
                  }}
                  className="flex-1 rounded-lg bg-[var(--tq-forest)] px-2 py-2 text-xs font-semibold text-white"
                >
                  {o.emoji} {o.label}
                </button>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default function Avatar() {
  const { family, refresh } = useAuth()
  if (!family) return null

  return (
    <div className="flex flex-1 flex-col gap-4 p-5">
      <h1 className="text-xl font-semibold text-[var(--tq-forest)] dark:text-[#8fe0b6]">Avatars</h1>
      {family.kids.map((kid) => (
        <KidProgress key={kid.id} kid={kid} onChange={refresh} />
      ))}
    </div>
  )
}
