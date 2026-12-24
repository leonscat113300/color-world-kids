// "Color World — دنیای رنگی" studio album generator (v3, Candy Team).
// v3 = «نسخه شاد» — every track is UPBEAT: fast tempo (122–140 BPM), real
// drum kit (kick/snare/hat/clap), walking bass, bright xylo/marimba leads,
// driving 8th-note energy. Kid-friendly pop-toy sound, way livelier than v2.
//
// Output: public/music/track-1.mp3 … track-16.mp3
// Usage: bun scripts/gen-music-v3.ts
import { spawn } from 'node:child_process'
import { mkdirSync, statSync, existsSync } from 'node:fs'
import path from 'node:path'

const SR = 44100
const OUT_DIR = path.join(process.cwd(), 'public', 'music')
mkdirSync(OUT_DIR, { recursive: true })

const BITRATE = 128_000 // CBR
const BYTES_PER_SEC = 16_171 // measured: 128kbps CBR + ID3 overhead at 44.1kHz
const ALBUM_TARGET_BYTES = Number(process.env.ALBUM_TARGET_BYTES ?? 79_500_000)

// ---------------------------------------------------------------- helpers
const midiHz = (m: number) => 440 * Math.pow(2, (m - 69) / 12)

let hseed = 987654321
function hrnd() {
  hseed = (hseed * 1103515245 + 12345) & 0x7fffffff
  return (hseed / 0x7fffffff) * 2 - 1
}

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
    let env: number
    if (t < attack) env = t / attack
    else if (t > dur - 0.05) env = Math.max(0, (dur - t) / 0.05)
    else env = sustain + (1 - sustain) * Math.exp(-(t - attack) / tau)
    if (env <= 0.00005) continue
    const w = t * 2 * Math.PI * freq
    let s = 0
    for (const [mult, amp] of partials) s += amp * Math.sin(w * mult + mult * 0.13)
    b.L[idx] += s * env * gl
    b.R[idx] += s * env * gr
  }
}

// kick drum: pitch-swept sine 150→45 Hz — punchy but soft-edged for kids
function kick(b: Bufs, at: number, gain = 0.5) {
  const dur = 0.22
  const len = Math.floor(dur * SR)
  const start = Math.floor(at * SR)
  let phase = 0
  for (let i = 0; i < len; i++) {
    const idx = start + i
    if (idx < 0 || idx >= b.L.length) continue
    const t = i / SR
    const f = 45 + 105 * Math.exp(-t / 0.028)
    phase += (2 * Math.PI * f) / SR
    const env = Math.exp(-t / 0.09) * (t < 0.002 ? t / 0.002 : 1)
    const s = Math.sin(phase) * env * gain
    b.L[idx] += s
    b.R[idx] += s
  }
}

// snare: noise + 190 Hz body
function snare(b: Bufs, at: number, gain = 0.3, pan = 0.5) {
  addNoiseHit(b, at, 0.16, gain * 0.9, 1800, pan)
  addSine(b, at, 190, 0.1, gain * 0.5, { partials: [[1, 1], [2, 0.4]], attack: 0.001, tau: 0.04, pan: 0.5 })
}

// clap: 3 fast noise bursts
function clap(b: Bufs, at: number, gain = 0.24) {
  addNoiseHit(b, at, 0.03, gain, 2200, 0.5)
  addNoiseHit(b, at + 0.012, 0.03, gain * 0.85, 2200, 0.5)
  addNoiseHit(b, at + 0.026, 0.09, gain * 0.7, 2000, 0.5)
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
    prev = n - (hpHz / SR) * prev * 1.4 + n * 0.22
    const s = prev * env
    b.L[idx] += s * gl
    b.R[idx] += s * gr
  }
}

