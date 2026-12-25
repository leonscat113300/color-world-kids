// Kid-friendly Web Audio sound engine: synthesized SFX + background music album.
// Music: the studio album /music/track-1.mp3 … track-16.mp3 plays as a looping
// playlist. Voice lines live in /voice/{lang}/ (rAnother, rGood, rPick,
// rReady, rStar) — one clip per line, exactly like the classic build.
'use client'

let ctx: AudioContext | null = null
let master: GainNode | null = null
let sfxGain: GainNode | null = null
let musicWanted = false
let sfxWanted = true
let sfxVol = 0.8

export function initAudio() {
  if (typeof window === 'undefined') return
  installBackgroundAudioGuard()
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AC) return
    ctx = new AC()
    master = ctx.createGain()
    master.gain.value = 1
    master.connect(ctx.destination)
    sfxGain = ctx.createGain()
    sfxGain.gain.value = sfxWanted ? sfxVol : 0
    sfxGain.connect(master)
    if (musicWanted) startMusic()
  }
  if (ctx.state === 'suspended') void ctx.resume()
}

export function setMusicEnabled(on: boolean) {
  musicWanted = on
  if (typeof window === 'undefined') return
  if (on) startMusic()
  else stopMusic()
}

export function setSfxEnabled(on: boolean, volume = sfxVol) {
  sfxWanted = on
  sfxVol = volume
  if (sfxGain && ctx) {
    sfxGain.gain.setTargetAtTime(on ? volume : 0, ctx.currentTime, 0.02)
  }
}

function tone(opts: {
  freq: number
  to?: number
  dur: number
  type?: OscillatorType
  gain?: number
  at?: number
  dest?: GainNode | null
}) {
  if (!ctx || !sfxGain) return
  const { freq, to, dur, type = 'sine', gain = 0.12, at = 0, dest } = opts
  const t0 = ctx.currentTime + at
  const osc = ctx.createOscillator()
  const g = ctx.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, t0)
  if (to) osc.frequency.exponentialRampToValueAtTime(Math.max(30, to), t0 + dur)
  g.gain.setValueAtTime(0.0001, t0)
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.012)
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
  osc.connect(g)
  g.connect(dest ?? sfxGain)
  osc.start(t0)
  osc.stop(t0 + dur + 0.05)
}

function marimba(freq: number, at: number, gain = 0.5, dest?: GainNode | null) {
  tone({ freq, dur: 0.32, type: 'sine', gain, at, dest })
  tone({ freq: freq * 2, dur: 0.14, type: 'sine', gain: gain * 0.28, at, dest })
  tone({ freq: freq * 3.01, dur: 0.06, type: 'sine', gain: gain * 0.1, at, dest })
}

function noise(dur: number, filterFreq: number, gain = 0.08, at = 0, type: BiquadFilterType = 'lowpass') {
  if (!ctx || !sfxGain) return
  const t0 = ctx.currentTime + at
  const len = Math.max(1, Math.floor(ctx.sampleRate * dur))
  const buf = ctx.createBuffer(1, len, ctx.sampleRate)
  const data = buf.getChannelData(0)
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1
  const src = ctx.createBufferSource()
  src.buffer = buf
  const f = ctx.createBiquadFilter()
  f.type = type
  f.frequency.value = filterFreq
  const g = ctx.createGain()
  g.gain.setValueAtTime(gain, t0)
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
  src.connect(f)
  f.connect(g)
  g.connect(sfxGain)
  src.start(t0)
  src.stop(t0 + dur + 0.02)
}

export const sfx = {
  tap() {
    tone({ freq: 640, to: 780, dur: 0.08, type: 'sine', gain: 0.1 })
  },
  pop() {
    tone({ freq: 300, to: 90, dur: 0.09, type: 'triangle', gain: 0.14 })
    noise(0.03, 2500, 0.05)
  },
  pick() {
    tone({ freq: 880, to: 980, dur: 0.06, gain: 0.08 })
  },
  fill() {
    noise(0.14, 900, 0.09)
    tone({ freq: 520, to: 240, dur: 0.16, type: 'triangle', gain: 0.1 })
    tone({ freq: 1250, dur: 0.1, gain: 0.06, at: 0.1 })
  },
  brush() {
    noise(0.08, 1600, 0.035, 0, 'bandpass')
  },
  sticker() {
    tone({ freq: 300, to: 100, dur: 0.08, type: 'triangle', gain: 0.12 })
    tone({ freq: 1046, dur: 0.12, gain: 0.09, at: 0.06 })
  },
  undo() {
    tone({ freq: 500, to: 300, dur: 0.12, type: 'sine', gain: 0.09 })
  },
  redo() {
    tone({ freq: 300, to: 500, dur: 0.12, type: 'sine', gain: 0.09 })
  },
  open() {
    tone({ freq: 420, to: 640, dur: 0.14, gain: 0.08 })
  },
  close() {
    tone({ freq: 520, to: 320, dur: 0.14, gain: 0.08 })
  },
  error() {
    tone({ freq: 330, dur: 0.14, type: 'triangle', gain: 0.09 })
    tone({ freq: 280, dur: 0.18, type: 'triangle', gain: 0.09, at: 0.14 })
  },
  success() {
    ;[523, 659, 784, 1047].forEach((f, i) => marimba(f, i * 0.09, 0.16))
  },
  achievement() {
    ;[523, 659, 784, 1047, 1319].forEach((f, i) => marimba(f, i * 0.08, 0.15))
    tone({ freq: 1568, dur: 0.4, gain: 0.05, at: 0.45 })
  },
}

