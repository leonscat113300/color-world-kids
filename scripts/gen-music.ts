// "Color World — دنیای رنگی" studio album generator (v2, Candy Team).
// 16 fully hand-composed kid-friendly tracks (real melodies, chord progressions,
// arrangements — NOT random walks). Synthesized offline and encoded to MP3 with ffmpeg.
//
// Output: public/music/track-1.mp3 … track-16.mp3
// Usage: bun scripts/gen-music.ts
import { spawn } from 'node:child_process'
import { mkdirSync, statSync, existsSync } from 'node:fs'
import path from 'node:path'

const SR = 44100
const OUT_DIR = path.join(process.cwd(), 'public', 'music')
mkdirSync(OUT_DIR, { recursive: true })

const BITRATE = 128_000 // CBR
const BYTES_PER_SEC = 16_171 // measured: 128kbps CBR + ID3 overhead at 44.1kHz
const ALBUM_TARGET_BYTES = Number(process.env.ALBUM_TARGET_BYTES ?? 79_500_000)
const DUR_SCALE = Number(process.env.DUR_SCALE ?? '1')

// ---------------------------------------------------------------- helpers
const midiHz = (m: number) => 440 * Math.pow(2, (m - 69) / 12)

// deterministic-ish humanizer
let hseed = 1234567
function hrnd() {
  hseed = (hseed * 1103515245 + 12345) & 0x7fffffff
  return (hseed / 0x7fffffff) * 2 - 1 // -1..1
}

// ---------------------------------------------------------------- instruments
// Every instrument writes into L/R buffers at absolute sample index `at`.
type Bufs = { L: Float32Array; R: Float32Array }

function addSine(
  b: Bufs, at: number, freq: number, dur: number, gain: number,
  opts: { partials?: [number, number][]; attack?: number; tau?: number; pan?: number; sustain?: number } = {},
) {
  const { partials = [[1, 1]], attack = 0.004, tau = 0.4, pan = 0.5, sustain = 0 } = opts
  const len = Math.floor(dur * SR)
  if (len <= 0) return
  const start = Math.floor(at * SR)
  const gl = gain * (1 - pan) * 2
  const gr = gain * pan * 2
  for (let i = 0; i < len; i++) {
    const idx = start + i
    if (idx < 0 || idx >= b.L.length) continue
    const t = i / SR
    // envelope: quick attack, exponential decay towards sustain, release at end
    let env: number
    if (t < attack) env = t / attack
    else if (t > dur - 0.06) env = Math.max(0, (dur - t) / 0.06)
    else env = sustain + (1 - sustain) * Math.exp(-(t - attack) / tau)
    if (env <= 0.00005) continue
    const w = t * 2 * Math.PI * freq
    let s = 0
    for (const [mult, amp] of partials) s += amp * Math.sin(w * mult + mult * 0.13)
    b.L[idx] += s * env * gl
    b.R[idx] += s * env * gr
  }
}

function addNoiseHit(
  b: Bufs, at: number, dur: number, gain: number, hpHz: number, pan = 0.5,
) {
  const len = Math.floor(dur * SR)
  const start = Math.floor(at * SR)
  const gl = gain * (1 - pan) * 2
  const gr = gain * pan * 2
  let prev = 0
  for (let i = 0; i < len; i++) {
    const idx = start + i
    if (idx < 0 || idx >= b.L.length) continue
    const t = i / SR
    const env = Math.exp(-t / (dur * 0.32))
    const n = Math.random() * 2 - 1
    prev = n - (hpHz / SR) * prev * 1.4 + n * 0.22 // cheap highpass-ish
    const s = prev * env
    b.L[idx] += s * gl
    b.R[idx] += s * gr
  }
}