const lead = {
  musicbox(b: Bufs, at: number, f: number, dur: number, g: number, pan: number) {
    addSine(b, at, f, Math.min(dur, 1.4), g, { partials: [[1, 1], [2.001, 0.38], [3.01, 0.16], [4.2, 0.05]], attack: 0.003, tau: 0.7, pan })
    addNoiseHit(b, at, 0.02, g * 0.25, 3800, pan)
  },
  xylo(b: Bufs, at: number, f: number, dur: number, g: number, pan: number) {
    addSine(b, at, f, Math.min(dur, 0.8), g, { partials: [[1, 1], [3.0, 0.42], [6.3, 0.14]], attack: 0.002, tau: 0.26, pan })
    addNoiseHit(b, at, 0.012, g * 0.3, 5200, pan)
  },
  marimba(b: Bufs, at: number, f: number, dur: number, g: number, pan: number) {
    addSine(b, at, f, Math.min(dur, 1.0), g, { partials: [[1, 1], [4.0, 0.3], [9.2, 0.09]], attack: 0.003, tau: 0.42, pan })
  },
  chip(b: Bufs, at: number, f: number, dur: number, g: number, pan: number) {
    // toy game-console square-ish lead (odd harmonics)
    addSine(b, at, f, Math.min(dur, 0.55), g * 0.8, {
      partials: [[1, 1], [3, 0.33], [5, 0.2], [7, 0.12], [9, 0.08]],
      attack: 0.002, tau: 0.18, sustain: 0.28, pan,
    })
  },
  pluck(b: Bufs, at: number, f: number, dur: number, g: number, pan: number) {
    addSine(b, at, f, Math.min(dur, 1.1), g, { partials: [[1, 1], [2, 0.3], [3, 0.14], [4, 0.06]], attack: 0.005, tau: 0.45, pan })
  },
}

function glock(b: Bufs, at: number, f: number, g: number, pan: number) {
  addSine(b, at, f, 1.1, g, { partials: [[1, 1], [2.76, 0.22], [5.4, 0.06]], attack: 0.002, tau: 0.7, pan })
}

function bassNote(b: Bufs, at: number, f: number, dur: number, g: number) {
  addSine(b, at, f, dur, g, { partials: [[1, 1], [2, 0.22], [3, 0.06]], attack: 0.008, tau: 0.5, pan: 0.5, sustain: 0.4 })
}

// ---------------------------------------------------------------- composition data
type Note = [number | null, number]
// bouncy A-phrases (16 beats)
const A1: Note[] = [[0, 0.5], [0, 0.5], [4, 0.5], [4, 0.5], [7, 1], [9, 1], [7, 1], [4, 1], [2, 1], [4, 1], [2, 1], [0, 1], [null, 0.5], [2, 0.5], [0, 1.5], [null, 1.5]]
const A2: Note[] = [[0, 1], [4, 1], [7, 0.5], [9, 0.5], [7, 1], [4, 1], [2, 1], [0, 1], [2, 0.5], [4, 0.5], [7, 1], [4, 1], [2, 1], [0, 1], [null, 2]]
const A3: Note[] = [[4, 0.5], [4, 0.5], [7, 1], [9, 1], [12, 1], [9, 1], [7, 1], [4, 1], [2, 1], [4, 1], [2, 1], [0, 1], [null, 0.5], [2, 0.5], [4, 1], [null, 1]]
const A4: Note[] = [[0, 1], [0, 0.5], [2, 0.5], [4, 1], [7, 1], [null, 0.5], [7, 0.5], [9, 1], [7, 1], [4, 1], [2, 1], [4, 0.5], [2, 0.5], [0, 2], [null, 1]]
// B-phrases (climb higher, question→answer)
const B1: Note[] = [[7, 1], [9, 0.5], [7, 0.5], [4, 1], [7, 1], [9, 1], [12, 1], [9, 1], [7, 1], [4, 1], [2, 1], [4, 1], [null, 1], [0, 1], [null, 2]]
const B2: Note[] = [[12, 1], [9, 1], [7, 1], [9, 1], [12, 1], [14, 1], [12, 1], [9, 1], [7, 1], [4, 1], [7, 1], [9, 1], [7, 1], [4, 1], [2, 1], [0, 1]]
const B3: Note[] = [[9, 0.5], [9, 0.5], [12, 1], [14, 1], [12, 1], [9, 1], [7, 1], [9, 1], [7, 1], [4, 1], [2, 1], [4, 1], [7, 1], [4, 1], [2, 1], [0, 1]]
const B4: Note[] = [[12, 1], [12, 0.5], [14, 0.5], [16, 1], [14, 1], [12, 1], [9, 1], [12, 1], [9, 1], [7, 1], [4, 1], [7, 1], [9, 1], [7, 1], [4, 2], [null, 1]]

