import { useMemo, useState } from 'react'
import { useAuth } from '../auth/AuthContext'
import TrailMap from '../components/TrailMap'
import { addTrailComment, addTreasureBox, getTrailComments, getTreasureBoxes, markTreasureFound } from '../lib/repo'
import type { TrailComment, TreasureBox } from '../types'

export default function Geocache() {
  const { family } = useAuth()
  const familyName = family ? `${family.parentName}'s family` : 'You'

  const [boxes, setBoxes] = useState<TreasureBox[]>(() => getTreasureBoxes())
  const [comments, setComments] = useState<TrailComment[]>(() => getTrailComments())
  const [note, setNote] = useState('')
  const [points, setPoints] = useState(3)
  const [trailName, setTrailName] = useState('')
  const [commentDraft, setCommentDraft] = useState('')
  const [commentTrail, setCommentTrail] = useState('')

  const mapPoints = useMemo(() => boxes.map((b) => ({ id: b.id, lat: b.lat, lng: b.lng })), [boxes])

  const hideTreasure = () => {
    if (!trailName.trim() || !note.trim()) return
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setBoxes(
          addTreasureBox({
            trailName: trailName.trim(),
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
            note: note.trim(),
            hiddenBy: familyName,
            pointsValue: Math.min(5, points),
          }),
        )
        setNote('')
        setTrailName('')
      },
      () => alert('Enable GPS to hide a treasure at your current spot.'),
    )
  }

  return (
    <div className="flex flex-1 flex-col gap-4 p-5">
      <h1 className="text-xl font-semibold text-[var(--tq-forest)] dark:text-[#8fe0b6]">Trail treasure</h1>
      <TrailMap path={[]} treasureBoxes={mapPoints} />

      <div className="flex flex-col gap-2">
        {boxes.map((b) => (
          <div key={b.id} className="rounded-xl bg-white/60 p-3 text-sm dark:bg-white/5">
            <div className="flex items-center justify-between">
              <p className="font-medium">{b.trailName}</p>
              <span className="text-xs opacity-60">up to +{b.pointsValue} pts</span>
            </div>
            <p className="mt-1 opacity-80">"{b.note}" — hidden by {b.hiddenBy}</p>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-xs opacity-50">{b.foundBy.length} found this</span>
              <button
                disabled={b.foundBy.includes(familyName)}
                onClick={() => setBoxes(markTreasureFound(b.id, familyName))}
                className="rounded-lg bg-[var(--tq-forest)] px-3 py-1 text-xs font-semibold text-white disabled:opacity-30"
              >
                {b.foundBy.includes(familyName) ? 'Found ✓' : "I found this!"}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-2 rounded-xl bg-white/60 p-4 dark:bg-white/5">
        <h3 className="text-sm font-semibold opacity-80">Hide a treasure at your current spot</h3>
        <input
          className="rounded-lg border border-black/15 px-3 py-2 text-sm dark:bg-white/5"
          placeholder="Trail name"
          value={trailName}
          onChange={(e) => setTrailName(e.target.value)}
        />
        <input
          className="rounded-lg border border-black/15 px-3 py-2 text-sm dark:bg-white/5"
          placeholder="Kindness note, e.g. 'high five for making it this far!'"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
        <label className="text-xs opacity-70">Point value (capped at 5)</label>
        <input
          type="number"
          min={0}
          max={5}
          value={points}
          onChange={(e) => setPoints(Number(e.target.value))}
          className="rounded-lg border border-black/15 px-3 py-2 text-sm dark:bg-white/5"
        />
        <button
          onClick={hideTreasure}
          className="rounded-lg border border-[var(--tq-forest)] px-3 py-2 text-sm font-medium text-[var(--tq-forest)]"
        >
          📦 Hide treasure here (goes to moderation queue)
        </button>
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="text-sm font-semibold opacity-80">Trail notes</h3>
        {comments.map((c) => (
          <div key={c.id} className="rounded-xl bg-white/60 p-3 text-sm dark:bg-white/5">
            <p className="font-medium">{c.trailName}</p>
            <p className="opacity-80">{c.author}: {c.text}</p>
            {c.kidAppropriate && <span className="text-xs text-[var(--tq-forest)]">✓ flagged kid-appropriate</span>}
          </div>
        ))}
        <div className="flex flex-col gap-2 rounded-xl bg-white/60 p-3 dark:bg-white/5">
          <input
            className="rounded-lg border border-black/15 px-3 py-2 text-sm dark:bg-white/5"
            placeholder="Trail name"
            value={commentTrail}
            onChange={(e) => setCommentTrail(e.target.value)}
          />
          <input
            className="rounded-lg border border-black/15 px-3 py-2 text-sm dark:bg-white/5"
            placeholder="Leave a note for other families…"
            value={commentDraft}
            onChange={(e) => setCommentDraft(e.target.value)}
          />
          <button
            onClick={() => {
              if (!commentTrail.trim() || !commentDraft.trim()) return
              setComments(addTrailComment(commentTrail.trim(), familyName, commentDraft.trim(), true))
              setCommentDraft('')
              setCommentTrail('')
            }}
            className="rounded-lg bg-[var(--tq-forest)] px-3 py-2 text-sm font-medium text-white"
          >
            Post note
          </button>
        </div>
      </div>
    </div>
  )
}
