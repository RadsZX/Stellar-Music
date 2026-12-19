import { useEffect, useState } from 'react'
import {
  disposeAudioEngine,
  getAudioEngineState,
  pauseAudio,
  selectAudioPreset,
  setAudioVolume,
  startAudio,
  subscribeToAudioEngine,
  toggleAudioMute,
} from '../audio/audioEngine.js'

export function useAudioEngine() {
  const [state, setState] = useState(getAudioEngineState)

  useEffect(() => {
    const unsubscribe = subscribeToAudioEngine(setState)
    const pauseWhenHidden = () => {
      if (document.visibilityState === 'hidden') {
        void pauseAudio()
      }
    }

    document.addEventListener('visibilitychange', pauseWhenHidden)
    return () => {
      unsubscribe()
      document.removeEventListener('visibilitychange', pauseWhenHidden)
      void disposeAudioEngine().catch((error) => {
        console.error('Could not close the Stellar audio context.', error)
      })
    }
  }, [])

  return {
    state,
    play: startAudio,
    pause: pauseAudio,
    selectPreset: selectAudioPreset,
    setVolume: setAudioVolume,
    toggleMute: toggleAudioMute,
  }
}
