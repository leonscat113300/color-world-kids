// ============================================================ SHAPES & FREE DRAW
// دسته ۸ «اشکال و نقاشی آزاد» — 100 hand-crafted drawings.
// Rules for this category (user requirement):
//   • every drawing is a DIFFERENT thing (no recipe repeated with variants)
//   • every drawing is a single shape: the object alone, no scene props
//   • no duplicates of any kind inside the category
// Style contract: viewBox "0 0 512 512", colorable regions fill="#FFFFFF",
// fixed details fill="#303030", strokes stroke="#303030" width 5/6 (4 fine).

import { ColoringTemplate, INK, svgWrap, eye, smile, happyMouth, blush } from './template-types'

const W = '#FFFFFF'

// ------------------------------------------------------- local helpers
const P = (d: string, sw = 5, fill = W): string =>
  `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>`

const PN = (d: string, sw = 5): string =>
  `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`

const C = (cx: number, cy: number, r: number, sw = 5, fill = W): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${INK}" stroke-width="${sw}"/>`

const E = (cx: number, cy: number, rx: number, ry: number, sw = 5, fill = W): string =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${INK}" stroke-width="${sw}"/>`

const R = (x: number, y: number, w: number, h: number, rx = 0, sw = 5, fill = W): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''} fill="${fill}" stroke="${INK}" stroke-width="${sw}"/>`

const L = (x1: number, y1: number, x2: number, y2: number, sw = 5): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${INK}" stroke-width="${sw}" stroke-linecap="round"/>`

const DOT = (cx: number, cy: number, r = 5): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${INK}" stroke="none"/>`

const PG = (pts: Array<[number, number]>, sw = 5, fill = W): string =>
  `<polygon points="${pts.map(([x, y]) => `${x},${y}`).join(' ')}" fill="${fill}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>`

const mk = (
  id: string,
  fa: string,
  en: string,
  difficulty: 1 | 2 | 3,
  body: string,
): ColoringTemplate => ({ id, fa, en, category: 'shapes', difficulty, svg: svgWrap(body) })

// =================================================================
// SHAPE BUDDIES 1-20
// =================================================================

const SHAPES_BUDDIES: ColoringTemplate[] = [
  // 1 — circle buddy
  mk('shapes-circle-buddy', 'دایره‌ی خوشحال', 'Happy Circle', 1,
    C(256, 266, 140, 6) +
    eye(216, 240, 15) + eye(296, 240, 15) +
    smile(256, 278, 52, 28) +
    blush(192, 280, 12) + blush(320, 280, 12) +
    PN('M 166 190 C 180 172 200 160 222 154', 4),
  ),

  // 2 — square buddy
  mk('shapes-square-buddy', 'مربع خوشحال', 'Happy Square', 1,
    R(130, 140, 252, 252, 18, 6) +
    eye(216, 232, 15) + eye(296, 232, 15) +
    smile(256, 270, 52, 28) +
    blush(192, 272, 12) + blush(320, 272, 12) +
    PN('M 150 168 L 172 168 L 172 190', 4),
  ),

  // 3 — triangle buddy
  mk('shapes-triangle-buddy', 'مثلث خوشحال', 'Happy Triangle', 1,
    PG([[256, 96], [110, 400], [402, 400]], 6) +
    eye(216, 290, 15) + eye(296, 290, 15) +
    smile(256, 326, 52, 28) +
    blush(192, 326, 12) + blush(320, 326, 12) +
    PN('M 256 96 L 256 150', 5),
  ),

  // 4 — rectangle buddy
  mk('shapes-rectangle-buddy', 'مستطیل خوشحال', 'Happy Rectangle', 1,
    R(106, 190, 300, 190, 16, 6) +
    eye(216, 258, 14) + eye(296, 258, 14) +
    smile(256, 294, 50, 26) +
    blush(192, 296, 12) + blush(320, 296, 12) +
    PN('M 126 214 L 148 214 M 126 234 L 148 234', 4),
  ),

  // 5 — oval buddy
  mk('shapes-oval-buddy', 'بیضی خوشحال', 'Happy Oval', 1,
    E(256, 266, 118, 158, 6) +
    eye(216, 240, 15) + eye(296, 240, 15) +
    smile(256, 278, 52, 28) +
    blush(192, 280, 12) + blush(320, 280, 12) +
    PN('M 350 180 C 368 200 376 224 376 246', 4),
  ),

  // 6 — star buddy
  mk('shapes-star-buddy', 'ستاره‌ی خوشحال', 'Happy Star', 1,
    (() => {
      const pts: string[] = []
      for (let i = 0; i < 10; i++) {
        const rad = i % 2 === 0 ? 170 : 72
        const a = (Math.PI / 5) * i - Math.PI / 2
        pts.push(`${(256 + rad * Math.cos(a)).toFixed(1)},${(276 + rad * Math.sin(a)).toFixed(1)}`)
      }
      return `<polygon points="${pts.join(' ')}" fill="#FFFFFF" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`
    })() +
    eye(222, 258, 14) + eye(290, 258, 14) +
    smile(256, 290, 46, 24) +
    blush(200, 296, 11) + blush(312, 296, 11) +
    PN('M 256 106 L 256 140', 5),
  ),

  // 7 — heart buddy
  mk('shapes-heart-buddy', 'قلب خوشحال', 'Happy Heart', 1,
    P('M 256 430 C 170 380 96 310 88 232 C 82 160 130 106 196 106 C 230 106 254 124 256 148 C 258 124 282 106 316 106 C 382 106 430 160 424 232 C 416 310 342 380 256 430 Z', 6) +
    eye(216, 226, 15) + eye(296, 226, 15) +
    smile(256, 262, 50, 26) +
    blush(190, 268, 12) + blush(322, 268, 12) +
    PN('M 256 148 C 256 168 256 186 256 200', 4),
  ),

  // 8 — diamond buddy
  mk('shapes-diamond-buddy', 'لوزی خوشحال', 'Happy Diamond', 1,
    PG([[256, 106], [400, 266], [256, 426], [112, 266]], 6) +
    eye(224, 246, 14) + eye(288, 246, 14) +
    smile(256, 280, 46, 24) +
    blush(206, 286, 11) + blush(306, 286, 11) +
    PN('M 220 180 L 256 214 L 292 180', 4),
  ),

  // 9 — pentagon buddy
  mk('shapes-pentagon-buddy', 'پنج‌ضلعی خوشحال', 'Happy Pentagon', 1,
    PG([[256, 106], [406, 214], [348, 390], [164, 390], [106, 214]], 6) +
    eye(220, 240, 14) + eye(292, 240, 14) +
    smile(256, 274, 48, 25) +
    blush(198, 280, 11) + blush(314, 280, 11) +
    DOT(256, 160, 7) + DOT(256, 190, 7) + DOT(256, 220, 7),
  ),

  // 10 — hexagon buddy
  mk('shapes-hexagon-buddy', 'شش‌ضلعی خوشحال', 'Happy Hexagon', 1,
    PG([[176, 156], [336, 156], [406, 276], [336, 396], [176, 396], [106, 276]], 6) +
    eye(220, 260, 14) + eye(292, 260, 14) +
    smile(256, 294, 48, 25) +
    blush(198, 300, 11) + blush(314, 300, 11) +
    PN('M 176 156 L 176 396 M 336 156 L 336 396', 4),
  ),

  // 11 — octagon buddy
  mk('shapes-octagon-buddy', 'هشت‌ضلعی خوشحال', 'Happy Octagon', 1,
    PG([[190, 120], [322, 120], [406, 204], [406, 336], [322, 420], [190, 420], [106, 336], [106, 204]], 6) +
    eye(220, 254, 14) + eye(292, 254, 14) +
    smile(256, 288, 48, 25) +
    blush(198, 294, 11) + blush(314, 294, 11) +
    PN('M 190 120 L 106 204 M 322 120 L 406 204 M 406 336 L 322 420 M 190 420 L 106 336', 4),
  ),

  // 12 — crescent buddy
  mk('shapes-crescent-buddy', 'هلال خوشحال', 'Happy Crescent', 1,
    P('M 300 120 A 160 160 0 1 0 300 412 A 128 128 0 1 1 300 120 Z', 6) +
    eye(214, 236, 14) + eye(282, 224, 14) +
    smile(250, 274, 44, 22) +
    blush(196, 274, 11) +
    DOT(300, 120, 7),
  ),

  // 13 — drop buddy
  mk('shapes-drop-buddy', 'قطره‌ی خوشحال', 'Happy Drop', 1,
    P('M 256 90 C 220 150 168 220 156 292 C 146 366 192 428 256 428 C 320 428 366 366 356 292 C 344 220 292 150 256 90 Z', 6) +
    eye(222, 268, 14) + eye(290, 268, 14) +
    smile(256, 302, 46, 24) +
    blush(204, 308, 11) + blush(308, 308, 11) +
    PN('M 226 150 C 214 172 204 196 196 220', 4),
  ),

  // 14 — plus buddy
  mk('shapes-plus-buddy', 'به‌علاوه‌ی خوشحال', 'Happy Plus', 1,
    P('M 216 110 L 296 110 L 296 196 L 382 196 L 382 276 L 296 276 L 296 362 L 216 362 L 216 276 L 130 276 L 130 196 L 216 196 Z', 6) +
    eye(232, 214, 13) + eye(280, 214, 13) +
    smile(256, 240, 40, 20) +
    PN('M 236 140 L 276 140 M 256 120 L 256 160', 4),
  ),

  // 15 — trapezoid buddy
  mk('shapes-trapezoid-buddy', 'ذوزنقه‌ی خوشحال', 'Happy Trapezoid', 1,
    PG([[166, 160], [346, 160], [426, 400], [86, 400]], 6) +
    eye(222, 264, 14) + eye(290, 264, 14) +
    smile(256, 298, 46, 24) +
    PN('M 166 160 L 346 160', 5) +
    DOT(256, 190, 7),
  ),

  // 16 — semicircle buddy
  mk('shapes-semicircle-buddy', 'نیم‌دایره‌ی خوشحال', 'Happy Semicircle', 1,
    P('M 106 360 A 150 150 0 0 1 406 360 Z', 6) +
    eye(216, 260, 14) + eye(296, 260, 14) +
    smile(256, 296, 48, 25) +
    blush(192, 300, 11) + blush(320, 300, 11) +
    PN('M 106 360 L 406 360', 5),
  ),

  // 17 — ring buddy
  mk('shapes-ring-buddy', 'حلقه‌ی خوشحال', 'Happy Ring', 1,
    C(256, 276, 150, 6) +
    C(256, 276, 80, 5) +
    eye(214, 200, 13) + eye(298, 200, 13) +
    smile(256, 142, 40, 20) +
    blush(178, 230, 10) + blush(334, 230, 10),
  ),

  // 18 — arch buddy
  mk('shapes-arch-buddy', 'طاق خوشحال', 'Happy Arch', 1,
    P('M 120 430 L 120 260 C 120 160 180 106 256 106 C 332 106 392 160 392 260 L 392 430 Z', 6) +
    eye(220, 262, 14) + eye(292, 262, 14) +
    smile(256, 296, 46, 24) +
    PN('M 120 340 L 392 340', 5) +
    PN('M 176 430 L 176 340 M 336 430 L 336 340', 4),
  ),

  // 19 — shield buddy
  mk('shapes-shield-buddy', 'سپر خوشحال', 'Happy Shield', 1,
    P('M 256 96 L 400 140 L 400 280 C 400 370 340 430 256 452 C 172 430 112 370 112 280 L 112 140 Z', 6) +
    eye(220, 240, 14) + eye(292, 240, 14) +
    smile(256, 274, 46, 24) +
    PN('M 132 168 L 380 168', 4) +
    DOT(256, 400, 7),
  ),

  // 20 — six-point star
  mk('shapes-hexagram-buddy', 'ستاره‌ی شش‌پر', 'Six-Point Star', 1,
    (() => {
      const pts: string[] = []
      for (let i = 0; i < 12; i++) {
        const rad = i % 2 === 0 ? 170 : 78
        const a = (Math.PI / 6) * i - Math.PI / 2
        pts.push(`${(256 + rad * Math.cos(a)).toFixed(1)},${(276 + rad * Math.sin(a)).toFixed(1)}`)
      }
      return `<polygon points="${pts.join(' ')}" fill="#FFFFFF" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`
    })() +
    eye(228, 262, 13) + eye(284, 262, 13) +
    smile(256, 290, 40, 20) +
    DOT(256, 130, 6),
  ),
]