type Chord = [number, 'maj' | 'min']
const P_POP: Chord[] = [[0, 'maj'], [7, 'maj'], [9, 'min'], [5, 'maj']]       // I–V–vi–IV
const P_SUN: Chord[] = [[0, 'maj'], [5, 'maj'], [0, 'maj'], [7, 'maj']]       // I–IV–I–V
const P_JUMP: Chord[] = [[0, 'maj'], [9, 'min'], [5, 'maj'], [7, 'maj']]      // I–vi–IV–V
const P_ROCK: Chord[] = [[0, 'maj'], [7, 'maj'], [0, 'maj'], [5, 'maj']]      // I–V–I–IV
const P_PARADE: Chord[] = [[0, 'maj'], [0, 'maj'], [5, 'maj'], [7, 'maj']]    // I–I–IV–V

interface TrackDef {
  id: number
  fa: string
  en: string
  bpm: number
  key: number
  prog: Chord[]
  lead: keyof typeof lead
  drum: 'pop' | 'rock' | 'parade' | 'shuffle'
  melA: Note[]
  melB: Note[]
  targetSec: number
}

const TRACKS: TrackDef[] = [
  { id: 1, fa: 'جشن رنگین‌کمان', en: 'Rainbow Party', bpm: 128, key: 0, prog: P_POP, lead: 'xylo', drum: 'pop', melA: A1, melB: B1, targetSec: 265 },
  { id: 2, fa: 'قلم‌مو شاد', en: 'Happy Paintbrush', bpm: 132, key: 7, prog: P_JUMP, lead: 'marimba', drum: 'rock', melA: A2, melB: B3, targetSec: 260 },
  { id: 3, fa: 'پالت پرانرژی', en: 'Bouncy Palette', bpm: 124, key: 5, prog: P_SUN, lead: 'chip', drum: 'pop', melA: A3, melB: B2, targetSec: 270 },
  { id: 4, fa: 'رژه رنگ‌ها', en: 'Color Parade', bpm: 126, key: 0, prog: P_PARADE, lead: 'marimba', drum: 'parade', melA: A4, melB: B1, targetSec: 265 },
  { id: 5, fa: 'ستاره‌های جهنده', en: 'Bouncing Stars', bpm: 130, key: 2, prog: P_POP, lead: 'xylo', drum: 'shuffle', melA: A1, melB: B4, targetSec: 260 },
  { id: 6, fa: 'کوه رنگی', en: 'Rainbow Mountain', bpm: 122, key: 7, prog: P_JUMP, lead: 'musicbox', drum: 'pop', melA: A3, melB: B2, targetSec: 275 },
  { id: 7, fa: 'دوستان رنگی', en: 'Color Friends', bpm: 128, key: 0, prog: P_SUN, lead: 'pluck', drum: 'rock', melA: A2, melB: B3, targetSec: 260 },
  { id: 8, fa: 'رقص قطره‌ها', en: 'Dancing Drops', bpm: 134, key: 9, prog: P_POP, lead: 'chip', drum: 'shuffle', melA: A4, melB: B1, targetSec: 255 },
  { id: 9, fa: 'مدادهای خندان', en: 'Smiling Crayons', bpm: 136, key: 5, prog: P_JUMP, lead: 'xylo', drum: 'pop', melA: A1, melB: B3, targetSec: 250 },
  { id: 10, fa: 'آسمان پرستاره', en: 'Starry Sky Dash', bpm: 124, key: 0, prog: P_SUN, lead: 'musicbox', drum: 'pop', melA: A3, melB: B4, targetSec: 270 },
  { id: 11, fa: 'مarch نقاش‌ها', en: 'Painters March', bpm: 120, key: 5, prog: P_PARADE, lead: 'marimba', drum: 'parade', melA: A4, melB: B2, targetSec: 280 },
  { id: 12, fa: 'پروانه شاد', en: 'Happy Butterfly', bpm: 132, key: 7, prog: P_POP, lead: 'musicbox', drum: 'shuffle', melA: A2, melB: B1, targetSec: 255 },
  { id: 13, fa: 'دویدن با رنگ', en: 'Color Run', bpm: 138, key: 0, prog: P_ROCK, lead: 'chip', drum: 'rock', melA: A4, melB: B3, targetSec: 250 },
  { id: 14, fa: 'بازی رنگ‌ها', en: 'Color Games', bpm: 126, key: 0, prog: P_JUMP, lead: 'marimba', drum: 'pop', melA: A1, melB: B4, targetSec: 265 },
  { id: 15, fa: 'کارسووان شادی', en: 'Joy Parade', bpm: 123, key: 5, prog: P_PARADE, lead: 'pluck', drum: 'parade', melA: A3, melB: B1, targetSec: 272 },
  { id: 16, fa: 'مهمانی بزرگ نقاشی', en: 'Big Painting Party', bpm: 130, key: 7, prog: P_POP, lead: 'xylo', drum: 'rock', melA: A2, melB: B2, targetSec: 0 }, // fills remaining album budget
]

