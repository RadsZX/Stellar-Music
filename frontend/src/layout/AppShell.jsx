import { Orbit } from 'lucide-react'
import { HealthStatus } from '../components/HealthStatus.jsx'
import { MusicPlayer } from '../components/MusicPlayer.jsx'
import { Navigation } from '../components/Navigation.jsx'

export function AppShell({
  activeView,
  audio,
  children,
  health,
  onHealthRetry,
  onPresetChange,
  selectedSoundscape,
}) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#home" aria-label="Stellar home">
          <span className="brand__mark" aria-hidden="true">
            <Orbit size={22} strokeWidth={1.6} />
          </span>
          <span>stellar</span>
        </a>

        <p className="sidebar__label">YOUR LISTENING SPACE</p>
        <Navigation activeView={activeView} />

        <div className="sidebar__bottom">
          <div className="sidebar__note">
            <span className="sidebar__note-mark" aria-hidden="true">✳</span>
            <p>A little more room to breathe.</p>
          </div>
          <HealthStatus health={health} onRetry={onHealthRetry} />
          <span className="sidebar__copyright">STELLAR <span aria-hidden="true">·</span> 2026</span>
        </div>
      </aside>

      <div className="workspace">
        <header className="topbar">
          <p>{activeView === 'home' ? 'YOUR LISTENING SPACE' : 'FIND YOUR NEXT MOMENT'}</p>
          <span><span className="topbar__dot" /> SAMPLE LIBRARY</span>
        </header>
        <main className="main-content">{children}</main>
      </div>

      <MusicPlayer
        audio={audio}
        onPresetChange={onPresetChange}
        soundscape={selectedSoundscape}
      />
    </div>
  )
}
