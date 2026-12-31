#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Part 2: 100 stickman specs + emit templates-stickman.ts."""
import os, re, math

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
exec(open(os.path.join(HERE, 'gen-stickman3.py')).read())

POSES['lotus'] = dict(aL=[(180, 330)], aR=[(332, 330)], lL=[(206, 448)], lR=[(306, 448)])

def eyepatch():
    return PG([(HC[0] + 18, HC[1] - 22), (HC[0] + 44, HC[1] - 16), (HC[0] + 44, HC[1] + 4), (HC[0] + 18, HC[1] + 2)], 4, INK) + \
        PN(f'M {HC[0]+18} {HC[1]-20} L {HC[0]-10} {HC[1]-26}', 4)

def nurse_hat():
    ty = HC[1] - HR + 8
    return P(f'M {HC[0]-40} {ty+8} C {HC[0]-38} {ty-10} {HC[0]+38} {ty-10} {HC[0]+40} {ty+8} Z', 6) + \
        PN(f'M {HC[0]} {ty-6} L {HC[0]} {ty+2} M {HC[0]-4} {ty-2} L {HC[0]+4} {ty-2}', 4)

def fisher_hat():
    ty = HC[1] - HR + 10
    return E(HC[0], ty + 4, 58, 13, 5) + P(f'M {HC[0]-36} {ty+2} C {HC[0]-34} {ty-18} {HC[0]+34} {ty-18} {HC[0]+36} {ty+2} Z', 5)

def straw_hat():
    ty = HC[1] - HR + 10
    return E(HC[0], ty + 6, 64, 12, 5) + P(f'M {HC[0]-32} {ty+2} C {HC[0]-30} {ty-16} {HC[0]+30} {ty-16} {HC[0]+32} {ty+2} Z', 5) + PN(f'M {HC[0]-30} {ty-4} C {HC[0]-10} {ty-12} {HC[0]+10} {ty-12} {HC[0]+30} {ty-4}', 4)

def sun_hat():
    ty = HC[1] - HR + 10
    return E(HC[0], ty + 6, 60, 12, 5) + P(f'M {HC[0]-30} {ty+4} C {HC[0]-28} {ty-22} {HC[0]+28} {ty-22} {HC[0]+30} {ty+4} Z', 5) + PN(f'M {HC[0]-30} {ty-8} L {HC[0]+30} {ty-8}', 4)

def top_hat():
    ty = HC[1] - HR + 12
    return R(HC[0]-28, ty-46, 56, 46, 4, 6) + R(HC[0]-42, ty-4, 84, 12, 6, 6) + PN(f'M {HC[0]-28} {ty-16} L {HC[0]+28} {ty-16}', 5)

def space_helm():
    return Cn(HC[0], HC[1], HR + 12, 6) + R(HC[0] - 26, HC[1] + HR + 6, 52, 14, 6, 5) + PN(f'M {HC[0]+42} {HC[1]-HR-6} C {HC[0]+52} {HC[1]-HR-20} {HC[0]+66} {HC[1]-HR-16} {HC[0]+70} {HC[1]-HR-6}', 4)

def badge_cap():
    ty = HC[1] - HR + 10
    return P(f'M {HC[0]-50} {ty+10} C {HC[0]-48} {ty-16} {HC[0]+48} {ty-16} {HC[0]+50} {ty+10} Z', 6) + \
        P(f'M {HC[0]+46} {ty+6} C {HC[0]+72} {ty+8} {HC[0]+78} {ty+14} {HC[0]+74} {ty+18} C {HC[0]+60} {ty+16} {HC[0]+50} {ty+14} {HC[0]+46} {ty+12} Z', 5) + \
        C(HC[0], ty - 4, 9, 4) + DOT(HC[0], ty - 4, 4)