const chordSemis = { maj: [0, 4, 7], min: [0, 3, 7] } as const

// ---------------------------------------------------------------- arrangement
function scheduleTrack(t: TrackDef): { L: Float32Array; R: Float32Array; dur: number } {
  const beat = 60 / t.bpm
  const bar = beat * 4
  const bars = Math.max(16, Math.round(t.targetSec / bar))
  const dur = bars * bar
  const buf: Bufs = { L: new Float32Array(Math.ceil((dur + 3) * SR)), R: new Float32Array(Math.ceil((dur + 3) * SR)) }
  const phraseBars = 4 // 16 beats

  const chordAt = (barIdx: number): Chord => {
    const body = barIdx - 4
    if (body < 0 || body >= bars - 4) return [t.key, 'maj']
    const c = t.prog[body % t.prog.length]
    return [t.key + c[0], c[1]]
  }

  // ---- intro: 4 bars — bass + drums groove builds, glock sparkle
  for (let b = 0; b < 4; b++) {
    const [root] = chordAt(b)
    bassNote(buf, b * bar, midiHz(36 + root), beat * 1.4, 0.34)
    bassNote(buf, b * bar + beat * 2, midiHz(36 + root + 7), beat * 1.4, 0.3)
    drumBar(buf, b * bar, t.drum, beat, b >= 2 ? 1 : 0.55)
    if (b === 2 || b === 3) {
      glock(buf, b * bar + beat * 3, midiHz(84 + t.key + 12), 0.14, 0.6)
      glock(buf, b * bar + beat * 3.5, midiHz(84 + t.key + 16), 0.11, 0.45)
    }
  }

  // ---- body cycles: melody with full backing every section
  const cycle: { mel: Note[]; octave: number; counter: boolean }[] = [
    { mel: t.melA, octave: 0, counter: false },
    { mel: t.melA, octave: 0, counter: true },
    { mel: t.melB, octave: 0, counter: true },
    { mel: t.melA, octave: 0, counter: false },
    { mel: t.melB, octave: 12, counter: true },
  ]

  let bodyBar = 4
  let cycleIdx = 0
  while (bodyBar + phraseBars <= bars - 4) {
    const sec = cycle[cycleIdx % cycle.length]
    const full = cycleIdx >= cycle.length
    const secStartBar = bodyBar

    // melody (with slight humanization)
    let tb = secStartBar * bar
    const jitter = hrnd() * 0.008
    for (const [semi, beats] of sec.mel) {
      if (semi !== null) {
        const midi = 60 + t.key + semi + sec.octave
        const f = midiHz(midi)
        const vel = 0.5 + hrnd() * 0.1
        lead[t.lead](buf, tb + jitter, f, beats * beat * 1.12, vel * (full ? 1.08 : 1), 0.5 + hrnd() * 0.06)
      }
      tb += beats * beat
    }

    // backing per bar: walking bass + chord stabs + arpeggio + drums
    for (let b = 0; b < phraseBars; b++) {
      const barIdx = secStartBar + b
      const [root, kind] = chordAt(barIdx)
      const triad = chordSemis[kind]
      const pb = barIdx * bar

      // walking bass on 8ths (root–root–5th–root pattern with approach notes)
      const bpat = [0, 0, 7, 0, 0, 7, 0, kind === 'min' && b % 2 === 1 ? 10 : 12]
      for (let s = 0; s < 8; s++) {
        const semi = root + bpat[s] + (s === 7 ? 0 : 0)
        bassNote(buf, pb + s * beat * 0.5, midiHz(36 + semi), beat * 0.42, s % 2 === 0 ? 0.3 : 0.22)
      }

      // chord stabs (off-beat 8ths, bright)
      const freqs = triad.map((s) => midiHz(52 + root + s))
      for (const off of [0.5, 1.5, 2.5, 3.5]) {
        for (const f of freqs) addSine(buf, pb + off * beat, f, beat * 0.4, 0.075, { attack: 0.004, tau: 0.2, sustain: 0.25, pan: 0.45 })
      }

      // driving arpeggio on 16ths (every section — energy!)
      const arpNotes = [...triad, 12]
      for (let s = 0; s < 16; s++) {
        const semi = root + arpNotes[s % arpNotes.length] + 12
        addSine(buf, pb + s * beat * 0.25, midiHz(72 + semi), 0.16, 0.11, { partials: [[1, 1], [2, 0.22]], attack: 0.003, tau: 0.14, pan: s % 2 ? 0.68 : 0.32 })
      }

      // glock counter-melody
      if (sec.counter) {
        glock(buf, pb, midiHz(84 + t.key + triad[2]), 0.13, 0.6)
        if (b % 2 === 1) glock(buf, pb + beat * 2.5, midiHz(84 + t.key + 9), 0.11, 0.4)
      }

      drumBar(buf, pb, t.drum, beat, 1)
      if (full && b === 3) clap(buf, pb + beat * 3.5, 0.26) // fill accent
    }
    bodyBar += phraseBars
    cycleIdx++
  }

  // ---- outro: big finish — root chord stabs + crash + fade (4 bars)
  const ob = bars - 4
  const tonic = chordSemis['maj'].map((s) => midiHz(48 + t.key + s))
  for (let i = 0; i < 3; i++) {
    for (const f of tonic) addSine(buf, ob * bar + i * beat, f, beat * 0.9, 0.16, { attack: 0.004, tau: 0.3, sustain: 0.3 })
    kick(buf, ob * bar + i * beat, 0.5)
  }
  bassNote(buf, ob * bar, midiHz(36 + t.key), bar * 2, 0.3)
  lead[t.lead](buf, ob * bar, midiHz(72 + t.key + 12), 2.2, 0.42, 0.5)
  glock(buf, ob * bar + beat, midiHz(84 + t.key + 12), 0.14, 0.6)
  addNoiseHit(buf, ob * bar, 0.6, 0.16, 5200, 0.5) // crash

  // ---- fx: stereo echo taps
  const n = buf.L.length
  const d1 = Math.floor(0.23 * SR), d2 = Math.floor(0.29 * SR), d3 = Math.floor(0.11 * SR)
  for (let i = 0; i < n; i++) {
    const eL = (i >= d1 ? buf.L[i - d1] * 0.2 : 0) + (i >= d3 ? buf.R[i - d3] * 0.07 : 0)
    const eR = (i >= d2 ? buf.R[i - d2] * 0.19 : 0) + (i >= d3 ? buf.L[i - d3] * 0.07 : 0)
    buf.L[i] += eL
    buf.R[i] += eR
  }

  // ---- normalize + fades (louder master than v2: 0.95)
  let peak = 0
  for (let i = 0; i < n; i++) peak = Math.max(peak, Math.abs(buf.L[i]), Math.abs(buf.R[i]))
  const g = peak > 0 ? 0.95 / peak : 1
  const fadeIn = Math.floor(0.25 * SR), fadeOut = Math.floor(1.8 * SR)
  for (let i = 0; i < n; i++) {
    let f = 1
    if (i < fadeIn) f = i / fadeIn
    if (i > n - fadeOut) f = Math.min(f, (n - i) / fadeOut)
    buf.L[i] *= g * f
    buf.R[i] *= g * f
  }
  return { L: buf.L, R: buf.R, dur }
}

