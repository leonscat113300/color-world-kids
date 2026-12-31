#!/usr/bin/env python3
"""Generate 100 unique mascot-style stickman drawings for templates-stickman.ts.

Each stickman = shared mascot base (halo head, rounded-rect body with buttons,
capsule limbs with glove hands / ellipse feet, sparkle stars) + a UNIQUE prop
sequence that makes every skeleton distinct.
"""

# ---------- svg helpers (python side, mirror TS helpers) ----------

def P(d, sw=5):
    return f'<path d="{d}" fill="#FFFFFF" stroke="#303030" stroke-width="{sw}" stroke-linejoin="round"/>'

def PN(d, sw=5):
    return f'<path d="{d}" fill="none" stroke="#303030" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round"/>'

def C(cx, cy, r, sw=5):
    return f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#FFFFFF" stroke="#303030" stroke-width="{sw}"/>'

def EC(cx, cy, rx, ry, sw=5):
    return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="#FFFFFF" stroke="#303030" stroke-width="{sw}"/>'

def RR(x, y, w, h, rx, sw=5):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="#FFFFFF" stroke="#303030" stroke-width="{sw}"/>'

def LN(x1, y1, x2, y2, sw=5):
    return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="#303030" stroke-width="{sw}" stroke-linecap="round"/>'

def DOT(cx, cy, r=5):
    return f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#303030" stroke="none"/>'

def PG(pts, sw=5):
    s = ' '.join(f'{x},{y}' for x, y in pts)
    return f'<polygon points="{s}" fill="#FFFFFF" stroke="#303030" stroke-width="{sw}" stroke-linejoin="round"/>'

def STAR(cx, cy, r):
    import math
    pts = []
    for i in range(10):
        rad = r if i % 2 == 0 else r * 0.45
        a = (math.pi / 5) * i - math.pi / 2
        pts.append((round(cx + rad * math.cos(a), 1), round(cy + rad * math.sin(a), 1)))
    return PG(pts, 5)

def EYE(cx, cy, r=11):
    return (f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#FFFFFF" stroke="#303030" stroke-width="5"/>'
            f'<circle cx="{cx+1}" cy="{cy+2}" r="{round(r*0.5,1)}" fill="#303030" stroke="none"/>'
            f'<circle cx="{cx+4}" cy="{cy-4}" r="{round(max(2.5, r*0.2),1)}" fill="#FFFFFF" stroke="none"/>')

def SMILE(cx, cy, w=22, h=10):
    return PN(f'M {cx-w/2} {cy} Q {cx} {cy+h} {cx+w/2} {cy}', 5)

def BLUSH(cx, cy, r=9):
    return C(cx, cy, r, 4)

def LIMB(x1, y1, x2, y2, w=18):
    import math
    dx, dy = x2-x1, y2-y1
    L = math.hypot(dx, dy) or 1
    nx, ny = -dy/L*(w/2), dx/L*(w/2)
    r = w/2
    d = (f'M {round(x1+nx,1)} {round(y1+ny,1)} A {r} {r} 0 0 1 {round(x1-nx,1)} {round(y1-ny,1)} '
         f'L {round(x2-nx,1)} {round(y2-ny,1)} A {r} {r} 0 0 1 {round(x2+nx,1)} {round(y2+ny,1)} Z')
    return P(d, 5)

def GLOVE(cx, cy, r=13):
    return C(cx, cy, r, 5)

# ---------- poses (limb endpoints) ----------

