import { templatesByCategory } from '../src/lib/templates'
import { STICKMAN_TEMPLATES } from '../src/lib/templates-stickman'
import { CORE_TEMPLATES, EXTRA_TEMPLATES } from '../src/lib/templates-core'
const curated = new Set(STICKMAN_TEMPLATES.map(t => t.id))
const all = templatesByCategory('stickman')
const extras = all.filter(t => !curated.has(t.id))
console.log('extras:', extras.map(t => t.id).join(', '))
const coreStick = CORE_TEMPLATES.filter(t => t.category === 'stickman')
console.log('core stickman ids:', coreStick.map(t => t.id).join(', '))