const lead = {
  musicbox(b: Bufs, at: number, f: number, dur: number, g: number, pan: number) {
    addSine(b, at, f, Math.min(dur, 1.6), g, { partials: [[1, 1], [2.001, 0.38], [3.01, 0.16], [4.2, 0.05]], attack: 0.003, tau: 0.85, pan })
    addNoiseHit(b, at, 0.02, g * 0.25, 3800, pan)
  },
  xylo(b: Bufs, at: number, f: number, dur: number, g: number, pan: number) {
    addSine(b, at, f, Math.min(dur, 0.9), g, { partials: [[1, 1], [3.0, 0.42], [6.3, 0.14]], attack: 0.002, tau: 0.3, pan })
    addNoiseHit(b, at, 0.012, g * 0.3, 5200, pan)
  },
  marimba(b: Bufs, at: number, f: number, dur: number, g: number, pan: number) {
    addSine(b, at, f, Math.min(dur, 1.1), g, { partials: [[1, 1], [4.0, 0.3], [9.2, 0.09]], attack: 0.003, tau: 0.5, pan })
  },
  pluck(b: Bufs, at: number, f: number, dur: number, g: number, pan: number) {
    addSine(b, at, f, Math.min(dur, 1.3), g, { partials: [[1, 1], [2, 0.3], [3, 0.14], [4, 0.06]], attack: 0.006, tau: 0.6, pan })
  },
  padLead(b: Bufs, at: number, f: number, dur: number, g: number, pan: number) {
    addSine(b, at, f, dur, g, { partials: [[1, 1], [2, 0.22], [3, 0.07]], attack: 0.12, tau: 1.4, pan, sustain: 0.55 })
  },
}

function glock(b: Bufs, at: number, f: number, g: number, pan: number) {
  addSine(b, at, f, 1.3, g, { partials: [[1, 1], [2.76, 0.22], [5.4, 0.06]], attack: 0.002, tau: 0.9, pan })
}

function padChord(b: Bufs, at: number, freqs: number[], dur: number, g: number) {
  for (const f of freqs) {
    addSine(b, at, f * 0.999, dur, g * 0.5, { attack: 0.5, tau: 2.2, pan: 0.42, sustain: 0.7 })
    addSine(b, at, f * 1.001, dur, g * 0.5, { attack: 0.5, tau: 2.2, pan: 0.58, sustain: 0.7 })
  }
}

function bassNote(b: Bufs, at: number, f: number, dur: number, g: number) {
  addSine(b, at, f, dur, g, { partials: [[1, 1], [2, 0.18]], attack: 0.012, tau: 0.8, pan: 0.5, sustain: 0.45 })
}

// ---------------------------------------------------------------- composition data
// Melodies are pentatonic semitone offsets (C-major pentatonic: 0 2 4 7 9 12),
// written as [offsetOrNull, beats]. Waltz phrases use 3-beat bars.
type Note = [number | null, number]
const A1: Note[] = [[0, 1], [2, 0.5], [4, 0.5], [7, 1], [9, 1], [7, 1], [4, 1], [2, 1], [4, 1], [2, 1], [0, 2], [null, 1], [2, 0.5], [0, 1.5], [null, 2]]
const A2: Note[] = [[0, 0.5], [0, 0.5], [2, 1], [4, 1], [7, 1], [4, 1], [2, 1], [0, 1], [2, 1], [4, 1], [2, 1], [0, 1], [null, 1], [2, 1], [0, 1], [null, 2]]
const A3: Note[] = [[4, 1], [2, 1], [0, 2], [2, 1], [4, 1], [7, 2], [4, 1], [2, 1], [0, 2], [null, 1], [2, 0.5], [4, 0.5], [2, 1], [0, 1], [null, 2]]
const A4: Note[] = [[0, 1], [0, 0.5], [0, 0.5], [2, 1], [4, 1], [7, 1], [null, 1], [7, 0.5], [9, 0.5], [7, 1], [4, 1], [2, 1], [4, 1], [0, 2], [null, 1]]
const A5: Note[] = [[0, 1.5], [2, 0.5], [4, 2], [9, 1], [7, 1], [4, 2], [2, 1], [0, 1], [2, 2], [null, 2], [4, 1], [2, 1], [0, 2], [null, 1]]
const A6: Note[] = [[0, 1], [4, 1], [7, 1], [9, 2], [7, 1], [4, 1], [2, 1], [4, 2], [0, 1], [null, 1], [2, 1], [4, 1], [2, 1], [0, 2], [null, 1]]
const B1: Note[] = [[7, 1], [9, 0.5], [7, 0.5], [4, 1], [7, 1], [9, 1], [12, 2], [9, 1], [7, 1], [4, 1], [2, 1], [4, 2], [null, 1], [0, 1], [null, 2]]
const B2: Note[] = [[12, 1], [9, 1], [7, 2], [4, 1], [7, 1], [9, 2], [7, 1], [4, 1], [2, 1], [0, 2], [4, 1], [2, 1], [0, 2], [null, 1]]
const B3: Note[] = [[9, 1], [9, 0.5], [7, 0.5], [4, 1], [2, 1], [4, 1], [7, 2], [9, 1], [7, 1], [4, 1], [2, 1], [0, 2], [null, 1], [4, 1], [2, 1], [0, 1]]
const B4: Note[] = [[7, 1], [9, 1], [12, 1], [9, 2], [7, 1], [9, 1], [7, 1], [4, 2], [2, 1], [4, 1], [0, 2], [null, 1]]

