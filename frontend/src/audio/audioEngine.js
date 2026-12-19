import { getPreset } from './presets.js'

const FADE_SECONDS = 1.4
const MASTER_VOLUME = 0.38
const listeners = new Set()
const retiringGraphs = new Map()

let context = null
let masterGain = null
let noiseBuffer = null
let activeGraph = null
let selectedPresetId = 'deep-space'
let status = 'idle'
let volume = MASTER_VOLUME
let muted = false
let errorMessage = ''

function emit() {
  const state = getAudioEngineState()
  listeners.forEach((listener) => listener(state))
}

function getErrorMessage(error) {
  return error instanceof Error ? error.message : 'The audio engine could not start.'
}

function createAudioContext() {
  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext

  if (!AudioContextConstructor) {
    throw new Error('Web Audio is not supported in this browser.')
  }

  const nextContext = new AudioContextConstructor({ latencyHint: 'interactive' })
  const nextMasterGain = nextContext.createGain()
  nextMasterGain.gain.value = muted ? 0 : volume
  nextMasterGain.connect(nextContext.destination)
  nextContext.addEventListener('statechange', handleContextStateChange)
  context = nextContext
  masterGain = nextMasterGain
  return nextContext
}

function getContext() {
  if (!context || context.state === 'closed') {
    return createAudioContext()
  }

  return context
}

function createNoiseBuffer(audioContext) {
  if (noiseBuffer && noiseBuffer.sampleRate === audioContext.sampleRate) {
    return noiseBuffer
  }

  const frameCount = Math.floor(audioContext.sampleRate * 2)
  const buffer = audioContext.createBuffer(1, frameCount, audioContext.sampleRate)
  const channel = buffer.getChannelData(0)

  for (let index = 0; index < frameCount; index += 1) {
    channel[index] = Math.random() * 2 - 1
  }

  noiseBuffer = buffer
  return buffer
}

function setSmoothValue(audioParam, value, duration = 0.18) {
  const now = context.currentTime

  if (typeof audioParam.cancelAndHoldAtTime === 'function') {
    audioParam.cancelAndHoldAtTime(now)
  } else {
    const currentValue = audioParam.value
    audioParam.cancelScheduledValues(now)
    audioParam.setValueAtTime(currentValue, now)
  }

  audioParam.linearRampToValueAtTime(value, now + duration)
}

function createGraph(presetId) {
  const audioContext = getContext()
  const preset = getPreset(presetId)
  if (!preset) {
    throw new Error(`Unknown ambient preset: ${presetId}`)
  }

  const graph = {
    presetId: preset.id,
    context: audioContext,
    gain: audioContext.createGain(),
    nodes: [],
    sources: [],
    disposed: false,
  }
  graph.nodes.push(graph.gain)
  graph.gain.gain.value = 0
  graph.gain.connect(masterGain)

  try {
    preset.layers.forEach((layer) => {
      const oscillator = audioContext.createOscillator()
      const filter = audioContext.createBiquadFilter()
      const layerGain = audioContext.createGain()
      oscillator.type = layer.type
      oscillator.frequency.value = layer.frequency
      filter.type = 'lowpass'
      filter.frequency.value = layer.filter
      filter.Q.value = 0.7
      layerGain.gain.value = layer.gain
      oscillator.connect(filter)
      filter.connect(layerGain)
      layerGain.connect(graph.gain)
      graph.nodes.push(oscillator, filter, layerGain)
      oscillator.start()
      graph.sources.push(oscillator)

      const modulationRate = layer.pulse || layer.modulation
      const modulationDepth = layer.depth

      if (modulationRate && modulationDepth) {
        const modulator = audioContext.createOscillator()
        const depth = audioContext.createGain()
        modulator.frequency.value = modulationRate
        depth.gain.value = modulationDepth
        modulator.connect(depth)
        depth.connect(layer.pulse ? layerGain.gain : oscillator.frequency)
        modulator.start()
        graph.nodes.push(modulator, depth)
        graph.sources.push(modulator)
      }
    })

    if (preset.noise) {
      const source = audioContext.createBufferSource()
      const filter = audioContext.createBiquadFilter()
      const noiseGain = audioContext.createGain()
      source.buffer = createNoiseBuffer(audioContext)
      source.loop = true
      filter.type = preset.noise.type
      filter.frequency.value = preset.noise.filter
      noiseGain.gain.value = preset.noise.gain
      source.connect(filter)
      filter.connect(noiseGain)
      noiseGain.connect(graph.gain)
      graph.nodes.push(source, filter, noiseGain)
      source.start()
      graph.sources.push(source)
    }

    return graph
  } catch (error) {
    disposeGraph(graph)
    throw error
  }
}

