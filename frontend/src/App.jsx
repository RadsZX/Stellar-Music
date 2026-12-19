import { useEffect, useState } from 'react'
import { AppShell } from './layout/AppShell.jsx'
import { ExplorePage } from './pages/ExplorePage.jsx'
import { HomePage } from './pages/HomePage.jsx'
import { useAudioEngine } from './hooks/useAudioEngine.js'
import { useHealthCheck } from './hooks/useHealthCheck.js'
import { soundscapes } from './data/soundscapes.js'
import './App.css'

function getActiveView() {
  return window.location.hash === '#explore' ? 'explore' : 'home'
}

function App() {
  const [activeView, setActiveView] = useState(getActiveView)
  const [selectedSoundscape, setSelectedSoundscape] = useState(null)
  const [exploreMood, setExploreMood] = useState('')
  const audio = useAudioEngine()
  const health = useHealthCheck()

  useEffect(() => {
    const handleHashChange = () => setActiveView(getActiveView())
    window.addEventListener('hashchange', handleHashChange)

    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const exploreByMood = (mood) => {
    setExploreMood(mood)
    window.location.hash = 'explore'
  }

  const selectSoundscape = (soundscape) => {
    setSelectedSoundscape(soundscape)
    audio.selectPreset(soundscape.presetId)
  }

  const selectPreset = (presetId) => {
    audio.selectPreset(presetId)
    setSelectedSoundscape(
      soundscapes.find((soundscape) => soundscape.presetId === presetId) || null,
    )
  }

  return (
    <AppShell
      activeView={activeView}
      health={health}
      onHealthRetry={health.retry}
      audio={audio}
      onPresetChange={selectPreset}
      selectedSoundscape={selectedSoundscape}
    >
      {activeView === 'explore' ? (
        <ExplorePage
          initialMood={exploreMood}
          selectedId={selectedSoundscape?.id}
          onSelect={selectSoundscape}
        />
      ) : (
        <HomePage
          soundscapes={soundscapes}
          selectedId={selectedSoundscape?.id}
          onExploreMood={exploreByMood}
          onExplore={() => { window.location.hash = 'explore' }}
          onSelect={selectSoundscape}
        />
      )}
    </AppShell>
  )
}

export default App