type Chord = [number, 'maj' | 'min']
const P_SUNNY: Chord[] = [[0, 'maj'], [7, 'maj'], [5, 'maj'], [0, 'maj']]
const P_SWEET: Chord[] = [[0, 'maj'], [9, 'min'], [5, 'maj'], [7, 'maj']]
const P_CALM: Chord[] = [[0, 'maj'], [5, 'maj'], [0, 'maj'], [9, 'min']]
const P_PLAY: Chord[] = [[0, 'maj'], [7, 'maj'], [9, 'min'], [5, 'maj']]
const P_MARCH: Chord[] = [[0, 'maj'], [5, 'maj'], [7, 'maj'], [0, 'maj']]
const P_LULL: Chord[] = [[0, 'maj'], [5, 'maj'], [9, 'min'], [7, 'maj']]
const P_RAIN: Chord[] = [[0, 'min'], [5, 'maj'], [8, 'maj'], [0, 'min']]

interface TrackDef {
  id: number
  fa: string
  en: string
  bpm: number
  waltz: boolean
  key: number // semitone offset from C
  prog: Chord[]
  lead: keyof typeof lead
  perc: 'none' | 'soft' | 'march' | 'waltz' | 'party'
  melA: Note[]
  melB: Note[]
  targetSec: number
}

