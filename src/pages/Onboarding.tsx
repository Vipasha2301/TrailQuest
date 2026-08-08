import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

export default function Onboarding() {
  const { family, createFamily, addKid } = useAuth()
  const navigate = useNavigate()
  const [parentName, setParentName] = useState('')
  const [kidName, setKidName] = useState('')
  const [kidAge, setKidAge] = useState(11)

  if (!family) {
    return (
      <div className="flex flex-1 flex-col justify-center gap-4 p-6">
        <h1 className="text-2xl font-semibold text-[var(--tq-forest)]">Welcome to TrailQuest</h1>
        <p className="text-sm opacity-70">
          This is a mock/local sign-in for now — no real account needed while you're testing.
          A parent profile keeps the family's hikes, points, and rewards together on this device.
        </p>
        <label className="text-sm font-medium">Parent name</label>
        <input
          className="rounded-lg border border-black/15 px-3 py-2 dark:bg-white/5"
          value={parentName}
          onChange={(e) => setParentName(e.target.value)}
          placeholder="e.g. Vipasha"
        />
        <button
          className="rounded-lg bg-[var(--tq-forest)] px-4 py-2 font-medium text-white disabled:opacity-40"
          disabled={!parentName.trim()}
          onClick={() => createFamily(parentName.trim())}
        >
          Continue
        </button>
      </div>
    )
  }

  return (
    <div className="flex flex-1 flex-col justify-center gap-4 p-6">
      <h1 className="text-2xl font-semibold text-[var(--tq-forest)]">Add your kid explorers</h1>
      <p className="text-sm opacity-70">Each kid gets their own avatar, points, and progress. Add at least one to continue.</p>

      {family.kids.length > 0 && (
        <ul className="flex flex-col gap-1 text-sm">
          {family.kids.map((k) => (
            <li key={k.id} className="rounded-lg bg-white/60 px-3 py-2 dark:bg-white/5">
              {k.name}, age {k.age}
            </li>
          ))}
        </ul>
      )}

      <div className="flex gap-2">
        <input
          className="flex-1 rounded-lg border border-black/15 px-3 py-2 dark:bg-white/5"
          value={kidName}
          onChange={(e) => setKidName(e.target.value)}
          placeholder="Kid's name"
        />
        <input
          type="number"
          min={10}
          max={13}
          className="w-20 rounded-lg border border-black/15 px-3 py-2 dark:bg-white/5"
          value={kidAge}
          onChange={(e) => setKidAge(Number(e.target.value))}
        />
      </div>
      <button
        className="rounded-lg border border-[var(--tq-forest)] px-4 py-2 font-medium text-[var(--tq-forest)] disabled:opacity-40"
        disabled={!kidName.trim()}
        onClick={() => {
          addKid(kidName.trim(), kidAge)
          setKidName('')
          setKidAge(11)
        }}
      >
        + Add kid
      </button>

      {family.kids.length > 0 && (
        <button
          className="mt-4 rounded-lg bg-[var(--tq-forest)] px-4 py-2 font-medium text-white"
          onClick={() => navigate('/')}
        >
          Done — go to home screen
        </button>
      )}
    </div>
  )
}
