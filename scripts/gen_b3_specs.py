#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Part 2: 100 happy birds (reference-peacock style) -> templates-birds.ts
Keeps the existing id/fa/en/diff triples from the current file."""
import os, re, math, json

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
exec(open(os.path.join(HERE, 'gen-birds3.py')).read())

ROWS = json.load(open('/tmp/game_work/birds-names.json'))
assert len(ROWS) == 100

# ---------------- bespoke family builders ----------------

def peacock():
    s = ''
    hc = (256, 168)
    cx, cy = 256, 380
    angles = [-88, -70, -52, -26, 26, 52, 70, 88]
    for ang in angles:
        ux, uy = dirv(ang)
        r_tip = 195 + 115 * math.cos(math.radians(ang))
        bx, by = cx + ux * 40, cy + uy * 30
        tx, ty = cx + ux * r_tip, cy + uy * r_tip
        s += blob_feather(bx, by, tx, ty, 44, 7)
    for ang in angles:
        ux, uy = dirv(ang)
        r_tip = 195 + 115 * math.cos(math.radians(ang))
        s += eyespot(cx + ux * (r_tip - 42), cy + uy * (r_tip - 42), 0.72)
    s += legs_toes(dx=18, y_top=408, y_bot=462)
    s += E(256, 330, 70, 90, 7)
    s += E(206, 318, 18, 32, 6) + E(306, 318, 18, 32, 6)
    s += C(hc[0], hc[1], 44, 7)
    s += face_bird(hc=hc, hr=44)
    s += crest_antenna(hc, 44)
    return s

def water_bird(beak='long', crest=None, one_leg=False, hr=62, body=(256, 330, 84, 72),
               extra='', eye='big', tail='puff', face_extra=''):
    hc = (256, 176)
    s = tail_puff(256, 386) if tail == 'puff' else ''
    if one_leg:
        s += SL(244, 392, 244, 462, 9) + PN('M 240 462 L 226 472 M 240 462 L 240 474 M 240 462 L 254 472', 4)
        s += SL(268, 392, 280, 428, 9) + SL(280, 428, 264, 462, 9) + PN('M 260 462 L 246 472 M 260 462 L 260 474 M 260 462 L 274 472', 4)
    else:
        s += legs_toes(dx=28, y_top=388, y_bot=462)
    s += E(*body, 7)
    s += wing_layered(body[0] - body[2] * 0.58, body[1] - 6, 0.9, -1) + wing_layered(body[0] + body[2] * 0.58, body[1] - 6, 0.9, 1)
    s += SL(292, 288, 304, 240, 15) + SL(304, 240, 280, 200, 15)
    s += C(256, 176, hr, 7)
    s += face_bird(eye=eye, beak=beak, hc=hc, hr=hr, extra_face=face_extra)
    if crest:
        s += crest(hc, hr)
    s += extra
    return s

def ostrich_bird(beak='tri', casque=False, wattle=False, plume=False, hr=38, extra='',
                 body=(256, 330, 96, 104), needle=False):
    hc = (256, 132)
    s = blob_feather(246, 400, 196, 452, 26, 6) + blob_feather(266, 400, 316, 452, 26, 6)
    s += legs_toes(dx=26, y_top=418, y_bot=468)
    s += E(*body, 7)
    s += PN(f'M {r2(body[0]-70)} {r2(body[1]-20)} Q {r2(body[0]-50)} {r2(body[1]-44)} {r2(body[0]-20)} {r2(body[1]-46)}', 4)
    s += PN(f'M {r2(body[0]+70)} {r2(body[1]-16)} Q {r2(body[0]+50)} {r2(body[1]-42)} {r2(body[0]+18)} {r2(body[1]-46)}', 4)
    s += PN(f'M {r2(body[0]-60)} {r2(body[1]+50)} Q {r2(body[0])} {r2(body[1]+72)} {r2(body[0]+60)} {r2(body[1]+50)}', 4)
    s += SL(256, 258, 256, 182, 15)
    s += C(hc[0], hc[1], hr, 7)
    s += face_bird(eye='big', beak='needle' if needle else beak, hc=hc, hr=hr)
    if casque:
        s += crest_casque(hc, hr)
    if wattle:
        s += crest_wattle(hc, hr)
    if plume:
        s += crest_plume(hc, hr)
    s += extra
    return s

def penguin_bird(baby=False, extra=''):
    s = legs_toes(dx=28, y_top=434, y_bot=466)
    if baby:
        s += P('M 256 262 C 330 262 348 340 340 396 C 332 442 300 462 256 462 C 212 462 180 442 172 396 C 164 340 182 262 256 262 Z', 7)
        s += E(256, 390, 56, 52, 5)
        s += wing_layered(190, 372, 0.7, -1) + wing_layered(322, 372, 0.7, 1)
        s += C(256, 218, 64, 7)
        s += E(256, 226, 44, 36, 5)
        s += eye_bird(238, 216, 12) + eye_bird(274, 216, 12)
        s += PG([(250, 234), (262, 234), (256, 244)], 5)
        s += C(226, 234, 8, 4) + C(286, 234, 8, 4)
        s += crest_fluff((256, 218), 64)
    else:
        s += P('M 256 246 C 350 246 370 344 360 400 C 348 452 302 470 256 470 C 210 470 164 452 152 400 C 142 344 162 246 256 246 Z', 7)
        s += E(256, 384, 66, 64, 5)
        s += wing_layered(176, 366, 0.95, -1) + wing_layered(336, 366, 0.95, 1)
        s += C(256, 204, 70, 7)
        s += E(256, 212, 48, 38, 5)
        s += eye_bird(236, 202, 14) + eye_bird(276, 202, 14)
        s += PG([(248, 224), (264, 224), (256, 236)], 5)
        s += C(222, 224, 9, 4) + C(290, 224, 9, 4)
        s += P(f'M 186 204 C 186 162 216 134 256 134 C 296 134 326 162 326 204 C 326 178 296 156 256 156 C 216 156 186 178 186 204 Z', 5, INK)
    s += extra
    return s

def owl_bird(tufts=True, hr=88, extra=''):
    s = legs_toes(dx=30, y_top=420, y_bot=462)
    s += E(256, 330, 100, 96, 7)
    s += wing_layered(170, 330, 0.85, -1) + wing_layered(342, 330, 0.85, 1)
    s += C(256, 186, hr, 7)
    if tufts:
        s += crest_tufts(BC, hr)
    s += face_bird(eye='huge', beak='tiny', hc=BC, hr=hr)
    s += PN('M 216 306 L 256 340 L 296 306', 5) + PN('M 228 350 L 256 378 L 284 350', 4)
    s += extra
    return s

def raptor_bird(extra='', crest=None, brow=True, hr=80, tail='fan4', wings='layered'):
    if tail == 'fan4':
        s = tail_feathers(angles=(-40, -14, 14, 40), L=100, w=30)
    elif tail == 'fan3':
        s = tail_feathers(angles=(-30, 0, 30), L=92, w=30)
    else:
        s = ''
    s += legs_toes(dx=30, y_top=414, y_bot=462)
    s += E(256, 330, 94, 88, 7)
    if wings == 'layered':
        s += wing_layered(174, 324, 0.95, -1) + wing_layered(338, 324, 0.95, 1)
    else:
        s += wing_layered(174, 324, 0.8, -1) + wing_layered(338, 324, 0.8, 1)
    s += C(256, 178, hr, 7)
    s += face_bird(eye='big', beak='hook', hc=BC, hr=hr)
    if brow:
        s += PN(f'M {r2(BC[0]-52)} {r2(BC[1]-30)} L {r2(BC[0]-14)} {r2(BC[1]-20)}', 7) + \
            PN(f'M {r2(BC[0]+52)} {r2(BC[1]-30)} L {r2(BC[0]+14)} {r2(BC[1]-20)}', 7)
    if crest:
        s += crest(BC, hr)
    s += extra
    return s

def game_bird(tail='fan4', crest=None, hr=76, extra='', wattle=False, beak='tri', eye='big'):
    if tail == 'fan4':
        s = tail_feathers(angles=(-50, -26, 26, 50), L=104, w=30)
    elif tail == 'fan3':
        s = tail_feathers(angles=(-32, 0, 32), L=90, w=28)
    elif tail == 'long':
        s = tail_feathers(angles=(-56, -30, 30, 56), L=150, w=24)
    else:
        s = ''
    s += legs_toes(dx=30, y_top=414, y_bot=462)
    s += E(256, 332, 92, 86, 7)
    s += wing_layered(176, 326, 0.9, -1) + wing_layered(336, 326, 0.9, 1)
    s += C(256, 190, hr, 7)
    s += face_bird(eye=eye, beak=beak, hc=BC, hr=hr)
    if crest:
        s += crest(BC, hr)
    if wattle:
        s += crest_wattle(BC, hr)
    s += extra
    return s

def duck_bird(extra='', hr=76, eye='big', body=(256, 334, 96, 86), crest=None):
    s = blob_feather(240, 408, 196, 456, 26, 6) + blob_feather(272, 408, 318, 456, 26, 6)
    s += legs_toes(dx=28, y_top=416, y_bot=462)
    s += E(*body, 7)
    s += wing_layered(body[0] - 58, body[1] - 6, 0.92, -1) + wing_layered(body[0] + 58, body[1] - 6, 0.92, 1)
    s += C(256, 188, hr, 7)
    s += face_bird(eye=eye, beak='flat', hc=BC, hr=hr)
    if crest:
        s += crest(BC, hr)
    s += extra
    return s

def humming_bird(extra='', crest=None, beak='needle'):
    s = blob_feather(206, 288, 150, 208, 18, 6) + blob_feather(306, 288, 362, 208, 18, 6)
    s += blob_feather(214, 296, 174, 240, 13, 5) + blob_feather(298, 296, 338, 240, 13, 5)
    s += SL(238, 396, 238, 452, 8) + PN('M 234 452 L 222 462 M 238 452 L 238 464 M 238 452 L 250 462', 4)
    s += SL(274, 396, 274, 452, 8) + PN('M 270 452 L 258 462 M 274 452 L 274 464 M 274 452 L 286 462', 4)
    s += E(256, 340, 72, 66, 7)
    s += C(256, 208, 62, 7)
    s += face_bird(eye='big', beak=beak, hc=BC, hr=62)
    if crest:
        s += crest(BC, 62)
    s += extra
    return s

# ---------------- object builders ----------------

def nest_eggs():
    s = PN('M 120 400 C 128 380 148 368 172 372 M 392 400 C 384 380 364 368 340 372', 4)
    s += P('M 128 380 C 132 330 168 306 256 306 C 344 306 380 330 384 380 C 378 428 336 452 256 452 C 176 452 134 428 128 380 Z', 7)
    s += PN('M 138 366 C 168 352 214 346 256 350 C 300 346 346 354 374 368', 4)
    s += PN('M 150 400 C 186 388 226 384 256 386 C 288 384 328 388 362 400', 4)
    s += E(196, 350, 40, 48, 6) + E(316, 350, 40, 48, 6) + E(256, 338, 42, 50, 6)
    s += DOT(182, 338, 4) + DOT(210, 360, 4) + DOT(302, 336, 4) + DOT(330, 362, 4) + DOT(244, 324, 4) + DOT(268, 348, 4)
    return s

def big_feather():
    s = blob_feather(256, 440, 256, 90, 56, 7)
    s += PN('M 256 440 L 256 120', 5)
    for i in range(6):
        y = 170 + i * 44
        s += PN(f'M 256 {y} C 220 {y-10} 196 {y+2} 184 {y+18}', 4)
        s += PN(f'M 256 {y} C 292 {y-10} 316 {y+2} 328 {y+18}', 4)
    return s

def birdcage():
    s = PN('M 256 60 L 256 96', 6) + C(256, 52, 14, 5)
    s += P('M 140 210 C 140 130 190 96 256 96 C 322 96 372 130 372 210 Z', 7)
    s += P('M 136 210 C 128 260 128 330 140 380 L 372 380 C 384 330 384 260 376 210 Z', 7)
    s += R(128, 380, 256, 26, 8, 6)
    for i in range(5):
        x = 176 + i * 40
        s += PN(f'M {x} 208 C {x-4} 264 {x-4} 324 {x} 378', 5)
    s += PN('M 226 250 L 286 250 L 286 330 L 226 330 Z', 5)
    s += PN('M 256 250 L 256 330', 4)
    s += E(256, 356, 22, 12, 5)
    return s

def bird_flock():
    s = ''
    for cx, cy, sc in [(150, 180, 1.0), (256, 120, 0.9), (362, 190, 1.0), (210, 300, 0.8), (310, 310, 0.8)]:
        s += E(cx, cy, 30 * sc, 20 * sc, 6)
        s += PN(f'M {r2(cx-26*sc)} {r2(cy-6*sc)} C {r2(cx-52*sc)} {r2(cy-34*sc)} {r2(cx-44*sc)} {r2(cy-52*sc)} {r2(cx-14*sc)} {r2(cy-26*sc)}', 5)
        s += PN(f'M {r2(cx+26*sc)} {r2(cy-6*sc)} C {r2(cx+52*sc)} {r2(cy-34*sc)} {r2(cx+44*sc)} {r2(cy-52*sc)} {r2(cx+14*sc)} {r2(cy-26*sc)}', 5)
        s += PN(f'M {r2(cx-20*sc)} {r2(cy+18*sc)} C {r2(cx-40*sc)} {r2(cy+40*sc)} {r2(cx-36*sc)} {r2(cy+56*sc)} {r2(cx-12*sc)} {r2(cy+34*sc)}', 4)
        s += PN(f'M {r2(cx+20*sc)} {r2(cy+18*sc)} C {r2(cx+40*sc)} {r2(cy+40*sc)} {r2(cx+36*sc)} {r2(cy+56*sc)} {r2(cx+12*sc)} {r2(cy+34*sc)}', 4)
        s += DOT(cx - 8 * sc, cy - 4 * sc, 4) + DOT(cx + 8 * sc, cy - 4 * sc, 4)
        s += PG([(cx - 7 * sc, cy + 8 * sc), (cx + 7 * sc, cy + 8 * sc), (cx, cy + 16 * sc)], 4)
    return s

def bird_feeder():
    s = PN('M 256 60 L 256 100', 6)
    s += PG([(150, 130), (362, 130), (256, 66)], 6)
    s += R(162, 130, 188, 130, 8, 7)
    s += R(210, 180, 92, 80, 6, 5)
    s += PN('M 210 200 L 302 200 M 210 220 L 302 220 M 210 240 L 302 240', 4)
    for i in range(6):
        s += DOT(226 + (i % 3) * 24, 192 + (i // 3) * 20, 4)
    s += R(196, 260, 56, 20, 4, 5) + R(260, 260, 56, 20, 4, 5)
    s += PN('M 224 280 L 224 300 M 288 280 L 288 300', 4)
    s += E(300, 330, 40, 30, 6)
    s += C(300, 296, 22, 6) + eye_bird(294, 292, 7) + eye_bird(308, 292, 7)
    s += PG([(300, 304), (300, 314), (296, 308), (304, 308)], 4)
    s += PN('M 300 360 L 300 376 M 300 376 L 292 384 M 300 376 L 308 384', 4)
    return s

def bird_seeds():
    s = E(256, 360, 120, 56, 7)
    s += PN('M 150 340 C 190 322 322 322 362 340', 5)
    seeds = [(176, 320), (216, 306), (256, 298), (296, 306), (336, 320), (200, 344), (256, 336), (312, 344), (156, 352), (356, 352)]
    for sx, sy in seeds:
        s += PG([(sx - 8, sy - 14), (sx + 8, sy - 14), (sx + 6, sy + 12), (sx - 6, sy + 12)], 5)
    s += PN('M 120 250 C 150 240 168 252 172 272 C 150 278 132 268 120 250 Z', 5)
    s += PN('M 392 250 C 362 240 344 252 340 272 C 362 278 380 268 392 250 Z', 5)
    s += C(96, 210, 16, 5) + C(416, 210, 16, 5)
    return s

# ---------------- build the 100 ----------------

BODIES = {}

def add(bid, body):
    assert bid not in BODIES, bid
    BODIES[bid] = body

# --- songbirds (perch) ---
add('birds-sparrow', perch_bird(tail='short', crest=None, pattern='bib', extra=DOT(236, 380, 5) + DOT(276, 380, 5)))
add('birds-robin', perch_bird(tail='short', crest=None, face={'eye': 'happy'}, pattern='vest', extra=''))
add('birds-bluejay', perch_bird(tail='long', crest=lambda hc, hr: crest_spikes(hc, hr, n=4, h=30), pattern='stripes', extra=''))
add('birds-cardinal', perch_bird(tail='long', crest=lambda hc, hr: crest_spikes(hc, hr, n=3, h=38), face={'beak': 'blunt'}, extra=''))
add('birds-goldfinch', perch_bird(tail='fork', crest=None, face={'beak': 'tiny'}, pattern='single-stripe', extra=E(256, 214, 26, 14, 4)))
add('birds-canary', perch_bird(tail='short', crest=crest_fluff, face={'eye': 'happy'}, extra=''))
add('birds-swallow', perch_bird(tail='fork', crest=None, face={'eye': 'happy'}, wings='small', extra=PN('M 170 376 C 190 396 210 396 226 380', 4) + PN('M 342 376 C 322 396 302 396 286 380', 4)))
add('birds-swift', perch_bird(tail='fork', crest=None, face={'eye': 'closed'}, wings='none', extra=blob_feather(186, 300, 118, 218, 22, 6) + blob_feather(326, 300, 394, 218, 22, 6)))
add('birds-bulbul', perch_bird(tail='short', crest=crest_plume, pattern='none', extra=''))
add('birds-starling', perch_bird(tail='short', crest=None, face={'beak': 'needle'}, pattern='spots', extra=''))
add('birds-myna', perch_bird(tail='short', crest=crest_plume, face={'beak': 'needle'}, pattern='bib', extra=''))
add('birds-magpie', perch_bird(tail='long', crest=None, face={'beak': 'needle'}, pattern='vest', extra=''))
add('birds-crow', perch_bird(tail='feathers', crest=None, face={'beak': 'blunt', 'eye': 'big'}, extra=PN('M 236 236 Q 256 244 276 236', 4)))
add('birds-dove', perch_bird(tail='short', crest=None, face={'eye': 'happy'}, wings='small', extra=E(256, 352, 40, 46, 5)))
add('birds-turtledove', perch_bird(tail='short', crest=None, face={'eye': 'closed'}, pattern='scallop', extra=PN('M 210 250 L 302 250', 4)))
add('birds-woodpecker', perch_bird(tail='short', crest=crest_casque, face={'beak': 'needle', 'eye': 'big'}, pattern='spots', extra=''))
add('birds-hoopoe', perch_bird(tail='short', crest=lambda hc, hr: crest_spikes(hc, hr, n=6, h=30) , face={'beak': 'long'}, pattern='stripes', extra=''))
add('birds-kingfisher', perch_bird(tail='short', crest=crest_fluff, face={'beak': 'needle'}, pattern='none', extra=PN('M 208 200 L 304 200', 4)))
add('birds-bee-eater', perch_bird(tail='fork', crest=None, face={'beak': 'long', 'eye': 'big'}, pattern='single-stripe', extra=''))
add('birds-roller', perch_bird(tail='fork', crest=None, face={'beak': 'tiny'}, pattern='spots', extra=''))
add('birds-cuckoo', perch_bird(tail='long', crest=None, face={'eye': 'closed'}, pattern='scallop', extra=''))
add('birds-nightjar', perch_bird(tail='feathers', crest=None, face={'eye': 'closed', 'beak': 'tiny'}, pattern='spots', extra=''))
add('birds-skylark', perch_bird(tail='short', crest=crest_plume, face={'eye': 'happy'}, pattern='none', extra=''))
# --- gamebirds ---
add('birds-quail', game_bird(tail='fan3', crest=crest_plume, extra=PG([(236, 268), (276, 268), (266, 296), (246, 296)], 5)))
add('birds-pheasant', game_bird(tail='long', crest=None, extra=PG([(226, 246), (246, 246), (238, 274)], 4) + PG([(266, 246), (286, 246), (274, 274)], 4)))
add('birds-partridge', game_bird(tail='fan3', crest=None, extra=PN('M 196 300 C 220 288 292 288 316 300', 4)))
add('birds-chukar', game_bird(tail='fan3', crest=None, extra=PN('M 200 258 L 312 258', 6) + PN('M 212 282 L 300 282', 4)))
add('birds-lapwing', perch_bird(tail='fork', crest=crest_plume, face={'beak': 'long'}, pattern='none', extra=''))
add('birds-peacock', peacock())
# --- parrots ---
add('birds-parrot', perch_bird(tail='long', crest=crest_plume, face={'beak': 'hook'}, pattern='vest', extra=''))
add('birds-grey-parrot', perch_bird(tail='short', crest=None, face={'beak': 'hook', 'eye': 'big'}, pattern='none', extra=C(256, 214, 30, 5)))
add('birds-cockatoo', perch_bird(tail='short', crest=lambda hc, hr: crest_spikes(hc, hr, n=3, h=42), face={'beak': 'hook'}, extra=''))
add('birds-lovebird', perch_bird(tail='short', crest=None, face={'beak': 'hook', 'eye': 'happy'}, pattern='heart', extra=''))
add('birds-macaw', perch_bird(tail='long', crest=crest_fluff, face={'beak': 'hook', 'eye': 'big'}, pattern='stripes', extra=''))
# --- owls ---
add('birds-owl', owl_bird(tufts=True, extra=''))
add('birds-snowy-owl', owl_bird(tufts=False, extra=C(200, 250, 12, 4) + C(312, 250, 12, 4) + C(256, 300, 12, 4)))
add('birds-barn-owl', owl_bird(tufts=False, extra=PG([(196, 200), (316, 200), (296, 300), (216, 300)], 5)))
# --- raptors ---
add('birds-eagle', raptor_bird(tail='fan4', extra=''))
add('birds-bald-eagle', raptor_bird(tail='fan4', extra=C(256, 178, 62, 5)))
add('birds-osprey', raptor_bird(tail='fan3', extra=PN('M 216 156 C 232 142 280 142 296 156', 6)))
add('birds-falcon', raptor_bird(tail='fan3', extra=PN('M 226 246 L 240 274 L 226 296', 4) + PN('M 286 246 L 272 274 L 286 296', 4)))
add('birds-sparrowhawk', raptor_bird(tail='fan4', wings='small', extra=C(226, 350, 12, 4) + C(286, 350, 12, 4)))
add('birds-goshawk', raptor_bird(tail='fan4', extra=PN('M 190 296 C 220 282 292 282 322 296', 5) + PN('M 190 342 C 220 330 292 330 322 342', 4)))
add('birds-kite', raptor_bird(tail='fork', extra=''))
add('birds-vulture', raptor_bird(tail='fan3', crest=crest_fluff, extra=PN('M 232 240 C 236 262 276 262 280 240', 5) + DOT(238, 254, 4) + DOT(274, 254, 4)))
add('birds-egyptian-vulture', raptor_bird(tail='fan3', crest=crest_fluff, extra=PN('M 226 232 C 250 220 262 220 286 232', 4) + PG([(214, 272), (232, 260), (228, 286)], 4) + PG([(298, 272), (280, 260), (284, 286)], 4)))
# --- flightless ---
add('birds-ostrich', ostrich_bird(beak='tri', extra=''))
add('birds-cassowary', ostrich_bird(beak='blunt', casque=True, wattle=True, extra=''))
add('birds-kiwi', ostrich_bird(needle=True, hr=34, body=(256, 340, 88, 96), extra=''))
add('birds-dodo', ostrich_bird(beak='blunt', plume=True, hr=44, body=(256, 334, 100, 100), extra=PG([(216, 246), (296, 246), (286, 226), (226, 226)], 5)))
add('birds-emu', ostrich_bird(beak='tri', plume=False, extra=C(238, 128, 12, 4) + C(274, 128, 12, 4)))
add('birds-rhea', ostrich_bird(beak='tiny', extra=PN('M 220 120 C 240 108 272 108 292 120', 4)))
# --- water birds ---
add('birds-flamingo', water_bird(beak='curve-down', one_leg=True, extra=''))
add('birds-crowned-crane', water_bird(beak='long', crest=crest_spray, extra=''))
add('birds-heron', water_bird(beak='needle', extra=''))
add('birds-egret', water_bird(beak='needle', eye='happy', extra=blob_feather(180, 320, 130, 260, 18, 5) + blob_feather(332, 320, 382, 260, 18, 5)))
add('birds-stork', water_bird(beak='long', one_leg=True, extra=E(256, 330, 46, 36, 5)))
add('birds-pelican', water_bird(beak='pouch', extra=''))
add('birds-shoebill', water_bird(beak='big-box', extra=''))
add('birds-ibis', water_bird(beak='curve-down', extra=PN('M 226 150 C 240 136 272 136 286 150', 4)))
add('birds-tern', water_bird(beak='needle', one_leg=True, tail='puff', hr=56, body=(256, 334, 78, 64), extra=PN('M 210 388 L 256 448 L 302 388', 5)))
add('birds-oystercatcher', water_bird(beak='blunt', extra=''))
add('birds-seagull', water_bird(beak='blunt', one_leg=False, extra=PN('M 226 236 C 240 224 272 224 286 236', 4)))
add('birds-albatross', water_bird(beak='hook', hr=58, body=(256, 330, 92, 74), extra=blob_feather(172, 316, 116, 246, 16, 5) + blob_feather(340, 316, 396, 246, 16, 5)))
add('birds-puffin', water_bird(beak='tri', hr=60, extra=E(256, 206, 30, 24, 5)))
add('birds-booby', water_bird(beak='cone' if False else 'blunt', eye='happy', extra=PN('M 234 148 C 246 138 266 138 278 148', 4)))
add('birds-cormorant', water_bird(beak='hook', extra=''))
add('birds-penguin', penguin_bird())
# --- nectar feeders ---
add('birds-hummingbird', humming_bird())
add('birds-honeyeater', humming_bird(beak='curve-down', crest=crest_plume))
add('birds-sunbird', humming_bird(beak='curve-down', extra=PG([(238, 296), (274, 296), (256, 330)], 5)))
# --- toucan ---
add('birds-toucan', perch_bird(tail='feathers', crest=None, face={'beak': 'big-box', 'eye': 'big'}, pattern='vest', extra=''))
# --- farm birds ---
add('birds-rooster', game_bird(tail='long', crest=crest_comb, wattle=True, extra=''))
add('birds-chick', perch_bird(body=(256, 344, 84, 82), head_c=(256, 196), head_r=70, tail='puff', crest=crest_egg_tooth, face={'eye': 'happy', 'beak': 'tiny'}, wings='small', legs='stick', extra=''))
add('birds-duck', duck_bird())
add('birds-mandarin-duck', duck_bird(crest=lambda hc, hr: crest_spikes(hc, hr, n=4, h=34), extra=E(256, 356, 44, 40, 5)))
add('birds-duckling', duck_bird(hr=64, body=(256, 342, 82, 74), eye='happy', extra=crest_fluff((256, 188), 64)))
add('birds-goose', duck_bird(hr=70, extra=PN('M 234 240 L 278 240', 5)))
add('birds-turkey', game_bird(tail='fan4', crest=crest_snood, wattle=True, extra=DOT(216, 316, 6) + DOT(296, 316, 6) + DOT(256, 344, 6)))
add('birds-cygnet', perch_bird(body=(256, 342, 84, 76), head_c=(256, 198), head_r=68, tail='puff', crest=crest_fluff, face={'eye': 'happy', 'beak': 'flat'}, wings='small', extra=''))
add('birds-wood-duck', duck_bird(crest=crest_casque, extra=PN('M 210 224 C 236 210 276 210 302 224', 5) + PN('M 200 244 L 312 244', 4)))
# --- objects ---
add('birds-nest-eggs', nest_eggs())
add('birds-feather', big_feather())
add('birds-birdcage', birdcage())
add('birds-flock', bird_flock())
add('birds-feeder', bird_feeder())
add('birds-seeds', bird_seeds())
# --- remaining species ---
add('birds-swan', water_bird(beak='tri', hr=58, body=(256, 332, 88, 72), tail='puff', extra=blob_feather(178, 322, 122, 262, 20, 5) + blob_feather(334, 322, 390, 262, 20, 5)))
add('birds-black-swan', water_bird(beak='blunt', hr=58, body=(256, 332, 88, 72), one_leg=True, extra=PN('M 214 250 C 236 236 276 236 298 250', 4) + blob_feather(180, 320, 128, 266, 20, 5) + blob_feather(332, 320, 384, 266, 20, 5)))
add('birds-kestrel', raptor_bird(tail='fan4', wings='small', extra=PN('M 236 156 C 248 148 264 148 276 156', 5) + DOT(226, 340, 6) + DOT(286, 340, 6)))
add('birds-golden-pheasant', game_bird(tail='long', crest=crest_comb, extra=PG([(206, 280), (306, 280), (296, 330), (216, 330)], 5)))
add('birds-kakapo', perch_bird(tail='short', crest=crest_fluff, face={'beak': 'tiny', 'eye': 'big'}, pattern='spots', extra=PN('M 214 320 C 236 308 276 308 298 320', 4)))
add('birds-hoatzin', perch_bird(tail='long', crest=crest_spikes, face={'beak': 'blunt', 'eye': 'big'}, pattern='none', extra=PN('M 196 262 C 220 250 292 250 316 262', 4)))
add('birds-crowned-pigeon', perch_bird(tail='short', crest=crest_lace, face={'eye': 'happy'}, wings='small', extra=E(256, 352, 40, 46, 5)))
add('birds-nicobar-pigeon', perch_bird(tail='long', crest=None, face={'eye': 'happy', 'beak': 'tiny'}, pattern='scallop', extra=''))
add('birds-roadrunner', perch_bird(tail='long', crest=crest_plume, face={'beak': 'long'}, pattern='stripes', extra=''))
add('birds-gannet', water_bird(beak='needle', eye='closed', hr=64, extra=PN('M 232 260 L 280 260', 5)))
add('birds-stonechat', perch_bird(tail='short', crest=None, face={'beak': 'tiny'}, pattern='bib', extra=PN('M 190 372 C 208 390 226 390 240 376', 4) + PN('M 322 372 C 304 390 286 390 272 376', 4)))
add('birds-singing-bird', perch_bird(tail='short', crest=crest_fluff, face={'eye': 'happy', 'beak': 'tri'}, pattern='none', extra=PN('M 336 160 L 336 134 C 344 130 348 134 348 140', 4) + DOT(333, 163, 5) + PN('M 372 180 L 372 160 C 380 156 384 160 384 166', 4) + DOT(369, 183, 5)))
add('birds-hatching-egg', penguin_bird(baby=True, extra=PG([(180, 250), (332, 250), (320, 210), (192, 210)], 5) + PN('M 204 236 L 232 222 L 258 240 L 284 220 L 312 234', 5)))

assert len(BODIES) == 100, f'{len(BODIES)} built'
missing = [r[0] for r in ROWS if r[0] not in BODIES]
assert not missing, f'missing builders: {missing}'

ALL = [(r[0], r[1], r[2], int(r[3]), BODIES[r[0]]) for r in ROWS]

def skel(svg):
    return re.sub(r'\s+', ' ', re.sub(r'-?\d+(\.\d+)?', 'N', svg)).strip()

sk = [skel(a[4]) for a in ALL]
if len(set(sk)) != 100:
    from collections import defaultdict, Counter
    d = defaultdict(list)
    for a in ALL:
        d[skel(a[4])].append(a[0])
    print('DUPS:', [v for v in d.values() if len(v) > 1])
    raise SystemExit(1)
ids = [a[0] for a in ALL]
assert len(set(ids)) == 100
print('uniqueness OK: 100 unique birds')

# ---------------- emit ----------------

header = '''// ============================================================ HAPPY BIRDS
// دسته ۸ «پرندگان شاد» — 100 hand-crafted drawings redrawn in the
// reference-peacock style: bold 7/5/4 strokes, blobby bodies, big shiny eyes,
// blush circles, eye-spot feathers, antenna crests, layered-oval wings,
// thin stick legs with toes. One distinct bird/object per drawing.
// Style contract: viewBox "0 0 512 512", colorable fill="#FFFFFF",
// details fill="#303030", strokes stroke="#303030" width 7/6/5/4.

import { ColoringTemplate, svgWrap } from './template-types'

const mk = (
  id: string, fa: string, en: string, difficulty: 1 | 2 | 3, body: string,
): ColoringTemplate => ({ id, fa, en, category: 'birds', difficulty, svg: svgWrap(body) })
'''

out = [header]
out.append('\nconst HAPPY_BIRDS: ColoringTemplate[] = [\n')
for fid, fa, en, diff, body in ALL:
    chunks = [body[i:i + 84] for i in range(0, len(body), 84)]
    body_ts = " +\n    ".join("'" + c + "'" for c in chunks) + ","
    out.append(f"  mk('{fid}', '{fa}', '{en}', {diff},\n    {body_ts}\n  ),\n")
out.append(']\n')
out.append('''
export const BIRDS_TEMPLATES: ColoringTemplate[] = [
  ...HAPPY_BIRDS,
]
''')

dst = os.path.join(ROOT, 'src/lib/templates-birds.ts')
open(dst, 'w').write(''.join(out))
print(f'wrote {dst}')