const TRACKS: TrackDef[] = [
  { id: 1, fa: 'خوش‌آمد رنگین‌کمان', en: 'Rainbow Welcome', bpm: 96, waltz: false, key: 0, prog: P_SUNNY, lead: 'musicbox', perc: 'soft', melA: A1, melB: B1, targetSec: 300 },
  { id: 2, fa: 'قلم‌مو کوچولو', en: 'Little Paintbrush', bpm: 112, waltz: false, key: 7, prog: P_PLAY, lead: 'xylo', perc: 'soft', melA: A2, melB: B1, targetSec: 285 },
  { id: 3, fa: 'پالت جادویی', en: 'Magic Palette', bpm: 76, waltz: false, key: 5, prog: P_LULL, lead: 'musicbox', perc: 'none', melA: A3, melB: B2, targetSec: 345 },
  { id: 4, fa: 'رژه رنگ‌ها', en: 'Color Parade', bpm: 120, waltz: false, key: 0, prog: P_MARCH, lead: 'marimba', perc: 'march', melA: A4, melB: B1, targetSec: 270 },
  { id: 5, fa: 'ستاره‌های نقاشی', en: 'Drawing Stars', bpm: 84, waltz: false, key: 2, prog: P_CALM, lead: 'musicbox', perc: 'soft', melA: A5, melB: B2, targetSec: 330 },
  { id: 6, fa: 'کوه رنگین‌کمان', en: 'Rainbow Mountain', bpm: 92, waltz: true, key: 7, prog: P_SWEET, lead: 'musicbox', perc: 'waltz', melA: A6, melB: B4, targetSec: 315 },
  { id: 7, fa: 'دوستان رنگی', en: 'Color Friends', bpm: 104, waltz: false, key: 0, prog: P_SUNNY, lead: 'pluck', perc: 'soft', melA: A1, melB: B3, targetSec: 290 },
  { id: 8, fa: 'باران رنگی', en: 'Color Rain', bpm: 72, waltz: false, key: 9, prog: P_RAIN, lead: 'padLead', perc: 'soft', melA: A5, melB: B3, targetSec: 360 },
  { id: 9, fa: 'مدادهای شادی', en: 'Happy Crayons', bpm: 116, waltz: false, key: 5, prog: P_SUNNY, lead: 'xylo', perc: 'soft', melA: A2, melB: B3, targetSec: 280 },
  { id: 10, fa: 'آسمان رنگ‌ها', en: 'Sky of Colors', bpm: 68, waltz: false, key: 0, prog: P_LULL, lead: 'padLead', perc: 'none', melA: A5, melB: B2, targetSec: 370 },
  { id: 11, fa: 'والس نقاش', en: "Painter's Waltz", bpm: 90, waltz: true, key: 5, prog: P_SWEET, lead: 'pluck', perc: 'waltz', melA: A6, melB: B4, targetSec: 325 },
  { id: 12, fa: 'پروانه رنگ‌ها', en: 'Butterfly of Colors', bpm: 108, waltz: false, key: 7, prog: P_PLAY, lead: 'musicbox', perc: 'soft', melA: A3, melB: B1, targetSec: 285 },
  { id: 13, fa: 'قصه نقاشی', en: 'Picture Story', bpm: 80, waltz: false, key: 0, prog: P_CALM, lead: 'pluck', perc: 'soft', melA: A3, melB: B3, targetSec: 335 },
  { id: 14, fa: 'بازی با رنگ‌ها', en: 'Playing with Colors', bpm: 124, waltz: false, key: 0, prog: P_PLAY, lead: 'marimba', perc: 'party', melA: A4, melB: B3, targetSec: 265 },
  { id: 15, fa: 'لالایی رنگین‌کمان', en: 'Rainbow Lullaby', bpm: 64, waltz: false, key: 5, prog: P_LULL, lead: 'musicbox', perc: 'none', melA: A5, melB: B2, targetSec: 385 },
  { id: 16, fa: 'مهمانی نقاشی', en: 'Painting Party', bpm: 126, waltz: false, key: 7, prog: P_MARCH, lead: 'marimba', perc: 'party', melA: A2, melB: B1, targetSec: 0 }, // 0 = fill remaining album budget
]

const chordSemis = { maj: [0, 4, 7], min: [0, 3, 7] } as const

