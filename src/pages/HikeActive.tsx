import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import TrailMap from '../components/TrailMap'
import MissionCard from '../components/MissionCard'
import { drawMissionsForHike, MISSION_POINT_VALUE } from '../data/missionPool'
import { totalPathDistanceKm, type GeoPoint } from '../lib/geo'
import { recordHikeCompletion } from '../lib/repo'
import { missionPointsToReal, realPointsForHike } from '../lib/points'
import { newId } from '../lib/storage'
import type { HikeRecord, MissionResult } from '../types'

interface NavState {
  kidIds?: string[]
  gamified?: boolean
}

export default function HikeActive() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const { kidIds = [], gamified = true } = (state as NavState) ?? {}

  const [path, setPath] = useState<GeoPoint[]>([])
  const [gpsError, setGpsError] = useState<string | null>(null)
  const missionsRef = useRef(gamified ? drawMissionsForHike(3) : [])
  const [completed, setCompleted] = useState<Record<string, MissionResult>>({})
  const startedAt = useRef(new Date().toISOString())
  const watchIdRef = useRef<number | null>(null)

  useEffect(() => {
    if (!('geolocation' in navigator)) {
      setGpsError('GPS not available on this device/browser.')
      return
    }
    watchIdRef.current = navigator.geolocation.watchPosition(
      (pos) => {
        const point: GeoPoint = { lat: pos.coords.latitude, lng: pos.coords.longitude, t: Date.now() }
        setPath((p) => [...p, point])
      },
      () => setGpsError('Location permission denied — enable GPS to track this hike.'),
      { enableHighAccuracy: true, maximumAge: 2000 },
    )
    return () => {
      if (watchIdRef.current !== null) navigator.geolocation.clearWatch(watchIdRef.current)
    }
  }, [])

  const distanceKm = useMemo(() => totalPathDistanceKm(path), [path])
  const missionPoints = useMemo(
    () => Object.values(completed).reduce((sum, m) => sum + m.missionPoints, 0),
    [completed],
  )

  const completeMission = (id: string) => {
    const mission = missionsRef.current.find((m) => m.id === id)
    if (!mission || completed[id]) return
    setCompleted((c) => ({
      ...c,
      [id]: { ...mission, completedAt: new Date().toISOString(), missionPoints: MISSION_POINT_VALUE[mission.type] },
    }))
  }

  const finishHike = () => {
    const hike: HikeRecord = {
      id: newId(),
      kidIds,
      startedAt: startedAt.current,
      endedAt: new Date().toISOString(),
      distanceKm,
      path,
      missions: Object.values(completed),
      gamifiedMode: gamified,
      realPointsEarned: realPointsForHike(distanceKm) + missionPointsToReal(missionPoints),
      missionPointsEarned: missionPoints,
    }
    const { bonusJustEarned } = recordHikeCompletion(hike)
    navigate('/hike/summary', { state: { hike, bonusJustEarned } })
  }

  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      <TrailMap path={path} />

      {gpsError && <p className="rounded-lg bg-red-100 p-2 text-xs text-red-800">{gpsError}</p>}

      <div className="grid grid-cols-3 gap-2 text-center text-sm">
        <div className="rounded-xl bg-white/60 p-2 dark:bg-white/5">
          <div className="text-lg font-bold text-[var(--tq-forest)] dark:text-[#8fe0b6]">{distanceKm.toFixed(2)}</div>
          <div className="opacity-60">km</div>
        </div>
        <div className="rounded-xl bg-white/60 p-2 dark:bg-white/5">
          <div className="text-lg font-bold text-[var(--tq-forest)] dark:text-[#8fe0b6]">{path.length}</div>
          <div className="opacity-60">GPS points</div>
        </div>
        <div className="rounded-xl bg-white/60 p-2 dark:bg-white/5">
          <div className="text-lg font-bold text-[var(--tq-forest)] dark:text-[#8fe0b6]">{missionPoints}</div>
          <div className="opacity-60">mission pts</div>
        </div>
      </div>

      {gamified && (
        <div className="flex flex-col gap-2">
          <h3 className="text-sm font-semibold opacity-80">Today's missions</h3>
          {missionsRef.current.map((m) => (
            <MissionCard
              key={m.id}
              mission={m}
              points={MISSION_POINT_VALUE[m.type]}
              completed={!!completed[m.id]}
              onComplete={() => completeMission(m.id)}
            />
          ))}
        </div>
      )}

      <button
        onClick={finishHike}
        className="mt-auto rounded-2xl bg-[var(--tq-berry)] py-4 text-lg font-bold text-white shadow-md"
      >
        Finish Hike
      </button>
    </div>
  )
}
