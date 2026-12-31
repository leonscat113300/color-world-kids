#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Generate 100 unique classic stickmen (thin stick limbs, per reference painter)
-> src/lib/templates-stickman.ts. Style: bold 7/5/4 strokes, stick limbs = narrow
capsules, oval feet, expressive face, one unique prop-set per figure."""
import os, re, math

INK = '#303030'
W = '#FFFFFF'

def r2(x):
    return f'{x:g}'

def P(d, sw=6, fill=W):
    return f'<path d="{d}" fill="{fill}" stroke="{INK}" stroke-width="{sw}" stroke-linejoin="round"/>'

def PN(d, sw=5):
    return f'<path d="{d}" fill="none" stroke="{INK}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round"/>'

def C(cx, cy, rad, sw=6, fill=W):
    return f'<circle cx="{r2(cx)}" cy="{r2(cy)}" r="{r2(rad)}" fill="{fill}" stroke="{INK}" stroke-width="{sw}"/>'

def Cn(cx, cy, rad, sw=6):
    return f'<circle cx="{r2(cx)}" cy="{r2(cy)}" r="{r2(rad)}" fill="none" stroke="{INK}" stroke-width="{sw}"/>'

def E(cx, cy, rx, ry, sw=6, fill=W):
    return f'<ellipse cx="{r2(cx)}" cy="{r2(cy)}" rx="{r2(rx)}" ry="{r2(ry)}" fill="{fill}" stroke="{INK}" stroke-width="{sw}"/>'

def L(x1, y1, x2, y2, sw=5):
    return f'<line x1="{r2(x1)}" y1="{r2(y1)}" x2="{r2(x2)}" y2="{r2(y2)}" stroke="{INK}" stroke-width="{sw}" stroke-linecap="round"/>'

def DOT(cx, cy, rad=5):
    return f'<circle cx="{r2(cx)}" cy="{r2(cy)}" r="{r2(rad)}" fill="{INK}" stroke="none"/>'

def SHINE(cx, cy, rad):
    return f'<circle cx="{r2(cx)}" cy="{r2(cy)}" r="{r2(rad)}" fill="{W}" stroke="none"/>'

def PG(pts, sw=6, fill=W):
    s = ' '.join(f'{r2(x)},{r2(y)}' for x, y in pts)
    return f'<polygon points="{s}" fill="{fill}" stroke="{INK}" stroke-width="{sw}" stroke-linejoin="round"/>'

def R(x, y, w, h, rx=0, sw=6, fill=W):
    return f'<rect x="{r2(x)}" y="{r2(y)}" width="{r2(w)}" height="{r2(h)}" rx="{r2(rx)}" fill="{fill}" stroke="{INK}" stroke-width="{sw}"/>'

# ---------- stick figure primitives ----------

def SL(x1, y1, x2, y2, w=11):
    """narrow stick limb = thin capsule outline (reference style)"""
    dx, dy = x2 - x1, y2 - y1
    ln = math.hypot(dx, dy) or 1
    nx, ny = -dy / ln * (w / 2), dx / ln * (w / 2)
    rad = w / 2
    d = (f'M {r2(x1+nx)} {r2(y1+ny)} A {r2(rad)} {r2(rad)} 0 0 1 {r2(x1-nx)} {r2(y1-ny)} '
         f'L {r2(x2-nx)} {r2(y2-ny)} A {r2(rad)} {r2(rad)} 0 0 1 {r2(x2+nx)} {r2(y2+ny)} Z')
    return P(d, 6)

def chain(sh, pts, w=11):
    s = ''
    prev = sh
    for p in pts:
        s += SL(prev[0], prev[1], p[0], p[1], w)
        prev = p
    return s

def foot(cx, cy, rx=17, ry=10, sw=5):
    return E(cx + 4, cy + 6, rx, ry, sw)

def hand(cx, cy, rad=8):
    return C(cx, cy, rad, 5)

SH = (256, 258)   # shoulder point
HIP = (256, 380)  # hip point

POSES = {
    'stand':  dict(aL=[(176, 300)], aR=[(330, 250)], lL=[(182, 462)], lR=[(330, 462)]),
    'wide':   dict(aL=[(178, 332)], aR=[(334, 332)], lL=[(182, 462)], lR=[(330, 462)]),
    'cheer':  dict(aL=[(196, 178)], aR=[(316, 178)], lL=[(190, 462)], lR=[(322, 462)]),
    'wave':   dict(aL=[(186, 320)], aR=[(298, 240), (320, 186)], lL=[(182, 462)], lR=[(330, 462)]),
    'run':    dict(aL=[(172, 296)], aR=[(330, 288)], lL=[(208, 462)], lR=[(298, 436), (336, 408)]),
    'jump':   dict(aL=[(192, 186)], aR=[(320, 186)], lL=[(230, 430), (212, 404)], lR=[(282, 430), (300, 404)]),
    'kick':   dict(aL=[(182, 316)], aR=[(326, 288)], lL=[(198, 462)], lR=[(314, 404), (350, 352)]),
    'think':  dict(aL=[(184, 318)], aR=[(298, 238), (278, 206)], lL=[(186, 462)], lR=[(326, 462)]),
    'carry':  dict(aL=[(212, 298), (198, 330)], aR=[(300, 298), (314, 330)], lL=[(186, 462)], lR=[(326, 462)]),
    'dance':  dict(aL=[(178, 236)], aR=[(332, 316)], lL=[(212, 460)], lR=[(300, 450)]),
    'point':  dict(aL=[(188, 318)], aR=[(338, 260)], lL=[(182, 462)], lR=[(330, 462)]),
    'reach':  dict(aL=[(186, 318)], aR=[(322, 220)], lL=[(190, 462)], lR=[(322, 462)]),
}

# ---------- head / face ----------

HC = (256, 150)
HR = 54

def head():
    return C(HC[0], HC[1], HR, 7)

def eye_std(cx, cy, rad=12):
    return C(cx, cy, rad, 5) + DOT(cx + 1, cy + 2, rad * 0.5) + SHINE(cx + rad * 0.4, cy - rad * 0.35, 3)

def face(eyes='std', mouth='open', blush=True, extra=''):
    s = ''
    ex, ey = HC[0] - 20, HC[1] - 8
    if eyes == 'std':
        s += eye_std(ex, ey) + eye_std(ex + 40, ey)
    elif eyes == 'happy':
        s += PN(f'M {ex-10} {ey} Q {ex} {ey-9} {ex+10} {ey}', 5) + PN(f'M {ex+30} {ey} Q {ex+40} {ey-9} {ex+50} {ey}', 5)
    elif eyes == 'wink':
        s += eye_std(ex, ey) + PN(f'M {ex+30} {ey+2} Q {ex+40} {ey-8} {ex+50} {ey}', 5)
    elif eyes == 'wide':
        s += eye_std(ex, ey - 4, 14) + eye_std(ex + 40, ey - 4, 14)
    s += mouth_kind(mouth)
    if blush:
        s += C(HC[0] - 38, HC[1] + 10, 9, 4) + C(HC[0] + 38, HC[1] + 10, 9, 4)
    s += extra
    return s

def mouth_kind(kind):
    mx, my = HC[0], HC[1] + 24
    if kind == 'open':
        return P(f'M {mx-16} {my-4} Q {mx} {my+16} {mx+16} {my-4} Z', 5)
    if kind == 'grin':
        return P(f'M {mx-18} {my-4} Q {mx} {my+18} {mx+18} {my-4} Z', 5) + PN(f'M {mx-9} {my+5} Q {mx} {my+11} {mx+9} {my+5}', 4)
    if kind == 'smile':
        return PN(f'M {mx-14} {my} Q {mx} {my+11} {mx+14} {my}', 5)
    if kind == 'o':
        return C(mx, my + 2, 7, 5)
    if kind == 'wow':
        return E(mx, my + 2, 9, 12, 5)
    if kind == 'laugh':
        return P(f'M {mx-20} {my-6} Q {mx} {my+22} {mx+20} {my-6} Z', 5) + PN(f'M {mx-10} {my+6} Q {mx} {my+13} {mx+10} {my+6}', 4)
    if kind == 'smallo':
        return C(mx, my + 2, 5, 4)
    return ''

# ---------- hats (anchored at head top) ----------

def beret_hat():
    ty = HC[1] - HR + 6
    return P(f'M {HC[0]-62} {ty+12} C {HC[0]-58} {ty-16} {HC[0]-20} {ty-26} {HC[0]+8} {ty-24} C {HC[0]+40} {ty-22} {HC[0]+62} {ty-6} {HC[0]+60} {ty+12} C {HC[0]+30} {ty+20} {HC[0]-30} {ty+20} {HC[0]-62} {ty+12} Z', 6) + \
        DOT(HC[0]-30, ty-8, 5) + DOT(HC[0]-6, ty-16, 5) + DOT(HC[0]+22, ty-10, 5) + DOT(HC[0]+42, ty-2, 5) + PN(f'M {HC[0]+58} {ty+14} L {HC[0]+74} {ty+18}', 5)

def cap_hat(flip=1):
    ty = HC[1] - HR + 8
    return P(f'M {HC[0]-52} {ty+10} C {HC[0]-50} {ty-16} {HC[0]-16} {ty-26} {HC[0]+14} {ty-22} C {HC[0]+44} {ty-18} {HC[0]+52} {ty-2} {HC[0]+50} {ty+10} Z', 6) + \
        P(f'M {HC[0]+46} {ty+6} C {HC[0]+70} {ty+6} {HC[0]+80} {ty+12} {HC[0]+78} {ty+18} C {HC[0]+62} {ty+16} {HC[0]+50} {ty+14} {HC[0]+46} {ty+12} Z', 5) if flip else \
        P(f'M {HC[0]+52} {ty+10} C {HC[0]+50} {ty-16} {HC[0]+16} {ty-26} {HC[0]-14} {ty-22} C {HC[0]-44} {ty-18} {HC[0]-52} {ty-2} {HC[0]-50} {ty+10} Z', 6) + \
        P(f'M {HC[0]-46} {ty+6} C {HC[0]-70} {ty+6} {HC[0]-80} {ty+12} {HC[0]-78} {ty+18} C {HC[0]-62} {ty+16} {HC[0]-50} {ty+14} {HC[0]-46} {ty+12} Z', 5)

def crown_hat():
    ty = HC[1] - HR + 10
    return PG([(HC[0]-44, ty+8), (HC[0]-44, ty-22), (HC[0]-24, ty-4), (HC[0], ty-30), (HC[0]+24, ty-4), (HC[0]+44, ty-22), (HC[0]+44, ty+8)], 5) + \
        DOT(HC[0], ty-18, 4) + DOT(HC[0]-30, ty-10, 4) + DOT(HC[0]+30, ty-10, 4)

def party_hat():
    ty = HC[1] - HR + 8
    return PG([(HC[0]-30, ty+4), (HC[0]+34, ty+4), (HC[0]+6, ty-46)], 5) + C(HC[0]+6, ty-50, 8, 5) + \
        PN(f'M {HC[0]-20} {ty-8} L {HC[0]+24} {ty-8} M {HC[0]-12} {ty-20} L {HC[0]+16} {ty-20}', 4)

def chef_hat():
    ty = HC[1] - HR + 10
    return R(HC[0]-34, ty-8, 68, 34, 8, 6) + C(HC[0]-22, ty-18, 17, 6) + C(HC[0]+2, ty-26, 19, 6) + C(HC[0]+24, ty-16, 15, 6) + PN(f'M {HC[0]-22} {ty+16} L {HC[0]-20} {ty+24} M {HC[0]+22} {ty+16} L {HC[0]+24} {ty+24}', 4)

def cowboy_hat():
    ty = HC[1] - HR + 14
    return E(HC[0], ty+6, 62, 12, 6) + P(f'M {HC[0]-34} {ty+4} C {HC[0]-32} {ty-20} {HC[0]+32} {ty-20} {HC[0]+34} {ty+4} Z', 6) + PN(f'M {HC[0]-34} {ty+2} C {HC[0]-38} {ty+14} {HC[0]+38} {ty+14} {HC[0]+34} {ty+2}', 4)

def pirate_hat():
    ty = HC[1] - HR + 10
    return P(f'M {HC[0]-52} {ty+8} C {HC[0]-48} {ty-18} {HC[0]-14} {ty-26} {HC[0]+12} {ty-22} C {HC[0]+40} {ty-18} {HC[0]+50} {ty-4} {HC[0]+50} {ty+8} Z', 6) + \
        P(f'M {HC[0]+48} {ty+2} C {HC[0]+66} {ty+8} {HC[0]+74} {ty+22} {HC[0]+66} {ty+34} C {HC[0]+58} {ty+24} {HC[0]+52} {ty+14} {HC[0]+48} {ty+8} Z', 5) + \
        DOT(HC[0]-18, ty-8, 5) + DOT(HC[0]+10, ty-10, 5)

def knight_helm():
    ty = HC[1] - HR + 8
    return P(f'M {HC[0]-50} {ty+16} C {HC[0]-50} {ty-18} {HC[0]+50} {ty-18} {HC[0]+50} {ty+16} Z', 6) + \
        PN(f'M {HC[0]+50} {ty+8} C {HC[0]+64} {ty+14} {HC[0]+64} {ty+34} {HC[0]+54} {ty+40}', 5) + PN(f'M {HC[0]-14} {ty-4} L {HC[0]+14} {ty-4}', 5)

def wizard_hat():
    ty = HC[1] - HR + 12
    return PG([(HC[0]-40, ty), (HC[0]+44, ty), (HC[0]+2, ty-64)], 5) + E(HC[0], ty+4, 52, 10, 5) + \
        PG([(HC[0]-8, ty-26), (HC[0]+8, ty-34), (HC[0]+2, ty-18)], 4) + C(HC[0]+16, ty-46, 5, 4)

def nightcap():
    ty = HC[1] - HR + 10
    return P(f'M {HC[0]-50} {ty+6} C {HC[0]-46} {ty-20} {HC[0]+6} {ty-24} {HC[0]+28} {ty-38} C {HC[0]+44} {ty-48} {HC[0]+52} {ty-42} {HC[0]+46} {ty-32} C {HC[0]+38} {ty-24} {HC[0]+8} {ty-12} {HC[0]+2} {ty+4} Z', 5) + C(HC[0]+50, ty-36, 9, 5) + PN(f'M {HC[0]-50} {ty+6} C {HC[0]-20} {ty+14} {HC[0]+8} {ty+12} {HC[0]+2} {ty+4}', 4)

def deerstalker():
    ty = HC[1] - HR + 12
    return P(f'M {HC[0]-54} {ty+2} C {HC[0]-52} {ty-18} {HC[0]+52} {ty-18} {HC[0]+54} {ty+2} Z', 6) + \
        E(HC[0]-56, ty+18, 14, 18, 5) + E(HC[0]+56, ty+18, 14, 18, 5) + PN(f'M {HC[0]-8} {ty-6} C {HC[0]} {ty-14} {HC[0]+16} {ty-12} {HC[0]+22} {ty-4}', 4)

def halo_hat():
    return E(HC[0], HC[1] - HR - 16, 34, 10, 5)

def flower_hair(side=-1):
    cx, cy = HC[0] + side * 48, HC[1] - 38
    s = ''
    for i in range(5):
        a = math.pi * 2 * i / 5 - math.pi / 2
        s += C(cx + 12 * math.cos(a), cy + 12 * math.sin(a), 8, 4)
    return s + C(cx, cy, 6, 4)

def headphone_hat():
    ty = HC[1] - HR + 4
    return PN(f'M {HC[0]-52} {ty+22} A 52 52 0 0 1 {HC[0]+52} {ty+22}', 6) + \
        R(HC[0]-62, ty+16, 18, 30, 8, 5) + R(HC[0]+44, ty+16, 18, 30, 8, 5)

def hard_hat():
    ty = HC[1] - HR + 12
    return P(f'M {HC[0]-44} {ty+2} C {HC[0]-42} {ty-22} {HC[0]+42} {ty-22} {HC[0]+44} {ty+2} Z', 6) + \
        R(HC[0]-58, ty+2, 116, 12, 6, 5) + PN(f'M {HC[0]-14} {ty-20} L {HC[0]-14} {ty-2} M {HC[0]+14} {ty-20} L {HC[0]+14} {ty-2}', 4)

def bandana_hat():
    ty = HC[1] - HR + 10
    return P(f'M {HC[0]-52} {ty+8} C {HC[0]-50} {ty-18} {HC[0]+50} {ty-18} {HC[0]+52} {ty+8} C {HC[0]+20} {ty+16} {HC[0]-20} {ty+16} {HC[0]-52} {ty+8} Z', 6) + \
        P(f'M {HC[0]+50} {ty+4} L {HC[0]+70} {ty+2} L {HC[0]+62} {ty+16} Z', 5) + DOT(HC[0]-16, ty-4, 4) + DOT(HC[0]+10, ty-6, 4)

def sunglasses():
    return R(HC[0]-36, HC[1]-16, 30, 18, 8, 5, INK) + R(HC[0]+6, HC[1]-16, 30, 18, 8, 5, INK) + PN(f'M {HC[0]-6} {HC[1]-10} L {HC[0]+6} {HC[1]-10}', 4) + PN(f'M {HC[0]-36} {HC[1]-12} L {HC[0]-48} {HC[1]-16} M {HC[0]+36} {HC[1]-12} L {HC[0]+48} {HC[1]-16}', 4)

def glasses():
    return C(HC[0]-20, HC[1]-8, 15, 5) + C(HC[0]+20, HC[1]-8, 15, 5) + PN(f'M {HC[0]-5} {HC[1]-8} L {HC[0]+5} {HC[1]-8}', 4) + PN(f'M {HC[0]-35} {HC[1]-10} L {HC[0]-46} {HC[1]-14} M {HC[0]+35} {HC[1]-10} L {HC[0]+46} {HC[1]-14}', 4)

# ---------- props (anchored near a hand point) ----------

def prop_palette(x, y):
    s = E(x, y + 10, 46, 34, 6) + C(x + 18, y - 12, 9, 5)
    for i, (dx, dy) in enumerate([(-22, -4), (-6, -14), (10, -2), (-16, 14), (4, 12)]):
        s += DOT(x + dx, y + 10 + dy, 7)
    return s

def prop_brush(x, y, ang=1):
    return SL(x, y, x + 34 * ang, y - 44, 9) + C(x + 34 * ang, y - 50, 8, 5) + DOT(x + 34 * ang, y - 50, 4)

def prop_ball(x, y, rad=22):
    return C(x, y, rad, 6) + PN(f'M {x-rad} {y} C {x-rad*0.5} {y-rad*0.5} {x+rad*0.5} {y-rad*0.5} {x+rad} {y} M {x} {y-rad} C {x-rad*0.4} {y-rad*0.3} {x-rad*0.4} {y+rad*0.3} {x} {y+rad}', 4)

def prop_racket(x, y):
    return E(x + 14, y - 26, 20, 26, 6) + PN(f'M {x+6} {y-8} L {x-8} {y+16}', 6) + PN(f'M {x+4} {y-40} L {x+24} {y-14} M {x+24} {y-40} L {x+4} {y-14}', 3)

def prop_bat(x, y):
    return SL(x + 6, y + 8, x + 30, y - 48, 14) + C(x + 32, y - 52, 8, 5)

def prop_club(x, y):
    return PN(f'M {x-4} {y+6} L {x+2} {y-40} L {x+16} {y-52}', 6) + PN(f'M {x+10} {y-58} C {x+20} {y-56} {x+24} {y-48} {x+18} {y-44}', 5)

def prop_bowling(x, y):
    return C(x, y + 14, 20, 6) + PG([(x+34, y+22), (x+28, y-10), (x+34, y-18), (x+42, y-10), (x+38, y+22)], 5) + PG([(x+56, y+22), (x+52, y-6), (x+58, y-14), (x+64, y-6), (x+60, y+22)], 5) + PN(f'M {x-16} {y+4} C {x-6} {y-4} {x+8} {y-4} {x+16} {y+2}', 4)

def prop_bow(x, y):
    return PN(f'M {x-10} {y-44} Q {x+22} {y-6} {x-10} {y+30}', 6) + L(x-10, y-44, x-10, y+30, 4) + L(x-10, y-4, x+52, y-6, 3)

def prop_guitar(x, y):
    return C(x, y + 6, 24, 6) + C(x + 2, y - 26, 16, 6) + C(x, y + 4, 8, 4) + L(x + 2, y - 42, x + 2, y - 8, 3) + R(x - 4, y - 50, 12, 10, 3, 4)

def prop_drum(x, y):
    return E(x, y, 32, 12, 6) + PN(f'M {x-32} {y} L {x-32} {y+26} M {x+32} {y} L {x+32} {y+26} M {x-32} {y+26} C {x-10} {y+34} {x+10} {y+34} {x+32} {y+26}', 5) + SL(x + 26, y - 34, x + 44, y - 10, 8) + SL(x + 10, y - 40, x + 30, y - 22, 8)

def prop_mic(x, y):
    return C(x, y - 24, 12, 6) + R(x - 5, y - 14, 10, 30, 4, 5) + PN(f'M {x-5} {y+16} C {x-2} {y+26} {x+2} {y+26} {x+5} {y+16}', 4)

def prop_book_open(x, y):
    return P(f'M {x-34} {y-6} C {x-20} {y-16} {x-4} {y-16} {x} {y-6} C {x+4} {y-16} {x+20} {y-16} {x+34} {y-6} L {x+34} {y+14} C {x+20} {y+6} {x+4} {y+6} {x} {y+14} C {x-4} {y+6} {x-20} {y+6} {x-34} {y+14} Z', 5) + PN(f'M {x} {y-6} L {x} {y+14}', 4)

def prop_paper_pen(x, y):
    return R(x - 6, y - 18, 40, 34, 4, 5) + PN(f'M {x+2} {y-8} L {x+26} {y-8} M {x+2} {y} L {x+26} {y} M {x+2} {y+8} L {x+18} {y+8}', 3) + SL(x + 44, y + 10, x + 62, y - 26, 7)

def prop_question(x, y):
    return PN(f'M {x-8} {y-26} C {x-14} {y-40} {x+12} {y-44} {x+10} {y-28} C {x+8} {y-18} {x} {y-18} {x} {y-8}', 5) + DOT(x, y, 4)

def prop_zzz(x, y):
    return PN(f'M {x} {y-40} L {x+12} {y-40} L {x} {y-26} L {x+14} {y-26}', 4) + PN(f'M {x+20} {y-20} L {x+30} {y-20} L {x+20} {y-10} L {x+32} {y-10}', 3) + PN(f'M {x+36} {y-4} L {x+42} {y-4} L {x+36} {y+2} L {x+44} {y+2}', 3)

def prop_spoon_pot(x, y):
    return P(f'M {x-26} {y+6} C {x-26} {y-10} {x+26} {y-10} {x+26} {y+6} C {x+24} {y+20} {x-24} {y+20} {x-26} {y+6} Z', 5) + R(x - 30, y - 6, 60, 8, 4, 4) + PN(f'M {x-14} {y-14} C {x-18} {y-22} {x-8} {y-22} {x-12} {y-30} M {x+10} {y-14} C {x+6} {y-22} {x+16} {y-22} {x+12} {y-30}', 3) + SL(x + 46, y - 40, x + 62, y - 12, 8) + E(x + 64, y - 6, 9, 12, 4)

def prop_bread(x, y):
    return P(f'M {x-26} {y+12} C {x-30} {y-14} {x-4} {y-20} {x+8} {y-8} C {x+22} {y-18} {x+40} {y-6} {x+34} {y+12} Z', 5) + PN(f'M {x-12} {y-6} L {x+22} {y+2} M {x-8} {y+2} L {x+20} {y+8}', 3)

def prop_stetho(x, y):
    return PN(f'M {x-14} {y-34} C {x-22} {y-10} {x-14} {y+12} {x+6} {y+16} C {x+18} {y+18} {x+24} {y+10} {x+22} {y+2}', 5) + C(x + 22, y - 2, 8, 5) + C(x - 14, y - 40, 8, 5) + C(x - 2, y - 40, 8, 5)

def prop_cross_kit(x, y):
    return R(x - 20, y - 14, 40, 28, 6, 5) + PN(f'M {x} {y-6} L {x} {y+6} M {x-6} {y} L {x+6} {y}', 4)

def prop_hose(x, y):
    return PN(f'M {x-6} {y+8} C {x-30} {y+16} {x-44} {y+2} {x-40} {y-14} C {x-36} {y-26} {x-20} {y-26} {x-16} {y-16}', 5) + C(x - 4, y + 10, 8, 5) + PN(f'M {x-40} {y-18} L {x-36} {y-28}', 4)

def prop_badge_whistle(x, y):
    return PG([(x-10, y-36), (x+10, y-36), (x+6, y-16), (x-6, y-16)], 4) + PN(f'M {x-8} {y-32} L {x+8} {y-32}', 3) + C(x + 26, y + 6, 10, 5) + PN(f'M {x+36} {y+6} L {x+52} {y+2} M {x+36} {y+10} L {x+52} {y+12}', 3)

def prop_flag(x, y):
    return L(x, y + 26, x, y - 44, 5) + PG([(x, y - 44), (x + 40, y - 36), (x, y - 22)], 5)

def prop_wings(x, y, side=-1):
    return P(f'M {x} {y} C {x+side*44} {y-30} {x+side*58} {y+6} {x+side*16} {y+26} C {x+side*10} {y+18} {x+side*4} {y+8} {x} {y} Z', 5)

def prop_wand(x, y):
    return SL(x, y, x + 26, y - 40, 7) + PG([(x+34, y-56), (x+40, y-44), (x+28, y-44)], 4) + C(x + 44, y - 34, 5, 3) + C(x + 30, y - 30, 4, 3)

def prop_sword_shield(x, y):
    return PN(f'M {x+8} {y+8} L {x+38} {y-44}', 6) + PN(f'M {x+30} {y-50} L {x+46} {y-38}', 5) + PN(f'M {x+2} {y+2} L {x+16} {y+14}', 5) + \
        P(f'M {x-44} {y-24} C {x-20} {y-30} {x-4} {y-22} {x-2} {y-6} C {x-6} {y+14} {x-24} {y+26} {x-44} {y+30} Z', 5) + PN(f'M {x-24} {y-16} L {x-24} {y+16}', 3)

def prop_hook_sword(x, y):
    return PN(f'M {x} {y+10} C {x+2} {y-10} {x+14} {y-16} {x+20} {y-6} C {x+24} {y+2} {x+18} {y+8} {x+12} {y+6}', 6) + C(x - 4, y + 12, 7, 4)

def prop_cape(x, y):
    return P(f'M {x-40} {y-14} C {x-52} {y+30} {x-44} {y+66} {x-58} {y+92} C {x-20} {y+78} {x+20} {y+78} {x+56} {y+92} C {x+44} {y+64} {x+52} {y+28} {x+40} {y-14} Z', 6)

def prop_scepter(x, y):
    return SL(x, y + 14, x + 4, y - 40, 8) + C(x + 5, y - 48, 10, 5) + DOT(x + 5, y - 48, 4)

def prop_balloon(x, y, col=True):
    return E(x, y - 34, 20, 26, 5) + PN(f'M {x} {y-8} C {x-2} {y+2} {x+2} {y+6} {x} {y+12}', 3) + PN(f'M {x-6} {y-40} C {x-2} {y-44} {x+4} {y-42} {x+8} {y-38}', 3)

def prop_lollipop(x, y):
    return C(x, y - 28, 16, 5) + PN(f'M {x-8} {y-34} C {x-2} {y-40} {x+8} {y-38} {x+10} {y-30}', 3) + SL(x, y - 12, x - 4, y + 18, 7)

def prop_icecream(x, y):
    return PG([(x-12, y-6), (x+12, y-6), (x, y+24)], 5) + C(x, y - 14, 13, 5) + C(x - 8, y - 22, 9, 4) + C(x + 6, y - 24, 8, 4)

def prop_popcorn(x, y):
    return PG([(x-16, y+16), (x-12, y-12), (x+12, y-12), (x+16, y+16)], 5) + PN(f'M {x-10} {y+2} L {x+10} {y+2}', 3) + C(x - 12, y - 20, 9, 4) + C(x + 2, y - 26, 10, 4) + C(x + 14, y - 18, 8, 4)

def prop_pot_steam(x, y):
    return P(f'M {x-24} {y} C {x-24} {y-12} {x+24} {y-12} {x+24} {y} C {x+22} {y+16} {x-22} {y+16} {x-24} {y} Z', 5) + PN(f'M {x-30} {y-2} L {x+30} {y-2}', 5) + PN(f'M {x-10} {y-20} C {x-14} {y-28} {x-4} {y-28} {x-8} {y-36} M {x+8} {y-20} C {x+4} {y-28} {x+14} {y-28} {x+10} {y-36}', 3)

def prop_easel(x, y):
    return PN(f'M {x-30} {y+22} L {x} {y-44} L {x+30} {y+22} M {x} {y-44} L {x} {y+22}', 5) + R(x - 26, y - 38, 52, 34, 3, 5) + PN(f'M {x-16} {y-18} C {x-6} {y-28} {x+8} {y-12} {x+16} {y-22}', 4)

def prop_phone(x, y):
    return R(x - 10, y - 26, 20, 36, 5, 5) + PN(f'M {x-4} {y-18} L {x+4} {y-18}', 3) + PN(f'M {x+16} {y-34} L {x+22} {y-42} M {x+22} {y-30} L {x+30} {y-34}', 3)

def prop_controller(x, y):
    return P(f'M {x-26} {y-10} C {x-26} {y+6} {x-10} {y+10} {x} {y+4} C {x+10} {y+10} {x+26} {y+6} {x+26} {y-10} C {x+18} {y-20} {x-18} {y-20} {x-26} {y-10} Z', 5) + DOT(x - 14, y - 4, 4) + DOT(x + 14, y - 4, 4) + DOT(x, y - 6, 4)

def prop_laptop(x, y):
    return R(x - 22, y - 26, 44, 30, 3, 5) + P(f'M {x-30} {y+4} L {x+30} {y+4} L {x+24} {y+16} L {x-24} {y+16} Z', 5) + PN(f'M {x-14} {y-16} L {x-6} {y-16} M {x+2} {y-16} L {x+12} {y-16}', 3)

def prop_trophy(x, y):
    return P(f'M {x-18} {y-30} L {x+18} {y-30} C {x+16} {y-6} {x+6} {y+2} {x} {y+2} C {x-6} {y+2} {x-16} {y-6} {x-18} {y-30} Z', 5) + PN(f'M {x-18} {y-24} C {x-30} {y-24} {x-28} {y-8} {x-14} {y-6} M {x+18} {y-24} C {x+30} {y-24} {x+28} {y-8} {x+14} {y-6}', 4) + L(x, y + 2, x, y + 16, 5) + R(x - 14, y + 16, 28, 8, 2, 4)

def prop_medal(x, y):
    return PN(f'M {x-10} {y-34} L {x} {y-14} L {x+10} {y-34}', 4) + C(x, y + 2, 15, 5) + PG([(x, y-6), (x+5, y+2), (x+2, y+10), (x-2, y+10), (x-5, y+2)], 4)

def prop_heart(x, y, rad=20):
    return P(f'M {x} {y+rad*0.8} C {x-rad*1.4} {y-rad*0.2} {x-rad*0.7} {y-rad*1.2} {x} {y-rad*0.3} C {x+rad*0.7} {y-rad*1.2} {x+rad*1.4} {y-rad*0.2} {x} {y+rad*0.8} Z', 5)

def prop_confetti(x, y):
    return C(x - 34, y - 34, 5, 3) + C(x + 6, y - 44, 4, 3) + C(x + 34, y - 20, 5, 3) + PG([(x-22, y-20), (x-14, y-26), (x-16, y-14)], 3) + PG([(x+18, y-38), (x+26, y-44), (x+24, y-32)], 3) + PN(f'M {x+26} {y-6} L {x+34} {y+2} M {x-34} {y-8} L {x-26} {y-16}', 3)

def prop_kite(x, y):
    return PG([(x, y - 60), (x + 26, y - 28), (x, y + 6), (x - 26, y - 28)], 5) + PN(f'M {x} {y-60} L {x} {y+6} M {x-26} {y-28} L {x+26} {y-28}', 3) + PN(f'M {x} {y+6} C {x-14} {y+26} {x-26} {y+38} {x-40} {y+44}', 3)

def prop_balloons_bunch(x, y):
    s = ''
    for dx, dy, rx in [(-26, -40, 17), (0, -52, 19), (24, -36, 16), (-8, -26, 14)]:
        s += E(x + dx, y + dy, rx, rx + 6, 4) + PN(f'M {x+dx} {y+dy+rx+6} C {x+dx-2} {y+dy+rx+16} {x+dx+2} {y+dy+rx+22} {x} {y+30}', 3)
    return s

def prop_flowers_pot(x, y):
    return PG([(x-14, y+8), (x+14, y+8), (x+10, y+24), (x-10, y+24)], 5) + SL(x - 6, y + 6, x - 8, y - 18, 5) + SL(x + 8, y + 6, x + 10, y - 22, 5) + C(x - 8, y - 26, 9, 4) + C(x + 10, y - 30, 9, 4) + C(x, y - 14, 8, 4)

def prop_camera(x, y):
    return R(x - 26, y - 16, 52, 34, 6, 5) + C(x, y + 2, 12, 5) + C(x, y + 2, 6, 3) + R(x - 10, y - 22, 12, 8, 2, 4) + DOT(x + 18, y - 8, 4)

def prop_backpack(x, y):
    return R(x - 20, y - 22, 40, 44, 12, 5) + PN(f'M {x-20} {y-6} C {x-30} {y-4} {x-30} {y+8} {x-20} {y+8} M {x+20} {y-6} C {x+30} {y-4} {x+30} {y+8} {x+20} {y+8}', 4) + R(x - 10, y - 30, 20, 10, 4, 4)

def prop_map(x, y):
    return P(f'M {x-34} {y-14} L {x-12} {y-20} L {x+10} {y-12} L {x+34} {y-18} L {x+34} {y+14} L {x+12} {y+20} L {x-10} {y+12} L {x-34} {y+18} Z', 5) + PN(f'M {x-12} {y-20} L {x-10} {y+12} M {x+10} {y-12} L {x+12} {y+20}', 3)

def prop_pointer_book(x, y):
    return R(x - 20, y - 10, 40, 24, 3, 5) + PN(f'M {x-14} {y-2} L {x+14} {y-2}', 3) + SL(x + 30, y + 14, x + 56, y - 22, 6) + C(x + 58, y - 26, 5, 4)

def prop_pencil_big(x, y):
    return SL(x, y + 16, x + 30, y - 40, 12) + PG([(x+26, y-46), (x+36, y-36), (x+30, y-34)], 4)

def prop_cane(x, y):
    return PN(f'M {x} {y+22} L {x} {y-24} C {x} {y-38} {x+16} {y-38} {x+16} {y-26}', 6)

def prop_umbrella(x, y):
    return PN(f'M {x-38} {y-6} C {x-38} {y-40} {x+38} {y-40} {x+38} {y-6}', 5) + PN(f'M {x-38} {y-6} C {x-28} {y-14} {x-18} {y-14} {x-8} {y-6} C {x+2} {y-14} {x+12} {y-14} {x+22} {y-6} C {x+30} {y-12} {x+36} {y-12} {x+38} {y-6}', 4) + SL(x, y - 40, x, y + 22, 6) + PN(f'M {x} {y+22} C {x-6} {y+28} {x+6} {y+30} {x} {y+34}', 4)

def prop_gift(x, y):
    return R(x - 20, y - 12, 40, 28, 4, 5) + PN(f'M {x-20} {y} L {x+20} {y} M {x} {y-12} L {x} {y+16}', 4) + PN(f'M {x-8} {y-16} C {x-14} {y-26} {x-2} {y-26} {x} {y-18} C {x+2} {y-26} {x+14} {y-26} {x+8} {y-16}', 4)

def prop_cane_candy(x, y):
    return PN(f'M {x-6} {y+22} L {x-6} {y-14} C {x-6} {y-32} {x+18} {y-32} {x+18} {y-16} C {x+18} {y-8} {x+12} {y-6} {x+8} {y-8}', 6) + PN(f'M {x-6} {y+8} L {x+2} {y+8} M {x-6} {y-2} L {x+4} {y-2} M {x+2} {y-16} L {x+10} {y-20} M {x+8} {y-10} L {x+16} {y-14}', 3)

def prop_teddy(x, y):
    return C(x, y + 6, 20, 5) + C(x, y - 22, 15, 5) + C(x - 13, y - 32, 7, 4) + C(x + 13, y - 32, 7, 4) + C(x - 10, y - 20, 4, 3) + C(x + 10, y - 20, 4, 3) + C(x - 18, y + 14, 7, 4) + C(x + 18, y + 14, 7, 4) + E(x, y + 10, 8, 6, 4)

def prop_skateboard(x, y):
    return PN(f'M {x-34} {y+8} C {x-20} {y+2} {x+20} {y+2} {x+34} {y+8}', 6) + C(x - 22, y + 18, 8, 5) + C(x + 22, y + 18, 8, 5)

def prop_goggles_wave(x, y):
    return C(HC[0] - 20, HC[1] - 8, 15, 5) + C(HC[0] + 20, HC[1] - 8, 15, 5) + PN(f'M {HC[0]-5} {HC[1]-8} L {HC[0]+5} {HC[1]-8}', 4) + PN(f'M {x-44} {y+40} Q {x-22} {y+28} {x} {y+40} Q {x+22} {y+52} {x+44} {y+40}', 5)

def prop_ballon_kick(x, y):
    return PG([(x-18, y+18), (x+18, y+18), (x+10, y-14), (x-10, y-14)], 5) + PN(f'M {x-10} {y-14} C {x-16} {y-26} {x+16} {y-26} {x+10} {y-14}', 4) + PN(f'M {x-6} {y+6} L {x+6} {y+6}', 3)

def prop_rope(x, y):
    return PN(f'M {x-70} {y-30} C {x-40} {y+50} {x+40} {y+50} {x+70} {y-30}', 5)

def prop_hoop(x, y):
    return E(x, y, 58, 20, 6)

def prop_barbell(x, y):
    return L(x - 60, y - 30, x + 60, y - 30, 6) + R(x - 72, y - 48, 16, 36, 5, 5) + R(x + 56, y - 48, 16, 36, 5, 5)

def prop_belt(x, y):
    return PN(f'M {x-20} {y+20} C {x-24} {y+34} {x+24} {y+34} {x+20} {y+20}', 5) + PG([(x-8, y+28), (x+8, y+28), (x+6, y+38), (x-6, y+38)], 4)

def prop_broom(x, y):
    return SL(x, y + 30, x + 22, y - 44, 8) + P(f'M {x+14} {y-46} L {x+34} {y-46} L {x+30} {y-20} L {x+12} {y-20} Z', 5) + PN(f'M {x+12} {y-30} L {x+32} {y-30} M {x+12} {y-36} L {x+33} {y-36}', 3)

def prop_sponge(x, y):
    return R(x - 16, y - 10, 32, 22, 6, 5) + C(x - 26, y - 26, 7, 4) + C(x - 10, y - 36, 9, 4) + C(x + 8, y - 28, 7, 4) + C(x + 22, y - 38, 6, 4) + C(x + 32, y - 22, 6, 4)

def prop_bags(x, y):
    s = ''
    for dx in (-20, 18):
        s += R(x + dx - 12, y - 12, 26, 30, 5, 5) + PN(f'M {x+dx-6} {y-12} C {x+dx-8} {y-22} {x+dx+8} {y-22} {x+dx+6} {y-12}', 4)
    return s

def prop_box(x, y):
    return R(x - 22, y - 18, 44, 36, 3, 5) + PN(f'M {x-22} {y-6} L {x+22} {y-6} M {x} {y-18} L {x} {y-6}', 4) + PN(f'M {x-30} {y-30} L {x-16} {y-22} M {x+30} {y-30} L {x+16} {y-22}', 3)

def prop_hammer(x, y):
    return SL(x, y + 16, x + 22, y - 36, 9) + R(x + 8, y - 56, 34, 18, 4, 5) + PN(f'M {x+42} {y-52} L {x+42} {y-42}', 5)

def prop_saw(x, y):
    return P(f'M {x-30} {y+16} L {x+34} {y-34} L {x+38} {y-28} L {x+30} {y-26} L {x+34} {y-20} L {x+26} {y-18} L {x+30} {y-12} L {x+22} {y-10} L {x-30} {y+8} Z', 5)

def prop_roller_bucket(x, y):
    return P(f'M {x-18} {y-6} C {x-18} {y+8} {x+18} {y+8} {x+18} {y-6} Z', 5) + R(x - 20, y - 10, 40, 6, 2, 4) + SL(x + 30, y + 22, x + 52, y - 24, 7) + E(x + 46, y - 32, 10, 16, 5) + PN(f'M {x+40} {y-44} C {x+36} {y-52} {x+52} {y-52} {x+50} {y-44}', 3)

def prop_watering_can(x, y):
    return P(f'M {x-16} {y-6} C {x-18} {y+16} {x+14} {y+16} {x+12} {y-6} Z', 5) + P(f'M {x-18} {y-10} C {x-34} {y-18} {x-44} {y-8} {x-40} {y+2}', 5) + PN(f'M {x-42} {y+2} L {x-46} {y+10} M {x-38} {y+4} L {x-42} {y+14} M {x-34} {y+6} L {x-36} {y+16}', 3) + C(x + 8, y - 14, 8, 4)

def prop_ladder(x, y):
    return PN(f'M {x-22} {y-52} L {x-16} {y+26} M {x+22} {y-52} L {x+16} {y+26}', 6) + PN(f'M {x-20} {y-36} L {x+20} {y-36} M {x-19} {y-16} L {x+19} {y-16} M {x-18} {y+4} L {x+18} {y+4}', 5)

def prop_cart(x, y):
    return P(f'M {x-36} {y-16} L {x+8} {y-16} L {x+22} {y+6} L {x-26} {y+6} Z', 5) + C(x - 18, y + 16, 10, 5) + C(x + 14, y + 16, 10, 5) + L(x - 40, y - 6, x - 36, y - 16, 6) + PN(f'M {x-26} {y-24} L {x-8} {y-24} M {x-20} {y-24} L {x-26} {y-16} M {x-14} {y-24} L {x+8} {y-16}', 4)

def prop_hobbyhorse(x, y):
    return SL(x - 8, y + 34, x + 4, y - 30, 10) + C(x + 2, y - 40, 14, 5) + PN(f'M {x+8} {y-50} L {x+22} {y-42} M {x+8} {y-48} L {x+20} {y-32}', 5) + C(x + 2, y - 44, 4, 3) + PN(f'M {x-4} {y+34} C {x-12} {y+40} {x-4} {y+44} {x+4} {y+40}', 4)

def prop_bird_seed(x, y):
    return C(x, y - 30, 16, 5) + C(x + 4, y - 36, 6, 4) + PN(f'M {x+14} {y-30} C {x+24} {y-28} {x+26} {y-20} {x+18} {y-16}', 4) + PN(f'M {x-14} {y-28} L {x-22} {y-24} M {x-14} {y-32} L {x-22} {y-36}', 3) + C(x, y - 26, 3, 3) + DOT(x - 20, y + 12, 4) + DOT(x - 12, y + 16, 4) + DOT(x - 28, y + 18, 4)

def prop_rabbit_hat_trick(x, y):
    return E(x, y - 18, 26, 14, 5) + R(x - 26, y - 18, 52, 24, 4, 5) + C(x - 8, y - 44, 7, 4) + C(x + 6, y - 46, 7, 4) + PN(f'M {x-8} {y-38} C {x-10} {y-30} {x-6} {y-26} {x-2} {y-22} M {x+6} {y-40} C {x+8} {y-32} {x+4} {y-28} {x} {y-22}', 4)

def prop_music_notes(x, y):
    return PN(f'M {x} {y} L {x} {y-26} C {x+6} {y-30} {x+12} {y-28} {x+14} {y-22}', 4) + DOT(x - 3, y + 3, 5) + PN(f'M {x+22} {y-8} L {x+22} {y-32} C {x+28} {y-36} {x+34} {y-34} {x+36} {y-28}', 4) + DOT(x + 19, y - 5, 5)

def prop_flash(x, y):
    return PG([(x, y-38), (x+10, y-22), (x+2, y-22), (x+12, y-6)], 4)

def prop_notes_stars(x, y):
    return PG([(x-40, y-40), (x-34, y-28), (x-46, y-28)], 4) + C(x - 20, y - 48, 6, 3) + PN(f'M {x+30} {y-44} L {x+30} {y-20} C {x+36} {y-24} {x+40} {y-20} {x+38} {y-14}', 3) + DOT(x + 27, y - 17, 4)

# ---------- figure assembly ----------

def figure(pose='stand', hat=None, face_kwargs=None, propL=None, propR=None, extra='', body_bend=None):
    """body_bend: optional point so the torso sticks bend (for lean)"""
    p = POSES[pose]
    fk = face_kwargs or {}
    s = ''
    # legs first (behind body)
    s += chain(HIP, p['lL'], 12) + foot(p['lL'][-1][0], p['lL'][-1][1])
    s += chain(HIP, p['lR'], 12) + foot(p['lR'][-1][0], p['lR'][-1][1])
    # torso
    if body_bend:
        s += chain((256, 202), body_bend, 12)
    else:
        s += SL(256, 202, HIP[0], HIP[1], 12)
    # arms
    hl = chain(SH, p['aL'], 11)
    hr = chain(SH, p['aR'], 11)
    handL = p['aL'][-1]
    handR = p['aR'][-1]
    s += hl + hr
    # head + face
    s += head()
    s += face(**fk)
    if hat:
        s += hat()
    # hands (only when empty) + props
    if propL:
        s += propL(*handL)
    else:
        s += hand(*handL)
    if propR:
        s += propR(*handR)
    else:
        s += hand(*handR)
    s += extra
    return s

def emit_all(fams, out_path):
    header = '''// ============================================================ FUNNY STICKMEN
// دسته ۵ «استیک‌من‌های بامزه» — 100 hand-crafted stick figures inspired by the
// reference painter stickman: thin stick limbs (narrow capsules), round head,
// expressive face with open smile + blush, oval feet, one unique prop-set each.
// Style contract: viewBox "0 0 512 512", colorable fill="#FFFFFF",
// details fill="#303030", strokes stroke="#303030" width 7/6/5/4.

import { ColoringTemplate, svgWrap } from './template-types'

const mk = (
  id: string, fa: string, en: string, difficulty: 1 | 2 | 3, body: string,
): ColoringTemplate => ({ id, fa, en, category: 'stickman', difficulty, svg: svgWrap(body) })
'''
    out = [header]
    for fname, items in fams:
        out.append(f'\nconst {fname}: ColoringTemplate[] = [\n')
        for fid, fa, en, diff, body in items:
            chunks = [body[i:i + 84] for i in range(0, len(body), 84)]
            body_ts = " +\n    ".join("'" + c + "'" for c in chunks) + ","
            out.append(f"  mk('{fid}', '{fa}', '{en}', {diff},\n    {body_ts}\n  ),\n")
        out.append(']\n')
    out.append('''
export const STICKMAN_TEMPLATES: ColoringTemplate[] = [
  ...STICKMAN_FUN,
]
''')
    src = ''.join(out)
    open(out_path, 'w').write(src)
    print(f'wrote {out_path} ({len(src)} bytes)')