// =================================================================
// PATTERNS 21-34
// =================================================================

const SHAPES_PATTERNS: ColoringTemplate[] = [
  // 21 — checkerboard
  mk('shapes-checkerboard', 'صفحه‌ی شطرنجی', 'Checkerboard', 2,
    (() => {
      let s = ''
      const size = 64
      for (let r = 0; r < 6; r++) {
        for (let c = 0; c < 6; c++) {
          if ((r + c) % 2 === 0) {
            s += `<rect x="${86 + c * size}" y="${94 + r * size}" width="${size}" height="${size}" fill="#FFFFFF" stroke="${INK}" stroke-width="4"/>`
          }
        }
      }
      s += `<rect x="86" y="94" width="384" height="384" fill="none" stroke="${INK}" stroke-width="6"/>`
      return s
    })(),
  ),

  // 22 — brick wall
  mk('shapes-brick-wall', 'دیوار آجری', 'Brick Wall', 2,
    (() => {
      let s = ''
      for (let r = 0; r < 6; r++) {
        const y = 106 + r * 56
        const offset = r % 2 === 0 ? 0 : 56
        for (let c = -1; c < 5; c++) {
          const x = 96 + c * 112 + offset
          const x1 = Math.max(x, 96)
          const x2 = Math.min(x + 112, 416)
          if (x2 > x1) {
            s += `<rect x="${x1}" y="${y}" width="${x2 - x1}" height="56" fill="#FFFFFF" stroke="${INK}" stroke-width="4"/>`
          }
        }
      }
      s += `<rect x="96" y="106" width="320" height="336" fill="none" stroke="${INK}" stroke-width="6"/>`
      return s
    })(),
  ),

  // 23 — honeycomb
  mk('shapes-honeycomb', 'لانه‌ی زنبور', 'Honeycomb', 2,
    (() => {
      let s = ''
      const hex = (cx: number, cy: number, r: number) => {
        const pts: string[] = []
        for (let i = 0; i < 6; i++) {
          const a = (Math.PI / 3) * i
          pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`)
        }
        return `<polygon points="${pts.join(' ')}" fill="#FFFFFF" stroke="${INK}" stroke-width="4"/>`
      }
      const r = 44
      for (let row = 0; row < 5; row++) {
        for (let col = 0; col < 5; col++) {
          const cx = 128 + col * (r * 1.5)
          const cy = 120 + row * (r * 1.73) + (col % 2 === 0 ? 0 : 38)
          if (cx < 480 && cy < 500) s += hex(cx, cy, r)
        }
      }
      return s
    })(),
  ),

  // 24 — zigzag pattern
  mk('shapes-zigzag', 'نقش زیگزاگ', 'Zigzag Pattern', 1,
    R(76, 96, 370, 400, 8, 6) +
    PN('M 86 160 L 156 110 L 226 160 L 296 110 L 366 160 L 436 110', 5) +
    PN('M 86 240 L 156 190 L 226 240 L 296 190 L 366 240 L 436 190', 5) +
    PN('M 86 320 L 156 270 L 226 320 L 296 270 L 366 320 L 436 270', 5) +
    PN('M 86 400 L 156 350 L 226 400 L 296 350 L 366 400 L 436 350', 5) +
    PN('M 86 480 L 156 430 L 226 480 L 296 430 L 366 480 L 436 430', 5) +
    R(76, 96, 370, 400, 8, 6, 'none'),
  ),

  // 25 — wave pattern
  mk('shapes-waves', 'نقش موج', 'Wave Pattern', 1,
    R(76, 110, 380, 384, 8, 6) +
    PN('M 86 150 C 126 120 166 120 206 150 C 246 180 286 180 326 150 C 366 120 406 120 446 150', 5) +
    PN('M 86 230 C 126 200 166 200 206 230 C 246 260 286 260 326 230 C 366 200 406 200 446 230', 5) +
    PN('M 86 310 C 126 280 166 280 206 310 C 246 340 286 340 326 310 C 366 280 406 280 446 310', 5) +
    PN('M 86 390 C 126 360 166 360 206 390 C 246 420 286 420 326 390 C 366 360 406 360 446 390', 5) +
    PN('M 86 470 C 126 440 166 440 206 470 C 246 500 286 500 326 470 C 366 440 406 440 446 470', 5) +
    R(76, 110, 380, 384, 8, 6, 'none'),
  ),

  // 26 — stripe pattern
  mk('shapes-stripes', 'راه‌راه', 'Stripe Pattern', 1,
    R(96, 96, 56, 352, 0, 4) + R(176, 96, 56, 352, 0, 4) + R(256, 96, 56, 352, 0, 4) + R(336, 96, 56, 352, 0, 4) +
    R(86, 86, 340, 372, 8, 6, 'none'),
  ),

  // 27 — polka dots
  mk('shapes-polka-dots', 'خال‌خالی', 'Polka Dots', 1,
    C(140, 150, 26, 4) + C(240, 130, 22, 4) + C(340, 156, 24, 4) + C(430, 128, 20, 4) +
    C(110, 250, 22, 4) + C(210, 236, 26, 4) + C(310, 252, 20, 4) + C(410, 240, 24, 4) +
    C(150, 350, 24, 4) + C(250, 336, 20, 4) + C(350, 352, 26, 4) + C(436, 340, 18, 4) +
    C(120, 442, 20, 4) + C(220, 438, 24, 4) + C(320, 444, 22, 4) + C(420, 436, 24, 4) +
    R(76, 96, 384, 376, 8, 6, 'none'),
  ),

  // 28 — patchwork quilt
  mk('shapes-patchwork', 'لحاف وصالی', 'Patchwork Quilt', 3,
    R(96, 106, 160, 168, 0, 5) + R(256, 106, 160, 168, 0, 5) +
    R(96, 274, 160, 168, 0, 5) + R(256, 274, 160, 168, 0, 5) +
    (() => {
      let s = ''
      for (let i = 0; i < 3; i++) {
        s += `<rect x="${118 + i * 44}" y="128" width="28" height="124" fill="#FFFFFF" stroke="${INK}" stroke-width="4"/>`
      }
      return s
    })() +
    PG([[276, 128], [336, 128], [306, 168]], 4) + PG([[336, 128], [396, 128], [366, 168]], 4) + PG([[276, 168], [336, 168], [306, 208]], 4) + PG([[336, 168], [396, 168], [366, 208]], 4) + PG([[276, 208], [336, 208], [306, 248]], 4) + PG([[336, 208], [396, 208], [366, 248]], 4) +
    C(136, 318, 22, 4) + C(176, 318, 22, 4) + C(216, 318, 22, 4) + C(136, 358, 22, 4) + C(176, 358, 22, 4) + C(216, 358, 22, 4) + C(136, 398, 22, 4) + C(176, 398, 22, 4) + C(216, 398, 22, 4) +
    (() => {
      let s = ''
      for (let i = 0; i < 4; i++) {
        s += `<line x1="${272 + i * 38}" y1="290" x2="${272 + i * 38}" y2="426" stroke="${INK}" stroke-width="4"/>`
      }
      return s
    })() +
    PN('M 272 358 L 400 358', 4) +
    R(96, 106, 320, 336, 0, 6, 'none'),
  ),

  // 29 — plaid pattern
  mk('shapes-tartan', 'چهارخانه', 'Plaid Pattern', 2,
    R(106, 116, 90, 320, 0, 4) + R(246, 116, 90, 320, 0, 4) + R(386, 116, 40, 320, 0, 4) +
    R(86, 136, 360, 80, 0, 4) + R(86, 276, 360, 80, 0, 4) + R(86, 406, 360, 40, 0, 4) +
    PN('M 196 136 L 196 436 M 336 136 L 336 436', 4) +
    R(86, 116, 360, 320, 0, 6, 'none'),
  ),

  // 30 — scale pattern
  mk('shapes-scallop', 'نقش فلس', 'Scale Pattern', 2,
    R(66, 76, 380, 360, 10, 6) +
    PN('M 86 170 A 46 46 0 0 1 178 170 A 46 46 0 0 1 270 170 A 46 46 0 0 1 362 170', 5) +
    PN('M 132 170 A 46 46 0 0 1 224 170 A 46 46 0 0 1 316 170 A 46 46 0 0 1 408 170', 5) +
    PN('M 86 260 A 46 46 0 0 1 178 260 A 46 46 0 0 1 270 260 A 46 46 0 0 1 362 260', 5) +
    PN('M 132 260 A 46 46 0 0 1 224 260 A 46 46 0 0 1 316 260 A 46 46 0 0 1 408 260', 5) +
    PN('M 86 350 A 46 46 0 0 1 178 350 A 46 46 0 0 1 270 350 A 46 46 0 0 1 362 350', 5) +
    PN('M 132 350 A 46 46 0 0 1 224 350 A 46 46 0 0 1 316 350 A 46 46 0 0 1 408 350', 5) +
    PN('M 86 440 A 46 46 0 0 1 178 440 A 46 46 0 0 1 270 440 A 46 46 0 0 1 362 440', 5) +
    PN('M 132 440 A 46 46 0 0 1 224 440 A 46 46 0 0 1 316 440 A 46 46 0 0 1 408 440', 5),
  ),

  // 31 — diamond pattern
  mk('shapes-diamond-pattern', 'نقش لوزی', 'Diamond Pattern', 2,
    PG([[166, 130], [226, 190], [166, 250], [106, 190]], 4) +
    PG([[306, 130], [366, 190], [306, 250], [246, 190]], 4) +
    PG([[446, 130], [506, 190], [446, 250], [386, 190]], 4) +
    PG([[166, 270], [226, 330], [166, 390], [106, 330]], 4) +
    PG([[306, 270], [366, 330], [306, 390], [246, 330]], 4) +
    PG([[446, 270], [506, 330], [446, 390], [386, 330]], 4) +
    PG([[166, 410], [226, 470], [166, 530], [106, 470]], 4) +
    PG([[306, 410], [366, 470], [306, 530], [246, 470]], 4) +
    PG([[446, 410], [506, 470], [446, 530], [386, 470]], 4) +
    DOT(166, 190, 6) + DOT(306, 190, 6) + DOT(446, 190, 6) + DOT(166, 330, 6) + DOT(306, 330, 6) + DOT(446, 330, 6),
  ),

  // 32 — bubble pattern
  mk('shapes-bubble-pattern', 'نقش حباب', 'Bubble Pattern', 1,
    C(150, 160, 40, 4) + C(250, 130, 30, 4) + C(340, 170, 46, 4) + C(430, 140, 26, 4) +
    C(120, 280, 28, 4) + C(220, 260, 44, 4) + C(320, 300, 30, 4) + C(420, 270, 38, 4) +
    C(160, 400, 34, 4) + C(260, 420, 26, 4) + C(350, 400, 40, 4) + C(440, 430, 24, 4) +
    PN('M 130 140 C 136 132 144 128 152 128 M 330 140 C 340 132 352 130 362 132 M 240 234 C 246 228 254 226 260 226 M 140 380 C 146 374 154 372 160 372', 4),
  ),

  // 33 — sunburst pattern
  mk('shapes-sunburst', 'نقش خورشیدی', 'Sunburst Pattern', 2,
    (() => {
      let s = ''
      for (let i = 0; i < 12; i++) {
        const a = (Math.PI / 6) * i
        const x1 = 256 + 80 * Math.cos(a)
        const y1 = 276 + 80 * Math.sin(a)
        const x2 = 256 + 150 * Math.cos(a - 0.12)
        const y2 = 276 + 150 * Math.sin(a - 0.12)
        const x3 = 256 + 190 * Math.cos(a)
        const y3 = 276 + 190 * Math.sin(a)
        const x4 = 256 + 150 * Math.cos(a + 0.12)
        const y4 = 276 + 150 * Math.sin(a + 0.12)
        s += `<polygon points="${x1.toFixed(1)},${y1.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)} ${x3.toFixed(1)},${y3.toFixed(1)} ${x4.toFixed(1)},${y4.toFixed(1)}" fill="#FFFFFF" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`
      }
      return s
    })() +
    C(256, 276, 72, 6) +
    C(256, 276, 44, 4) +
    DOT(256, 276, 7),
  ),

]

// =================================================================
// MANDALAS & MAZES 35-43
// =================================================================

const SHAPES_MANDALAS: ColoringTemplate[] = [
  // 35 — bullseye target
  mk('shapes-target', 'نشانه‌ی تیراندازی', 'Bullseye Target', 1,
    C(256, 266, 190, 6) +
    C(256, 266, 140, 5) +
    C(256, 266, 92, 5) +
    C(256, 266, 46, 5) +
    DOT(256, 266, 12) +
    PN('M 256 76 L 256 106 M 256 426 L 256 456 M 66 266 L 96 266 M 416 266 L 446 266', 4),
  ),

  // 36 — flower mandala
  mk('shapes-flower-mandala', 'ماندالای گل', 'Flower Mandala', 3,
    (() => {
      let s = ''
      for (let i = 0; i < 12; i++) {
        const a = (Math.PI * 2 / 12) * i
        const cx = 256 + 118 * Math.cos(a)
        const cy = 266 + 118 * Math.sin(a)
        const deg = (a * 180 / Math.PI + 90).toFixed(1)
        s += `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="26" ry="58" transform="rotate(${deg} ${cx.toFixed(1)} ${cy.toFixed(1)})" fill="#FFFFFF" stroke="${INK}" stroke-width="4"/>`
      }
      return s
    })() +
    C(256, 266, 74, 5) +
    C(256, 266, 40, 4) +
    DOT(256, 266, 8) +
    (() => {
      let s = ''
      for (let i = 0; i < 12; i++) {
        const a = (Math.PI * 2 / 12) * i + Math.PI / 12
        const x = 256 + 56 * Math.cos(a)
        const y = 266 + 56 * Math.sin(a)
        s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7" fill="#FFFFFF" stroke="${INK}" stroke-width="4"/>`
      }
      return s
    })(),
  ),

  // 37 — star mandala
  mk('shapes-star-mandala', 'ماندالای ستاره', 'Star Mandala', 3,
    (() => {
      let s = ''
      for (let i = 0; i < 8; i++) {
        const a = (Math.PI * 2 / 8) * i - Math.PI / 2
        const x1 = 256 + 56 * Math.cos(a)
        const y1 = 266 + 56 * Math.sin(a)
        const x2 = 256 + 180 * Math.cos(a - 0.16)
        const y2 = 266 + 180 * Math.sin(a - 0.16)
        const x3 = 256 + 210 * Math.cos(a)
        const y3 = 266 + 210 * Math.sin(a)
        const x4 = 256 + 180 * Math.cos(a + 0.16)
        const y4 = 266 + 180 * Math.sin(a + 0.16)
        s += `<polygon points="${x1.toFixed(1)},${y1.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)} ${x3.toFixed(1)},${y3.toFixed(1)} ${x4.toFixed(1)},${y4.toFixed(1)}" fill="#FFFFFF" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`
      }
      return s
    })() +
    C(256, 266, 52, 5) +
    C(256, 266, 24, 4) +
    DOT(256, 266, 7),
  ),

  // 38 — petal mandala
  mk('shapes-petal-mandala', 'ماندالای گلبرگ', 'Petal Mandala', 3,
    (() => {
      let s = ''
      for (let i = 0; i < 8; i++) {
        const a = (Math.PI * 2 / 8) * i
        const tipX = 256 + 190 * Math.cos(a)
        const tipY = 266 + 190 * Math.sin(a)
        const midX = 256 + 130 * Math.cos(a + 0.24)
        const midY = 266 + 130 * Math.sin(a + 0.24)
        const midX2 = 256 + 130 * Math.cos(a - 0.24)
        const midY2 = 266 + 130 * Math.sin(a - 0.24)
        const baseX = 256 + 52 * Math.cos(a)
        const baseY = 266 + 52 * Math.sin(a)
        s += `<path d="M ${baseX.toFixed(1)} ${baseY.toFixed(1)} Q ${midX.toFixed(1)} ${midY.toFixed(1)} ${tipX.toFixed(1)} ${tipY.toFixed(1)} Q ${midX2.toFixed(1)} ${midY2.toFixed(1)} ${baseX.toFixed(1)} ${baseY.toFixed(1)} Z" fill="#FFFFFF" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`
      }
      return s
    })() +
    C(256, 266, 58, 5) +
    C(256, 266, 30, 4) +
    PN('M 256 208 C 240 230 232 254 236 278', 4),
  ),

  // 39 — geometric mandala
  mk('shapes-geometric-mandala', 'ماندالای هندسی', 'Geometric Mandala', 3,
    (() => {
      const hex = (r: number, rot: number, sw: number, fill: string) => {
        const pts: string[] = []
        for (let i = 0; i < 6; i++) {
          const a = (Math.PI / 3) * i + rot
          pts.push(`${(256 + r * Math.cos(a)).toFixed(1)},${(266 + r * Math.sin(a)).toFixed(1)}`)
        }
        return `<polygon points="${pts.join(' ')}" fill="${fill}" stroke="${INK}" stroke-width="${sw}"/>`
      }
      return hex(180, 0, 6, '#FFFFFF') + hex(140, Math.PI / 6, 5, '#FFFFFF') + hex(100, 0, 5, '#FFFFFF') + hex(60, Math.PI / 6, 5, '#FFFFFF')
    })() +
    C(256, 266, 28, 4) +
    DOT(256, 266, 8) +
    (() => {
      let s = ''
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI / 3) * i + Math.PI / 6
        const x = 256 + 120 * Math.cos(a)
        const y = 266 + 120 * Math.sin(a)
        s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9" fill="#FFFFFF" stroke="${INK}" stroke-width="4"/>`
      }
      return s
    })(),
  ),

  // 40 — circle maze
  mk('shapes-circle-maze', 'هزارتوی گرد', 'Circle Maze', 3,
    PN('M 146 266 A 110 110 0 1 1 256 376', 5) +
    PN('M 256 76 A 190 190 0 1 1 76 266', 5) +
    PN('M 366 266 A 110 110 0 1 1 256 156', 5) +
    PN('M 256 156 A 110 110 0 0 0 146 266', 5) +
    PN('M 76 266 A 190 190 0 0 0 256 456', 5) +
    C(256, 266, 26, 5) +
    DOT(256, 266, 7) +
    DOT(256, 76, 8) + DOT(256, 456, 8) +
    PN('M 86 166 C 110 140 140 118 176 104', 4),
  ),

  // 41 — square maze
  mk('shapes-square-maze', 'هزارتوی مربعی', 'Square Maze', 3,
    R(106, 106, 300, 300, 0, 6) +
    PN('M 166 106 L 166 226 L 286 226 M 286 106 L 286 166 M 106 286 L 166 286 L 166 346 M 286 226 L 286 286 L 406 286 M 346 106 L 346 166 M 106 166 L 136 166', 5) +
    PN('M 226 286 L 226 406 L 346 406 M 346 346 L 286 346', 5) +
    DOT(166, 136, 8) + DOT(376, 376, 8) +
    PN('M 166 136 L 196 136', 4),
  ),

  // 42 — spiral doodle
  mk('shapes-spiral', 'مارپیچ', 'Spiral Doodle', 2,
    PN('M 256 266 C 276 246 306 250 316 276 C 330 312 296 346 256 340 C 202 332 176 276 190 226 C 206 166 276 140 330 168 C 396 202 412 292 366 352 C 314 420 212 428 148 372 C 76 310 70 190 134 120 C 156 96 184 80 216 72', 6) +
    DOT(256, 266, 8) +
    C(216, 66, 12, 5) +
    DOT(216, 66, 5),
  ),

  // 43 — nested squares
  mk('shapes-nested-squares', 'مربع‌های تودرتو', 'Nested Squares', 2,
    R(96, 106, 320, 320, 0, 6) +
    (() => {
      const sq = (r: number, rot: number, sw: number) => {
        const pts: string[] = []
        for (let i = 0; i < 4; i++) {
          const a = (Math.PI / 2) * i + rot
          pts.push(`${(256 + r * Math.cos(a)).toFixed(1)},${(266 + r * Math.sin(a)).toFixed(1)}`)
        }
        return `<polygon points="${pts.join(' ')}" fill="#FFFFFF" stroke="${INK}" stroke-width="${sw}"/>`
      }
      return sq(158, Math.PI / 4, 5) + sq(112, 0, 5) + sq(76, Math.PI / 4, 5) + sq(42, 0, 5)
    })() +
    DOT(256, 266, 8),
  ),

  // 44 — nested triangles
  mk('shapes-nested-triangles', 'مثلث‌های تودرتو', 'Nested Triangles', 2,
    PG([[256, 76], [446, 396], [66, 396]], 6) +
    PG([[256, 136], [396, 366], [116, 366]], 5) +
    PG([[256, 196], [346, 336], [166, 336]], 5) +
    PG([[256, 256], [296, 306], [216, 306]], 5) +
    DOT(256, 306, 8) +
    PN('M 256 76 L 256 136', 4),
  ),
]

