// Procedural children's music album generator.
// Synthesizes 8 gentle, kid-friendly tracks offline (no API) and encodes them
// to MP3 with ffmpeg. Output: public/music/track-1.mp3 ... track-8.mp3
//
// Usage: bun scripts/gen-music.ts
import { execSync } from 'node:child_process'
import { mkdirSync, writeFileSync, unlinkSync, existsSync, statSync } from 'node:fs'
import path from 'node:path'

const SR = 44100
const OUT_DIR = path.join(process.cwd(), 'public', 'music')
mkdirSync(OUT_DIR, { recursive: true })

// ---------------------------------------------------------------- helpers
const midiHz = (m: number) => 440 * Math.pow(2, (m - 69) / 12)
function mulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

interface TrackDef {
  id: number
  name: string
  bpm: number
  targetSec: number
  prog: [number, 0 | 1][] // [root midi (oct 3), 0=maj 1=min] one chord per bar
  lead: 'marimba' | 'pluck' | 'pad' | 'soft-square'
  perc: 'none' | 'soft' | 'march' | 'party'
  seed: number
  melodyDensity: number
}

const TRACKS: TrackDef[] = [
  { id: 1, name: 'Happy Morning',   bpm: 118, targetSec: 224, prog: [[48,0],[53,0],[55,0],[48,0]], lead: 'marimba',     perc: 'soft',  seed: 11, melodyDensity: 0.62 },
  { id: 2, name: 'Sweet Lullaby',   bpm: 76,  targetSec: 230, prog: [[48,0],[45,1],[53,0],[55,0]], lead: 'pad',         perc: 'none',  seed: 22, melodyDensity: 0.42 },
  { id: 3, name: 'Playful Bounce',  bpm: 132, targetSec: 216, prog: [[48,0],[55,0],[45,1],[53,0]], lead: 'pluck',       perc: 'soft',  seed: 33, melodyDensity: 0.7  },
  { id: 4, name: 'Dreamy Clouds',   bpm: 70,  targetSec: 236, prog: [[53,0],[55,0],[48,0],[45,1]], lead: 'pad',         perc: 'none',  seed: 44, melodyDensity: 0.38 },
  { id: 5, name: 'Little Adventure',bpm: 112, targetSec: 220, prog: [[48,0],[53,0],[48,0],[55,0]], lead: 'soft-square', perc: 'march', seed: 55, melodyDensity: 0.58 },
  { id: 6, name: 'Underwater Calm', bpm: 64,  targetSec: 240, prog: [[45,1],[53,0],[48,0],[55,0]], lead: 'pad',         perc: 'none',  seed: 66, melodyDensity: 0.34 },
  { id: 7, name: 'Party Balloons',  bpm: 138, targetSec: 212, prog: [[48,0],[55,0],[53,0],[55,0]], lead: 'marimba',     perc: 'party', seed: 77, melodyDensity: 0.72 },
  { id: 8, name: 'Sunset Garden',   bpm: 96,  targetSec: 226, prog: [[48,0],[52,1],[53,0],[55,0]], lead: 'pluck',       perc: 'soft',  seed: 88, melodyDensity: 0.5  },
  { id: 9, name: 'Rainbow Parade',  bpm: 124, targetSec: 188, prog: [[48,0],[55,0],[53,0],[50,1]], lead: 'marimba',     perc: 'march', seed: 99, melodyDensity: 0.66 },
  { id: 10, name: 'Starry Night',   bpm: 84,  targetSec: 196, prog: [[53,0],[48,0],[55,0],[52,1]], lead: 'pad',         perc: 'soft',  seed: 111, melodyDensity: 0.4 },
]

const CHORD = { 0: [0, 4, 7], 1: [0, 3, 7] } as const
const PENTA = [0, 2, 4, 7, 9]