function disposeGraph(graph) {
  if (!graph || graph.disposed) {
    return
  }

  graph.disposed = true
  const timeout = retiringGraphs.get(graph)
  if (timeout) {
    window.clearTimeout(timeout)
    retiringGraphs.delete(graph)
  }
  if (graph.context.state !== 'closed') {
    graph.sources.forEach((source) => source.stop())
  }
  graph.nodes.forEach((node) => node.disconnect())
}

function retireGraph(graph, delay) {
  const timeout = window.setTimeout(() => {
    retiringGraphs.delete(graph)
    disposeGraph(graph)
  }, delay * 1000 + 80)
  retiringGraphs.set(graph, timeout)
}

function transitionPreset(presetId) {
  const nextGraph = createGraph(presetId)
  const previousGraph = activeGraph
  activeGraph = nextGraph
  setSmoothValue(nextGraph.gain.gain, 1, FADE_SECONDS)

  if (previousGraph) {
    setSmoothValue(previousGraph.gain.gain, 0, FADE_SECONDS)
    retireGraph(previousGraph, FADE_SECONDS)
  }
}

function clearGraphs() {
  if (activeGraph) {
    disposeGraph(activeGraph)
    activeGraph = null
  }

  Array.from(retiringGraphs.keys()).forEach(disposeGraph)
}

function handleContextStateChange() {
  if (!context) {
    return
  }

  if (context.state === 'closed') {
    clearGraphs()
    context.removeEventListener('statechange', handleContextStateChange)
    context = null
    masterGain = null
    noiseBuffer = null
    status = 'idle'
    emit()
    return
  }

  if (status === 'playing' && context.state !== 'running') {
    status = 'paused'
    emit()
  }
}

export function getAudioEngineState() {
  return {
    status,
    presetId: selectedPresetId,
    volume,
    muted,
    error: errorMessage,
    contextState: context?.state || 'uninitialized',
  }
}

export function subscribeToAudioEngine(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function selectAudioPreset(presetId) {
  const preset = getPreset(presetId)
  if (!preset) {
    throw new Error(`Unknown ambient preset: ${presetId}`)
  }

  selectedPresetId = preset.id
  errorMessage = ''

  if (context?.state === 'running' && status === 'playing') {
    try {
      if (activeGraph?.presetId !== preset.id) {
        transitionPreset(preset.id)
      }
    } catch (error) {
      clearGraphs()
      status = 'error'
      errorMessage = getErrorMessage(error)
    }
  } else {
    clearGraphs()
  }

  emit()
}

export async function startAudio() {
  if (status === 'playing' && context?.state === 'running') {
    return
  }

  status = 'loading'
  errorMessage = ''
  emit()

  try {
    const audioContext = getContext()
    if (audioContext.state !== 'running') {
      await audioContext.resume()
    }

    if (audioContext.state !== 'running') {
      throw new Error('Audio playback was blocked. Try again after interacting with the page.')
    }

    if (!activeGraph || activeGraph.presetId !== selectedPresetId) {
      transitionPreset(selectedPresetId)
    } else {
      setSmoothValue(activeGraph.gain.gain, 1, 0.45)
    }

    status = 'playing'
    emit()
  } catch (error) {
    clearGraphs()
    status = 'error'
    errorMessage = getErrorMessage(error)
    emit()
  }
}

export async function pauseAudio() {
  if (!context || context.state === 'closed') {
    if (status !== 'idle') {
      status = 'paused'
      emit()
    }
    return
  }

  try {
    if (context.state === 'running') {
      await context.suspend()
    }
    status = 'paused'
    errorMessage = ''
  } catch (error) {
    status = 'error'
    errorMessage = getErrorMessage(error)
  }

  emit()
}

export function setAudioVolume(nextVolume) {
  const parsedVolume = Number(nextVolume)
  if (!Number.isFinite(parsedVolume)) {
    throw new Error('Volume must be a number.')
  }

  volume = Math.min(1, Math.max(0, parsedVolume))
  if (masterGain && context?.state !== 'closed') {
    setSmoothValue(masterGain.gain, muted ? 0 : volume)
  }
  emit()
}

export function toggleAudioMute() {
  muted = !muted
  if (masterGain && context?.state !== 'closed') {
    setSmoothValue(masterGain.gain, muted ? 0 : volume)
  }
  emit()
}

export async function disposeAudioEngine() {
  const previousContext = context
  clearGraphs()
  context = null
  masterGain = null
  noiseBuffer = null
  status = 'idle'
  errorMessage = ''
  emit()

  if (previousContext) {
    previousContext.removeEventListener('statechange', handleContextStateChange)
    if (previousContext.state !== 'closed') {
      await previousContext.close()
    }
  }
}
