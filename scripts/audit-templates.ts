// Audit templates: duplicates + style consistency per category.
import { ALL_TEMPLATES, CATEGORIES } from '../src/lib/templates'

// skeleton: replace all numbers with N, collapse whitespace -> same recipe+different params hash equal
const skeleton = (svg: string): string =>
  svg.replace(/-?\d+(\.\d+)?/g, 'N').replace(/\s+/g, ' ').trim()

const exactHash = (svg: string): string => svg.replace(/\s+/g, ' ').trim()

const crypto = await import('crypto')
const h = (s: string): string => crypto.createHash('md5').update(s).digest('hex').slice(0, 10)

let total = 0
let totalExactDupes = 0
let totalSkeletonDupes = 0
let styleIssues = 0

const report: string[] = []

for (const cat of CATEGORIES) {
  const ts = ALL_TEMPLATES.filter((t) => t.category === cat.id)
  total += ts.length

  // exact duplicates
  const seenExact = new Map<string, string[]>()
  for (const t of ts) {
    const k = h(exactHash(t.svg))
    if (!seenExact.has(k)) seenExact.set(k, [])
    seenExact.get(k)!.push(t.id)
  }
  const exactGroups = [...seenExact.values()].filter((g) => g.length > 1)

  // skeleton duplicates (same structure, different numbers)
  const seenSk = new Map<string, string[]>()
  for (const t of ts) {
    const k = h(skeleton(t.svg))
    if (!seenSk.has(k)) seenSk.set(k, [])
    seenSk.get(k)!.push(t.id)
  }
  const skGroups = [...seenSk.values()].filter((g) => g.length > 1)

  // name duplicates within category
  const names = new Map<string, number>()
  for (const t of ts) names.set(t.fa, (names.get(t.fa) ?? 0) + 1)
  const dupNames = [...names.entries()].filter(([, c]) => c > 1)

  // style scan
  const widths = new Set<string>()
  const inks = new Set<string>()
  const fills = new Set<string>()
  for (const t of ts) {
    for (const m of t.svg.matchAll(/stroke-width="([^"]+)"/g)) widths.add(m[1])
    for (const m of t.svg.matchAll(/stroke="#([^"]+)"/g)) inks.add(m[1])
    for (const m of t.svg.matchAll(/fill="#([^"]+)"/g)) fills.add(m[1])
    if (!t.svg.includes('viewBox="0 0 512 512"')) styleIssues++
  }
  const oddWidths = [...widths].filter((w) => w !== '5' && w !== '6' && w !== '4')
  const oddInks = [...inks].filter((c) => c !== '303030')

  report.push(
    `${cat.id}: count=${ts.length} exactDupGroups=${exactGroups.length} skeletonDupGroups=${skGroups.length} dupNames=${dupNames.length}` +
      ` widths=[${[...widths].join(',')}]${oddWidths.length ? ' ODD:' + oddWidths.join(',') : ''}` +
      `${oddInks.length ? ' ODD-INKS:' + oddInks.join(',') : ''} fills=${fills.size}`
  )
  totalExactDupes += exactGroups.reduce((a, g) => a + g.length, 0)
  totalSkeletonDupes += skGroups.reduce((a, g) => a + g.length - 1, 0)
}

console.log('=== CATEGORY AUDIT ===')
for (const r of report) console.log(r)
console.log(`\nTOTAL drawings: ${total}`)
console.log(`TOTAL drawings involved in EXACT dup groups: ${totalExactDupes}`)
console.log(`TOTAL extra skeleton-duplicate drawings: ${totalSkeletonDupes}`)
console.log(`viewBox style violations: ${styleIssues}`)

// show a few skeleton dup examples
console.log('\n=== SKELETON DUP EXAMPLES (first 12 groups overall) ===')
let shown = 0
for (const cat of CATEGORIES) {
  const ts = ALL_TEMPLATES.filter((t) => t.category === cat.id)
  const seenSk = new Map<string, string[]>()
  for (const t of ts) {
    const k = h(skeleton(t.svg))
    if (!seenSk.has(k)) seenSk.set(k, [])
    seenSk.get(k)!.push(`${t.id}(${t.fa})`)
  }
  for (const g of seenSk.values()) {
    if (g.length > 1 && shown < 12) {
      console.log(`${cat.id}: ${g.join(' | ')}`)
      shown++
    }
  }
}
