import { NavLink } from 'react-router-dom'

const ITEMS = [
  { to: '/', label: 'Home', icon: '🏠' },
  { to: '/rewards', label: 'Rewards', icon: '🎁' },
  { to: '/social', label: 'Social', icon: '👋' },
  { to: '/geocache', label: 'Treasure', icon: '📦' },
  { to: '/settings', label: 'Settings', icon: '⚙️' },
]

export default function BottomNav() {
  return (
    <nav className="sticky bottom-0 z-20 grid grid-cols-5 border-t border-black/10 bg-white/90 backdrop-blur dark:bg-[#14201a]/90 dark:border-white/10">
      {ITEMS.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === '/'}
          className={({ isActive }) =>
            `flex flex-col items-center gap-0.5 py-2 text-xs ${
              isActive ? 'text-[var(--tq-forest)] dark:text-[#7fd6ab] font-semibold' : 'text-black/50 dark:text-white/50'
            }`
          }
        >
          <span className="text-lg leading-none">{item.icon}</span>
          {item.label}
        </NavLink>
      ))}
    </nav>
  )
}