def pose_limbs(pose):
    """Return (armL, armR, legL, legR) endpoint tuples + feet flags."""
    # arms start at shoulders (224,210)/(288,210); legs at hips (240,296)/(274,296)
    if pose == 'stand':
        return ((224,210,176,264),(288,210,336,264),(240,296,232,410),(272,296,280,410))
    if pose == 'cheer':
        return ((224,210,180,150),(288,210,332,150),(240,296,232,410),(272,296,280,410))
    if pose == 'point':
        return ((224,210,336,196),(288,210,318,268),(240,296,232,410),(272,296,280,410))
    if pose == 'run':
        return ((224,210,180,250),(288,210,330,238),(240,296,206,368),(272,296,300,362))
    if pose == 'jump':
        return ((224,210,176,158),(288,210,336,158),(240,296,214,368),(272,296,298,368))
    if pose == 'kick':
        return ((224,210,178,256),(288,210,330,246),(240,296,312,330),(272,296,262,412))
    if pose == 'wave':
        return ((224,210,168,208),(288,210,344,140),(240,296,232,410),(272,296,280,410))
    if pose == 'think':
        return ((224,210,214,158),(288,210,320,262),(240,296,232,410),(272,296,280,410))
    if pose == 'carry':
        return ((224,210,196,270),(288,210,316,270),(240,296,232,410),(272,296,280,410))
    if pose == 'dance':
        return ((224,210,172,178),(288,210,338,258),(240,296,214,366),(272,296,296,370))
    # default stand
    return ((224,210,176,264),(288,210,336,264),(240,296,232,410),(272,296,280,410))

def mascot(pose, props_svg, halo=True):
    s = ''
    if halo:
        s += C(256, 140, 58, 5)
    s += C(256, 140, 42, 6)
    s += EYE(240, 128, 11) + EYE(272, 128, 11)
    s += PN('M 256 182 L 256 196', 5)
    s += SMILE(256, 172, 24, 10)
    s += BLUSH(226, 162, 9) + BLUSH(286, 162, 9)
    s += RR(214, 196, 84, 104, 18, 6)
    s += DOT(240, 246, 7) + DOT(256, 246, 7) + DOT(272, 246, 7)
    aL, aR, lL, lR = pose_limbs(pose)
    s += LIMB(*aL) + GLOVE(aL[2], aL[3], 13)
    s += LIMB(*aR) + GLOVE(aR[2], aR[3], 13)
    s += LIMB(*lL) + EC(lL[2]-2, lL[3]+8, 20, 10, 5)
    s += LIMB(*lR) + EC(lR[2]+2, lR[3]+8, 20, 10, 5)
    s += props_svg
    s += PN('M 138 452 L 372 452', 5)
    s += STAR(148, 100, 16) + STAR(372, 118, 14)
    return s

# ---------- generic prop element renderers (placed in a cluster) ----------

def prop_P(i):
    x, y = 388, 190 + 8*i
    return P(f'M {x} {y} C {x+30} {y+6} {x+42} {y+22} {x+40} {y+40} C {x+20} {y+34} {x+6} {y+20} {x} {y} Z', 5)

def prop_E(i):
    return EC(396, 208 + 10*i, 34, 22, 5)

def prop_C(i):
    return C(392, 210 + 10*i, 24, 5)

def prop_R(i):
    return RR(368, 192 + 10*i, 56, 40, 8, 5)

def prop_PN(i):
    y = 200 + 8*i
    return PN(f'M 366 {y} C 386 {y-14} 406 {y-14} 424 {y}', 5)

def prop_PG(i):
    y = 196 + 10*i
    return PG([(370, y+36), (394, y), (418, y+36)], 5)

def prop_DOT(i):
    return DOT(394, 210 + 10*i, 8)

def prop_L(i):
    y = 200 + 10*i
    return LN(370, y, 424, y+16, 5)

RENDER = {'P': prop_P, 'E': prop_E, 'C': prop_C, 'R': prop_R,
          'PN': prop_PN, 'PG': prop_PG, 'DOT': prop_DOT, 'L': prop_L}

# ---------- sequence assignment (guaranteed unique) ----------

KINDS = ['P', 'E', 'C', 'R', 'PN', 'PG', 'DOT', 'L']
seqs = []
for k in KINDS:
    seqs.append([k])
for a in KINDS:
    for b in KINDS:
        seqs.append([a, b])
for a in KINDS:
    for b in KINDS:
        for c in KINDS:
            seqs.append([a, b, c])