// =================================================================
// CRAFT & TOYS 45-64
// =================================================================

const SHAPES_CRAFT: ColoringTemplate[] = [
  // 45 — tangram puzzle
  mk('shapes-tangram', 'پازل تانگرام', 'Tangram Puzzle', 3,
    P('M 106 106 L 406 106 L 106 406 Z', 5) +
    P('M 406 106 L 406 406 L 256 406 L 256 256 Z', 5) +
    P('M 106 406 L 256 406 L 181 481 L 106 406 Z', 4) +
    P('M 256 406 L 331 406 L 256 331 Z', 4) +
    P('M 106 256 L 181 256 L 106 331 Z', 4) +
    P('M 106 256 L 181 181 L 256 256 L 181 331 Z', 4) +
    P('M 256 256 L 331 331 L 256 406 Z', 4) +
    PN('M 106 106 L 406 406', 4),
  ),

  // 46 — origami crane
  mk('shapes-origami-crane', 'درنای کاغذی', 'Origami Crane', 3,
    PG([[96, 300], [256, 220], [216, 300]], 5) +
    P('M 216 300 L 256 220 L 300 286 L 268 320 Z', 5) +
    P('M 268 320 L 300 286 L 356 336 L 316 356 Z', 5) +
    P('M 316 356 L 356 336 L 372 396 L 336 392 Z', 5) +
    PG([[256, 220], [300, 150], [340, 230]], 5) +
    PN('M 256 220 L 268 320 M 216 300 L 316 356 M 340 230 L 372 396', 4) +
    PN('M 300 150 L 340 230 M 256 220 L 300 150', 4) +
    DOT(372, 396, 6),
  ),

  // 47 — paper boat
  mk('shapes-paper-boat', 'قایق کاغذی', 'Paper Boat', 2,
    P('M 96 330 L 416 330 L 340 430 L 172 430 Z', 6) +
    P('M 96 330 C 160 300 200 260 256 260 C 312 260 352 300 416 330 Z', 5) +
    PN('M 256 260 L 256 330 M 176 300 L 336 300', 4) +
    PN('M 172 430 L 190 452 M 340 430 L 322 452', 5) +
    PN('M 130 380 C 150 374 172 372 192 376 M 320 376 C 340 372 362 374 382 380', 4),
  ),

  // 48 — origami frog
  mk('shapes-origami-frog', 'قورباغه‌ی کاغذی', 'Origami Frog', 2,
    P('M 150 300 C 150 260 190 230 256 230 C 322 230 362 260 362 300 C 362 344 322 372 256 372 C 190 372 150 344 150 300 Z', 5) +
    PG([[150, 300], [200, 300], [160, 356]], 4) +
    PG([[362, 300], [312, 300], [352, 356]], 4) +
    P('M 216 230 L 256 196 L 296 230 Z', 5) +
    PG([[196, 230], [236, 230], [216, 200]], 4) +
    PG([[276, 230], [316, 230], [296, 200]], 4) +
    PN('M 256 196 L 256 372 M 216 200 L 200 230 M 296 200 L 312 230', 4) +
    DOT(238, 292, 7) + DOT(274, 292, 7) +
    PN('M 244 322 C 252 316 260 316 268 322', 4),
  ),

  // 49 — paper fan
  mk('shapes-paper-fan', 'بادبزن کاغذی', 'Paper Fan', 2,
    P('M 136 340 C 136 240 190 170 256 170 C 322 170 376 240 376 340 C 340 330 320 326 296 326 C 270 326 242 330 216 336 C 192 340 168 342 136 340 Z', 6) +
    PN('M 256 170 L 176 336 M 256 170 L 216 338 M 256 170 L 256 340 M 256 170 L 296 338 M 256 170 L 336 336', 4) +
    PN('M 176 250 C 210 238 302 238 336 250 M 156 300 C 210 286 302 286 356 300', 4) +
    C(256, 170, 14, 5) +
    DOT(256, 170, 5) +
    PN('M 216 336 C 212 350 210 366 212 380 M 296 338 C 300 352 302 366 300 380', 5),
  ),

  // 50 — pinwheel
  mk('shapes-pinwheel', 'بادبادک چرخان', 'Pinwheel', 2,
    PG([[256, 166], [340, 130], [290, 216]], 5) +
    PG([[256, 166], [292, 82], [206, 132]], 5) +
    PG([[256, 166], [172, 202], [222, 116]], 5) +
    PG([[256, 166], [220, 250], [306, 200]], 5) +
    C(256, 166, 18, 5) +
    DOT(256, 166, 6) +
    PN('M 256 184 L 256 440', 6) +
    PG([[256, 380], [296, 400], [256, 420]], 4) +
    PN('M 236 460 C 250 454 266 454 276 460', 4),
  ),

  // 51 — rainbow kite
  mk('shapes-kite', 'بادبادک خوش‌رنگ', 'Rainbow Kite', 2,
    PG([[256, 86], [376, 226], [256, 366], [136, 226]], 6) +
    PN('M 256 86 L 256 366 M 136 226 L 376 226', 5) +
    PN('M 256 86 L 166 136 L 256 186 M 256 186 L 346 136 L 256 86', 4) +
    PN('M 256 366 C 240 400 230 430 232 460', 5) +
    PG([[232, 470], [252, 482], [232, 494], [212, 482]], 4) +
    PG([[226, 396], [244, 408], [226, 420], [208, 408]], 4) +
    PN('M 136 226 C 116 250 108 280 112 308', 4),
  ),

  // 52 — rubik's cube
  mk('shapes-rubiks-cube', 'مکعب روبیک', "Rubik's Cube", 3,
    P('M 150 170 L 286 170 L 286 306 L 150 306 Z', 5) +
    P('M 286 170 L 356 120 L 356 256 L 286 306 Z', 5) +
    P('M 150 306 L 286 306 L 356 256 L 356 256 L 220 256 L 150 306 Z', 5) +
    PN('M 196 170 L 196 306 M 246 170 L 246 306 M 150 216 L 286 216 M 150 262 L 286 262', 4) +
    PN('M 312 156 L 312 260 M 336 140 L 336 246 M 286 216 L 356 188', 4) +
    PN('M 180 282 L 310 232 M 214 294 L 340 246', 4) +
    PN('M 150 170 L 220 120 M 220 120 L 356 120', 4),
  ),

  // 53 — block tower
  mk('shapes-block-tower', 'برج بلوک‌ها', 'Block Tower', 1,
    R(186, 330, 140, 110, 6, 6) +
    R(206, 240, 100, 90, 6, 5) +
    R(226, 160, 60, 80, 6, 5) +
    PG([[256, 130], [286, 160], [226, 160]], 5) +
    PN('M 186 385 L 326 385 M 206 285 L 306 285 M 226 200 L 286 200', 4) +
    DOT(226, 360, 7) + DOT(286, 360, 7) + DOT(256, 265, 6) +
    DOT(256, 180, 5),
  ),

  // 54 — color marbles
  mk('shapes-marbles', 'تیله‌های رنگی', 'Color Marbles', 1,
    C(170, 300, 92, 6) +
    C(340, 360, 74, 6) +
    C(300, 190, 62, 6) +
    PN('M 130 260 C 146 240 172 228 196 230 M 312 340 C 324 326 340 318 356 318 M 276 156 C 288 144 304 138 320 140', 4) +
    PN('M 150 330 C 170 336 196 336 214 328 M 320 400 C 336 402 352 398 364 390', 4) +
    DOT(170, 300, 8) + DOT(340, 360, 7) + DOT(300, 190, 6) +
    PN('M 96 452 L 420 452', 5),
  ),

  // 55 — spinning top
  mk('shapes-spinning-top', 'فرفره', 'Spinning Top', 1,
    P('M 190 170 C 190 150 220 136 256 136 C 292 136 322 150 322 170 C 322 200 300 224 282 240 L 230 240 C 212 224 190 200 190 170 Z', 6) +
    P('M 230 240 L 282 240 C 296 266 302 292 300 316 L 212 316 C 210 292 216 266 230 240 Z', 5) +
    PG([[232, 316], [280, 316], [256, 356]], 5) +
    PN('M 256 356 L 256 380', 5) +
    DOT(256, 380, 7) +
    PN('M 256 108 L 256 136', 5) +
    C(256, 100, 12, 5) +
    PN('M 196 130 C 186 124 178 116 172 106 M 316 130 C 326 124 334 116 340 106', 4) +
    PN('M 170 430 C 200 424 230 422 256 422 C 282 422 312 424 342 430', 4),
  ),

  // 56 — yo-yo
  mk('shapes-yoyo', 'یویو', 'Yo-Yo', 1,
    C(256, 300, 130, 6) +
    C(256, 300, 64, 5) +
    C(256, 300, 24, 4) +
    PN('M 186 250 C 202 234 226 224 250 222 M 326 250 C 310 234 286 224 262 222', 4) +
    PN('M 256 170 C 252 130 250 90 252 50', 5) +
    PG([[236, 50], [276, 50], [256, 22]], 5) +
    PN('M 170 380 C 190 396 220 404 256 404 C 292 404 322 396 342 380', 4),
  ),

  // 57 — fortune teller
  mk('shapes-fortune-teller', 'چی‌توی کاغذی', 'Fortune Teller', 3,
    P('M 106 106 L 406 106 L 406 406 L 106 406 Z', 5) +
    PG([[106, 106], [256, 106], [106, 256]], 5) +
    PG([[256, 106], [406, 106], [406, 256]], 5) +
    PG([[406, 256], [406, 406], [256, 406]], 5) +
    PG([[106, 256], [256, 256], [256, 406]], 5) +
    PN('M 106 106 L 406 406 M 406 106 L 106 406', 4) +
    DOT(181, 181, 7) + DOT(331, 181, 7) + DOT(331, 331, 7) + DOT(181, 331, 7) +
    PN('M 256 106 L 256 456 M 106 256 L 66 256 M 406 256 L 446 256', 5),
  ),

  // 58 — bubble wand
  mk('shapes-bubble-wand', 'حباب‌ساز', 'Bubble Wand', 1,
    C(256, 160, 92, 6) +
    C(256, 160, 52, 5) +
    C(256, 160, 22, 4) +
    PN('M 256 252 L 256 430', 6) +
    R(240, 430, 32, 44, 6, 5) +
    C(180, 60, 18, 4) + C(320, 70, 22, 4) + C(390, 160, 16, 4) + C(120, 110, 14, 4) +
    PN('M 170 50 C 176 44 184 42 192 44 M 308 58 C 316 52 326 52 334 56', 4),
  ),

  // 59 — play dough
  mk('shapes-playdough', 'خمیر بازی', 'Play Dough', 2,
    P('M 166 190 C 162 160 186 136 216 136 L 296 136 C 326 136 350 160 346 190 L 340 230 L 172 230 Z', 6) +
    P('M 172 230 L 340 230 L 356 420 C 358 442 342 458 320 458 L 192 458 C 170 458 154 442 156 420 Z', 6) +
    R(206, 280, 100, 60, 8, 5) +
    PN('M 226 300 C 236 292 248 290 256 296 M 266 316 C 276 310 288 312 294 318', 4) +
    PG([[176, 480], [216, 480], [196, 444]], 4) +
    C(306, 476, 22, 4) +
    E(266, 480, 26, 12, 4) +
    PN('M 176 190 C 200 182 312 182 336 190', 4),
  ),

  // 60 — rubber stamp
  mk('shapes-stamp', 'مهر بازی', 'Rubber Stamp', 2,
    P('M 180 120 C 180 92 212 72 256 72 C 300 72 332 92 332 120 L 332 190 L 180 190 Z', 6) +
    R(164, 190, 184, 44, 6, 5) +
    P('M 156 234 L 356 234 C 368 234 376 242 376 254 L 376 300 C 376 312 368 320 356 320 L 156 320 C 144 320 136 312 136 300 L 136 254 C 136 242 144 234 156 234 Z', 6) +
    PN('M 180 120 L 180 190 M 332 120 L 332 190 M 256 72 L 256 190', 4) +
    DOT(256, 140, 10) +
    PN('M 200 276 L 312 276 M 200 294 L 280 294', 4) +
    PN('M 150 380 C 180 374 210 374 240 380 M 280 380 C 310 374 340 374 364 380', 4),
  ),

  // 61 — paper doll chain
  mk('shapes-paper-doll-chain', 'زنجیره‌ی عروسک کاغذی', 'Paper Doll Chain', 3,
    (() => {
      let s = ''
      for (let i = 0; i < 4; i++) {
        const x = 76 + i * 100
        s += `<circle cx="${x + 40}" cy="150" r="34" fill="#FFFFFF" stroke="${INK}" stroke-width="5"/>`
        s += `<path d="M ${x} 250 C ${x} 218 ${x + 16} 196 ${x + 40} 196 C ${x + 64} 196 ${x + 80} 218 ${x + 80} 250 L ${x + 80} 330 L ${x + 62} 330 L ${x + 62} 300 L ${x + 46} 330 L ${x + 34} 330 L ${x + 34} 300 L ${x + 18} 330 L ${x} 330 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`
        s += `<path d="M ${x} 250 L ${x - 10} 200 M ${x + 80} 250 L ${x + 90} 200" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`
      }
      return s
    })() +
    PN('M 76 106 L 456 106', 4) +
    PN('M 116 136 C 124 130 132 128 140 130 M 216 136 C 224 130 232 128 240 130 M 316 136 C 324 130 332 128 340 130 M 416 136 C 424 130 432 128 440 130', 4),
  ),

  // 62 — dominoes
  mk('shapes-dominoes', 'دومینو', 'Dominoes', 1,
    R(136, 120, 110, 220, 8, 6) +
    PN('M 136 230 L 246 230', 4) +
    DOT(191, 165, 11) + DOT(191, 165, 11) +
    DOT(166, 275, 9) + DOT(216, 275, 9) +
    R(290, 170, 110, 220, 8, 6) +
    PN('M 290 280 L 400 280', 4) +
    DOT(320, 205, 9) + DOT(345, 230, 9) + DOT(370, 205, 9) +
    DOT(345, 340, 10) +
    PN('M 96 452 L 440 452', 5),
  ),

  // 63 — kaleidoscope
  mk('shapes-kaleidoscope', 'کالیدوسکوپ', 'Kaleidoscope', 3,
    C(256, 266, 120, 6) +
    (() => {
      let s = ''
      for (let i = 0; i < 8; i++) {
        const a = (Math.PI * 2 / 8) * i
        const x1 = 256 + 44 * Math.cos(a)
        const y1 = 266 + 44 * Math.sin(a)
        const x2 = 256 + 104 * Math.cos(a - 0.22)
        const y2 = 266 + 104 * Math.sin(a - 0.22)
        s += `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)} L 256 266 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`
        const dx = 150 * Math.cos(a)
        const dy = 150 * Math.sin(a)
        s += `<circle cx="${(256 + dx).toFixed(1)}" cy="${(266 + dy).toFixed(1)}" r="12" fill="#FFFFFF" stroke="${INK}" stroke-width="4"/>`
        s += `<circle cx="${(256 + dx * 0.62).toFixed(1)}" cy="${(266 + dy * 0.62).toFixed(1)}" r="6" fill="${INK}" stroke="none"/>`
      }
      return s
    })() +
    R(344, 236, 96, 60, 8, 5) +
    R(440, 252, 24, 28, 4, 5),
  ),

  // 64 — pom-pom
  mk('shapes-pompom', 'پم‌پم بافت', 'Pom-Pom', 1,
    P('M 256 130 C 276 106 312 108 328 134 C 356 122 386 142 384 172 C 412 180 424 212 406 236 C 430 254 428 292 400 304 C 412 332 394 362 364 362 C 366 392 336 412 310 398 C 294 424 256 426 238 402 C 210 418 176 400 178 370 C 148 368 132 336 150 312 C 128 292 132 258 158 246 C 142 218 158 186 190 184 C 194 152 232 138 256 130 Z', 6) +
    PN('M 190 184 C 200 200 206 218 208 236 M 328 134 C 322 152 318 170 318 188 M 406 236 C 390 246 372 252 354 252 M 310 398 C 302 382 298 364 298 348 M 178 370 C 192 364 206 362 220 364', 4) +
    PN('M 256 240 C 270 252 280 270 282 290 M 226 300 C 240 310 250 324 254 340', 5) +
    PN('M 256 400 C 254 424 254 448 256 470', 5) +
    C(256, 470, 14, 5) +
    DOT(256, 470, 5),
  ),
]

