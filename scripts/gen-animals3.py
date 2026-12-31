#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Generate 100 unique kawaii animals (bold reference-cat style) -> src/lib/templates-animals.ts
Style: viewBox 512, bold strokes 8/6/4, colorable #FFFFFF, details #303030."""

INK = '#303030'
W = '#FFFFFF'

def P(d, sw=8, fill=W):
    return f'<path d="{d}" fill="{fill}" stroke="{INK}" stroke-width="{sw}" stroke-linejoin="round"/>'

def PN(d, sw=6):
    return f'<path d="{d}" fill="none" stroke="{INK}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round"/>'

def r2(x):
    return f'{x:g}'

def Cc(cx, cy, rad, sw=8, fill=W):
    return f'<circle cx="{r2(cx)}" cy="{r2(cy)}" r="{r2(rad)}" fill="{fill}" stroke="{INK}" stroke-width="{sw}"/>'

def Ee(cx, cy, rx, ry, sw=8, fill=W):
    return f'<ellipse cx="{r2(cx)}" cy="{r2(cy)}" rx="{r2(rx)}" ry="{r2(ry)}" fill="{fill}" stroke="{INK}" stroke-width="{sw}"/>'

def R(x, y, w, h, rx=0, sw=6, fill=W):
    return f'<rect x="{r2(x)}" y="{r2(y)}" width="{r2(w)}" height="{r2(h)}" rx="{r2(rx)}" fill="{fill}" stroke="{INK}" stroke-width="{sw}"/>'

def L(x1, y1, x2, y2, sw=6):
    return f'<line x1="{r2(x1)}" y1="{r2(y1)}" x2="{r2(x2)}" y2="{r2(y2)}" stroke="{INK}" stroke-width="{sw}" stroke-linecap="round"/>'

def DOT(cx, cy, rad=6):
    return f'<circle cx="{r2(cx)}" cy="{r2(cy)}" r="{r2(rad)}" fill="{INK}" stroke="none"/>'

def SHINE(cx, cy, rad):
    return f'<circle cx="{r2(cx)}" cy="{r2(cy)}" r="{r2(rad)}" fill="{W}" stroke="none"/>'

def PG(pts, sw=8, fill=W):
    s = ' '.join(f'{r2(x)},{r2(y)}' for x, y in pts)
    return f'<polygon points="{s}" fill="{fill}" stroke="{INK}" stroke-width="{sw}" stroke-linejoin="round"/>'

C = Cc
E = Ee

# ---------- shared face pieces ----------

def eye_big(cx, cy, rad=26):
    return C(cx, cy, rad, 7) + DOT(cx + rad * 0.08, cy + rad * 0.14, rad * 0.5) + SHINE(cx + rad * 0.38, cy - rad * 0.32, max(3, rad * 0.17))

def eyes(cx, cy, dx, rad=26):
    return eye_big(cx - dx, cy, rad) + eye_big(cx + dx, cy, rad)

def nose_fill(cx, cy, w=26, h=16):
    return PG([(cx - w / 2, cy), (cx + w / 2, cy), (cx, cy + h)], 5, INK)

def mouth_w(cx, cy, w=20, h=12):
    return PN(f'M {r2(cx - w)} {r2(cy)} Q {r2(cx - w / 2)} {r2(cy + h)} {r2(cx)} {r2(cy)} Q {r2(cx + w / 2)} {r2(cy + h)} {r2(cx + w)} {r2(cy)}', 6)

def mouth_smile(cx, cy, w=30, h=14):
    return PN(f'M {r2(cx - w / 2)} {r2(cy)} Q {r2(cx)} {r2(cy + h)} {r2(cx + w / 2)} {r2(cy)}', 6)

def whisk(cx, cy, dx, dy, n=3, ln=44, sw=4):
    s = ''
    for side in (-1, 1):
        x0 = cx + side * dx
        y0 = cy + dy
        for i in range(n):
            off = (i - (n - 1) / 2) * 14
            s += L(x0, y0 + off * 0.6, x0 + side * ln, y0 + off, sw)
    return s

def blush_pair(cx, cy, dx, rad=14):
    return (C(cx - dx, cy, rad, 4) + Cc(cx - dx, cy, rad * 0.4, 4) +
            C(cx + dx, cy, rad, 4) + Cc(cx + dx, cy, rad * 0.4, 4))

def forehead_ticks(cx, cy):
    return L(cx - 8, cy - 12, cx - 8, cy + 4, 5) + L(cx + 8, cy - 12, cx + 8, cy + 4, 5)

