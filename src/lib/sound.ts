// Kid-friendly sound engine: synthesized SFX + background music playlist + voice packs.
// Music: the 10-track studio album in /music (track-1.mp3 … track-10.mp3) plays as a
// looping playlist. Voice lines live in /voice/{lang}/ with random variant rotation
// driven by manifest.json, plus color-name / category / fun-fact / number clips.
'use client'

let ctx: AudioContext | null = null
let master: GainNode | null = null
let sfxGain: GainNode | null = null
let musicWanted = false
let sfxWanted = true
let sfxVol = 0.8

export function initAudio() {
  if (typeof window === 'undefined') return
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

// ------------------------------------------------------------- music playlist
// The Candy Team album: /music/track-1.mp3 … track-10.mp3, played back-to-back
// and looping forever. HTMLAudio keeps playing reliably in the Android WebView.
const MUSIC_TRACKS = 10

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
    musicAudio.volume = 0.42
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

// ------------------------------------------------------------- voice packs
const voiceCache = new Map<string, HTMLAudioElement>()

type VoiceManifest = Record<string, string[]>
const manifestCache = new Map<string, VoiceManifest>()

async function loadManifest(lang: 'fa' | 'en'): Promise<VoiceManifest> {
  const cached = manifestCache.get(lang)
  if (cached) return cached
  try {
    const res = await fetch(`/voice/${lang}/manifest.json`)
    const m: VoiceManifest = res.ok ? await res.json() : {}
    manifestCache.set(lang, m)
    return m
  } catch {
    const empty: VoiceManifest = {}
    manifestCache.set(lang, empty)
    return empty
  }
}

let lastVariantKey = ''

function pickVariant(list: string[] | undefined): string | null {
  if (!list || !list.length) return null
  if (list.length === 1) return list[0]
  let v = list[Math.floor(Math.random() * list.length)]
  let guard = 0
  while (v === lastVariantKey && guard++ < 4) {
    v = list[Math.floor(Math.random() * list.length)]
  }
  lastVariantKey = v
  return v
}

function playAudio(id: string, url: string) {
  if (typeof window === 'undefined') return
  let a = voiceCache.get(id)
  if (!a) {
    a = new Audio(url)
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

/** Play a voice line by key; if manifest.json lists variants for the key, a
 * random variant (e.g. rReady3 for rReady) is chosen so lines stay fresh. */
export function playVoice(lang: 'fa' | 'en', key: string, enabled: boolean) {
  if (!enabled || typeof window === 'undefined') return
  void loadManifest(lang).then((m) => {
    const chosen = pickVariant(m[key]) ?? key
    playAudio(`${lang}/${chosen}`, `/voice/${lang}/${chosen}.mp3`)
  })
}

/** Play voice lines back-to-back (e.g. star praise, then the number of stars). */
export function playVoiceSequence(lang: 'fa' | 'en', keys: string[], enabled: boolean) {
  if (!enabled || !keys.length || typeof window === 'undefined') return
  void loadManifest(lang).then((m) => {
    const urls: string[] = []
    for (const key of keys) {
      const chosen = pickVariant(m[key]) ?? key
      urls.push(`/voice/${lang}/${chosen}.mp3`)
    }
    let i = 0
    const next = () => {
      if (i >= urls.length) return
      const url = urls[i++]
      const id = `${lang}-${i}-${url}`
      const a = new Audio(url)
      a.volume = 0.9
      a.addEventListener('ended', next, { once: true })
      a.addEventListener('error', next, { once: true })
      voiceCache.set(id, a)
      if (voiceCache.size > 24) {
        // keep the cache from growing unbounded on long sessions
        const first = voiceCache.keys().next().value
        if (first) voiceCache.delete(first)
      }
      a.play().catch(() => {
        /* missing clip — move on */
        next()
      })
    }
    next()
  })
}

/** Say the color name the kid just picked (voice/color-<hex>.mp3). */
export function playColorVoice(lang: 'fa' | 'en', hex: string, enabled: boolean) {
  if (!enabled || typeof window === 'undefined') return
  const key = `color-${hex.replace('#', '').toLowerCase()}`
  playAudio(`${lang}/${key}`, `/voice/${lang}/${key}.mp3`)
}

/** Say the category name when a gallery opens (voice/cat-<id>.mp3). */
export function playCatVoice(lang: 'fa' | 'en', catId: string, enabled: boolean) {
  if (!enabled || typeof window === 'undefined') return
  playAudio(`${lang}/cat-${catId}`, `/voice/${lang}/cat-${catId}.mp3`)
}

/** Say a fun fact about the category (voice/fact-<id>.mp3). */
export function playFactVoice(lang: 'fa' | 'en', catId: string, enabled: boolean) {
  if (!enabled || typeof window === 'undefined') return
  playAudio(`${lang}/fact-${catId}`, `/voice/${lang}/fact-${catId}.mp3`)
}

/** Say a number from 1 to 20 (voice/num-<n>.mp3). */
export function playNumVoice(lang: 'fa' | 'en', n: number, enabled: boolean) {
  if (!enabled || typeof window === 'undefined') return
  const clamped = Math.max(1, Math.min(20, Math.round(n)))
  playAudio(`${lang}/num-${clamped}`, `/voice/${lang}/num-${clamped}.mp3`)
}