// ---------------------------------------------------------------- arrangement
function scheduleTrack(t: TrackDef): { L: Float32Array; R: Float32Array; dur: number } {
  const beat = 60 / t.bpm
  const beatsPerBar = t.waltz ? 3 : 4
  const bar = beat * beatsPerBar
  const bars = Math.max(12, Math.round(t.targetSec / bar))
  const dur = bars * bar
  const buf: Bufs = { L: new Float32Array(Math.ceil((dur + 3) * SR)), R: new Float32Array(Math.ceil((dur + 3) * SR)) }

  const phraseBeats = t.waltz ? 12 : 16
  const phraseBars = phraseBeats / beatsPerBar

  // chord for bar index (intro/outro use root chord)
  const chordAt = (barIdx: number): Chord => {
    const body = barIdx - 4
    if (body < 0 || body >= bars - 4) return [t.key, 'maj'] // intro/outro → tonic
    return [t.key + t.prog[Math.floor(body / 1) % t.prog.length][0], t.prog[body % t.prog.length][1]]
  }

  // ---- intro: pad + sparse musicbox sparkle (4 bars)
  for (let b = 0; b < 4; b++) {
    const [root, kind] = chordAt(b)
    const freqs = chordSemis[kind].map((s) => midiHz(48 + root + s))
    padChord(buf, b * bar, freqs, bar * 1.05, 0.16)
    if (b === 3) {
      glock(buf, b * bar + beat * 2, midiHz(72 + t.key + 12), 0.16, 0.6)
      glock(buf, b * bar + beat * 2.5, midiHz(72 + t.key + 16), 0.13, 0.45)
    }
    if (t.perc !== 'none' && b === 3) {
      for (let s = 0; s < beatsPerBar * 2; s++) addNoiseHit(buf, b * bar + s * beat * 0.5, 0.05, 0.045, 6000, s % 2 ? 0.62 : 0.38)
    }
  }

  // ---- body: cycles of [A, A', B, A'', B'] with growing arrangement
  const cycle: { mel: Note[]; arp: boolean; counter: boolean; octave: number }[] = [
    { mel: t.melA, arp: false, counter: false, octave: 0 },
    { mel: t.melA, arp: true, counter: false, octave: 0 },
    { mel: t.melB, arp: true, counter: false, octave: 0 },
    { mel: t.melA, arp: true, counter: true, octave: 0 },
    { mel: t.melB, arp: true, counter: true, octave: 12 },
  ]

  let bodyBar = 4
  let cycleIdx = 0
  while (bodyBar + phraseBars <= bars - 4) {
    const sec = cycle[cycleIdx % cycle.length]
    const late = cycleIdx >= cycle.length // second lap onward = fuller sound
    const secStartBar = bodyBar
    // melody
    let tb = secStartBar * bar
    const jitter = hrnd() * 0.01
    for (const [semi, beats] of sec.mel) {
      if (semi !== null) {
        const midi = 60 + t.key + semi + sec.octave
        const f = midiHz(midi)
        const vel = 0.5 + hrnd() * 0.1
        lead[t.lead](buf, tb + jitter, f, beats * beat * 1.15, vel * (late ? 1.06 : 1), 0.5 + hrnd() * 0.06)
      }
      tb += beats * beat
    }
    // bass + pad chords, bar by bar
    for (let b = 0; b < phraseBars; b++) {
      const barIdx = secStartBar + b
      const [root, kind] = chordAt(barIdx)
      const triad = chordSemis[kind]
      if (t.waltz) {
        bassNote(buf, barIdx * bar, midiHz(36 + root), beat * 1.1, 0.32)
        const freqs = triad.map((s) => midiHz(52 + root + s))
        for (const hb of [1, 2]) padChord(buf, barIdx * bar + hb * beat, freqs, beat * 0.92, 0.11)
      } else {
        bassNote(buf, barIdx * bar, midiHz(36 + root), beat * 1.6, 0.3)
        bassNote(buf, barIdx * bar + 2 * beat, midiHz(36 + root + 7), beat * 1.6, 0.26)
        const freqs = triad.map((s) => midiHz(48 + root + s))
        padChord(buf, barIdx * bar, freqs, bar * 1.02, 0.13)
      }
      // arpeggio (8th notes)
      if (sec.arp) {
        const arpNotes = [...triad, 12]
        for (let s = 0; s < beatsPerBar * 2; s++) {
          const semi = root + arpNotes[s % arpNotes.length] + 12
          addSine(buf, barIdx * bar + s * beat * 0.5, midiHz(72 + semi), 0.3, 0.15, { partials: [[1, 1], [2, 0.25]], attack: 0.004, tau: 0.35, pan: s % 2 ? 0.66 : 0.34 })
        }
      }
      // glock counter-melody (late cycles)
      if (sec.counter) {
        glock(buf, barIdx * bar, midiHz(84 + t.key + triad[2]), 0.13, 0.6)
        if (b % 2 === 1) glock(buf, barIdx * bar + beat * 2, midiHz(84 + t.key + 9), 0.11, 0.4)
      }
      // percussion
      const pb = barIdx * bar
      if (t.perc === 'soft') {
        for (let s = 0; s < beatsPerBar * 2; s++) addNoiseHit(buf, pb + s * beat * 0.5, 0.045, s % 2 ? 0.05 : 0.032, 6200, s % 2 ? 0.62 : 0.38)
        if (!t.waltz) addSine(buf, pb + 1 * beat, 880, 0.05, 0.05, { tau: 0.06, pan: 0.5 })
        if (!t.waltz) addSine(buf, pb + 3 * beat, 880, 0.05, 0.045, { tau: 0.06, pan: 0.5 })
      } else if (t.perc === 'march') {
        bassNote(buf, pb, midiHz(38), 0.14, 0.3)
        bassNote(buf, pb + 2 * beat, midiHz(38), 0.14, 0.26)
        addSine(buf, pb + beat, 820, 0.06, 0.06, { tau: 0.07 })
        addSine(buf, pb + 3 * beat, 820, 0.06, 0.055, { tau: 0.07 })
        for (let s = 0; s < beatsPerBar * 2; s++) addNoiseHit(buf, pb + s * beat * 0.5, 0.04, s % 2 ? 0.042 : 0.028, 6800, s % 2 ? 0.6 : 0.4)
      } else if (t.perc === 'party') {
        bassNote(buf, pb, midiHz(38), 0.16, 0.34)
        bassNote(buf, pb + 2 * beat, midiHz(38), 0.16, 0.3)
        addSine(buf, pb + beat, 860, 0.06, 0.07, { tau: 0.07 })
        addSine(buf, pb + 3 * beat, 860, 0.06, 0.065, { tau: 0.07 })
        if (barIdx % 4 === 3) addSine(buf, pb + 3.5 * beat, 980, 0.06, 0.05, { tau: 0.07 })
        for (let s = 0; s < beatsPerBar * 4; s++) if (s % 2) addNoiseHit(buf, pb + s * beat * 0.25, 0.03, 0.024, 7400, s % 4 < 2 ? 0.66 : 0.34)
      } else if (t.perc === 'waltz') {
        for (let s = 0; s < beatsPerBar * 2; s++) addNoiseHit(buf, pb + s * beat * 0.5, 0.04, s % 2 ? 0.045 : 0.028, 6000, s % 2 ? 0.62 : 0.38)
      }
    }
    bodyBar += phraseBars
    cycleIdx++
  }

  // ---- outro: tonic pad, final bell, fade (4 bars)
  const ob = bars - 4
  const tonic = chordSemis['maj'].map((s) => midiHz(48 + t.key + s))
  padChord(buf, ob * bar, tonic, bar * 4, 0.2)
  bassNote(buf, ob * bar, midiHz(36 + t.key), bar * 2, 0.28)
  lead[t.lead](buf, ob * bar, midiHz(72 + t.key + 12), 2.4, 0.4, 0.5)
  glock(buf, ob * bar + beat, midiHz(84 + t.key + 12), 0.14, 0.6)

  // ---- fx: stereo echo taps
  const n = buf.L.length
  const d1 = Math.floor(0.29 * SR), d2 = Math.floor(0.36 * SR), d3 = Math.floor(0.13 * SR)
  for (let i = 0; i < n; i++) {
    const eL = (i >= d1 ? buf.L[i - d1] * 0.24 : 0) + (i >= d3 ? buf.R[i - d3] * 0.08 : 0)
    const eR = (i >= d2 ? buf.R[i - d2] * 0.22 : 0) + (i >= d3 ? buf.L[i - d3] * 0.08 : 0)
    buf.L[i] += eL
    buf.R[i] += eR
  }

  // ---- normalize + fades
  let peak = 0
  for (let i = 0; i < n; i++) peak = Math.max(peak, Math.abs(buf.L[i]), Math.abs(buf.R[i]))
  const g = peak > 0 ? 0.9 / peak : 1
  const fadeIn = Math.floor(0.35 * SR), fadeOut = Math.floor(2.2 * SR)
  for (let i = 0; i < n; i++) {
    let f = 1
    if (i < fadeIn) f = i / fadeIn
    if (i > n - fadeOut) f = Math.min(f, (n - i) / fadeOut)
    buf.L[i] *= g * f
    buf.R[i] *= g * f
  }
  return { L: buf.L, R: buf.R, dur }
}