// =================================================================
// DOODLES & SYMBOLS 65-82
// =================================================================

const SHAPES_DOODLES: ColoringTemplate[] = [
  // 65 — smiley face
  mk('shapes-smiley', 'صورتک خندان', 'Smiley Face', 1,
    C(256, 266, 150, 6) +
    DOT(206, 226, 13) + DOT(306, 226, 13) +
    PN('M 176 310 C 216 356 296 356 336 310', 6) +
    PN('M 150 190 C 168 170 192 158 218 156 M 362 190 C 344 170 320 158 294 156', 4),
  ),

  // 66 — speech bubble
  mk('shapes-speech-bubble', 'حباب گفتار', 'Speech Bubble', 1,
    P('M 106 116 C 96 90 116 66 146 66 L 386 66 C 412 66 430 88 426 112 L 416 266 C 412 292 392 306 366 306 L 226 306 L 150 416 L 162 306 C 134 306 116 292 114 266 Z', 6) +
    DOT(180, 186, 12) + DOT(256, 186, 12) + DOT(332, 186, 12) +
    PN('M 130 100 C 140 92 152 88 166 88 M 380 100 C 372 92 360 88 348 88', 4),
  ),

  // 67 — thought bubble
  mk('shapes-thought-bubble', 'حباب فکر', 'Thought Bubble', 1,
    C(180, 150, 44, 5) + C(260, 120, 52, 5) + C(340, 150, 44, 5) +
    C(160, 210, 40, 5) + C(256, 192, 56, 5) + C(344, 212, 38, 5) +
    P('M 120 200 C 112 236 132 268 168 278 C 206 288 310 288 348 278 C 382 268 400 238 394 204 C 380 232 340 246 300 248 C 260 250 180 246 144 234 C 132 228 124 214 120 200 Z', 6) +
    C(180, 350, 26, 5) + C(140, 410, 18, 5) +
    DOT(196, 130, 6) + DOT(286, 106, 6) + DOT(356, 138, 6) + DOT(238, 182, 6) + DOT(322, 186, 6),
  ),

  // 68 — curly arrow
  mk('shapes-arrow-doodle', 'فلش پیچان', 'Curly Arrow', 2,
    PN('M 96 420 C 96 340 130 260 190 210 C 250 160 330 150 396 180', 6) +
    PG([[420, 190], [372, 160], [378, 216]], 5) +
    PN('M 140 380 C 146 356 158 334 176 316 M 226 250 C 240 236 258 226 276 220', 4) +
    C(96, 430, 14, 5) +
    DOT(96, 430, 5) +
    PN('M 60 120 C 74 116 90 118 102 126', 4),
  ),

  // 69 — ribbon banner
  mk('shapes-banner', 'روبان بنر', 'Ribbon Banner', 2,
    P('M 96 190 L 416 190 L 416 290 L 96 290 Z', 6) +
    P('M 96 190 L 46 210 L 76 240 L 46 270 L 96 290 Z', 5) +
    P('M 416 190 L 466 210 L 436 240 L 466 270 L 416 290 Z', 5) +
    PN('M 116 240 L 396 240', 4) +
    PG([[150, 224], [162, 240], [150, 256]], 4) +
    PG([[362, 224], [374, 240], [362, 256]], 4) +
    PN('M 116 214 L 396 214 M 116 266 L 396 266', 4),
  ),

  // 70 — hand print
  mk('shapes-hand-print', 'کف دست', 'Hand Print', 1,
    P('M 186 260 C 186 230 186 200 186 170 C 186 150 216 150 216 170 L 216 240 L 220 240 L 220 130 C 220 110 250 110 250 130 L 250 236 L 254 236 L 254 120 C 254 100 284 100 284 120 L 284 244 L 288 244 L 288 160 C 288 140 318 140 318 160 L 318 280 C 318 300 312 316 302 328 L 302 420 L 202 420 L 202 330 C 192 316 186 292 186 260 Z', 6) +
    PN('M 226 300 C 240 294 260 294 274 300 M 216 340 C 232 332 264 332 280 340', 4) +
    PN('M 202 420 L 302 420', 5),
  ),

  // 71 — foot print
  mk('shapes-foot-print', 'کف پا', 'Foot Print', 1,
    P('M 200 150 C 194 110 220 80 258 80 C 298 80 322 112 318 152 C 314 190 310 230 310 270 C 310 310 302 350 296 390 C 292 420 284 440 262 440 C 240 440 226 420 224 396 C 220 356 212 320 206 280 C 202 236 202 190 200 150 Z', 6) +
    C(160, 110, 18, 5) + C(146, 160, 18, 5) + C(148, 210, 17, 5) + C(162, 258, 16, 5) + C(184, 296, 15, 5) +
    PN('M 230 160 C 228 200 228 240 230 280 M 288 160 C 290 200 290 240 288 280', 4) +
    PN('M 230 380 C 250 374 274 374 294 380', 4),
  ),

  // 72 — puzzle piece
  mk('shapes-puzzle-piece', 'تکه‌ی پازل', 'Puzzle Piece', 2,
    P('M 156 146 L 256 146 C 250 120 268 100 292 100 C 316 100 334 120 328 146 L 406 146 L 406 246 C 432 240 452 258 452 282 C 452 306 432 324 406 318 L 406 416 L 306 416 C 312 442 294 462 270 462 C 246 462 228 442 234 416 L 156 416 L 156 318 C 130 324 110 306 110 282 C 110 258 130 240 156 246 Z', 6) +
    DOT(200, 200, 9) + DOT(256, 240, 9) + DOT(220, 300, 9) + DOT(290, 350, 9) + DOT(180, 370, 9) +
    PN('M 176 380 C 200 372 236 374 260 386', 4),
  ),

  // 73 — gemstone
  mk('shapes-gem', 'سنگ گوهر', 'Gemstone', 2,
    P('M 166 130 L 346 130 L 430 230 L 256 440 L 82 230 Z', 6) +
    PG([[166, 130], [211, 130], [256, 190], [256, 130]], 4) +
    PG([[256, 130], [256, 190], [301, 130], [346, 130]], 4) +
    PN('M 82 230 L 430 230 M 256 190 L 256 440 M 166 130 L 256 440 M 346 130 L 256 440', 4) +
    PN('M 190 176 L 322 176', 4),
  ),

  // 74 — question buddy
  mk('shapes-question-buddy', 'علامت سوال خوشحال', 'Happy Question Mark', 2,
    P('M 166 130 C 166 90 206 62 256 62 C 312 62 352 98 352 148 C 352 190 326 214 296 236 C 278 250 268 262 268 282 L 268 330 L 224 330 L 224 274 C 224 240 244 218 268 198 C 288 180 296 168 296 152 C 296 128 280 112 254 112 C 230 112 212 128 212 152 L 166 152 Z', 6) +
    eye(222, 96, 11) + eye(284, 96, 11) +
    smile(252, 106, 30, 14) +
    C(246, 420, 34, 6) +
    DOT(246, 420, 8),
  ),

  // 75 — exclamation buddy
  mk('shapes-exclamation-buddy', 'علامت تعجب خوشحال', 'Happy Exclamation', 1,
    P('M 232 96 C 232 76 244 62 262 62 C 280 62 292 76 292 96 C 292 130 288 170 284 210 C 282 240 280 270 278 300 L 236 300 C 234 270 232 240 230 210 C 226 170 232 130 232 96 Z', 6) +
    eye(244, 110, 11) + eye(280, 110, 11) +
    smile(262, 132, 28, 13) +
    C(258, 400, 40, 6) +
    DOT(258, 400, 9),
  ),

  // 76 — gift tag
  mk('shapes-gift-tag', 'برچسب هدیه', 'Gift Tag', 2,
    P('M 146 106 L 386 106 C 412 106 430 124 430 146 L 430 400 C 430 422 412 440 386 440 L 146 440 C 120 440 102 422 102 400 L 102 146 C 102 124 120 106 146 106 Z', 6) +
    C(166, 146, 18, 5) +
    PN('M 166 128 L 166 164 M 148 146 L 184 146', 4) +
    PN('M 166 128 C 200 92 250 76 300 80', 4) +
    DOT(300, 80, 7) +
    PG([[216, 250], [296, 250], [296, 300], [216, 300]], 4) +
    PN('M 236 230 L 296 230 M 216 275 L 296 275 M 236 320 L 296 320', 4) +
    PG([[356, 230], [376, 250], [356, 270], [336, 250]], 4),
  ),

  // 77 — paint splat
  mk('shapes-splat', 'لکه‌ی رنگ', 'Paint Splat', 1,
    P('M 150 200 C 130 160 160 120 204 126 C 216 96 262 90 284 116 C 316 92 364 112 366 148 C 404 150 428 186 410 216 C 440 240 432 286 398 296 C 412 330 388 364 354 358 C 352 392 314 410 288 390 C 264 416 220 410 208 380 C 172 396 136 368 146 336 C 116 326 108 288 134 268 C 122 244 132 216 150 200 Z', 6) +
    PN('M 204 126 C 212 146 218 168 220 190 M 366 148 C 354 166 344 188 338 210 M 398 296 C 380 306 360 312 340 312 M 208 380 C 218 362 230 348 246 338', 4) +
    PN('M 240 220 C 258 210 280 210 298 220 M 230 280 C 250 270 280 270 302 282', 5) +
    C(450, 130, 20, 4) + C(480, 200, 14, 4) + C(80, 120, 16, 4) + C(60, 330, 18, 4) + C(120, 460, 14, 4) + C(430, 420, 16, 4),
  ),

  // 78 — doodle frame
  mk('shapes-doodle-frame', 'قاب نقاشی', 'Doodle Frame', 2,
    R(116, 136, 280, 280, 12, 6) +
    R(146, 166, 220, 220, 8, 4) +
    PN('M 116 136 C 96 116 96 96 116 76 C 136 56 156 56 176 76', 5) +
    PN('M 396 136 C 416 116 416 96 396 76 C 376 56 356 56 336 76', 5) +
    PN('M 116 416 C 96 436 96 456 116 476 C 136 496 156 496 176 476', 5) +
    PN('M 396 416 C 416 436 416 456 396 476 C 376 496 356 496 336 476', 5) +
    C(146, 166, 10, 4) + C(366, 166, 10, 4) + C(146, 386, 10, 4) + C(366, 386, 10, 4) +
    PN('M 166 216 C 190 196 220 190 250 196 M 266 340 C 292 332 320 336 342 352', 4),
  ),

  // 79 — swirl doodle
  mk('shapes-swirl', 'چرخش پیچان', 'Swirl Doodle', 2,
    PN('M 256 266 C 276 266 286 286 276 302 C 262 326 228 322 212 296 C 192 264 216 220 256 216 C 310 210 348 258 338 310 C 326 376 252 404 192 376 C 116 340 92 244 136 174 C 182 100 292 84 366 132 C 448 186 464 300 406 378', 6) +
    C(256, 266, 16, 5) +
    DOT(256, 266, 6) +
    PN('M 406 378 C 390 398 370 414 348 424', 5) +
    C(348, 430, 12, 5),
  ),

  // 80 — balloon dog
  mk('shapes-balloon-dog', 'سگ بادکنکی', 'Balloon Dog', 3,
    E(256, 300, 96, 46, 5) +
    E(176, 384, 34, 62, 5) + E(230, 396, 32, 58, 5) + E(290, 396, 32, 58, 5) + E(342, 384, 34, 62, 5) +
    P('M 340 274 C 356 250 384 240 406 252 C 414 258 418 268 416 278 L 400 296 C 380 306 356 300 344 286 Z', 5) +
    E(416, 240, 34, 30, 5) +
    PG([[444, 216], [470, 196], [466, 236]], 4) +
    P('M 160 268 C 148 244 150 216 170 200 C 186 190 208 192 220 206 L 234 240 C 230 262 216 276 198 278 Z', 5) +
    E(160, 176, 30, 26, 5) +
    PN('M 176 154 C 182 142 194 134 208 134 M 342 274 C 350 262 362 256 376 258', 4) +
    PN('M 256 254 C 268 250 282 250 294 254', 4),
  ),

  // 81 — igloo
  mk('shapes-igloo', 'کلبه‌ی برفی', 'Igloo', 2,
    P('M 86 420 C 86 280 156 170 256 170 C 356 170 426 280 426 420 Z', 6) +
    PN('M 106 260 C 150 232 200 218 256 218 C 312 218 362 232 406 260', 5) +
    PN('M 96 330 C 146 306 200 296 256 296 C 312 296 366 306 416 330', 5) +
    PN('M 86 380 C 146 360 200 352 256 352 C 312 352 366 360 426 380', 5) +
    PN('M 176 170 C 170 220 168 270 172 320 M 336 170 C 342 220 344 270 340 320', 4) +
    P('M 206 420 C 206 370 228 340 256 340 C 284 340 306 370 306 420 Z', 5) +
    PN('M 106 420 L 406 420', 5),
  ),

  // 82 — tent
  mk('shapes-tent', 'چادر کمپ', 'Tent', 2,
    PG([[256, 96], [456, 440], [56, 440]], 6) +
    PN('M 256 96 L 256 30', 5) +
    PG([[256, 96], [270, 30], [242, 30]], 5) +
    P('M 256 200 L 326 440 L 186 440 Z', 5) +
    PN('M 256 200 L 256 120', 4) +
    PN('M 156 380 C 176 374 196 374 216 380 M 296 380 C 316 374 336 374 356 380', 4) +
    DOT(256, 480, 7),
  ),
]

