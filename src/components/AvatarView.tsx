import type { AvatarConfig } from '../types'

const OUTFIT_EMOJI: Record<AvatarConfig['outfit'], string> = {
  starter: '🧑',
  'rain-jacket': '🧥',
  'sun-explorer': '🕶️',
  summit: '🏔️',
}

export default function AvatarView({ avatar, size = 96 }: { avatar: AvatarConfig; size?: number }) {
  return (
    <div className="flex flex-col items-center">
      <div
        className="flex items-center justify-center rounded-full bg-[var(--tq-cream)] shadow-inner dark:bg-white/10"
        style={{ width: size, height: size, fontSize: size * 0.5 }}
      >
        {OUTFIT_EMOJI[avatar.outfit]}
      </div>
      {avatar.gear.length > 0 && (
        <div className="mt-1 flex gap-1 text-lg">
          {avatar.gear.map((g) => (
            <span key={g}>🎒</span>
          ))}
        </div>
      )}
    </div>
  )
}
