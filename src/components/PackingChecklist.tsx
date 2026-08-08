import { useState } from 'react'

interface ChecklistItemDef {
  id: string
  label: string
  icon: string
  weatherHint?: string
}

const ITEMS: ChecklistItemDef[] = [
  { id: 'water', label: 'Water bottle', icon: '💧' },
  { id: 'sunscreen', label: 'Sunscreen', icon: '🧴' },
  { id: 'snacks', label: 'Snacks', icon: '🍎' },
  { id: 'mosquito', label: 'Mosquito cream', icon: '🦟', weatherHint: "Don't forget mosquito cream!" },
]

export default function PackingChecklist() {
  const [done, setDone] = useState<Record<string, boolean>>({})

  return (
    <div className="flex flex-col gap-2 rounded-xl bg-white/60 p-4 dark:bg-white/5">
      <h3 className="text-sm font-semibold opacity-80">Pack for today</h3>
      <div className="grid grid-cols-4 gap-2">
        {ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => setDone((d) => ({ ...d, [item.id]: !d[item.id] }))}
            className={`flex flex-col items-center gap-1 rounded-lg py-2 text-xs transition-all ${
              done[item.id] ? 'scale-90 opacity-30' : 'bg-white shadow-sm dark:bg-white/10'
            }`}
          >
            <span className="text-xl">{done[item.id] ? '✨' : item.icon}</span>
            {item.label}
          </button>
        ))}
      </div>
    </div>
  )
}
