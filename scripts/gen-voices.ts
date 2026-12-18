// Generates the Rango voice packs (public/voice/{fa,en}/*.wav -> .mp3) with the
// z-ai TTS SDK + ffmpeg. Resumable: existing mp3s are skipped.
//
// Usage: bun scripts/gen-voices.ts [fa|en|all]
import { execSync } from 'node:child_process'
import { mkdirSync, writeFileSync, unlinkSync, existsSync, statSync } from 'node:fs'
import path from 'node:path'
import ZAI from 'z-ai-web-dev-sdk'
import { VOICE_TEXTS, EN_NUMS } from './voice-texts'

const LANGS = (process.argv[2] === 'en' ? ['en'] : process.argv[2] === 'fa' ? ['fa'] : ['fa', 'en']) as ('fa' | 'en')[]
const BITRATE = '256k'
const VOICE = 'chuichui' // lively & cute — best fit for Rango
const CONCURRENCY = 1

interface Job { lang: 'fa' | 'en'; key: string; text: string }

const jobs: Job[] = []
for (const lang of LANGS) {
  for (const [base, arr] of Object.entries(VOICE_TEXTS.variants)) {
    arr.forEach((text, i) => jobs.push({ lang, key: `${base}${i + 1}`, text }))
  }
  for (const [hex, [fa, en]] of Object.entries(VOICE_TEXTS.colors)) {
    jobs.push({ lang, key: `color-${hex.slice(1).toLowerCase()}`, text: lang === 'fa' ? fa : en })
  }
  for (const [id, [fa, en]] of Object.entries(VOICE_TEXTS.cats)) {
    jobs.push({ lang, key: `cat-${id}`, text: (lang === 'fa' ? fa : en) + '!' })
  }
  for (const [id, [fa, en]] of Object.entries(VOICE_TEXTS.facts)) {
    jobs.push({ lang, key: `fact-${id}`, text: lang === 'fa' ? fa : en })
  }
  VOICE_TEXTS.nums.forEach((faText, i) => {
    jobs.push({ lang, key: `num-${i + 1}`, text: lang === 'fa' ? faText : EN_NUMS[i] })
  })
}

async function tts(zai: Awaited<ReturnType<typeof ZAI.create>>, text: string, out: string): Promise<boolean> {
  for (let attempt = 0; attempt < 10; attempt++) {
    try {
      const res = await zai.audio.tts.create({
        input: text,
        voice: VOICE,
        speed: 1.0,
        response_format: 'wav',
        stream: false,
      })
      const ab = await res.arrayBuffer()
      const buf = Buffer.from(new Uint8Array(ab))
      if (buf.length < 2000) throw new Error(`suspiciously small audio (${buf.length}B)`)
      writeFileSync(out, buf)
      return true
    } catch (e) {
      const msg = String(e)
      const wait = msg.includes('429') ? Math.min(20000 * (attempt + 1), 120000) : 3000 * (attempt + 1)
      console.warn(`  retry ${attempt + 1} for ${path.basename(out)}: ${msg.slice(0, 80)} — wait ${wait}ms`)
      await new Promise((r) => setTimeout(r, wait))
    }
  }
  return false
}

async function main() {
  const zai = await ZAI.create()
  let ok = 0
  let fail = 0
  let skipped = 0

  const queue = [...jobs]
  const workers = Array.from({ length: CONCURRENCY }, async () => {
    while (queue.length) {
      const job = queue.shift()
      if (!job) break
      const dir = path.join(process.cwd(), 'public', 'voice', job.lang)
      mkdirSync(dir, { recursive: true })
      const wav = `/tmp/voice-${job.lang}-${job.key}.wav`
      const mp3 = path.join(dir, `${job.key}.mp3`)
      if (existsSync(mp3) && statSync(mp3).size > 8000) {
        skipped++
        continue
      }
      const done = await tts(zai, job.text, wav)
      if (!done) {
        fail++
        console.error(`✗ ${job.lang}/${job.key}`)
        continue
      }
      try {
        execSync(`ffmpeg -y -v error -i "${wav}" -codec:a libmp3lame -b:a ${BITRATE} -ar 24000 "${mp3}"`)
        unlinkSync(wav)
        ok++
        if (ok % 10 === 0) console.log(`  … ${ok} done, ${queue.length} left`)
      } catch (e) {
        fail++
        console.error(`✗ ffmpeg ${job.lang}/${job.key}: ${String(e).slice(0, 80)}`)
      }
    }
  })
  await Promise.all(workers)

  // manifest of praise/greeting variant groups so playVoice() can rotate them
  for (const lang of LANGS) {
    const manifest: Record<string, string[]> = {}
    for (const [base, arr] of Object.entries(VOICE_TEXTS.variants)) {
      const existing: string[] = []
      arr.forEach((_, i) => {
        const f = path.join(process.cwd(), 'public', 'voice', lang, `${base}${i + 1}.mp3`)
        if (existsSync(f) && statSync(f).size > 8000) existing.push(`${base}${i + 1}`)
      })
      if (existing.length) manifest[base] = existing
    }
    const mf = path.join(process.cwd(), 'public', 'voice', lang, 'manifest.json')
    writeFileSync(mf, JSON.stringify(manifest, null, 2))
    console.log(`manifest → ${mf}`)
  }

  console.log(`finished: ok=${ok} skipped=${skipped} fail=${fail} total=${jobs.length}`)
  if (fail > 0) process.exitCode = 1
}

main()
