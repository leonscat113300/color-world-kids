#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Helpers for 100 kawaii birds in the reference-peacock style.
All face/crest pieces scale with head radius via hc/hr params."""
import os, re, math

INK = '#303030'
W = '#FFFFFF'
BC = (256, 176)   # default head center
BR = 82           # default head radius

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

def dirv(ang_deg):
    a = math.radians(ang_deg)
    return -math.sin(a), -math.cos(a)

def SL(x1, y1, x2, y2, w=10):
    dx, dy = x2 - x1, y2 - y1
    ln = math.hypot(dx, dy) or 1
    nx, ny = -dy / ln * (w / 2), dx / ln * (w / 2)
    rad = w / 2
    d = (f'M {r2(x1+nx)} {r2(y1+ny)} A {r2(rad)} {r2(rad)} 0 0 1 {r2(x1-nx)} {r2(y1-ny)} '
         f'L {r2(x2-nx)} {r2(y2-ny)} A {r2(rad)} {r2(rad)} 0 0 1 {r2(x2+nx)} {r2(y2+ny)} Z')
    return P(d, 6)

def blob_feather(bx, by, tx, ty, w, sw=6):
    dx, dy = tx - bx, ty - by
    ln = math.hypot(dx, dy) or 1
    px, py = -dy / ln, dx / ln
    mx, my = bx + dx * 0.55, by + dy * 0.55
    nx, ny = bx + dx * 0.86, by + dy * 0.86
    return P(f'M {r2(bx+px*w*0.32)} {r2(by+py*w*0.32)} '
             f'C {r2(mx+px*w*0.7)} {r2(my+py*w*0.7)} {r2(mx+px*w)} {r2(my+py*w)} {r2(nx+px*w*0.92)} {r2(ny+py*w*0.92)} '
             f'C {r2(tx+px*w*0.62)} {r2(ty+py*w*0.62)} {r2(tx+px*w*0.2)} {r2(ty+py*w*0.2)} {r2(tx)} {r2(ty)} '
             f'C {r2(tx-px*w*0.2)} {r2(ty-py*w*0.2)} {r2(tx-px*w*0.62)} {r2(ty-py*w*0.62)} {r2(nx-px*w*0.92)} {r2(ny-py*w*0.92)} '
             f'C {r2(mx-px*w)} {r2(my-py*w)} {r2(mx-px*w*0.7)} {r2(my-py*w*0.7)} {r2(bx-px*w*0.32)} {r2(by-py*w*0.32)} Z', sw)

def eyespot(x, y, s=1.0):
    return E(x, y, 26 * s, 34 * s, 5) + E(x, y + 2 * s, 16 * s, 22 * s, 4) + \
        C(x, y + 5 * s, 10 * s, 4) + DOT(x, y + 7 * s, 5.5 * s) + SHINE(x + 4 * s, y - 3 * s, 2.6 * s)

def eye_bird(cx, cy, rad=16):
    return C(cx, cy, rad, 6) + DOT(cx + 2, cy + 3, rad * 0.62) + SHINE(cx + rad * 0.42, cy - rad * 0.34, rad * 0.26)

def beak_bird(kind, bx, by, s=1.0):
    if kind == 'tri':
        return PG([(bx - 19*s, by - 12*s), (bx + 19*s, by - 12*s), (bx, by + 14*s)], 6) + \
            PN(f'M {r2(bx-9*s)} {r2(by-2*s)} Q {r2(bx)} {r2(by+7*s)} {r2(bx+9*s)} {r2(by-2*s)}', 4)
    if kind == 'hook':
        return P(f'M {r2(bx-16*s)} {r2(by-14*s)} C {r2(bx+14*s)} {r2(by-14*s)} {r2(bx+26*s)} {r2(by-6*s)} {r2(bx+24*s)} {r2(by+8*s)} '
                 f'C {r2(bx+22*s)} {r2(by+20*s)} {r2(bx+8*s)} {r2(by+24*s)} {r2(bx-2*s)} {r2(by+18*s)} C {r2(bx+8*s)} {r2(by+12*s)} {r2(bx+12*s)} {r2(by+2*s)} {r2(bx+6*s)} {r2(by-4*s)} '
                 f'C {r2(bx-2*s)} {r2(by-8*s)} {r2(bx-12*s)} {r2(by-6*s)} {r2(bx-16*s)} {r2(by-14*s)} Z', 6)
    if kind == 'flat':
        return PG([(bx - 30*s, by - 10*s), (bx + 30*s, by - 10*s), (bx + 24*s, by + 10*s), (bx - 24*s, by + 10*s)], 6) + \
            PN(f'M {r2(bx-30*s)} {r2(by)} L {r2(bx+30*s)} {r2(by)}', 4)
    if kind == 'long':
        return PG([(bx - 12*s, by - 14*s), (bx + 12*s, by - 14*s), (bx + 5*s, by + 52*s), (bx - 5*s, by + 52*s)], 5) + \
            PN(f'M {r2(bx-4*s)} {r2(by-6*s)} L {r2(bx-4*s)} {r2(by+40*s)}', 4)
    if kind == 'curve-down':
        return P(f'M {r2(bx-13*s)} {r2(by-14*s)} C {r2(bx+13*s)} {r2(by-14*s)} {r2(bx+13*s)} {r2(by+30*s)} {r2(bx-2*s)} {r2(by+48*s)} '
                 f'C {r2(bx-6*s)} {r2(by+50*s)} {r2(bx-10*s)} {r2(by+46*s)} {r2(bx-8*s)} {r2(by+38*s)} C {r2(bx-16*s)} {r2(by+18*s)} {r2(bx-17*s)} {r2(by-4*s)} {r2(bx-13*s)} {r2(by-14*s)} Z', 5)
    if kind == 'pouch':
        return P(f'M {r2(bx-22*s)} {r2(by-16*s)} C {r2(bx+22*s)} {r2(by-16*s)} {r2(bx+22*s)} {r2(by-2*s)} {r2(bx+14*s)} {r2(by+26*s)} '
                 f'C {r2(bx+8*s)} {r2(by+38*s)} {r2(bx-8*s)} {r2(by+38*s)} {r2(bx-14*s)} {r2(by+26*s)} C {r2(bx-22*s)} {r2(by-2*s)} {r2(bx-22*s)} {r2(by-16*s)} {r2(bx-22*s)} {r2(by-16*s)} Z', 6) + \
            PN(f'M {r2(bx-14*s)} {r2(by+18*s)} C {r2(bx-4*s)} {r2(by+26*s)} {r2(bx+4*s)} {r2(by+26*s)} {r2(bx+12*s)} {r2(by+18*s)}', 4)
    if kind == 'big-box':
        return R(bx - 24*s, by - 16*s, 48*s, 44*s, 14*s, 6) + PN(f'M {r2(bx-12*s)} {r2(by-16*s)} L {r2(bx-12*s)} {r2(by+28*s)} M {r2(bx+12*s)} {r2(by-16*s)} L {r2(bx+12*s)} {r2(by+28*s)}', 4)
    if kind == 'spoon':
        return E(bx, by + 18*s, 20*s, 12*s, 5) + PG([(bx - 10*s, by - 14*s), (bx + 10*s, by - 14*s), (bx + 6*s, by + 8*s), (bx - 6*s, by + 8*s)], 5)
    if kind == 'needle':
        return PG([(bx - 9*s, by - 14*s), (bx + 9*s, by - 14*s), (bx + 3*s, by + 56*s), (bx - 3*s, by + 56*s)], 5)
    if kind == 'blunt':
        return PG([(bx - 16*s, by - 14*s), (bx + 16*s, by - 14*s), (bx + 14*s, by + 22*s), (bx - 14*s, by + 22*s)], 6) + PN(f'M {r2(bx-14*s)} {r2(by+2*s)} L {r2(bx+14*s)} {r2(by+2*s)}', 4)
    if kind == 'tiny':
        return PG([(bx - 10*s, by - 12*s), (bx + 10*s, by - 12*s), (bx, by + 8*s)], 5)
    return ''

def face_bird(eye='big', beak='tri', blush=True, extra_face='', hc=BC, hr=BR):
    sc = hr / BR
    bx, by = hc
    s = ''
    ex, ey = bx - 34 * sc, by - 12 * sc
    er = 16 * sc
    if eye == 'big':
        s += eye_bird(ex, ey, er) + eye_bird(ex + 68 * sc, ey, er)
    elif eye == 'huge':
        s += eye_bird(ex, ey, er * 1.35) + eye_bird(ex + 68 * sc, ey, er * 1.35)
    elif eye == 'happy':
        s += PN(f'M {r2(ex-11*sc)} {r2(ey)} Q {r2(ex)} {r2(ey-10*sc)} {r2(ex+11*sc)} {r2(ey)}', 5) + \
            PN(f'M {r2(ex+57*sc)} {r2(ey)} Q {r2(ex+68*sc)} {r2(ey-10*sc)} {r2(ex+79*sc)} {r2(ey)}', 5)
    elif eye == 'closed':
        s += PN(f'M {r2(ex-11*sc)} {r2(ey-4*sc)} Q {r2(ex)} {r2(ey+6*sc)} {r2(ex+11*sc)} {r2(ey-4*sc)}', 5) + \
            PN(f'M {r2(ex+57*sc)} {r2(ey-4*sc)} Q {r2(ex+68*sc)} {r2(ey+6*sc)} {r2(ex+79*sc)} {r2(ey-4*sc)}', 5)
    elif eye == 'none':
        pass
    s += beak_bird(beak, bx, by + 22 * sc, sc)
    if blush:
        s += C(bx - 58 * sc, by + 18 * sc, 11 * sc, 5) + C(bx + 58 * sc, by + 18 * sc, 11 * sc, 5)
    s += extra_face
    return s

def crest_antenna(hc=BC, hr=BR):
    s = ''
    for dx, dy, cur in [(-34, -58, -18), (0, -70, 0), (34, -58, 18)]:
        x0, y0 = hc[0] + dx * 0.4, hc[1] - hr + 18
        s += PN(f'M {r2(x0)} {r2(y0)} Q {r2(x0+cur)} {r2(y0-30)} {r2(hc[0]+dx)} {r2(y0+dy)}', 5)
        s += C(hc[0] + dx, y0 + dy - 6, 13, 5)
    return s

def crest_spikes(hc=BC, hr=BR, n=5, h=26):
    ty = hc[1] - hr + 14
    pts = [(hc[0] - 36, ty)]
    w = 72 / (n - 1)
    for i in range(n):
        pts.append((hc[0] - 36 + i * w + w / 2, ty - h))
        pts.append((hc[0] - 36 + (i + 1) * w, ty))
    return PG(pts, 5)

def crest_plume(hc=BC, hr=BR):
    ty = hc[1] - hr + 16
    return PN(f'M {r2(hc[0])} {r2(ty)} C {r2(hc[0])} {r2(ty-34)} {r2(hc[0]+8)} {r2(ty-48)} {r2(hc[0]+18)} {r2(ty-58)}', 5) + \
        blob_feather(hc[0] + 16, ty - 42, hc[0] + 30, ty - 84, 12, 5)

def crest_crown(hc=BC, hr=BR):
    ty = hc[1] - hr + 14
    return PG([(hc[0] - 40, ty + 8), (hc[0] - 40, ty - 20), (hc[0] - 20, ty - 2), (hc[0], ty - 28), (hc[0] + 20, ty - 2), (hc[0] + 40, ty - 20), (hc[0] + 40, ty + 8)], 5) + \
        DOT(hc[0], ty - 16, 4) + DOT(hc[0] - 28, ty - 8, 4) + DOT(hc[0] + 28, ty - 8, 4)

def crest_lace(hc=BC, hr=BR):
    ty = hc[1] - hr + 14
    s = PN(f'M {r2(hc[0]-44)} {r2(ty+4)} C {r2(hc[0]-44)} {r2(ty-16)} {r2(hc[0]+44)} {r2(ty-16)} {r2(hc[0]+44)} {r2(ty+4)}', 5)
    for i in range(5):
        s += Cn(hc[0] - 32 + i * 16, ty - 14, 9, 5)
    return s

def crest_tufts(hc=BC, hr=BR):
    ty = hc[1] - hr + 18
    return blob_feather(hc[0] - 52, ty, hc[0] - 72, ty - 52, 13, 5) + blob_feather(hc[0] + 52, ty, hc[0] + 72, ty - 52, 13, 5)

def crest_comb(hc=BC, hr=BR):
    ty = hc[1] - hr + 14
    pts = [(hc[0] - 34, ty + 8)]
    for i in range(3):
        pts.append((hc[0] - 34 + i * 24 + 12, ty - 22))
        pts.append((hc[0] - 34 + (i + 1) * 24, ty + 8))
    return PG(pts, 5)

def crest_wattle(hc=BC, hr=BR):
    bx, by = hc[0], hc[1] + 34 * (hr / BR)
    return P(f'M {r2(bx-18)} {r2(by)} C {r2(bx-22)} {r2(by+22)} {r2(bx-6)} {r2(by+28)} {r2(bx-2)} {r2(by+12)} Z', 5) + \
        P(f'M {r2(bx+20)} {r2(by)} C {r2(bx+24)} {r2(by+24)} {r2(bx+8)} {r2(by+28)} {r2(bx+4)} {r2(by+12)} Z', 5)

def crest_snood(hc=BC, hr=BR):
    ty = hc[1] - hr + 16
    return blob_feather(hc[0] + 2, ty, hc[0] + 14, ty - 44, 12, 5) + crest_wattle(hc, hr)

def crest_casque(hc=BC, hr=BR):
    ty = hc[1] - hr + 12
    return P(f'M {r2(hc[0]-14)} {r2(ty+6)} C {r2(hc[0]-16)} {r2(ty-18)} {r2(hc[0]+20)} {r2(ty-26)} {r2(hc[0]+34)} {r2(ty-6)} C {r2(hc[0]+26)} {r2(ty+6)} {r2(hc[0]+2)} {r2(ty+10)} {r2(hc[0]-14)} {r2(ty+6)} Z', 5)

def crest_spray(hc=BC, hr=BR):
    ty = hc[1] - hr + 14
    s = ''
    for dx in (-26, 0, 26):
        s += PN(f'M {r2(hc[0]+dx*0.3)} {r2(ty)} C {r2(hc[0]+dx*0.5)} {r2(ty-24)} {r2(hc[0]+dx)} {r2(ty-40)}', 4)
        s += DOT(hc[0] + dx, ty - 44, 4)
    return s

def crest_fluff(hc=BC, hr=BR):
    ty = hc[1] - hr + 10
    s = ''
    for dx in (-18, 0, 18):
        s += C(hc[0] + dx, ty - 2, 12, 5)
    return s

def crest_egg_tooth(hc=BC, hr=BR):
    return PN(f'M {r2(hc[0]-16)} {r2(hc[1]-hr+22)} C {r2(hc[0]-6)} {r2(hc[1]-hr+14)} {r2(hc[0]+10)} {r2(hc[1]-hr+16)} {r2(hc[0]+18)} {r2(hc[1]-hr+26)}', 4)

def wing_layered(x, y, s=1.0, flip=-1):
    return E(x, y, 30 * s, 48 * s, 6) + E(x + flip * 5 * s, y + 8 * s, 19 * s, 32 * s, 5) + \
        PN(f'M {r2(x - 12*s)} {r2(y + 14*s)} Q {r2(x)} {r2(y + 26*s)} {r2(x + 12*s)} {r2(y + 12*s)}', 4)

def tail_feathers(cx=256, base_y=398, angles=(-46, -24, 0, 24, 46), L=110, w=26, spots=False):
    s = ''
    for ang in angles:
        ux, uy = dirv(ang)
        bx, by = cx + ux * 62, base_y + uy * 40
        tx, ty = cx + ux * (62 + L), base_y + uy * (40 + L)
        s += blob_feather(bx, by, tx, ty, w, 6)
        if spots:
            s += eyespot(cx + ux * (62 + L * 0.68), base_y + uy * (40 + L * 0.68), 0.55)
    return s

def tail_fork(x=256, y=400):
    return PN(f'M {r2(x-8)} {r2(y)} C {r2(x-34)} {r2(y+40)} {r2(x-44)} {r2(y+64)} {r2(x-46)} {r2(y+88)}', 5) + \
        PN(f'M {r2(x+8)} {r2(y)} C {r2(x+34)} {r2(y+40)} {r2(x+44)} {r2(y+64)} {r2(x+46)} {r2(y+88)}', 5) + \
        PN(f'M {r2(x)} {r2(y)} C {r2(x)} {r2(y+30)} {r2(x)} {r2(y+50)} {r2(x)} {r2(y+70)}', 5)

def tail_puff(cx=256, y=402):
    return blob_feather(cx - 10, y, cx - 44, y + 52, 20, 6) + blob_feather(cx + 10, y, cx + 44, y + 52, 20, 6) + \
        blob_feather(cx, y + 4, cx, y + 66, 22, 6)

def legs_toes(dx=34, y_top=414, y_bot=462, bent_side=0, leg_len=1.0):
    s = ''
    for side in (-1, 1):
        x0 = 256 + side * dx
        if bent_side == side:
            yk = y_top + (y_bot - y_top) * 0.55
            s += SL(x0, y_top, x0 + side * 10, yk, 9) + SL(x0 + side * 10, yk, x0 - side * 4, y_bot, 9)
        else:
            s += SL(x0, y_top, x0, y_bot, 9)
        fx = x0 - side * 4
        s += PN(f'M {r2(fx)} {r2(y_bot)} L {r2(fx - 16)} {r2(y_bot + 10)} M {r2(fx)} {r2(y_bot)} L {r2(fx)} {r2(y_bot + 12)} M {r2(fx)} {r2(y_bot)} L {r2(fx + 16)} {r2(y_bot + 10)}', 4)
    return s

def perch_bird(body=(256, 330, 98, 90), head_c=BC, head_r=BR, tail='feathers', crest=None,
               face=None, wings='layered', legs='stick', pattern=None, pre='', extra=''):
    fk = dict(face) if face else {}
    fk.setdefault('hc', head_c)
    fk.setdefault('hr', head_r)
    s = pre
    if tail == 'feathers':
        s += tail_feathers()
    elif tail == 'long':
        s += tail_feathers(angles=(-52, -30, 30, 52), L=150, w=24)
    elif tail == 'short':
        s += tail_feathers(angles=(-28, 0, 28), L=70, w=22)
    elif tail == 'fork':
        s += tail_fork()
    elif tail == 'puff':
        s += tail_puff()
    elif tail == 'none':
        pass
    if legs == 'stick':
        s += legs_toes()
    elif legs == 'bent':
        s += legs_toes(dx=30, bent_side=1)
    elif legs == 'none':
        pass
    bx, by, brx, bry = body
    s += E(bx, by, brx, bry, 7)
    if wings == 'layered':
        s += wing_layered(bx - brx * 0.62, by - 4, 1.0, -1) + wing_layered(bx + brx * 0.62, by - 4, 1.0, 1)
    elif wings == 'small':
        s += wing_layered(bx - brx * 0.66, by - 8, 0.78, -1) + wing_layered(bx + brx * 0.66, by - 8, 0.78, 1)
    elif wings == 'none':
        pass
    if pattern == 'bib':
        s += PG([(bx - 26, by - 10), (bx + 26, by - 10), (bx + 18, by + 34), (bx - 18, by + 34)], 5)
    elif pattern == 'vest':
        s += P(f'M {r2(bx-brx*0.55)} {r2(by-30)} C {r2(bx-brx*0.8)} {r2(by+10)} {r2(bx-brx*0.5)} {r2(by+58)} {r2(bx)} {r2(by+62)} C {r2(bx+brx*0.5)} {r2(by+58)} {r2(bx+brx*0.8)} {r2(by+10)} {r2(bx+brx*0.55)} {r2(by-30)} Z', 5)
    elif pattern == 'spots':
        for px, py in [(bx - 40, by - 30), (bx + 40, by - 26), (bx - 22, by + 30), (bx + 22, by + 34)]:
            s += C(px, py, 11, 4)
    elif pattern == 'stripes':
        s += PN(f'M {r2(bx-30)} {r2(by-44)} C {r2(bx-24)} {r2(by-14)} {r2(bx-26)} {r2(by+16)} {r2(bx-20)} {r2(by+44)}', 4) + \
            PN(f'M {r2(bx+30)} {r2(by-44)} C {r2(bx+24)} {r2(by-14)} {r2(bx+26)} {r2(by+16)} {r2(bx+20)} {r2(by+44)}', 4)
    elif pattern == 'heart':
        s += P(f'M {r2(bx)} {r2(by+34)} C {r2(bx-30)} {r2(by+6)} {r2(bx-16)} {r2(by-26)} {r2(bx)} {r2(by-6)} C {r2(bx+16)} {r2(by-26)} {r2(bx+30)} {r2(by+6)} {r2(bx)} {r2(by+34)} Z', 4)
    elif pattern == 'scallop':
        s += PN(f'M {r2(bx-46)} {r2(by-8)} Q {r2(bx-30)} {r2(by+6)} {r2(bx-14)} {r2(by-8)} M {r2(bx-14)} {r2(by-8)} Q {r2(bx)} {r2(by+6)} {r2(bx+14)} {r2(by-8)} M {r2(bx+14)} {r2(by-8)} Q {r2(bx+30)} {r2(by+6)} {r2(bx+46)} {r2(by-8)}', 4)
    elif pattern == 'single-stripe':
        s += PN(f'M {r2(bx)} {r2(by-46)} C {r2(bx+6)} {r2(by-10)} {r2(bx+4)} {r2(by+20)} {r2(bx+10)} {r2(by+48)}', 4)
    s += C(head_c[0], head_c[1], head_r, 7)
    s += face_bird(**fk)
    if crest:
        s += crest(head_c, head_r) if callable(crest) else ''
    s += extra
    return s