/** One bar of the drum kit at pattern `drum`, 4/4, dynamics `dyn` (0..1). */
function drumBar(buf: Bufs, pb: number, drum: TrackDef['drum'], beat: number, dyn: number) {
  if (drum === 'pop') {
    kick(buf, pb, 0.5 * dyn)
    kick(buf, pb + beat * 2, 0.44 * dyn)
    snare(buf, pb + beat, 0.26 * dyn)
    snare(buf, pb + beat * 3, 0.28 * dyn)
    for (let s = 0; s < 8; s++) addNoiseHit(buf, pb + s * beat * 0.5, 0.035, (s % 2 ? 0.062 : 0.04) * dyn, 7000, s % 2 ? 0.62 : 0.38)
  } else if (drum === 'rock') {
    kick(buf, pb, 0.52 * dyn)
    kick(buf, pb + beat * 1.75, 0.4 * dyn)
    kick(buf, pb + beat * 2.5, 0.46 * dyn)
    snare(buf, pb + beat, 0.3 * dyn)
    snare(buf, pb + beat * 3, 0.32 * dyn)
    for (let s = 0; s < 8; s++) addNoiseHit(buf, pb + s * beat * 0.5, 0.03, 0.055 * dyn, 7600, s % 2 ? 0.6 : 0.4)
  } else if (drum === 'parade') {
    // marching: bass drum on 1 & 3, snare rolls
    kick(buf, pb, 0.55 * dyn)
    kick(buf, pb + beat * 2, 0.5 * dyn)
    snare(buf, pb + beat, 0.3 * dyn)
    snare(buf, pb + beat * 3, 0.3 * dyn)
    snare(buf, pb + beat * 3.5, 0.2 * dyn)
    for (let s = 0; s < 8; s++) addNoiseHit(buf, pb + s * beat * 0.5, 0.032, (s % 2 ? 0.05 : 0.035) * dyn, 6800, s % 2 ? 0.6 : 0.4)
  } else {
    // shuffle: swing hats, kick 1 & 3&, snare 2 & 4
    kick(buf, pb, 0.5 * dyn)
    kick(buf, pb + beat * 2.5, 0.42 * dyn)
    snare(buf, pb + beat, 0.27 * dyn)
    snare(buf, pb + beat * 3, 0.29 * dyn)
    const sw = beat * 0.08
    for (let s = 0; s < 4; s++) {
      addNoiseHit(buf, pb + s * beat, 0.035, 0.06 * dyn, 7200, 0.62)
      addNoiseHit(buf, pb + s * beat + beat * 0.5 + sw, 0.03, 0.045 * dyn, 7200, 0.38)
    }
  }
}