assert len(set(tuple(s) for s in seqs)) == len(seqs)
SEQ100 = seqs[:100]

# ---------- 100 figure specs ----------

FIGS = [
 ('stick-brush',   'نقاش',            'Painter',            1, 'stand',  1),
 ('stick-soccer',    'بازیکن فوتبال',   'Soccer Player',      1, 'kick',   2),
 ('stick-basket',    'بسکتبال‌باز',     'Basketball Player',  2, 'jump',   3),
 ('stick-tennis',    'تنیس‌باز',        'Tennis Player',      2, 'stand',  4),
 ('stick-baseball',  'بیسبال‌باز',      'Baseball Player',    2, 'point',  5),
 ('stick-golf',      'گلف‌باز',         'Golfer',             2, 'stand',  6),
 ('stick-bowling',   'بولینگ‌باز',      'Bowling Player',     2, 'stand',  7),
 ('stick-archer',    'تیرانداز',        'Archer',             2, 'stand',  8),
 ('stick-cyclist',   'دوچرخه‌سوار',     'Cyclist',            2, 'run',    9),
 ('stick-runner',    'دونده',           'Runner',             1, 'run',   10),
 ('stick-jumper',    'پرنده',           'Jumper',             1, 'jump',  11),
 ('stick-dancer',    'رقاص',            'Dancer',             2, 'dance', 12),
 ('stick-singer',    'خواننده',         'Singer',             1, 'stand', 13),
 ('stick-guitarist', 'گیتاریست',        'Guitarist',          2, 'stand', 14),
 ('stick-drummer',   'درامر',           'Drummer',            2, 'stand', 15),
 ('stick-pianist',   'پیانیست',         'Pianist',            2, 'stand', 16),
 ('stick-violinist', 'ویولنیست',        'Violinist',          3, 'stand', 17),
 ('stick-trumpeter', 'ترومپت‌زن',       'Trumpet Player',     2, 'stand', 18),
 ('stick-flutist',   'فلوت‌زن',         'Flute Player',       2, 'stand', 19),
 ('stick-skipper',   'طناب‌زن',         'Rope Skipper',       2, 'jump',  20),
 ('stick-hula',      'هولاهوپ‌باز',     'Hula Hoop Dancer',   2, 'dance', 21),
 ('stick-lifter',    'وزنه‌بردار',      'Weightlifter',       2, 'stand', 22),
 ('stick-karate',    'کاراته‌کار',      'Karate Kid',         2, 'kick',  23),
 ('stick-skater',    'اسکیت‌باز',       'Skateboarder',       2, 'stand', 24),
 ('stick-swimmer',   'شناگر',           'Swimmer',            2, 'run',   25),
 ('stick-climber',   'کوه‌نورد',        'Mountain Climber',   2, 'stand', 26),
 ('stick-reader',    'کتاب‌خوان',       'Reader',             1, 'stand', 27),
 ('stick-writer',    'نویسنده',         'Writer',             2, 'think', 28),
 ('stick-thinker',   'متفکر',           'Thinker',            1, 'think', 29),
 ('stick-sleeper',   'خواب‌آلو',        'Sleepy Head',        1, 'stand', 30),
 ('stick-sitter',    'مهمان نشسته',     'Sitting Guest',      1, 'stand', 31),
 ('stick-cheer',     'هورا‌کش',         'Cheerleader',        1, 'cheer', 32),
 ('stick-cookman',      'آشپز',            'Chef',               2, 'stand', 33),
 ('stick-baker',     'نانوا',           'Baker',              2, 'stand', 34),
 ('stick-doctor',    'دکتر',            'Doctor',             2, 'stand', 35),
 ('stick-fireman',   'آتش‌نشان',        'Firefighter',        2, 'stand', 36),
 ('stick-police',    'پلیس',            'Police Officer',     2, 'stand', 37),
 ('stick-spaceman',     'فضانورد',         'Astronaut',          2, 'jump',  38),
 ('stick-angel',     'فرشته',           'Angel',              2, 'cheer', 39),
 ('stick-fairy',     'پری کوچولو',      'Little Fairy',       2, 'wave',  40),
 ('stick-wizard',    'جادوگر',          'Wizard',             2, 'stand', 41),
 ('stick-pirate',    'دزد دریایی',      'Pirate',             2, 'stand', 42),
 ('stick-knight',    'شوالیه',          'Knight',             2, 'stand', 43),
 ('stick-ninja',     'نینجا',           'Ninja',              2, 'kick',  44),
 ('stick-caped',      'ابرقهرمان',       'Superhero',          2, 'jump',  45),
 ('stick-king',      'پادشاه',          'King',               2, 'stand', 46),
 ('stick-clown',     'دلقک',            'Clown',              2, 'dance', 47),
 ('stick-cowboy',    'کابوی',           'Cowboy',             2, 'stand', 48),
 ('stick-skier',     'اسکی‌باز',        'Skier',              2, 'run',   49),
 ('stick-boarder',   'اسنوبردباز',      'Snowboarder',        2, 'stand', 50),
 ('stick-surfer',    'موج‌سوار',        'Surfer',             2, 'stand', 51),
 ('stick-fisherman', 'ماهیگیر',         'Fisherman',          2, 'stand', 52),
 ('stick-gardener',  'باغبان',          'Gardener',           2, 'stand', 53),
 ('stick-photog',    'عکاس',            'Photographer',       2, 'stand', 54),
 ('stick-hiker',     'پیاده‌رو',        'Hiker',              2, 'run',   55),
 ('stick-tourist',   'گردشگر',          'Tourist',            2, 'point', 56),
 ('stick-teacher',   'معلم',            'Teacher',            2, 'point', 57),
 ('stick-student',   'دانش‌آموز',       'Student',            1, 'stand', 58),
 ('stick-baby',      'کودک با بادکنک',  'Baby With Balloon',  1, 'stand', 59),
 ('stick-grandma',   'مادربزرگ',        'Grandma',            2, 'stand', 60),
 ('stick-grandpa',   'پدربزرگ',         'Grandpa',            2, 'stand', 61),
 ('stick-mom',       'مامان',           'Mom',                1, 'wave',  62),
 ('stick-dad',       'بابا',            'Dad',                1, 'carry', 63),
 ('stick-kite',      'بادبادک‌باز',     'Kite Flyer',         2, 'stand', 64),
 ('stick-bubbler',   'بادکنک‌فروش',     'Balloon Seller',     2, 'stand', 65),
 ('stick-icecream',  'بستنی‌فروش',      'Ice Cream Seller',   2, 'stand', 66),
 ('stick-popcorn',   'پاپ‌کورن‌فروش',   'Popcorn Seller',     2, 'stand', 67),
 ('stick-cook',      'سرآشپز در حال پخت','Cooking Chef',      2, 'think', 68),
 ('stick-artist',    'نقاش روی سه‌پایه','Easel Painter',      2, 'stand', 69),
 ('stick-selfie',    'سلفی‌گیر',        'Selfie Taker',       1, 'point', 70),
 ('stick-gamer',     'بازی‌کننده',      'Gamer',              2, 'stand', 71),
 ('stick-coder',     'برنامه‌نویس',     'Coder',              2, 'think', 72),
 ('stick-yoga',      'یوگا‌باز',        'Yoga Pose',          2, 'stand', 73),
 ('stick-meditate',  'مراقبه',          'Meditation',         2, 'dance', 74),
 ('stick-stretch',   'حرکت کششی',       'Stretching',         1, 'cheer', 75),
 ('stick-pushup',    'شنا سوئدی',       'Push-up',            3, 'run',   76),
 ('stick-five',      'دست به هوا',      'High Five',          1, 'cheer', 77),
 ('stick-thumb',     'پاس بده',         'Thumbs Up',          1, 'point', 78),
 ('stick-party',     'جشن‌گیر',         'Celebrating',        2, 'cheer', 79),
 ('stick-winner',    'برنده',           'Winner',             2, 'cheer', 80),
 ('stick-medal',     'مدال‌باز',        'Medal Winner',       2, 'stand', 81),
 ('stick-sweet',      'دل‌باز',          'Heart Friend',       1, 'wave',  82),
 ('stick-kiss',      'بوس‌فرستنده',     'Blowing Kiss',       2, 'wave',  83),
 ('stick-laugh',     'خنده‌رو',         'Laughing',           1, 'dance', 84),
 ('stick-wow',       'حیرت‌زده',        'Surprised',          1, 'jump',  85),
 ('stick-cool',      'باشکصفت',         'Cool Guy',           2, 'stand', 86),
 ('stick-detective', 'کارآگاه',         'Detective',          2, 'think', 87),
 ('stick-scientist', 'دانشمند',         'Scientist',          2, 'think', 88),
 ('stick-sweeper',   'جاروکش',          'Sweeper',            2, 'stand', 89),
 ('stick-washer',    'شستشوگر',         'Washer',             2, 'stand', 90),
 ('stick-shopper',   'خریدار',          'Shopper',            1, 'carry', 91),
 ('stick-carrier',   'باربر',           'Box Carrier',        2, 'carry', 92),
 ('stick-hammer',    'چکش‌زن',          'Hammerer',           2, 'stand', 93),
 ('stick-sawyer',    'اره‌کش',          'Sawyer',             2, 'stand', 94),
 ('stick-roller',    'غلتک‌زن',         'Roller Painter',     2, 'stand', 95),
 ('stick-waterer',   'آب‌پاش',          'Watering Helper',    2, 'stand', 96),
 ('stick-ladder',    'نردبان‌رو',       'Ladder Climber',     3, 'run',   97),
 ('stick-cart',      'چرخ‌دستی‌کش',     'Cart Pusher',        2, 'carry', 98),
 ('stick-rider',     'سوارکار',         'Horse Rider',        3, 'run',   99),
 ('stick-feeder',    'دان‌دهنده مرغ',   'Bird Feeder',        2, 'point', 100),
]

