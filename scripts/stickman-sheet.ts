// Render a contact sheet HTML of all STICKMAN_TEMPLATES for visual QA.
import { STICKMAN_TEMPLATES } from '../src/lib/templates-stickman'
import { writeFileSync } from 'fs'

const cells = STICKMAN_TEMPLATES.map(
  (t, i) =>
    `<div class="cell"><div class="svgbox">${t.svg}</div><div class="lbl">${i + 1}. ${t.fa} / ${t.en}<br><span class="id">${t.id}</span></div></div>`,
).join('\n')

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
body{background:#fff;font-family:sans-serif;margin:0;padding:12px}
.grid{display:grid;grid-template-columns:repeat(8,1fr);gap:8px}
.cell{border:1px solid #ddd;border-radius:8px;padding:4px;text-align:center}
.svgbox svg{width:100%;height:auto;display:block}
.lbl{font-size:10px;line-height:1.2;color:#333;direction:ltr}
.lbl .id{color:#999;font-size:8px}
</style></head><body><div class="grid">${cells}</div></body></html>`

writeFileSync('/tmp/game_work/stickman-sheet.html', html)
console.log('wrote /tmp/game_work/stickman-sheet.html with', STICKMAN_TEMPLATES.length, 'drawings')