// ------------------------------------------------------------- music album
// The Candy Team album: /music/track-1.mp3 … track-16.mp3 played back-to-back
// and looping forever. HTMLAudio keeps playing reliably in the Android WebView.
const MUSIC_TRACKS = 16

let musicAudio: HTMLAudioElement | null = null
let musicIndex = 0

function playMusicTrack(i: number) {
  if (!musicAudio) return
  const idx = ((i % MUSIC_TRACKS) + MUSIC_TRACKS) % MUSIC_TRACKS
  musicIndex = idx
  musicAudio.src = `/music/track-${idx + 1}.mp3`
  void musicAudio.play().catch(() => {
    /* user gesture required or file missing — stay silent */
  })
}

function onTrackEnded() {
  if (!musicWanted) return
  playMusicTrack(musicIndex + 1)
}

function startMusic() {
  if (typeof window === 'undefined') return
  if (!musicAudio) {
    musicAudio = new Audio()
    // v1.6: louder background music (was 0.42 — the album felt too quiet)
    musicAudio.volume = 0.55
    musicAudio.preload = 'auto'
    musicAudio.addEventListener('ended', onTrackEnded)
    musicAudio.addEventListener('error', onTrackEnded)
  }
  if (musicAudio.paused) playMusicTrack(musicIndex)
}

function stopMusic() {
  if (musicAudio) {
    musicAudio.pause()
    try {
      musicAudio.currentTime = 0
    } catch {
      /* noop */
    }
  }
}

// ------------------------------------------------------------- voice lines
const voiceCache = new Map<string, HTMLAudioElement>()

// --------------------------------------------------- background audio guard
// v1.7: going home / screen-off must silence the game. Without this the
// Android WebView happily keeps the music playing behind the launcher.
// Pause = track position is kept, so music continues where it left off
// when the app comes back to the foreground.
let bgGuardInstalled = false

function pauseAllAudio() {
  if (musicAudio && !musicAudio.paused) musicAudio.pause()
  voiceCache.forEach((a) => {
    if (!a.paused) a.pause()
  })
  if (ctx && ctx.state === 'running') void ctx.suspend()
}

function resumeAllAudio() {
  if (ctx && ctx.state === 'suspended') void ctx.resume()
  if (musicWanted && musicAudio && musicAudio.paused) {
    void musicAudio.play().catch(() => {
      /* blocked — next gesture will re-enter via initAudio() */
    })
  }
}

/** Minimal shape of the @capacitor/app plugin when the APK build has it. */
interface CapAppPluginLike {
  addListener?: (
    event: 'appStateChange',
    cb: (state: { isActive: boolean }) => void,
  ) => Promise<{ remove?: () => void } | undefined>
}

export function installBackgroundAudioGuard() {
  if (typeof window === 'undefined' || bgGuardInstalled) return
  bgGuardInstalled = true

  // web standard signal (fires in the WebView when the activity pauses)
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pauseAllAudio()
    else resumeAllAudio()
  })
  window.addEventListener('blur', pauseAllAudio)
  window.addEventListener('pagehide', pauseAllAudio)
  window.addEventListener('pageshow', () => {
    if (!document.hidden) resumeAllAudio()
  })

  // Capacitor signal (fires reliably on the home button / task switcher)
  const capApp = (
    window as unknown as { Capacitor?: { Plugins?: { App?: CapAppPluginLike } } }
  ).Capacitor?.Plugins?.App
  void capApp
    ?.addListener?.('appStateChange', (state) => {
      if (state.isActive) resumeAllAudio()
      else pauseAllAudio()
    })
    ?.catch?.(() => {
      /* plugin missing — the DOM events above still cover it */
    })
}

export function playVoice(lang: 'fa' | 'en', key: string, enabled: boolean) {
  if (!enabled || typeof window === 'undefined') return
  const id = `${lang}/${key}`
  let a = voiceCache.get(id)
  if (!a) {
    a = new Audio(`/voice/${lang}/${key}.mp3`)
    a.volume = 0.9
    voiceCache.set(id, a)
  }
  try {
    a.currentTime = 0
  } catch {
    /* noop */
  }
  a.play().catch(() => {
    /* file missing or autoplay blocked — silent fallback */
  })
}
