// Writes public/voice/{fa,en}/manifest.json listing which voice variant files
// actually exist, so playVoice() can rotate among them. Standalone + idempotent.
//
// Usage: bun scripts/gen-voice-manifest.ts
import { existsSync, statSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { VOICE_TEXTS } from './voice-texts'

for (const lang of ['fa', 'en'] as const) {
  const dir = path.join(process.cwd(), 'public', 'voice', lang)
  const manifest: Record<string, string[]> = {}
  for (const [base, arr] of Object.entries(VOICE_TEXTS.variants)) {
    const existing: string[] = []
    arr.forEach((_, i) => {
      const f = path.join(dir, `${base}${i + 1}.mp3`)
      if (existsSync(f) && statSync(f).size > 8000) existing.push(`${base}${i + 1}`)
    })
    if (existing.length) manifest[base] = existing
  }
  const out = path.join(dir, 'manifest.json')
  writeFileSync(out, JSON.stringify(manifest, null, 2))
  const total = Object.values(manifest).reduce((n, a) => n + a.length, 0)
  console.log(`manifest → ${out} (${total} variants across ${Object.keys(manifest).length} groups)`)
}