def ground(y=462):
    return PN(f'M 128 {r2(y)} L 384 {r2(y)}', 8)

def wave_ground(y=440):
    return PN(f'M 96 {r2(y)} Q 144 {r2(y - 22)} 192 {r2(y)} Q 240 {r2(y + 22)} 288 {r2(y)} Q 336 {r2(y - 22)} 384 {r2(y)} Q 410 {r2(y + 12)} 428 {r2(y + 6)}', 7)

# ---------- ears ----------

def tri_ear(hcx, hcy, hr, side, s=1.0):
    bx = hcx + side * hr * 0.60
    by = hcy - hr * 0.60
    tx = bx + side * 26 * s
    ty = by - 70 * s
    p1 = (bx - side * 34 * s, by + 10 * s)
    p2 = (bx + side * 20 * s, by + 30 * s)
    cen = ((p1[0] + p2[0] + tx) / 3, (p1[1] + p2[1] + ty) / 3)
    inner = [(p1[0] + (cen[0] - p1[0]) * 0.55, p1[1] + (cen[1] - p1[1]) * 0.55),
             (p2[0] + (cen[0] - p2[0]) * 0.55, p2[1] + (cen[1] - p2[1]) * 0.55),
             (tx + (cen[0] - tx) * 0.55, ty + (cen[1] - ty) * 0.55)]
    return PG([p1, (tx, ty), p2], 7) + PG(inner, 5)

def round_ear(hcx, hcy, hr, side, rad=34):
    bx = hcx + side * hr * 0.68
    by = hcy - hr * 0.58
    return C(bx, by - 4, rad, 7) + Cc(bx, by - 4, rad * 0.55, 5)

def tall_ear(hcx, hcy, hr, side, rx=26, ry=62):
    bx = hcx + side * hr * 0.52
    by = hcy - hr * 0.62
    return E(bx + side * 6, by - ry * 0.55, rx, ry, 7) + E(bx + side * 6, by - ry * 0.42, rx * 0.5, ry * 0.62, 5)

def drop_ear_l(bx, by):
    return P(f'M {r2(bx)} {r2(by)} C {r2(bx - 58)} {r2(by + 6)} {r2(bx - 74)} {r2(by + 84)} {r2(bx - 40)} {r2(by + 116)} C {r2(bx - 12)} {r2(by + 102)} {r2(bx - 2)} {r2(by + 46)} {r2(bx + 12)} {r2(by + 2)} Z', 7)

def drop_ear_r(bx, by):
    return P(f'M {r2(bx)} {r2(by)} C {r2(bx + 58)} {r2(by + 6)} {r2(bx + 74)} {r2(by + 84)} {r2(bx + 40)} {r2(by + 116)} C {r2(bx + 12)} {r2(by + 102)} {r2(bx + 2)} {r2(by + 46)} {r2(bx - 12)} {r2(by + 2)} Z', 7)

# ---------- tails ----------

TAIL_CURL = 'M 352 408 C 440 398 458 306 404 262 C 434 322 420 384 348 390 Z'
TAIL_FLUFF = 'M 344 410 C 448 406 470 302 396 244 C 416 300 446 306 438 360 C 426 404 384 412 344 410 Z'
TAIL_PUFF = 'M 356 388 C 420 380 428 330 386 312 C 424 322 436 368 396 402 C 380 408 364 402 356 388 Z'
TAIL_BOB = 'M 352 396 C 400 392 412 362 396 344 C 414 350 424 382 402 404 C 384 414 362 410 352 396 Z'
TAIL_LONG = 'M 350 420 C 444 430 470 380 452 300 C 460 372 430 420 348 404 Z'
TAIL_THIN = PN('M 356 408 C 430 400 444 330 400 292 C 436 318 442 384 356 396', 7)

def tail_shape(kind):
    if kind == 'curl': return P(TAIL_CURL, 8)
    if kind == 'fluff': return P(TAIL_FLUFF, 8)
    if kind == 'puff': return P(TAIL_PUFF, 8)
    if kind == 'bob': return P(TAIL_BOB, 7)
    if kind == 'long': return P(TAIL_LONG, 8)
    if kind == 'thin': return TAIL_THIN
    return ''

# ---------- generic sitting quadruped ----------