// ---------------------------------------------------------------- encode
function encodeTrack(t: TrackDef, L: Float32Array, R: Float32Array, outPath: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const ff = spawn('ffmpeg', [
      '-y', '-f', 's16le', '-ar', String(SR), '-ac', '2', '-i', 'pipe:0',
      '-codec:a', 'libmp3lame', '-b:a', `${BITRATE / 1000}k`, '-id3v2_version', '3',
      '-metadata', `title=${t.en} | ${t.fa}`,
      '-metadata', 'artist=Candy Team | تیم کندی',
      '-metadata', 'album=Color World | دنیای رنگی',
      '-metadata', `track=${t.id}/16`,
      '-metadata', 'date=2025',
      outPath,
    ])
    ff.on('error', reject)
    ff.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`ffmpeg exit ${code}`))))
    // stream interleaved s16le in 1-second chunks
    const chunk = 2 * SR
    let i = 0
    const pcm = new Int16Array(chunk * 2)
    function writeChunk() {
      while (i < L.length) {
        const m = Math.min(chunk, L.length - i)
        for (let j = 0; j < m; j++) {
          const lv = Math.max(-1, Math.min(1, L[i + j]))
          const rv = Math.max(-1, Math.min(1, R[i + j]))
          pcm[j * 2] = (lv * 32767) | 0
          pcm[j * 2 + 1] = (rv * 32767) | 0
        }
        const view = Int16Array.from(pcm.slice(0, m * 2))
        const ok = ff.stdin.write(Buffer.from(view.buffer, view.byteOffset, view.byteLength))
        i += m
        if (!ok) {
          ff.stdin.once('drain', writeChunk)
          return
        }
      }
      ff.stdin.end()
    }
    writeChunk()
  })
}