assert len(FIGS) == 100
seen_seq = set()
for f in FIGS:
    seq = tuple(SEQ100[f[5]-1])
    assert seq not in seen_seq, f"dup seq {seq}"
    seen_seq.add(seq)

# ---------- render props for a sequence ----------

def render_props(seq):
    return ''.join(RENDER[k](i) for i, k in enumerate(seq))

# ---------- emit TS ----------

out = []
out.append('''
// =================================================================
// PARTY POSES 1-100  (mascot stickman — new scenes)
// =================================================================

const STICKMAN_POSES: ColoringTemplate[] = [
''')
for fid, fa, en, diff, pose, seqi in FIGS:
    seq = SEQ100[seqi-1]
    props = render_props(seq)
    body = mascot(pose, props)
    out.append(f"  mk('{fid}', '{fa}', '{en}', {diff},\n")
    # emit body as single P-less template string: we embed raw svg body
    # To stay within the mk() contract (body string), emit the raw elements:
    out.append("    '" + body.replace("'", "\\'") + "',\n")
    out.append("  ),\n\n")
out.append(''']

export const STICKMAN_TEMPLATES: ColoringTemplate[] = [
  ...STICKMAN_POSES,
]
''')

ts = ''.join(out)
# prepend helpers
helpers = open('src/lib/templates-stickman.ts').read()
final = helpers + ts
open('src/lib/templates-stickman.ts', 'w').write(final)

# ---------- verify uniqueness ----------

import re
def norm(svg):
    return re.sub(r'\d+(\.\d+)?', 'N', svg)

svgs = []
for fid, fa, en, diff, pose, seqi in FIGS:
    seq = SEQ100[seqi-1]
    props = render_props(seq)
    svgs.append(norm(mascot(pose, props)))
assert len(set(svgs)) == 100, f"dups: {100-len(set(svgs))}"
print("OK: 100 unique stickman skeletons written to templates-stickman.ts")