// ---------------------------------------------------------------- encode
function encodeTrack(t: TrackDef, L: Float32Array, R: Float32Array, outPath: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const ff = spawn('ffmpeg', [
      '-y', '-f', 's16le', '-ar', String(SR), '-ac', '2', '-i', 'pipe:0',
      '-codec:a', 'libmp3lame', '-b:a', `${BITRATE / 1000}k`, '-id3v2_version', '3',
      '-metadata', `title=${t.en} | ${t.fa}`,
      '-metadata', 'artist=Candy Team | تیم کندی',
      '-metadata', 'album=Color World Happy | دنیای رنگی شاد',
      '-metadata', `track=${t.id}/16`,
      '-metadata', 'date=2026',
      outPath,
    ])
    ff.on('error', reject)
    ff.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`ffmpeg exit ${code}`))))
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
  const last = TRACKS.find((t) => t.targetSec === 0)!
  last.targetSec = Math.max(150, Math.round((ALBUM_TARGET_BYTES - TRACKS.filter((t) => t.targetSec > 0).reduce((a, t) => a + t.targetSec * BYTES_PER_SEC, 0)) / BYTES_PER_SEC))
  console.log(`album target ${ALBUM_TARGET_BYTES} bytes ≈ ${Math.round(ALBUM_TARGET_BYTES / BYTES_PER_SEC)}s; track 16 = ${last.targetSec}s`)

  let totalBytes = 0
  for (const t of TRACKS) {
    const t0 = Date.now()
    process.stdout.write(`[${t.id}/16] ${t.en} (${t.bpm}bpm, ${t.targetSec}s) rendering… `)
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
