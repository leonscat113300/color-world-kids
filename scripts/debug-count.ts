import { templatesByCategory } from '../src/lib/templates'
import { STICKMAN_TEMPLATES } from '../src/lib/templates-stickman'
const curated = new Set(STICKMAN_TEMPLATES.map(t => t.id))
const all = templatesByCategory('stickman')
const gen = all.filter(t => !curated.has(t.id))
console.log('total:', all.length, 'curated:', curated.size, 'gen extras:', gen.length)
console.log('gen ids:', gen.slice(0, 8).map(t => t.id).join(', '))
