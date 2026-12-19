export const AUDIO_PRESETS = [
  {
    id: 'deep-space',
    name: 'Deep Space',
    description: 'Slow, spacious low drones',
    layers: [
      { frequency: 46.25, type: 'sine', gain: 0.32, filter: 180, modulation: 0.025, depth: 2 },
      { frequency: 69.3, type: 'triangle', gain: 0.1, filter: 260, modulation: 0.018, depth: 3 },
    ],
  },
  {
    id: 'nebula',
    name: 'Nebula',
    description: 'Soft layered tones and filtered air',
    layers: [
      { frequency: 110, type: 'sine', gain: 0.18, filter: 420, modulation: 0.035, depth: 5 },
      { frequency: 164.8, type: 'triangle', gain: 0.12, filter: 620, modulation: 0.027, depth: 7 },
      { frequency: 246.9, type: 'sine', gain: 0.055, filter: 760, modulation: 0.022, depth: 4 },
    ],
    noise: { gain: 0.014, filter: 480, type: 'lowpass' },
  },
  {
    id: 'supernova',
    name: 'Supernova',
    description: 'Brighter layered tones with a slow swell',
    layers: [
      { frequency: 130.8, type: 'triangle', gain: 0.18, filter: 820, modulation: 0.075, depth: 10 },
      { frequency: 196, type: 'sawtooth', gain: 0.075, filter: 640, modulation: 0.052, depth: 8 },
      { frequency: 261.6, type: 'sine', gain: 0.06, filter: 980, modulation: 0.04, depth: 12 },
    ],
  },
  {
    id: 'orbit',
    name: 'Orbit',
    description: 'A gentle repeating pulse',
    layers: [
      { frequency: 146.8, type: 'sine', gain: 0.19, filter: 460, pulse: 0.17, depth: 0.13 },
      { frequency: 220, type: 'triangle', gain: 0.11, filter: 680, pulse: 0.17, depth: 0.075 },
      { frequency: 293.7, type: 'sine', gain: 0.035, filter: 900, modulation: 0.025, depth: 5 },
    ],
  },
  {
    id: 'event-horizon',
    name: 'Event Horizon',
    description: 'Sparse, dark low-frequency atmosphere',
    layers: [
      { frequency: 38.9, type: 'sine', gain: 0.3, filter: 105, modulation: 0.018, depth: 1.5 },
      { frequency: 58.3, type: 'triangle', gain: 0.065, filter: 155, modulation: 0.012, depth: 2 },
    ],
    noise: { gain: 0.008, filter: 125, type: 'lowpass' },
  },
]

export function getPreset(presetId) {
  return AUDIO_PRESETS.find((preset) => preset.id === presetId)
}
