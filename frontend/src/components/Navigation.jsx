import { Compass, House } from 'lucide-react'

const links = [
  { id: 'home', label: 'Home', icon: House },
  { id: 'explore', label: 'Explore', icon: Compass },
]

export function Navigation({ activeView }) {
  return (
    <nav className="navigation" aria-label="Main navigation">
      {links.map(({ id, label, icon: Icon }) => (
        <a
          key={id}
          className={`navigation__link${activeView === id ? ' is-active' : ''}`}
          href={`#${id}`}
          aria-current={activeView === id ? 'page' : undefined}
        >
          <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
          <span>{label}</span>
        </a>
      ))}
    </nav>
  )
}