// ---------------------------------------------------------------- main
async function main() {
  // last track absorbs the remaining byte budget so the album lands on target
  const last = TRACKS.find((t) => t.targetSec === 0)!
  for (const t of TRACKS) if (t.targetSec > 0) t.targetSec = Math.max(120, Math.round(t.targetSec * DUR_SCALE))
  last.targetSec = Math.max(150, Math.round((ALBUM_TARGET_BYTES - TRACKS.filter((t) => t.targetSec > 0).reduce((a, t) => a + t.targetSec * BYTES_PER_SEC, 0)) / BYTES_PER_SEC))
  console.log(`album target ${ALBUM_TARGET_BYTES} bytes ≈ ${Math.round(ALBUM_TARGET_BYTES / BYTES_PER_SEC)}s; track 16 = ${last.targetSec}s`)

  let totalBytes = 0
  for (const t of TRACKS) {
    const t0 = Date.now()
    process.stdout.write(`[${t.id}/16] ${t.en} (${t.targetSec}s) rendering… `)
    const { L, R } = scheduleTrack(t)
    const out = path.join(OUT_DIR, `track-${t.id}.mp3`)
    await encodeTrack(t, L, R, out)
    const size = existsSync(out) ? statSync(out).size : 0
    totalBytes += size
    console.log(`${(size / 1e6).toFixed(1)}MB  (${((Date.now() - t0) / 1000).toFixed(1)}s)`)
  }
  console.log(`ALBUM DONE: ${(totalBytes / 1e6).toFixed(1)}MB total`)
}

void main()
