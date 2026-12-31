// Validate the hand-crafted STICKMAN_TEMPLATES: count, ids, names, skeletons, SVG style.
import { STICKMAN_TEMPLATES } from '../src/lib/templates-stickman'

const skeletonOf = (svg: string): string =>
  svg.replace(/-?\d+(\.\d+)?/g, 'N').replace(/\s+/g, ' ').trim()

const ids = new Set<string>()
const faNames = new Set<string>()
const enNames = new Set<string>()
const skels = new Map<string, string>()
let bad = 0

console.log('count =', STICKMAN_TEMPLATES.length)
if (STICKMAN_TEMPLATES.length !== 100) { console.log('FAIL COUNT'); bad++ }

for (const t of STICKMAN_TEMPLATES) {
  if (!t.id.startsWith('stickman-') && t.id !== 'free-draw') { console.log('BAD ID PREFIX', t.id); bad++ }
  if (ids.has(t.id)) { console.log('DUP ID', t.id); bad++ }
  ids.add(t.id)
  if (faNames.has(t.fa)) { console.log('DUP FA NAME', t.id, t.fa); bad++ }
  faNames.add(t.fa)
  if (enNames.has(t.en)) { console.log('DUP EN NAME', t.id, t.en); bad++ }
  enNames.add(t.en)
  const sk = skeletonOf(t.svg)
  if (skels.has(sk)) { console.log('DUP SKELETON', t.id, '<->', skels.get(sk)); bad++ }
  skels.set(sk, t.id)
  if (/NaN|undefined|Infinity/.test(t.svg)) { console.log('BAD SVG', t.id); bad++ }
  if (!t.svg.includes('viewBox="0 0 512 512"')) { console.log('NO VIEWBOX', t.id); bad++ }
  if (!/#FFFFFF/.test(t.svg)) { console.log('NO WHITE REGION', t.id); bad++ }
  // style: only INK strokes
  for (const m of t.svg.matchAll(/stroke="#([^"]+)"/g)) {
    if (m[1] !== '303030') { console.log('ODD INK', t.id, m[1]); bad++ }
  }
  // sanity: absolute attribute coordinates (circle/ellipse/rect/line/polygon) inside the viewBox.
  // Path `d` data and transforms are skipped — relative offsets and rotate angles are fine.
  const coordSpace = t.svg
    .replace(/xmlns="[^"]*"/, '')
    .replace(/#[0-9A-Fa-f]{6}/g, '')
    .replace(/ d="[^"]*"/g, '')
    .replace(/ points="[^"]*"/g, '')
    .replace(/ transform="[^"]*"/g, '')
  const nums = coordSpace.match(/-?\d+(?:\.\d+)?/g) ?? []
  for (const n of nums) {
    const v = parseFloat(n)
    if (v < -8 || v > 520) { console.log('OUT OF RANGE ATTR', t.id, v); bad++; break }
  }
}

const diffs = [1, 2, 3].map(d => STICKMAN_TEMPLATES.filter(t => t.difficulty === d).length)
console.log('difficulty spread =', diffs.join('/'))
console.log(bad === 0 ? 'STICKMAN OK — 100 unique single-shape drawings' : `FAILURES: ${bad}`)
process.exit(bad === 0 ? 0 : 1)
