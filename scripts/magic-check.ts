// Validate the hand-crafted MAGIC_TEMPLATES: count, ids, names, skeletons, SVG style.
import { MAGIC_TEMPLATES } from '../src/lib/templates-magic'

const skeletonOf = (svg: string): string =>
  svg.replace(/-?\d+(\.\d+)?/g, 'N').replace(/\s+/g, ' ').trim()

const ids = new Set<string>()
const faNames = new Set<string>()
const enNames = new Set<string>()
const skels = new Map<string, string>()
let bad = 0

console.log('count =', MAGIC_TEMPLATES.length)
if (MAGIC_TEMPLATES.length !== 100) { console.log('FAIL COUNT'); bad++ }

for (const t of MAGIC_TEMPLATES) {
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
}

const diffs = [1, 2, 3].map(d => MAGIC_TEMPLATES.filter(t => t.difficulty === d).length)
console.log('difficulty spread =', diffs.join('/'))
console.log(bad === 0 ? 'MAGIC OK — 100 unique single-shape drawings' : `FAILURES: ${bad}`)
process.exit(bad === 0 ? 0 : 1)