def quad(hr=112, hcy=158, ear=None, ears_ink=False, muzzle=False, patches=False,
         stripes=0, spots=0, mane=False, wool=0, quills=0, snout=None, horns=None,
         tail='curl', body='round', belly=True, feet=True, ticks=False, whisk_n=0,
         eye_dx=45, eye_rad=26, brow=False, extra='', ground_kind='line', body_ink_feet=False,
         pre_face=''):
    s = ''
    if ground_kind == 'line':
        s += ground()
    elif ground_kind == 'wave':
        s += wave_ground()
    s += tail_shape(tail)
    # body
    if body == 'round':
        s += E(256, 372, 116, 90, 8)
        if belly: s += E(256, 390, 60, 52, 6)
    elif body == 'egg':
        s += P('M 256 278 C 348 278 366 360 358 406 C 348 448 300 462 256 462 C 212 462 164 448 154 406 C 146 360 164 278 256 278 Z', 8)
        if belly: s += E(256, 396, 58, 50, 6)
    elif body == 'stocky':
        s += E(256, 380, 128, 86, 8)
        if belly: s += E(256, 396, 70, 52, 6)
    # wool bumps overlay (sheep)
    if wool:
        for i, (bx, by) in enumerate([(180, 340), (230, 312), (290, 316), (338, 348), (200, 408), (268, 428), (330, 408)]):
            s += C(bx, by, 34, 7)
    # quills (hedgehog / porcupine)
    if quills:
        import math
        n = quills
        for i in range(n):
            ang = math.pi * (1 - 0.92 * i / (n - 1))
            bx2 = 256 + 112 * math.cos(ang)
            by2 = 372 - 88 * math.sin(ang)
            if by2 > 330:
                continue
            tx2 = bx2 + (bx2 - 256) * 0.10
            ty2 = by2 - 52
            s += PG([(bx2 - 14, by2 + 8), (tx2, ty2), (bx2 + 14, by2 + 8)], 6)
    # stripes on body
    if stripes:
        for i in range(stripes):
            x = 176 + i * (168 / max(1, stripes - 1))
            s += PN(f'M {r2(x)} 300 C {r2(x - 10)} 340 {r2(x - 6)} 380 {r2(x + 4)} 428', 8)
        s += PN('M 200 292 C 210 316 206 336 214 352', 8)
    # spots on body
    if spots:
        pos = [(206, 330), (292, 344), (244, 396), (322, 396), (186, 398)]
        for i in range(min(spots, len(pos))):
            s += C(pos[i][0], pos[i][1], 17, 6)
    # mane ring (lion)
    if mane:
        import math
        pts = []
        n2 = 16
        for i in range(n2 * 2):
            rad = 158 if i % 2 == 0 else 128
            a = math.pi * i / n2 - math.pi / 2
            pts.append((256 + rad * math.cos(a), 168 + rad * math.sin(a)))
        s = s.replace(E(256, 372, 116, 90, 8), '')
        s = s.replace(E(256, 390, 60, 52, 6), '')
        s += PG(pts, 7)
        s += E(256, 380, 92, 62, 8) + E(256, 394, 48, 38, 6)
    # ears (drawn first so the head outline covers their base)
    if ear == 'tri':
        s += tri_ear(256, hcy, hr, -1) + tri_ear(256, hcy, hr, 1)
    elif ear == 'tri-big':
        s += tri_ear(256, hcy, hr, -1, 1.25) + tri_ear(256, hcy, hr, 1, 1.25)
    elif ear == 'round':
        s += round_ear(256, hcy, hr, -1) + round_ear(256, hcy, hr, 1)
    elif ear == 'round-big':
        s += round_ear(256, hcy, hr, -1, 44) + round_ear(256, hcy, hr, 1, 44)
    elif ear == 'round-small':
        s += round_ear(256, hcy, hr, -1, 22) + round_ear(256, hcy, hr, 1, 22)
    elif ear == 'tall':
        s += tall_ear(256, hcy, hr, -1) + tall_ear(256, hcy, hr, 1)
    elif ear == 'tall-big':
        s += tall_ear(256, hcy, hr, -1, 30, 76) + tall_ear(256, hcy, hr, 1, 30, 76)
    elif ear == 'drop':
        s += drop_ear_l(256 - hr * 0.72, hcy - 20) + drop_ear_r(256 + hr * 0.72, hcy - 20)
    elif ear == 'none':
        pass
    # head (after ears so its outline covers the ear bases)
    s += C(256, hcy, hr, 8)
    if ears_ink and ear and ear.startswith('round'):
        bx_l = 256 - hr * 0.68; bx_r = 256 + hr * 0.68; by = hcy - hr * 0.58 - 4
        s = s.replace(f'<circle cx="{r2(bx_l)}" cy="{r2(by)}" r="34" fill="{W}" stroke="{INK}" stroke-width="7"/>',
                      f'<circle cx="{r2(bx_l)}" cy="{r2(by)}" r="34" fill="{INK}" stroke="{INK}" stroke-width="7"/>')
        s = s.replace(f'<circle cx="{r2(bx_r)}" cy="{r2(by)}" r="34" fill="{W}" stroke="{INK}" stroke-width="7"/>',
                      f'<circle cx="{r2(bx_r)}" cy="{r2(by)}" r="34" fill="{INK}" stroke="{INK}" stroke-width="7"/>')
    # horns
    if horns == 'cow':
        s += P('M 174 78 C 148 62 132 66 124 84 C 142 84 158 92 172 100 Z', 7) + P('M 338 78 C 364 62 380 66 388 84 C 370 84 354 92 340 100 Z', 7)
    elif horns == 'bull':
        s += P('M 172 84 C 140 58 122 60 116 82 C 140 78 158 90 174 104 Z', 7) + P('M 340 84 C 372 58 390 60 396 82 C 372 78 354 90 338 104 Z', 7)
    elif horns == 'goat':
        s += PG([(190, 74), (170, 24), (206, 60)], 7) + PG([(322, 74), (342, 24), (306, 60)], 7)
    elif horns == 'gazelle':
        s += PN('M 196 76 C 178 30 196 8 222 14', 7) + PN('M 316 76 C 334 30 316 8 290 14', 7)
    elif horns == 'deer':
        s += PN('M 190 70 C 178 40 182 20 198 8 M 198 34 C 212 30 222 20 226 6', 7)
        s += PN('M 322 70 C 334 40 330 20 314 8 M 314 34 C 300 30 290 20 286 6', 7)
    elif horns == 'moose':
        s += PN('M 178 84 C 130 60 96 66 88 108 C 110 100 128 106 138 122 C 116 122 104 134 104 150 C 126 142 146 146 158 160', 7)
        s += PN('M 334 84 C 382 60 416 66 424 108 C 402 100 384 106 374 122 C 396 122 408 134 408 150 C 386 142 366 146 354 160', 7)
    # face
    ey = hcy - 10
    if pre_face:
        s += pre_face
    if patches:
        s += E(256 - eye_dx, ey, 34, 40, 6, INK) + E(256 + eye_dx, ey, 34, 40, 6, INK)
    s += eyes(256, ey, eye_dx, eye_rad)
    if brow:
        s += PN(f'M {r2(256 - eye_dx - 22)} {r2(ey - 30)} L {r2(256 - eye_dx + 8)} {r2(ey - 22)}', 7) + PN(f'M {r2(256 + eye_dx + 22)} {r2(ey - 30)} L {r2(256 + eye_dx - 8)} {r2(ey - 22)}', 7)
    ny = hcy + 26
    if muzzle:
        s += E(256, hcy + 40, 54, 42, 7)
        ny = hcy + 26
        s += nose_fill(256, ny, 26, 15)
        s += mouth_w(256, ny + 18, 17, 10)
        s += DOT(238, hcy + 34, 5) + DOT(274, hcy + 34, 5)
    elif snout == 'wide':
        s += E(256, hcy + 44, 66, 40, 7)
        s += E(256, hcy + 38, 44, 24, 6)
        s += DOT(238, hcy + 38, 6) + DOT(274, hcy + 38, 6)
        s += mouth_smile(256, hcy + 58, 26, 10)
    elif snout == 'oval':
        s += E(256, hcy + 36, 40, 28, 7)
        s += DOT(244, hcy + 36, 6) + DOT(268, hcy + 36, 6)
    else:
        s += nose_fill(256, ny, 26, 16)
        s += mouth_w(256, ny + 16, 20, 12)
    if whisk_n:
        s += whisk(256, hcy + 4, hr * 0.82, 34, whisk_n)
    if ticks:
        s += forehead_ticks(256, hcy - 62)
    s += blush_pair(256, hcy + 36, 88, 14)
    # feet
    if feet:
        if body_ink_feet:
            s += E(212, 446, 27, 16, 7, INK) + E(300, 446, 27, 16, 7, INK)
        else:
            s += E(212, 446, 27, 16, 7) + E(300, 446, 27, 16, 7)
    s += extra
    return s