// ---------------------------------------------------------------- render
function renderTrack(t: TrackDef): Float32Array[] {
  const rnd = mulberry32(t.seed)
  const beat = 60 / t.bpm
  const bar = beat * 4
  const bars = Math.ceil(t.targetSec / bar)
  const dur = bars * bar
  const n = Math.floor(dur * SR)
  const L = new Float32Array(n)
  const R = new Float32Array(n)

  const add = (at: number, len: number, f: (x: number, ph: number) => [number, number], env: (x: number) => number) => {
    const i0 = Math.floor(at * SR)
    const ln = Math.floor(len * SR)
    for (let i = 0; i < ln; i++) {
      const idx = i0 + i
      if (idx < 0 || idx >= n) break
      const x = i / SR
      const ph = 2 * Math.PI * f.length // unused placeholder
      void ph
      const [l, r] = f(x, x)
      const e = env(x / len)
      L[idx] += l * e
      R[idx] += r * e
    }
  }

  // ---- pad: sustained chord tones, wide stereo, slow attack
  const padVoice = (freq: number, at: number, len: number, gain: number, det: number, pan: number) => {
    add(at, len, (x) => {
      const v = Math.sin(2 * Math.PI * (freq + det) * x) + 0.5 * Math.sin(2 * Math.PI * freq * x * 1.003)
      return [v * gain * (1 - pan), v * gain * pan]
    }, (u) => Math.min(1, u * 8) * Math.min(1, (1 - u) * 6))
  }

  // ---- bass: soft sine pluck
  const bass = (freq: number, at: number, gain: number) => {
    add(at, 0.5, (x) => {
      const v = Math.sin(2 * Math.PI * freq * x)
      return [v * gain, v * gain]
    }, (u) => Math.pow(1 - u, 2.2))
  }

  // ---- marimba-ish melodic voice (additive sines, exp decay)
  const melVoice = (freq: number, at: number, gain: number, kind: TrackDef['lead'], pan: number) => {
    let wave: (x: number) => number
    if (kind === 'marimba') wave = (x) => Math.sin(2 * Math.PI * freq * x) + 0.32 * Math.sin(2 * Math.PI * freq * 2 * x) + 0.1 * Math.sin(2 * Math.PI * freq * 3.01 * x)
    else if (kind === 'pluck') wave = (x) => Math.sin(2 * Math.PI * freq * x) + 0.22 * Math.sin(2 * Math.PI * freq * 2 * x)
    else if (kind === 'soft-square') {
      wave = (x2) => 0.7 * 2 * Math.atan(Math.tan(Math.PI * freq * x2)) / Math.PI * 2 + 0.3 * Math.sin(2 * Math.PI * freq * x2)
    } else wave = (x) => Math.sin(2 * Math.PI * freq * x) + 0.4 * Math.sin(2 * Math.PI * (freq * 1.005) * x)
    const dec = kind === 'pad' ? 3.2 : kind === 'pluck' ? 0.55 : 0.5
    const len = kind === 'pad' ? beat * 2.4 : dec + 0.12
    add(at, len, (x) => {
      const v = wave(x)
      return [v * gain * (1 - pan * 0.5), v * gain * (0.5 + pan * 0.5)]
    }, (u) => Math.exp(-u * (kind === 'pad' ? 1.2 : 5.2)) * Math.min(1, u * 60))
  }

  // ---- percussion
  const kick = (at: number, gain: number) => {
    add(at, 0.22, (x) => {
      const f = 160 * Math.exp(-x * 22) + 46
      const v = Math.sin(2 * Math.PI * f * x)
      return [v * gain, v * gain]
    }, (u) => Math.exp(-u * 7))
  }
  const hat = (at: number, gain: number) => {
    add(at, 0.05, (x) => {
      const v = (rnd() * 2 - 1) * Math.exp(-x * 90)
      return [v * gain * 0.7, v * gain]
    }, () => 1)
  }
  const snare = (at: number, gain: number) => {
    add(at, 0.16, (x) => {
      const v = (rnd() * 2 - 1) * 0.6 + Math.sin(2 * Math.PI * 190 * x) * 0.4
      return [v * gain, v * gain]
    }, (u) => Math.exp(-u * 9))
  }

  // ---- compose
  let lastMelMidi = 72
  for (let b = 0; b < bars; b++) {
    const t0 = b * bar
    const [root, isMin] = t.prog[b % t.prog.length]
    const tones = CHORD[isMin]

    // pad chord each bar
    for (const iv of tones) {
      const f = midiHz(root + 12 + iv)
      padVoice(f, t0, bar * 0.98, 0.11, rnd() * 1.6 - 0.8, rnd() * 0.5 + 0.25)
    }
    // bass
    bass(midiHz(root), t0, 0.34)
    bass(midiHz(root), t0 + beat * 2, 0.26)

    // melody: 8th-note grid random walk over pentatonic
    for (let s = 0; s < 8; s++) {
      const at = t0 + s * beat * 0.5
      const barPh = (b % 8) / 8 // slight arch over 8 bars
      const density = t.melodyDensity * (s % 2 === 0 ? 1.15 : 0.8)
      if (rnd() < density) {
        const step = PENTA[Math.floor(rnd() * PENTA.length)]
        const oct = rnd() < 0.22 ? 12 : 0
        let m = root + 24 + step + oct
        // smooth walk
        m = Math.round((m + lastMelMidi * 1.6) / 2.6 + (rnd() * 2 - 1))
        if (m > root + 36) m -= 12
        if (m < root + 19) m += 12
        lastMelMidi = m
        const g = (0.16 + 0.1 * barPh) * (s === 0 ? 1.15 : 1)
        melVoice(midiHz(m), at, g, t.lead, rnd())
        if (rnd() < 0.18) melVoice(midiHz(m + 7), at + beat * 0.5, g * 0.5, t.lead, rnd()) // echo
      }
    }

    // percussion
    if (t.perc === 'soft') {
      kick(t0, 0.2); kick(t0 + beat * 2, 0.16)
      for (let s = 0; s < 8; s++) if (rnd() < 0.6) hat(t0 + s * beat * 0.5, 0.03)
    } else if (t.perc === 'march') {
      kick(t0, 0.24); kick(t0 + beat * 2, 0.2)
      snare(t0 + beat, 0.1); snare(t0 + beat * 3, 0.1)
      for (let s = 0; s < 8; s++) hat(t0 + s * beat * 0.5, 0.035)
    } else if (t.perc === 'party') {
      kick(t0, 0.26); kick(t0 + beat * 1.5, 0.14); kick(t0 + beat * 2, 0.2); kick(t0 + beat * 3.5, 0.12)
      snare(t0 + beat, 0.12); snare(t0 + beat * 3, 0.14)
      for (let s = 0; s < 8; s++) hat(t0 + s * beat * 0.5, 0.045)
    }
  }

  // fade in/out + soft clip
  const fadeIn = SR * 1.5
  const fadeOut = SR * 3
  for (let i = 0; i < n; i++) {
    let g = 1
    if (i < fadeIn) g *= i / fadeIn
    if (i > n - fadeOut) g *= (n - i) / fadeOut
    L[i] = Math.tanh(L[i] * 1.1) * 0.85 * g
    R[i] = Math.tanh(R[i] * 1.1) * 0.85 * g
  }
  return [L, R]
}