// =================================================================
// SOLIDS, PIXEL & PRACTICE 83-100
// =================================================================

const SHAPES_EXTRA: ColoringTemplate[] = [
  // 83 — pyramid
  mk('shapes-pyramid', 'هرم', 'Pyramid', 2,
    P('M 256 96 L 456 430 L 106 430 Z', 6) +
    P('M 256 96 L 456 430 L 306 430 Z', 5) +
    PN('M 256 96 L 306 430', 4) +
    PN('M 156 330 C 176 326 196 326 216 330 M 256 210 C 270 206 284 206 296 210', 4) +
    PN('M 76 430 L 486 430', 5) +
    C(256, 66, 14, 5),
  ),

  // 84 — cylinder buddy
  mk('shapes-cylinder-buddy', 'استوانه‌ی خوشحال', 'Happy Cylinder', 2,
    E(256, 156, 130, 44, 6) +
    P('M 126 156 L 126 386 C 126 412 182 434 256 434 C 330 434 386 412 386 386 L 386 156', 5) +
    E(256, 386, 130, 44, 5) +
    eye(216, 260, 13) + eye(296, 260, 13) +
    smile(256, 292, 44, 22) +
    PN('M 126 156 C 126 176 182 192 256 192 C 330 192 386 176 386 156', 4),
  ),

  // 85 — cone buddy
  mk('shapes-cone-buddy', 'مخروط خوشحال', 'Happy Cone', 1,
    P('M 256 106 L 376 386 L 136 386 Z', 6) +
    E(256, 386, 120, 40, 5) +
    eye(230, 260, 13) + eye(286, 260, 13) +
    smile(258, 292, 40, 20) +
    PN('M 256 106 L 256 170', 5) +
    PN('M 190 330 C 230 322 290 322 326 330', 4),
  ),

  // 86 — cube buddy
  mk('shapes-cube-buddy', 'مکعب خوشحال', 'Happy Cube', 2,
    P('M 146 196 L 296 196 L 296 346 L 146 346 Z', 6) +
    P('M 146 196 L 206 136 L 356 136 L 296 196 Z', 5) +
    P('M 296 196 L 356 136 L 356 286 L 296 346 Z', 5) +
    eye(200, 250, 12) + eye(260, 250, 12) +
    smile(230, 284, 38, 19) +
    PN('M 146 240 L 296 240', 4) +
    DOT(256, 166, 6) + DOT(326, 166, 6) + DOT(326, 246, 6),
  ),

  // 87 — pixel heart
  mk('shapes-pixel-heart', 'قلب پیکسلی', 'Pixel Heart', 2,
    (() => {
      let s = ''
      const cell = 38
      const rows = [
        [1, 2, 5, 6],
        [0, 1, 2, 3, 4, 5, 6, 7],
        [0, 1, 2, 3, 4, 5, 6, 7],
        [0, 1, 2, 3, 4, 5, 6, 7],
        [1, 2, 3, 4, 5, 6],
        [2, 3, 4, 5],
        [3, 4],
      ]
      rows.forEach((cols, r) => {
        cols.forEach((c) => {
          s += `<rect x="${128 + c * cell}" y="${116 + r * cell}" width="${cell}" height="${cell}" fill="#FFFFFF" stroke="${INK}" stroke-width="4"/>`
        })
      })
      return s
    })(),
  ),

  // 88 — pixel star
  mk('shapes-pixel-star', 'ستاره‌ی پیکسلی', 'Pixel Star', 2,
    (() => {
      let s = ''
      const cell = 38
      const rows = [
        [3, 4],
        [3, 4],
        [0, 1, 2, 3, 4, 5, 6, 7],
        [2, 3, 4, 5],
        [2, 3, 4, 5],
        [1, 2, 3, 4, 5, 6],
        [0, 1, 5, 6],
        [1, 2, 5, 6],
        [2, 3, 4, 5],
      ]
      rows.forEach((cols, r) => {
        cols.forEach((c) => {
          s += `<rect x="${128 + c * cell}" y="${80 + r * cell}" width="${cell}" height="${cell}" fill="#FFFFFF" stroke="${INK}" stroke-width="4"/>`
        })
      })
      return s
    })(),
  ),

  // 89 — alphabet block
  mk('shapes-alphabet-block', 'بلوک الفبا', 'Alphabet Block', 2,
    R(146, 166, 220, 220, 10, 6) +
    PN('M 146 166 L 186 126 L 406 126 L 366 166 M 366 166 L 366 386 L 406 386 L 406 126 M 146 386 L 186 346 L 406 346', 5) +
    PN('M 216 216 L 216 336 M 216 216 L 266 216 L 286 236 L 286 266 L 266 286 L 216 286', 6) +
    DOT(176, 196, 6) + DOT(326, 196, 6) + DOT(326, 366, 6) +
    PN('M 166 216 C 176 210 186 210 196 216', 4),
  ),

  // 90 — geoboard
  mk('shapes-geoboard', 'تخته‌ی کشی', 'Geoboard', 2,
    R(126, 126, 260, 260, 10, 6) +
    (() => {
      let s = ''
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 5; c++) {
          s += `<circle cx="${166 + c * 45}" cy="${166 + r * 45}" r="7" fill="#FFFFFF" stroke="${INK}" stroke-width="4"/>`
        }
      }
      return s
    })() +
    PN('M 166 166 L 346 166 L 256 346 Z', 5) +
    PN('M 166 346 L 256 256 L 346 346', 5) +
    PN('M 166 256 L 346 256', 5),
  ),

  // 91 — pattern blocks
  mk('shapes-pattern-blocks', 'بلوک‌های الگو', 'Pattern Blocks', 2,
    (() => {
      const hex = (cx: number, cy: number, r: number) => {
        const pts: string[] = []
        for (let i = 0; i < 6; i++) {
          const a = (Math.PI / 3) * i
          pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`)
        }
        return `<polygon points="${pts.join(' ')}" fill="#FFFFFF" stroke="${INK}" stroke-width="5"/>`
      }
      return hex(256, 256, 90)
    })() +
    PG([[256, 166], [312, 200], [256, 234], [200, 200]], 4) +
    PG([[312, 200], [368, 234], [312, 268], [256, 234]], 4) +
    PG([[256, 234], [312, 268], [256, 302], [200, 268]], 4) +
    PG([[200, 200], [256, 234], [200, 268], [144, 234]], 4) +
    PG([[200, 268], [256, 302], [256, 370], [200, 336]], 4) +
    PG([[312, 268], [368, 302], [312, 336], [256, 302]], 4) +
    DOT(256, 256, 9) + DOT(200, 234, 6) + DOT(312, 234, 6) + DOT(256, 302, 6),
  ),

  // 92 — tracing lines
  mk('shapes-tracing-lines', 'خط‌چین تمرین', 'Tracing Lines', 1,
    R(66, 106, 380, 300, 12, 6) +
    PN('M 96 190 C 146 150 196 150 256 190 C 316 230 366 230 416 190', 5) +
    PN('M 96 290 C 146 250 196 250 256 290 C 316 330 366 330 416 290', 5) +
    PN('M 96 380 C 146 340 196 340 256 380 C 316 420 366 420 416 380', 5) +
    DOT(96, 190, 9) + DOT(416, 190, 9) +
    DOT(96, 290, 9) + DOT(416, 290, 9) +
    DOT(96, 380, 9) + DOT(416, 380, 9) +
    PN('M 80 190 L 112 190 M 400 190 L 432 190 M 80 290 L 112 290 M 400 290 L 432 290 M 80 380 L 112 380 M 400 380 L 432 380', 4),
  ),

  // 93 — dot-to-dot
  mk('shapes-dot-to-dot', 'نقطه‌به‌نقطه', 'Dot-to-Dot', 2,
    PN('M 136 396 L 106 240 L 196 130 L 316 130 L 406 240 L 376 396 Z', 4) +
    C(136, 396, 13, 4) + C(106, 240, 13, 4) + C(196, 130, 13, 4) + C(316, 130, 13, 4) + C(406, 240, 13, 4) + C(376, 396, 13, 4) + C(256, 396, 13, 4) + C(256, 300, 13, 4) +
    PN('M 136 396 L 256 396 M 256 300 L 376 396', 4) +
    DOT(136, 396, 6) + DOT(106, 240, 6) + DOT(196, 130, 6) + DOT(316, 130, 6) + DOT(406, 240, 6) + DOT(376, 396, 6) + DOT(256, 396, 6) + DOT(256, 300, 6) +
    PN('M 236 66 L 276 66 M 256 46 L 256 86', 4),
  ),

  // 94 — optical waves
  mk('shapes-optical-waves', 'موج اپ‌آرت', 'Optical Waves', 3,
    R(76, 106, 380, 328, 8, 6) +
    (() => {
      let s = ''
      for (let i = 0; i < 7; i++) {
        const y = 136 + i * 52
        s += `<path d="M 86 ${y} C 126 ${y - 34} 166 ${y - 34} 206 ${y} C 246 ${y + 34} 286 ${y + 34} 326 ${y} C 366 ${y - 34} 406 ${y - 34} 446 ${y}" fill="none" stroke="${INK}" stroke-width="${i % 2 === 0 ? 8 : 5}" stroke-linecap="round"/>`
      }
      return s
    })() +
    R(76, 106, 380, 328, 8, 6, 'none'),
  ),

  // 95 — checker waves
  mk('shapes-checker-waves', 'شطرنجی متحرک', 'Checker Waves', 3,
    (() => {
      let s = ''
      for (let i = 0; i < 10; i++) {
        const y = 120 + i * 34
        const bump = ((i % 2 === 0 ? -1 : 1) * 16).toFixed(1)
        for (let c = 0; c < 8; c++) {
          if ((i + c) % 2 === 0) {
            s += `<rect x="${96 + c * 40}" y="${y}" width="40" height="34" fill="#FFFFFF" stroke="${INK}" stroke-width="4"/>`
          }
        }
        s += `<path d="M 96 ${y} C 146 ${Number(bump) + y} 196 ${Number(bump) + y} 246 ${y} C 296 ${Number(bump) + y} 346 ${Number(bump) + y} 396 ${y} C 416 ${y + Number(bump) / 2} 436 ${y} 456 ${y}" fill="none" stroke="${INK}" stroke-width="4"/>`
      }
      return s
    })(),
  ),

  // 96 — optical spiral
  mk('shapes-optical-spiral', 'مارپیچ اپ‌آرت', 'Optical Spiral', 3,
    PN('M 256 266 C 286 266 296 296 276 316 C 246 346 200 330 186 292 C 168 240 208 186 262 186 C 330 186 376 246 366 316 C 354 396 272 440 196 412 C 108 380 66 284 102 196 C 140 100 246 56 340 96', 6) +
    PN('M 226 266 C 240 250 264 250 280 268 C 298 290 282 320 254 320 C 218 320 196 286 206 252 C 218 210 264 190 302 208', 5) +
    C(256, 266, 26, 5) +
    DOT(256, 266, 8),
  ),

  // 97 — dotted spiral
  mk('shapes-dotted-spiral', 'مارپیچ نقطه‌ای', 'Dotted Spiral', 2,
    (() => {
      let s = ''
      for (let i = 0; i < 26; i++) {
        const t = i / 26
        const angle = t * Math.PI * 4.2
        const rad = 20 + t * 165
        const x = 256 + rad * Math.cos(angle)
        const y = 266 + rad * Math.sin(angle)
        s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(12 - t * 5).toFixed(1)}" fill="#FFFFFF" stroke="${INK}" stroke-width="4"/>`
      }
      return s
    })() +
    DOT(256, 266, 10),
  ),

  // 98 — arc pattern
  mk('shapes-arc-pattern', 'قوس‌های پی‌درپی', 'Arc Pattern', 2,
    R(56, 150, 400, 310, 12, 6) +
    PN('M 86 420 A 170 170 0 0 1 426 420', 5) +
    PN('M 116 420 A 140 140 0 0 1 396 420', 5) +
    PN('M 146 420 A 110 110 0 0 1 366 420', 5) +
    PN('M 176 420 A 80 80 0 0 1 336 420', 5) +
    PN('M 206 420 A 50 50 0 0 1 306 420', 5) +
    PN('M 236 420 A 20 20 0 0 1 276 420', 5) +
    PN('M 76 420 L 436 420', 5) +
    DOT(256, 210, 9) + DOT(166, 260, 7) + DOT(346, 260, 7),
  ),

  // 99 — compass rose
  mk('shapes-compass-rose', 'گل قطب‌نما', 'Compass Rose', 2,
    PG([[256, 66], [286, 266], [256, 466], [226, 266]], 5) +
    PG([[66, 266], [266, 236], [466, 266], [266, 296]], 5) +
    PG([[136, 146], [276, 246], [376, 396], [236, 286]], 5) +
    C(256, 266, 40, 5) +
    C(256, 266, 18, 4) +
    DOT(256, 266, 8) +
    PN('M 256 66 L 256 30 M 466 266 L 502 266 M 66 266 L 30 266', 4),
  ),

  // 100 — happy key
  mk('shapes-key', 'کلید خوشحال', 'Happy Key', 2,
    C(186, 216, 86, 6) +
    C(186, 216, 40, 5) +
    PN('M 258 274 C 296 312 330 346 358 380', 6) +
    R(346, 376, 90, 40, 6, 5) +
    R(396, 416, 36, 60, 6, 5) +
    PN('M 386 396 L 396 396 M 416 416 L 416 446', 4) +
    eye(162, 200, 11) + eye(212, 200, 11) +
    smile(186, 228, 32, 15) +
    blush(150, 232, 8) + blush(224, 232, 8),
  ),

  // 100 — blank free-draw page (the «نقاشی آزاد» canvas, kept from the original app)
  mk('free-draw', 'نقاشی آزاد', 'Free Drawing', 1,
    R(56, 56, 400, 400, 28, 6),
  ),
]

/** دسته ۸ «اشکال و نقاشی آزاد» — 100 hand-crafted unique drawings. */
export const SHAPES_TEMPLATES: ColoringTemplate[] = [
  ...SHAPES_BUDDIES,
  ...SHAPES_PATTERNS,
  ...SHAPES_MANDALAS,
  ...SHAPES_CRAFT,
  ...SHAPES_DOODLES,
  ...SHAPES_EXTRA,
]