def pushup_figure():
    s = PN('M 110 472 L 410 472', 6)
    s += SL(246, 398, 238, 458, 11) + SL(262, 402, 258, 458, 11)
    s += SL(232, 396, 322, 424, 12)
    s += SL(320, 426, 356, 460, 11) + foot(356, 460, 15, 9)
    s += SL(336, 418, 382, 448, 11) + foot(382, 448, 15, 9)
    s += C(196, 368, 46, 7)
    s += eye_std(182, 360, 11) + eye_std(212, 360, 11)
    s += P('M 184 384 Q 196 396 208 384 Z', 5)
    s += C(164, 378, 8, 4) + C(228, 378, 8, 4)
    return s

def FIG(**kw):
    return figure(**kw)

FAMS = [('STICKMAN_FUN', [
 # ---- fun & jobs ----
 ('stick-brush', 'نقاش', 'Painter', 1, FIG(pose='stand', hat=beret_hat, propL=prop_palette, propR=prop_brush)),
 ('stick-soccer', 'بازیکن فوتبال', 'Soccer Player', 2, FIG(pose='kick', hat=bandana_hat, face_kwargs={'mouth': 'grin'}, extra=prop_ballon_kick(330, 430))),
 ('stick-basket', 'بسکتبال‌باز', 'Basketball Player', 2, FIG(pose='jump', hat=bandana_hat, face_kwargs={'mouth': 'grin'}, extra=prop_ball(256, 340, 24))),
 ('stick-tennis', 'تنیس‌باز', 'Tennis Player', 2, FIG(pose='reach', hat=lambda: cap_hat(1), propR=prop_racket)),
 ('stick-baseball', 'بیسبال‌باز', 'Baseball Player', 2, FIG(pose='wide', hat=lambda: cap_hat(0), propR=prop_bat)),
 ('stick-golf', 'گلف‌باز', 'Golfer', 2, FIG(pose='point', hat=lambda: cap_hat(1), propR=prop_club)),
 ('stick-bowling', 'بولینگ‌باز', 'Bowling Player', 2, FIG(pose='wide', extra=prop_bowling(404, 416))),
 ('stick-archer', 'تیرانداز', 'Archer', 2, FIG(pose='reach', hat=bandana_hat, propR=prop_bow)),
 ('stick-runner', 'دونده', 'Runner', 1, FIG(pose='run', hat=bandana_hat, face_kwargs={'mouth': 'grin'}, extra=PN('M 126 316 L 150 316 M 120 344 L 142 344', 4))),
 ('stick-jumper', 'پرنده', 'Jumper', 1, FIG(pose='jump', face_kwargs={'eyes': 'happy', 'mouth': 'grin'}, extra=PN('M 180 470 C 190 458 206 458 214 468', 4) + PN('M 298 468 C 306 456 322 456 330 466', 4))),
 ('stick-dancer', 'رقاص', 'Dancer', 2, FIG(pose='dance', hat=lambda: flower_hair(-1), face_kwargs={'mouth': 'smile'}, extra=PN('M 178 236 C 148 258 138 300 158 332', 4))),
 ('stick-singer', 'خواننده', 'Singer', 1, FIG(pose='stand', face_kwargs={'eyes': 'wide', 'mouth': 'open'}, propR=prop_mic, extra=prop_music_notes(366, 176))),
 ('stick-guitarist', 'گیتاریست', 'Guitarist', 2, FIG(pose='wide', face_kwargs={'mouth': 'grin'}, propR=prop_guitar)),
 ('stick-drummer', 'درامر', 'Drummer', 2, FIG(pose='stand', face_kwargs={'mouth': 'grin'}, extra=prop_drum(334, 320))),
 ('stick-pianist', 'پیانیست', 'Pianist', 2, FIG(pose='carry', face_kwargs={'mouth': 'smile'}, extra=PN('M 196 340 L 316 340', 6) + PN('M 216 340 L 216 352 M 236 340 L 236 352 M 256 340 L 256 352 M 276 340 L 276 352 M 296 340 L 296 352', 4))),
 ('stick-violinist', 'ویولنیست', 'Violinist', 3, FIG(pose='point', extra=prop_guitar(214, 244) + PN(f'M {338+16} {260-30} L {338-20} {260+30}', 6))),
 ('stick-trumpeter', 'ترومپت‌زن', 'Trumpet Player', 2, FIG(pose='stand', face_kwargs={'mouth': 'o'}, extra=PN('M 274 172 C 302 168 320 164 336 158', 6) + PG([(336, 146), (360, 154), (336, 166)], 5) + PN('M 344 138 L 338 154', 4))),
 ('stick-flutist', 'فلوت‌زن', 'Flute Player', 2, FIG(pose='think', face_kwargs={'mouth': 'smile'}, extra=PN('M 274 176 L 344 190', 6) + DOT(284, 178, 3) + DOT(298, 181, 3) + DOT(312, 184, 3))),
 ('stick-skiper', 'طناب‌زن', 'Rope Skipper', 2, FIG(pose='jump', face_kwargs={'eyes': 'happy', 'mouth': 'grin'}, extra=PN('M 150 244 C 168 428 344 428 362 244', 5))),
 ('stick-hula', 'هولاهوپ‌باز', 'Hula Hoop Dancer', 2, FIG(pose='dance', face_kwargs={'mouth': 'smile'}, extra=prop_hoop(256, 334))),
 ('stick-lifter', 'وزنه‌بردار', 'Weightlifter', 2, FIG(pose='cheer', face_kwargs={'mouth': 'grin'}, extra=prop_barbell(256, 212))),
 ('stick-karate', 'کاراته‌کار', 'Karate Kid', 2, FIG(pose='kick', hat=bandana_hat, extra=prop_belt(244, 362))),
 ('stick-skater', 'اسکیت‌باز', 'Skateboarder', 2, FIG(pose='stand', hat=lambda: cap_hat(0), face_kwargs={'mouth': 'smile'}, extra=prop_skateboard(256, 470))),
 ('stick-swimmer', 'شناگر', 'Swimmer', 2, FIG(pose='reach', face_kwargs={'mouth': 'grin', 'extra': PN('M 234 138 C 242 132 270 132 278 138', 4) + PN('M 236 130 C 244 124 268 124 276 130', 4)}, extra=PN('M 110 470 Q 160 450 210 470 Q 260 490 310 470 Q 355 454 402 470', 5))),
 ('stick-climber', 'کوه‌نورد', 'Mountain Climber', 3, FIG(pose='reach', hat=lambda: cap_hat(1), extra=PN('M 90 462 L 152 318 L 198 404', 5) + PG([(146, 322), (152, 300), (158, 322)], 4) + prop_flag(120, 340))),
 ('stick-reader', 'کتاب‌خوان', 'Reader', 1, FIG(pose='carry', face_kwargs={'eyes': 'happy', 'mouth': 'smile'}, extra=prop_book_open(256, 336))),
 ('stick-writer', 'نویسنده', 'Writer', 1, FIG(pose='stand', face_kwargs={'mouth': 'smile'}, propL=prop_paper_pen, propR=prop_pencil_big)),
 ('stick-thinker', 'متفکر', 'Thinker', 1, FIG(pose='think', face_kwargs={'mouth': 'smallo'}, extra=prop_question(324, 186))),
 ('stick-sleeper', 'خواب‌آلو', 'Sleepy Head', 1, FIG(pose='stand', hat=nightcap, face_kwargs={'eyes': 'happy', 'mouth': 'smallo'}, extra=prop_zzz(330, 216))),
 ('stick-cookman', 'آشپز', 'Chef', 2, FIG(pose='stand', hat=chef_hat, face_kwargs={'mouth': 'grin'}, propR=lambda x, y: SL(x, y, x + 30, y - 46, 8) + E(x + 32, y - 54, 8, 11, 4), extra=prop_spoon_pot(396, 408))),
 ('stick-baker', 'نانوا', 'Baker', 2, FIG(pose='stand', hat=chef_hat, face_kwargs={'mouth': 'smile'}, propR=prop_bread)),
 ('stick-doctor', 'دکتر', 'Doctor', 2, FIG(pose='stand', face_kwargs={'mouth': 'smile'}, extra=prop_stetho(234, 300), propR=prop_cross_kit)),
 ('stick-nurse', 'پرستار', 'Nurse', 2, FIG(pose='stand', hat=nurse_hat, face_kwargs={'mouth': 'smile'}, propR=lambda x, y: SL(x + 4, y + 6, x + 18, y - 28, 7) + C(x + 20, y - 34, 7, 4) + PG([(x+26, y+4), (x+44, y+4), (x+44, y+22), (x+26, y+22)], 4) + PN(f'M {x+35} {y+8} L {x+35} {y+18} M {x+30} {y+13} L {x+40} {y+13}', 3))),
 ('stick-fireman', 'آتش‌نشان', 'Firefighter', 2, FIG(pose='stand', hat=hard_hat, face_kwargs={'mouth': 'grin'}, propR=prop_hose)),
 ('stick-police', 'پلیس', 'Police Officer', 2, FIG(pose='point', hat=badge_cap, propR=prop_badge_whistle)),
 ('stick-spaceman', 'فضانورد', 'Astronaut', 2, FIG(pose='jump', face_kwargs={'eyes': 'wide', 'mouth': 'smile'}, hat=space_helm, propR=prop_flag)),
 ('stick-angel', 'فرشته', 'Angel', 2, FIG(pose='cheer', hat=halo_hat, face_kwargs={'eyes': 'happy', 'mouth': 'smile'}, extra=prop_wings(198, 292, -1) + prop_wings(314, 292, 1))),
 ('stick-fairy', 'پری کوچولو', 'Little Fairy', 2, FIG(pose='wave', hat=lambda: flower_hair(-1), face_kwargs={'mouth': 'smile'}, extra=prop_wings(198, 292, -1) + prop_wings(314, 292, 1), propR=prop_wand)),
 ('stick-wizard', 'جادوگر', 'Wizard', 2, FIG(pose='reach', hat=wizard_hat, face_kwargs={'mouth': 'smile'}, propR=prop_wand, extra=PG([(150, 180), (156, 192), (144, 192)], 4) + C(170, 214, 5, 3))),
 ('stick-pirate', 'دزد دریایی', 'Pirate', 2, FIG(pose='point', hat=pirate_hat, face_kwargs={'eyes': 'wink', 'mouth': 'grin', 'extra': eyepatch()}, propR=prop_hook_sword)),
 ('stick-knight', 'شوالیه', 'Knight', 3, FIG(pose='wide', hat=knight_helm, propL=lambda x, y: P(f'M {x-44} {y-24} C {x-20} {y-30} {x-4} {y-22} {x-2} {y-6} C {x-6} {y+14} {x-24} {y+26} {x-44} {y+30} Z', 5) + PN(f'M {x-24} {y-16} L {x-24} {y+16}', 3), propR=lambda x, y: PN(f'M {x+8} {y+8} L {x+38} {y-44}', 6) + PN(f'M {x+30} {y-50} L {x+46} {y-38}', 5) + PN(f'M {x+2} {y+2} L {x+16} {y+14}', 5))),
 ('stick-ninja', 'نینجا', 'Ninja', 2, FIG(pose='kick', hat=bandana_hat, face_kwargs={'eyes': 'happy', 'mouth': 'x', 'extra': R(HC[0] - 34, HC[1] + 10, 68, 26, 12, 5, INK)}, propR=lambda x, y: PN(f'M {x+6} {y+6} L {x+34} {y-42}', 6) + PN(f'M {x+26} {y-48} L {x+42} {y-36}', 5))),
 ('stick-caped', 'ابرقهرمان', 'Superhero', 2, FIG(pose='jump', face_kwargs={'mouth': 'grin'}, extra=prop_cape(256, 268) + PG([(248, 292), (264, 292), (256, 308)], 5))),
 ('stick-king', 'پادشاه', 'King', 2, FIG(pose='stand', hat=crown_hat, face_kwargs={'mouth': 'smile'}, propR=prop_scepter)),
 ('stick-clown', 'دلقک', 'Clown', 2, FIG(pose='dance', hat=party_hat, face_kwargs={'eyes': 'happy', 'mouth': 'laugh', 'extra': C(HC[0], HC[1] + 10, 8, 4)}, propR=prop_balloon)),
 ('stick-cowboy', 'کابوی', 'Cowboy', 2, FIG(pose='point', hat=cowboy_hat, face_kwargs={'mouth': 'smile'}, extra=PN('M 334 258 C 384 246 404 288 382 320 C 362 350 318 342 330 308', 5) + C(354, 296, 22, 5))),
 ('stick-skier', 'اسکی‌باز', 'Skier', 2, FIG(pose='kick', hat=hard_hat, face_kwargs={'mouth': 'grin'}, extra=PN('M 140 482 L 250 470 M 164 492 L 274 480', 6) + prop_club(196, 300))),
 ('stick-boarder', 'اسنوبردباز', 'Snowboarder', 2, FIG(pose='jump', hat=hard_hat, face_kwargs={'mouth': 'smile'}, extra=PN('M 156 468 C 196 490 316 490 356 468', 6))),
 ('stick-surfer', 'موج‌سوار', 'Surfer', 2, FIG(pose='jump', face_kwargs={'mouth': 'smile'}, extra=PG([(150, 470), (256, 490), (362, 470), (256, 452)], 5) + PN('M 106 500 C 146 486 176 504 216 496', 5))),
 ('stick-fisherman', 'ماهیگیر', 'Fisherman', 2, FIG(pose='stand', hat=fisher_hat, face_kwargs={'mouth': 'smile'}, propR=lambda x, y: SL(x, y, x + 44, y - 96, 9) + PN(f'M {x+44} {y-96} C {x+56} {y-60} {x+54} {y-20} {x+48} {y+8}', 3) + C(x + 46, y + 20, 14, 4) + PG([(x+58, y+16), (x+68, y+20), (x+58, y+24)], 4))),
 ('stick-gardener', 'باغبان', 'Gardener', 2, FIG(pose='point', hat=straw_hat, face_kwargs={'mouth': 'smile'}, propR=lambda x, y: PN(f'M {x} {y+10} L {x+2} {y-40}', 6) + PN(f'M {x-12} {y-40} L {x+16} {y-40} M {x-10} {y-32} L {x+14} {y-32} M {x-8} {y-24} L {x+12} {y-24}', 4))),
 ('stick-photog', 'عکاس', 'Photographer', 2, FIG(pose='reach', hat=lambda: cap_hat(1), face_kwargs={'mouth': 'smile'}, propR=prop_camera)),
 ('stick-hiker', 'پیاده‌رو', 'Hiker', 2, FIG(pose='wide', hat=lambda: cap_hat(1), face_kwargs={'mouth': 'smile'}, propL=lambda x, y: PN(f'M {x-4} {y+26} L {x+8} {y-46}', 6) + PN(f'M {x+2} {y+14} L {x+20} {y+10}', 5), extra=prop_backpack(148, 330))),
 ('stick-tourist', 'گردشگر', 'Tourist', 1, FIG(pose='wide', hat=sun_hat, face_kwargs={'mouth': 'smile'}, propR=prop_map)),
 ('stick-teacher', 'معلم', 'Teacher', 2, FIG(pose='point', hat=glasses, face_kwargs={'mouth': 'smile'}, propR=prop_pointer_book)),
 ('stick-student', 'دانش‌آموز', 'Student', 1, FIG(pose='stand', hat=lambda: cap_hat(0), face_kwargs={'mouth': 'smile'}, propR=prop_pencil_big, extra=prop_backpack(148, 330))),
 ('stick-baby', 'کودک با بادکنک', 'Baby With Balloon', 1, FIG(pose='stand', face_kwargs={'eyes': 'wide', 'mouth': 'smile'}, propL=prop_teddy, propR=prop_balloon)),
 ('stick-grandma', 'مادربزرگ', 'Grandma', 2, FIG(pose='stand', hat=lambda: flower_hair(-1), face_kwargs={'eyes': 'std', 'mouth': 'smile', 'extra': glasses() + C(HC[0] - 50, HC[1] - HR + 2, 13, 5)}, propL=prop_cane)),
 ('stick-grandpa', 'پدربزرگ', 'Grandpa', 2, FIG(pose='stand', face_kwargs={'mouth': 'smile', 'extra': PN(f'M {HC[0]-14} {HC[1]+16} Q {HC[0]} {HC[1]+24} {HC[0]+14} {HC[1]+16}', 5) + PN(f'M {HC[0]-44} {HC[1]-HR+14} C {HC[0]-30} {HC[1]-HR+4} {HC[0]+30} {HC[1]-HR+4} {HC[0]+44} {HC[1]-HR+14}', 5)}, propL=prop_cane)),
 ('stick-mom', 'مامان', 'Mom', 1, FIG(pose='carry', hat=lambda: flower_hair(-1), face_kwargs={'mouth': 'smile'}, extra=prop_heart(256, 316))),
 ('stick-dad', 'بابا', 'Dad', 1, FIG(pose='carry', face_kwargs={'mouth': 'smile', 'extra': PN(f'M {HC[0]-44} {HC[1]-HR+12} L {HC[0]+44} {HC[1]-HR+12}', 5)}, propR=lambda x, y: R(x - 14, y - 2, 30, 24, 4, 5) + PN(f'M {x-6} {y-2} C {x-6} {y-10} {x+6} {y-10} {x+6} {y-2}', 4))),
 ('stick-kite', 'بادبادک‌باز', 'Kite Flyer', 2, FIG(pose='point', face_kwargs={'mouth': 'smile'}, propR=prop_kite)),
 ('stick-bubbler', 'بادکنک‌فروش', 'Balloon Seller', 2, FIG(pose='stand', face_kwargs={'mouth': 'smile'}, propR=prop_balloons_bunch)),
 ('stick-icecream', 'بستنی‌فروش', 'Ice Cream Seller', 1, FIG(pose='stand', face_kwargs={'mouth': 'smile'}, propR=prop_icecream)),
 ('stick-popcorn', 'پاپ‌کورن‌فروش', 'Popcorn Seller', 2, FIG(pose='stand', face_kwargs={'mouth': 'smile'}, propR=prop_popcorn)),
 ('stick-cook', 'سرآشپز در حال پخت', 'Cooking Chef', 2, FIG(pose='stand', hat=chef_hat, face_kwargs={'mouth': 'grin'}, propR=lambda x, y: PN(f'M {x} {y+4} L {x+40} {y-16}', 7) + C(x + 52, y - 20, 20, 5) + C(x + 60, y - 32, 7, 4) + DOT(x + 56, y - 16, 4))),
 ('stick-artist', 'نقاش روی سه‌پایه', 'Easel Painter', 3, FIG(pose='point', hat=beret_hat, face_kwargs={'mouth': 'smile'}, extra=prop_easel(392, 404))),
 ('stick-selfie', 'سلفی‌گیر', 'Selfie Taker', 1, FIG(pose='reach', face_kwargs={'eyes': 'wide', 'mouth': 'smile'}, propR=prop_phone, extra=prop_flash(368, 196))),
 ('stick-gamer', 'بازی‌کننده', 'Gamer', 2, FIG(pose='wide', face_kwargs={'mouth': 'smile'}, propR=prop_controller)),
 ('stick-coder', 'برنامه‌نویس', 'Coder', 2, FIG(pose='carry', hat=glasses, face_kwargs={'mouth': 'smile'}, extra=prop_laptop(256, 362))),
 ('stick-yoga', 'یوگا‌باز', 'Yoga Pose', 2, FIG(pose='dance', hat=lambda: flower_hair(-1), face_kwargs={'eyes': 'happy', 'mouth': 'smile'})),
 ('stick-meditate', 'مراقبه', 'Meditation', 2, FIG(pose='lotus', hat=lambda: flower_hair(-1), face_kwargs={'eyes': 'happy', 'mouth': 'smile'}, extra=PN('M 200 452 C 230 470 282 470 312 452', 5))),
 ('stick-stretch', 'حرکت کششی', 'Stretching', 1, FIG(pose='cheer', face_kwargs={'mouth': 'smile'})),
 ('stick-pushup', 'شنا سوئدی', 'Push-up', 3, pushup_figure()),
 ('stick-five', 'دست به هوا', 'High Five', 1, FIG(pose='cheer', face_kwargs={'eyes': 'happy', 'mouth': 'grin'}, extra=PN('M 316 160 L 322 148 M 330 172 L 342 166 M 300 168 L 292 158', 4))),
 ('stick-thumb', 'پاس بده', 'Thumbs Up', 1, FIG(pose='point', face_kwargs={'mouth': 'grin'}, propR=lambda x, y: C(x + 8, y + 6, 13, 5) + PN(f'M {x+4} {y-2} C {x+2} {y-22} {x+12} {y-30} {x+18} {y-22} C {x+22} {y-16} {x+20} {y-8} {x+16} {y-6}', 5))),
 ('stick-party', 'جشن‌گیر', 'Celebrating', 2, FIG(pose='cheer', hat=party_hat, face_kwargs={'mouth': 'laugh'}, extra=prop_confetti(310, 210), propL=prop_gift)),
 ('stick-winner', 'برنده', 'Winner', 2, FIG(pose='cheer', face_kwargs={'eyes': 'happy', 'mouth': 'grin'}, propR=prop_trophy)),
 ('stick-medal', 'مدال‌باز', 'Medal Winner', 2, FIG(pose='stand', face_kwargs={'mouth': 'smile'}, extra=prop_medal(272, 306))),
 ('stick-sweet', 'دل‌باز', 'Heart Friend', 1, FIG(pose='stand', hat=lambda: flower_hair(-1), face_kwargs={'mouth': 'smile'}, propR=prop_heart)),
 ('stick-kiss', 'بوس‌فرستنده', 'Blowing Kiss', 1, FIG(pose='wave', hat=lambda: flower_hair(-1), face_kwargs={'eyes': 'wink', 'mouth': 'smallo'}, extra=prop_heart(344, 190, 15))),
 ('stick-laugh', 'خنده‌رو', 'Laughing', 1, FIG(pose='dance', face_kwargs={'eyes': 'happy', 'mouth': 'laugh'}, extra=PN('M 214 130 C 210 140 214 148 220 152', 3) + PN('M 300 130 C 304 140 300 148 294 152', 3))),
 ('stick-wow', 'حیرت‌زده', 'Surprised', 1, FIG(pose='wide', face_kwargs={'eyes': 'wide', 'mouth': 'wow'}, extra=PN('M 344 196 L 348 176', 4) + DOT(349, 168, 3) + PN('M 168 196 L 164 176', 4) + DOT(163, 168, 3))),
 ('stick-cool', 'باشکصفت', 'Cool Guy', 1, FIG(pose='wide', face_kwargs={'eyes': 'x', 'mouth': 'grin', 'extra': sunglasses()})),
 ('stick-detective', 'کارآگاه', 'Detective', 2, FIG(pose='think', hat=deerstalker, propR=lambda x, y: C(x + 16, y - 12, 16, 6) + PN(f'M {x+5} {y} L {x-8} {y+14}', 6))),
 ('stick-scientist', 'دانشمند', 'Scientist', 2, FIG(pose='stand', hat=glasses, face_kwargs={'mouth': 'smile'}, propR=lambda x, y: PG([(x - 8, y - 22), (x + 8, y - 22), (x + 17, y + 12), (x - 17, y + 12)], 5) + PN(f'M {x - 7} {y + 2} L {x + 7} {y + 2}', 3) + DOT(x, y + 6, 3))),
 ('stick-sweeper', 'جاروکش', 'Sweeper', 2, FIG(pose='stand', face_kwargs={'mouth': 'smile'}, propR=prop_broom)),
 ('stick-washer', 'شستشوگر', 'Washer', 2, FIG(pose='carry', face_kwargs={'mouth': 'smile'}, propR=prop_sponge, extra=C(160, 300, 9, 4) + C(146, 330, 7, 4) + C(370, 300, 9, 4) + C(384, 332, 7, 4))),
 ('stick-shopper', 'خریدار', 'Shopper', 1, FIG(pose='wide', hat=lambda: flower_hair(-1), face_kwargs={'mouth': 'smile'}, propR=prop_bags)),
 ('stick-carrier', 'باربر', 'Box Carrier', 2, FIG(pose='cheer', face_kwargs={'mouth': 'std' if False else 'smile'}, extra=prop_box(256, 148))),
 ('stick-hammer', 'چکش‌زن', 'Hammerer', 2, FIG(pose='point', hat=lambda: cap_hat(1), propR=prop_hammer)),
 ('stick-sawyer', 'اره‌کش', 'Sawyer', 2, FIG(pose='point', face_kwargs={'mouth': 'smile'}, propR=prop_saw)),
 ('stick-roller', 'غلتک‌زن', 'Roller Painter', 2, FIG(pose='point', face_kwargs={'mouth': 'smile'}, propR=lambda x, y: SL(x, y, x + 24, y - 30, 7) + E(x + 28, y - 40, 10, 15, 5), extra=P('M 396 424 C 396 412 428 412 428 424 Z', 5) + R(394, 412, 36, 8, 2, 4))),
 ('stick-waterer', 'آب‌پاش', 'Watering Helper', 2, FIG(pose='stand', hat=lambda: flower_hair(-1), face_kwargs={'mouth': 'smile'}, propR=prop_watering_can, extra=prop_flowers_pot(160, 414))),
 ('stick-ladder', 'نردبان‌رو', 'Ladder Climber', 3, FIG(pose='reach', face_kwargs={'mouth': 'smile'}, extra=prop_ladder(344, 396))),
 ('stick-cart', 'چرخ‌دستی‌کش', 'Cart Pusher', 2, FIG(pose='carry', face_kwargs={'mouth': 'smile'}, extra=prop_cart(140, 414))),
 ('stick-rider', 'سوارکار', 'Horse Rider', 3, FIG(pose='stand', face_kwargs={'mouth': 'smile'}, propL=prop_hobbyhorse)),
 ('stick-feeder', 'دان‌دهنده مرغ', 'Bird Feeder', 2, FIG(pose='point', face_kwargs={'mouth': 'smile'}, propR=prop_bird_seed)),
 ('stick-magician', 'شعبده‌باز', 'Magician', 2, FIG(pose='reach', hat=top_hat, face_kwargs={'mouth': 'smile'}, propR=prop_rabbit_hat_trick, propL=prop_wand)),
 ('stick-referee', 'داور', 'Referee', 2, FIG(pose='point', hat=badge_cap, face_kwargs={'mouth': 'smile'}, propR=lambda x, y: PG([(x - 6, y - 18), (x + 8, y - 18), (x + 8, y + 4), (x - 6, y + 4)], 5) + C(x + 22, y + 14, 9, 4) + PN(f'M {x+31} {y+14} L {x+44} {y+10}', 3))),
])]

ALL = [item for _, items in FAMS for item in items]
assert len(ALL) == 100, f'expected 100, got {len(ALL)}'

def skel(svg):
    return re.sub(r'\s+', ' ', re.sub(r'-?\d+(\.\d+)?', 'N', svg)).strip()

ids = [a[0] for a in ALL]
assert len(set(ids)) == 100, 'dup ids: ' + str([i for i in ids if ids.count(i) > 1])
fa_names = [a[1] for a in ALL]
assert len(set(fa_names)) == 100, 'dup fa: ' + str([i for i in fa_names if fa_names.count(i) > 1])
sk = [skel(a[4]) for a in ALL]
dups = len(sk) - len(set(sk))
if dups:
    from collections import Counter
    c = Counter(sk)
    bad = [ALL[i][0] for i, s in enumerate(sk) if c[s] > 1]
    raise SystemExit(f'skeleton dups: {bad}')
print('uniqueness OK: 100 unique ids, names, skeletons')

out_path = os.path.join(ROOT, 'src/lib/templates-stickman.ts')
emit_all(FAMS, out_path)
