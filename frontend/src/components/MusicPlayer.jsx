import { Headphones, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { AUDIO_PRESETS, getPreset } from '../audio/presets.js'

function getStatusLabel(state, presetName) {
  if (state.status === 'loading') {
    return 'Starting local audio…'
  }
  if (state.status === 'playing') {
    return `Playing locally · ${presetName}`
  }
  if (state.status === 'paused') {
    return `Paused · ${presetName}`
  }
  if (state.status === 'error') {
    return state.error
  }
  return `Ready · ${presetName}`
}

export function MusicPlayer({ audio, onPresetChange, soundscape }) {
  const { state } = audio
  const preset = getPreset(state.presetId) || AUDIO_PRESETS[0]
  const isPlaying = state.status === 'playing'
  const isLoading = state.status === 'loading'
  const PlayIcon = isPlaying ? Pause : Play
  const MuteIcon = state.muted ? VolumeX : Volume2

  const togglePlayback = () => {
    if (isPlaying) {
      void audio.pause()
    } else {
      void audio.play()
    }
  }

  return (
    <section
      className={`music-player${isPlaying ? ' is-playing' : ''}`}
      aria-label="Music player"
      aria-busy={isLoading}
    >
      <div className="music-player__selection">
        <span className="music-player__art" aria-hidden="true">
          <Headphones size={19} />
        </span>
        <span className="music-player__track">
          <span className="music-player__title">
            {soundscape ? soundscape.title : preset.name}
          </span>
          <span
            className={`music-player__subtitle${state.status === 'error' ? ' is-error' : ''}`}
            role={state.status === 'error' ? 'alert' : 'status'}
            aria-live="polite"
            title={getStatusLabel(state, preset.name)}
          >
            {soundscape
              ? `${soundscape.category} · ${getStatusLabel(state, preset.name)}`
              : getStatusLabel(state, preset.name)}
          </span>
        </span>
      </div>

      <label className="music-player__preset">
        <span className="visually-hidden">Ambient sound preset</span>
        <select
          value={state.presetId}
          onChange={(event) => onPresetChange(event.target.value)}
          aria-label="Ambient sound preset"
        >
          {AUDIO_PRESETS.map((item) => (
            <option key={item.id} value={item.id}>{item.name}</option>
          ))}
        </select>
      </label>

      <div className="music-player__controls">
        <button
          className="music-player__play"
          type="button"
          onClick={togglePlayback}
          disabled={isLoading}
          aria-label={
            isPlaying
              ? 'Pause ambient soundscape'
              : state.status === 'error'
                ? 'Retry ambient audio'
                : 'Play ambient soundscape'
          }
          title={isPlaying ? 'Pause' : 'Play'}
        >
          <PlayIcon size={17} fill="currentColor" aria-hidden="true" />
        </button>
      </div>

      <div className="music-player__volume">
        <button
          className="music-player__mute"
          type="button"
          onClick={audio.toggleMute}
          aria-label={state.muted ? 'Unmute audio' : 'Mute audio'}
          title={state.muted ? 'Unmute' : 'Mute'}
        >
          <MuteIcon size={17} aria-hidden="true" />
        </button>
        <label className="visually-hidden" htmlFor="stellar-volume">Volume</label>
        <input
          id="stellar-volume"
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={state.volume}
          onChange={(event) => audio.setVolume(event.target.value)}
          aria-label="Volume"
        />
      </div>
    </section>
  )
}