// ---------------------------------------------------------------- wav write
function writeWav(file: string, L: Float32Array, R: Float32Array) {
  const n = L.length
  const buf = Buffer.alloc(44 + n * 4)
  buf.write('RIFF', 0); buf.writeUInt32LE(36 + n * 4, 4); buf.write('WAVE', 8)
  buf.write('fmt ', 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22)
  buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34)
  buf.write('data', 36); buf.writeUInt32LE(n * 4, 40)
  for (let i = 0; i < n; i++) {
    buf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(L[i] * 32767))), 44 + i * 4)
    buf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(R[i] * 32767))), 46 + i * 4)
  }
  writeFileSync(file, buf)
}

// ---------------------------------------------------------------- main
for (const t of TRACKS) {
  const mp3 = path.join(OUT_DIR, `track-${t.id}.mp3`)
  if (existsSync(mp3) && statSync(mp3).size > 100000) {
    console.log(`✓ track-${t.id} exists, skip`)
    continue
  }
  console.log(`→ rendering track-${t.id} "${t.name}" (${t.bpm} bpm, ~${t.targetSec}s)…`)
  const [L, R] = renderTrack(t)
  const wav = `/tmp/music-track-${t.id}.wav`
  writeWav(wav, L, R)
  execSync(`ffmpeg -y -v error -i "${wav}" -codec:a libmp3lame -b:a 256k -ar 44100 "${mp3}"`)
  unlinkSync(wav)
  const sz = statSync(mp3).size
  console.log(`  ✓ ${mp3} (${(sz / 1048576).toFixed(1)} MB)`)
}
console.log('done')
