// ============================================================ CUTE ANIMALS
// دسته ۱ «حیوانات بامزه» — 100 hand-crafted drawings inspired by the
// kawaii reference-cat style: bold 8/6/4 strokes, big shiny eyes with
// pupils + shine, inner-ear detail, whiskers, blush, oval feet, ground line.
// Style contract: viewBox "0 0 512 512", colorable fill="#FFFFFF",
// details fill="#303030", strokes stroke="#303030" width 8/6/4.

import { ColoringTemplate, svgWrap } from './template-types'

const mk = (
  id: string, fa: string, en: string, difficulty: 1 | 2 | 3, body: string,
): ColoringTemplate => ({ id, fa, en, category: 'animals', difficulty, svg: svgWrap(body) })

const ANIMALS_PETS: ColoringTemplate[] = [
  mk('animals-cat', 'گربه', 'Cat', 1,
    '<path d="M 128 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 352 408 C 440 398 458 306 404 262' +
    ' C 434 322 420 384 348 390 Z" fill="#FFFFFF" stroke="#303030" stroke-width="8" strok' +
    'e-linejoin="round"/><ellipse cx="256" cy="372" rx="116" ry="90" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="8"/><ellipse cx="256" cy="390" rx="60" ry="52" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="6"/><polygon points="222.8,100.8 162.8,20.8 168.8' +
    ',120.8" fill="#FFFFFF" stroke="#303030" stroke-width="7" stroke-linejoin="round"/><p' +
    'olygon points="201.9,89.8 177.6,98.8 174.9,53.8" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5" stroke-linejoin="round"/><polygon points="289.2,100.8 349.2,20.8 343.2' +
    ',120.8" fill="#FFFFFF" stroke="#303030" stroke-width="7" stroke-linejoin="round"/><p' +
    'olygon points="310.1,89.8 334.4,98.8 337.1,53.8" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5" stroke-linejoin="round"/><circle cx="256" cy="158" r="112" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="8"/><circle cx="211" cy="148" r="26" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="7"/><circle cx="213.08" cy="151.64" r="13" fill="#' +
    '303030" stroke="none"/><circle cx="220.88" cy="139.68" r="4.42" fill="#FFFFFF" strok' +
    'e="none"/><circle cx="301" cy="148" r="26" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="7"/><circle cx="303.08" cy="151.64" r="13" fill="#303030" stroke="none"/><circl' +
    'e cx="310.88" cy="139.68" r="4.42" fill="#FFFFFF" stroke="none"/><polygon points="24' +
    '3,184 269,184 256,200" fill="#303030" stroke="#303030" stroke-width="5" stroke-linej' +
    'oin="round"/><path d="M 236 200 Q 246 212 256 200 Q 266 212 276 200" fill="none" str' +
    'oke="#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><line' +
    ' x1="164.16" y1="187.6" x2="120.16" y2="182" stroke="#303030" stroke-width="4" strok' +
    'e-linecap="round"/><line x1="164.16" y1="196" x2="120.16" y2="196" stroke="#303030" ' +
    'stroke-width="4" stroke-linecap="round"/><line x1="164.16" y1="204.4" x2="120.16" y2' +
    '="210" stroke="#303030" stroke-width="4" stroke-linecap="round"/><line x1="347.84" y' +
    '1="187.6" x2="391.84" y2="182" stroke="#303030" stroke-width="4" stroke-linecap="rou' +
    'nd"/><line x1="347.84" y1="196" x2="391.84" y2="196" stroke="#303030" stroke-width="' +
    '4" stroke-linecap="round"/><line x1="347.84" y1="204.4" x2="391.84" y2="210" stroke=' +
    '"#303030" stroke-width="4" stroke-linecap="round"/><line x1="248" y1="84" x2="248" y' +
    '2="100" stroke="#303030" stroke-width="5" stroke-linecap="round"/><line x1="264" y1=' +
    '"84" x2="264" y2="100" stroke="#303030" stroke-width="5" stroke-linecap="round"/><ci' +
    'rcle cx="168" cy="194" r="14" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><cir' +
    'cle cx="168" cy="194" r="5.6" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><cir' +
    'cle cx="344" cy="194" r="14" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circ' +
    'le cx="344" cy="194" r="5.6" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><elli' +
    'pse cx="212" cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="#303030" stroke-width="' +
    '7"/><ellipse cx="300" cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="7"/>',
  ),
  mk('animals-kitten', 'بچه‌گربه', 'Kitten', 1,
    '<path d="M 128 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 352 408 C 440 398 458 306 404 262' +
    ' C 434 322 420 384 348 390 Z" fill="#FFFFFF" stroke="#303030" stroke-width="8" strok' +
    'e-linejoin="round"/><ellipse cx="256" cy="372" rx="116" ry="90" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="8"/><ellipse cx="256" cy="390" rx="60" ry="52" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="6"/><polygon points="231.2,101.2 171.2,21.2 177.2' +
    ',121.2" fill="#FFFFFF" stroke="#303030" stroke-width="7" stroke-linejoin="round"/><p' +
    'olygon points="210.3,90.2 186,99.2 183.3,54.2" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="5" stroke-linejoin="round"/><polygon points="280.8,101.2 340.8,21.2 334.8,1' +
    '21.2" fill="#FFFFFF" stroke="#303030" stroke-width="7" stroke-linejoin="round"/><pol' +
    'ygon points="301.7,90.2 326,99.2 328.7,54.2" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="5" stroke-linejoin="round"/><circle cx="256" cy="150" r="98" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="8"/><circle cx="216" cy="140" r="30" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="7"/><circle cx="218.4" cy="144.2" r="15" fill="#303030"' +
    ' stroke="none"/><circle cx="227.4" cy="130.4" r="5.1" fill="#FFFFFF" stroke="none"/>' +
    '<circle cx="296" cy="140" r="30" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><' +
    'circle cx="298.4" cy="144.2" r="15" fill="#303030" stroke="none"/><circle cx="307.4"' +
    ' cy="130.4" r="5.1" fill="#FFFFFF" stroke="none"/><polygon points="243,176 269,176 2' +
    '56,192" fill="#303030" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><p' +
    'ath d="M 236 192 Q 246 204 256 192 Q 266 204 276 192" fill="none" stroke="#303030" s' +
    'troke-width="6" stroke-linecap="round" stroke-linejoin="round"/><line x1="175.64" y1' +
    '="179.6" x2="131.64" y2="174" stroke="#303030" stroke-width="4" stroke-linecap="roun' +
    'd"/><line x1="175.64" y1="188" x2="131.64" y2="188" stroke="#303030" stroke-width="4' +
    '" stroke-linecap="round"/><line x1="175.64" y1="196.4" x2="131.64" y2="202" stroke="' +
    '#303030" stroke-width="4" stroke-linecap="round"/><line x1="336.36" y1="179.6" x2="3' +
    '80.36" y2="174" stroke="#303030" stroke-width="4" stroke-linecap="round"/><line x1="' +
    '336.36" y1="188" x2="380.36" y2="188" stroke="#303030" stroke-width="4" stroke-linec' +
    'ap="round"/><line x1="336.36" y1="196.4" x2="380.36" y2="202" stroke="#303030" strok' +
    'e-width="4" stroke-linecap="round"/><line x1="248" y1="76" x2="248" y2="92" stroke="' +
    '#303030" stroke-width="5" stroke-linecap="round"/><line x1="264" y1="76" x2="264" y2' +
    '="92" stroke="#303030" stroke-width="5" stroke-linecap="round"/><circle cx="168" cy=' +
    '"186" r="14" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="168" cy="' +
    '186" r="5.6" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="344" cy="' +
    '186" r="14" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="344" cy="1' +
    '86" r="5.6" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><ellipse cx="212" cy="' +
    '446" rx="27" ry="16" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="' +
    '300" cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><cir' +
    'cle cx="148" cy="436" r="26" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><path' +
    ' d="M 122 428.2 Q 148 412.6 174 430.8 M 127.2 449 Q 148 430.8 171.4 446.4" fill="non' +
    'e" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/' +
    '><path d="M 166 436 C 188 430 192 446 180 452" fill="none" stroke="#303030" stroke-w' +
    'idth="5" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('animals-dog', 'سگ', 'Dog', 1,
    '<path d="M 128 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 356 408 C 430 400 444 330 400 292' +
    ' C 436 318 442 384 356 396" fill="none" stroke="#303030" stroke-width="7" stroke-lin' +
    'ecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="372" rx="116" ry="90" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="8"/><ellipse cx="256" cy="390" rx="60" r' +
    'y="52" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><path d="M 175.36 138 C 117' +
    '.36 144 101.36 222 135.36 254 C 163.36 240 173.36 184 187.36 140 Z" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="7" stroke-linejoin="round"/><path d="M 336.64 138 C 39' +
    '4.64 144 410.64 222 376.64 254 C 348.64 240 338.64 184 324.64 140 Z" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="7" stroke-linejoin="round"/><circle cx="256" cy="158"' +
    ' r="112" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><circle cx="211" cy="148"' +
    ' r="26" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="213.08" cy="15' +
    '1.64" r="13" fill="#303030" stroke="none"/><circle cx="220.88" cy="139.68" r="4.42" ' +
    'fill="#FFFFFF" stroke="none"/><circle cx="301" cy="148" r="26" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="7"/><circle cx="303.08" cy="151.64" r="13" fill="#303030" s' +
    'troke="none"/><circle cx="310.88" cy="139.68" r="4.42" fill="#FFFFFF" stroke="none"/' +
    '><ellipse cx="256" cy="198" rx="54" ry="42" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="7"/><polygon points="243,184 269,184 256,199" fill="#303030" stroke="#303030" ' +
    'stroke-width="5" stroke-linejoin="round"/><path d="M 239 202 Q 247.5 212 256 202 Q 2' +
    '64.5 212 273 202" fill="none" stroke="#303030" stroke-width="6" stroke-linecap="roun' +
    'd" stroke-linejoin="round"/><circle cx="238" cy="192" r="5" fill="#303030" stroke="n' +
    'one"/><circle cx="274" cy="192" r="5" fill="#303030" stroke="none"/><circle cx="168"' +
    ' cy="194" r="14" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="168" ' +
    'cy="194" r="5.6" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="344" ' +
    'cy="194" r="14" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="344" c' +
    'y="194" r="5.6" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><ellipse cx="212" ' +
    'cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse ' +
    'cx="300" cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="#303030" stroke-width="7"/>' +
    '<path d="M 130 416 C 116 402 98 414 106 428 C 98 442 116 454 130 440 L 170 440 C 184' +
    ' 454 202 442 194 428 C 202 414 184 402 170 416 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/>',
  ),
  mk('animals-puppy', 'سگ کوچولو', 'Puppy', 1,
    '<path d="M 128 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 356 408 C 430 400 444 330 400 292' +
    ' C 436 318 442 384 356 396" fill="none" stroke="#303030" stroke-width="7" stroke-lin' +
    'ecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="372" rx="116" ry="90" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="8"/><ellipse cx="256" cy="390" rx="60" r' +
    'y="52" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><path d="M 182.56 132 C 124' +
    '.56 138 108.56 216 142.56 248 C 170.56 234 180.56 178 194.56 134 Z" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="7" stroke-linejoin="round"/><path d="M 329.44 132 C 38' +
    '7.44 138 403.44 216 369.44 248 C 341.44 234 331.44 178 317.44 134 Z" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="7" stroke-linejoin="round"/><circle cx="256" cy="152"' +
    ' r="102" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><circle cx="211" cy="142"' +
    ' r="28" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="213.24" cy="14' +
    '5.92" r="14" fill="#303030" stroke="none"/><circle cx="221.64" cy="133.04" r="4.76" ' +
    'fill="#FFFFFF" stroke="none"/><circle cx="301" cy="142" r="28" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="7"/><circle cx="303.24" cy="145.92" r="14" fill="#303030" s' +
    'troke="none"/><circle cx="311.64" cy="133.04" r="4.76" fill="#FFFFFF" stroke="none"/' +
    '><ellipse cx="256" cy="192" rx="54" ry="42" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="7"/><polygon points="243,178 269,178 256,193" fill="#303030" stroke="#303030" ' +
    'stroke-width="5" stroke-linejoin="round"/><path d="M 239 196 Q 247.5 206 256 196 Q 2' +
    '64.5 206 273 196" fill="none" stroke="#303030" stroke-width="6" stroke-linecap="roun' +
    'd" stroke-linejoin="round"/><circle cx="238" cy="186" r="5" fill="#303030" stroke="n' +
    'one"/><circle cx="274" cy="186" r="5" fill="#303030" stroke="none"/><circle cx="168"' +
    ' cy="188" r="14" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="168" ' +
    'cy="188" r="5.6" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="344" ' +
    'cy="188" r="14" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="344" c' +
    'y="188" r="5.6" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><ellipse cx="212" ' +
    'cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse ' +
    'cx="300" cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="#303030" stroke-width="7"/>' +
    '<circle cx="148" cy="428" r="28" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><' +
    'path d="M 120 433.6 Q 148 408.4 176 433.6" fill="none" stroke="#303030" stroke-width' +
    '="5" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('animals-rabbit', 'خرگوش', 'Rabbit', 1,
    '<path d="M 128 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 356 388 C 420 380 428 330 386 312' +
    ' C 424 322 436 368 396 402 C 380 408 364 402 356 388 Z" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="8" stroke-linejoin="round"/><path d="M 256 278 C 348 278 366 360 3' +
    '58 406 C 348 448 300 462 256 462 C 212 462 164 448 154 406 C 146 360 164 278 256 278' +
    ' Z" fill="#FFFFFF" stroke="#303030" stroke-width="8" stroke-linejoin="round"/><ellip' +
    'se cx="256" cy="396" rx="58" ry="50" fill="#FFFFFF" stroke="#303030" stroke-width="6' +
    '"/><ellipse cx="191.76" cy="46.76" rx="30" ry="76" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="7"/><ellipse cx="191.76" cy="56.64" rx="15" ry="47.12" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="5"/><ellipse cx="320.24" cy="46.76" rx="30" ry="76" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="320.24" cy="56.64" rx="' +
    '15" ry="47.12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="256" cy' +
    '="158" r="112" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><circle cx="216" cy' +
    '="148" r="26" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="218.08" ' +
    'cy="151.64" r="13" fill="#303030" stroke="none"/><circle cx="225.88" cy="139.68" r="' +
    '4.42" fill="#FFFFFF" stroke="none"/><circle cx="296" cy="148" r="26" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="7"/><circle cx="298.08" cy="151.64" r="13" fill="#303' +
    '030" stroke="none"/><circle cx="305.88" cy="139.68" r="4.42" fill="#FFFFFF" stroke="' +
    'none"/><polygon points="243,184 269,184 256,200" fill="#303030" stroke="#303030" str' +
    'oke-width="5" stroke-linejoin="round"/><path d="M 236 200 Q 246 212 256 200 Q 266 21' +
    '2 276 200" fill="none" stroke="#303030" stroke-width="6" stroke-linecap="round" stro' +
    'ke-linejoin="round"/><circle cx="168" cy="194" r="14" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="4"/><circle cx="168" cy="194" r="5.6" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="4"/><circle cx="344" cy="194" r="14" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="4"/><circle cx="344" cy="194" r="5.6" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="4"/><ellipse cx="212" cy="446" rx="27" ry="16" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="7"/><ellipse cx="300" cy="446" rx="27" ry="16" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="7"/><polygon points="130,394 162,394 146,456" fill=' +
    '"#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 138 ' +
    '394 C 128 374 116 368 104 370 M 154 394 C 162 372 174 364 186 366" fill="none" strok' +
    'e="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d' +
    '="M 138 410 L 154 408 M 140 424 L 152 422" fill="none" stroke="#303030" stroke-width' +
    '="4" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('animals-mouse', 'موش', 'Mouse', 1,
    '<path d="M 128 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 350 420 C 444 430 470 380 452 300' +
    ' C 460 372 430 420 348 404 Z" fill="#FFFFFF" stroke="#303030" stroke-width="8" strok' +
    'e-linejoin="round"/><ellipse cx="256" cy="372" rx="116" ry="90" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="8"/><ellipse cx="256" cy="390" rx="60" ry="52" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="6"/><circle cx="186.64" cy="88.84" r="44" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="186.64" cy="88.84" r="24.2" f' +
    'ill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="325.36" cy="88.84" r="4' +
    '4" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="325.36" cy="88.84" ' +
    'r="24.2" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="256" cy="152"' +
    ' r="102" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><circle cx="211" cy="142"' +
    ' r="22" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="212.76" cy="14' +
    '5.08" r="11" fill="#303030" stroke="none"/><circle cx="219.36" cy="134.96" r="3.74" ' +
    'fill="#FFFFFF" stroke="none"/><circle cx="301" cy="142" r="22" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="7"/><circle cx="302.76" cy="145.08" r="11" fill="#303030" s' +
    'troke="none"/><circle cx="309.36" cy="134.96" r="3.74" fill="#FFFFFF" stroke="none"/' +
    '><polygon points="243,178 269,178 256,194" fill="#303030" stroke="#303030" stroke-wi' +
    'dth="5" stroke-linejoin="round"/><path d="M 236 194 Q 246 206 256 194 Q 266 206 276 ' +
    '194" fill="none" stroke="#303030" stroke-width="6" stroke-linecap="round" stroke-lin' +
    'ejoin="round"/><line x1="172.36" y1="185.8" x2="128.36" y2="183" stroke="#303030" st' +
    'roke-width="4" stroke-linecap="round"/><line x1="172.36" y1="194.2" x2="128.36" y2="' +
    '197" stroke="#303030" stroke-width="4" stroke-linecap="round"/><line x1="339.64" y1=' +
    '"185.8" x2="383.64" y2="183" stroke="#303030" stroke-width="4" stroke-linecap="round' +
    '"/><line x1="339.64" y1="194.2" x2="383.64" y2="197" stroke="#303030" stroke-width="' +
    '4" stroke-linecap="round"/><circle cx="168" cy="188" r="14" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="4"/><circle cx="168" cy="188" r="5.6" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="4"/><circle cx="344" cy="188" r="14" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="4"/><circle cx="344" cy="188" r="5.6" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="4"/><ellipse cx="212" cy="446" rx="27" ry="16" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="7"/><ellipse cx="300" cy="446" rx="27" ry="16" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="7"/><polygon points="96,450 184,450 184,396" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle cx' +
    '="132" cy="428" r="7" fill="#303030" stroke="none"/><circle cx="158" cy="436" r="6" ' +
    'fill="#303030" stroke="none"/><circle cx="166" cy="416" r="5" fill="#303030" stroke=' +
    '"none"/>',
  ),
  mk('animals-hamster', 'همستر', 'Hamster', 1,
    '<path d="M 128 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 352 408 C 440 398 458 306 404 262' +
    ' C 434 322 420 384 348 390 Z" fill="#FFFFFF" stroke="#303030" stroke-width="8" strok' +
    'e-linejoin="round"/><path d="M 256 278 C 348 278 366 360 358 406 C 348 448 300 462 2' +
    '56 462 C 212 462 164 448 154 406 C 146 360 164 278 256 278 Z" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="8" stroke-linejoin="round"/><ellipse cx="256" cy="396" rx="5' +
    '8" ry="50" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="183.92" cy=' +
    '"88.52" r="22" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="183.92"' +
    ' cy="88.52" r="12.1" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="3' +
    '28.08" cy="88.52" r="22" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle c' +
    'x="328.08" cy="88.52" r="12.1" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ci' +
    'rcle cx="256" cy="154" r="106" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><ci' +
    'rcle cx="211" cy="144" r="24" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><cir' +
    'cle cx="212.92" cy="147.36" r="12" fill="#303030" stroke="none"/><circle cx="220.12"' +
    ' cy="136.32" r="4.08" fill="#FFFFFF" stroke="none"/><circle cx="301" cy="144" r="24"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="302.92" cy="147.36" r' +
    '="12" fill="#303030" stroke="none"/><circle cx="310.12" cy="136.32" r="4.08" fill="#' +
    'FFFFFF" stroke="none"/><polygon points="243,180 269,180 256,196" fill="#303030" stro' +
    'ke="#303030" stroke-width="5" stroke-linejoin="round"/><path d="M 236 196 Q 246 208 ' +
    '256 196 Q 266 208 276 196" fill="none" stroke="#303030" stroke-width="6" stroke-line' +
    'cap="round" stroke-linejoin="round"/><circle cx="168" cy="190" r="14" fill="#FFFFFF"' +
    ' stroke="#303030" stroke-width="4"/><circle cx="168" cy="190" r="5.6" fill="#FFFFFF"' +
    ' stroke="#303030" stroke-width="4"/><circle cx="344" cy="190" r="14" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="4"/><circle cx="344" cy="190" r="5.6" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="4"/><ellipse cx="212" cy="446" rx="27" ry="16" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="300" cy="446" rx="27" ry="1' +
    '6" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="190" cy="192" r="22' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="322" cy="192" r="22"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="6"/><polygon points="138,408 158,408 ' +
    '156,438 140,438" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="r' +
    'ound"/><path d="M 144 408 L 144 438" fill="none" stroke="#303030" stroke-width="4" s' +
    'troke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('animals-guinea-pig', 'خوک گینه‌ای', 'Guinea Pig', 1,
    '<path d="M 128 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="380" rx="128" ry="86" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="8"/><ellipse cx="256" cy="396" rx="70"' +
    ' ry="52" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="186.64" cy="9' +
    '2.84" r="22" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="186.64" c' +
    'y="92.84" r="12.1" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="325' +
    '.36" cy="92.84" r="22" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx=' +
    '"325.36" cy="92.84" r="12.1" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circ' +
    'le cx="256" cy="156" r="102" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><circ' +
    'le cx="211" cy="146" r="24" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circl' +
    'e cx="212.92" cy="149.36" r="12" fill="#303030" stroke="none"/><circle cx="220.12" c' +
    'y="138.32" r="4.08" fill="#FFFFFF" stroke="none"/><circle cx="301" cy="146" r="24" f' +
    'ill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="302.92" cy="149.36" r="' +
    '12" fill="#303030" stroke="none"/><circle cx="310.12" cy="138.32" r="4.08" fill="#FF' +
    'FFFF" stroke="none"/><polygon points="243,182 269,182 256,198" fill="#303030" stroke' +
    '="#303030" stroke-width="5" stroke-linejoin="round"/><path d="M 236 198 Q 246 210 25' +
    '6 198 Q 266 210 276 198" fill="none" stroke="#303030" stroke-width="6" stroke-lineca' +
    'p="round" stroke-linejoin="round"/><line x1="172.36" y1="189.8" x2="128.36" y2="187"' +
    ' stroke="#303030" stroke-width="4" stroke-linecap="round"/><line x1="172.36" y1="198' +
    '.2" x2="128.36" y2="201" stroke="#303030" stroke-width="4" stroke-linecap="round"/><' +
    'line x1="339.64" y1="189.8" x2="383.64" y2="187" stroke="#303030" stroke-width="4" s' +
    'troke-linecap="round"/><line x1="339.64" y1="198.2" x2="383.64" y2="201" stroke="#30' +
    '3030" stroke-width="4" stroke-linecap="round"/><circle cx="168" cy="192" r="14" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="168" cy="192" r="5.6" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="344" cy="192" r="14" fill=' +
    '"#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="344" cy="192" r="5.6" fill=' +
    '"#FFFFFF" stroke="#303030" stroke-width="4"/><ellipse cx="212" cy="446" rx="27" ry="' +
    '16" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="300" cy="446" rx=' +
    '"27" ry="16" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><path d="M 114 438 C ' +
    '104 412 124 392 148 394 C 172 392 192 412 182 438 C 168 448 128 448 114 438 Z" fill=' +
    '"#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 128 ' +
    '418 Q 148 408 168 418" fill="none" stroke="#303030" stroke-width="4" stroke-linecap=' +
    '"round" stroke-linejoin="round"/>',
  ),
  mk('animals-squirrel', 'سنجاب', 'Squirrel', 2,
    '<path d="M 128 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 344 410 C 448 406 470 302 396 244' +
    ' C 416 300 446 306 438 360 C 426 404 384 412 344 410 Z" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="8" stroke-linejoin="round"/><ellipse cx="256" cy="372" rx="116" ry' +
    '="90" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><ellipse cx="256" cy="390" r' +
    'x="60" ry="52" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="188" cy' +
    '="90" r="22" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="188" cy="' +
    '90" r="12.1" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="324" cy="' +
    '90" r="22" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="324" cy="90' +
    '" r="12.1" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="256" cy="15' +
    '2" r="100" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><circle cx="211" cy="14' +
    '2" r="24" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="212.92" cy="' +
    '145.36" r="12" fill="#303030" stroke="none"/><circle cx="220.12" cy="134.32" r="4.08' +
    '" fill="#FFFFFF" stroke="none"/><circle cx="301" cy="142" r="24" fill="#FFFFFF" stro' +
    'ke="#303030" stroke-width="7"/><circle cx="302.92" cy="145.36" r="12" fill="#303030"' +
    ' stroke="none"/><circle cx="310.12" cy="134.32" r="4.08" fill="#FFFFFF" stroke="none' +
    '"/><polygon points="243,178 269,178 256,194" fill="#303030" stroke="#303030" stroke-' +
    'width="5" stroke-linejoin="round"/><path d="M 236 194 Q 246 206 256 194 Q 266 206 27' +
    '6 194" fill="none" stroke="#303030" stroke-width="6" stroke-linecap="round" stroke-l' +
    'inejoin="round"/><line x1="174" y1="185.8" x2="130" y2="183" stroke="#303030" stroke' +
    '-width="4" stroke-linecap="round"/><line x1="174" y1="194.2" x2="130" y2="197" strok' +
    'e="#303030" stroke-width="4" stroke-linecap="round"/><line x1="338" y1="185.8" x2="3' +
    '82" y2="183" stroke="#303030" stroke-width="4" stroke-linecap="round"/><line x1="338' +
    '" y1="194.2" x2="382" y2="197" stroke="#303030" stroke-width="4" stroke-linecap="rou' +
    'nd"/><circle cx="168" cy="188" r="14" fill="#FFFFFF" stroke="#303030" stroke-width="' +
    '4"/><circle cx="168" cy="188" r="5.6" fill="#FFFFFF" stroke="#303030" stroke-width="' +
    '4"/><circle cx="344" cy="188" r="14" fill="#FFFFFF" stroke="#303030" stroke-width="4' +
    '"/><circle cx="344" cy="188" r="5.6" fill="#FFFFFF" stroke="#303030" stroke-width="4' +
    '"/><ellipse cx="212" cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="#303030" stroke' +
    '-width="7"/><ellipse cx="300" cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="#30303' +
    '0" stroke-width="7"/><ellipse cx="146" cy="428" rx="20" ry="24" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="6"/><polygon points="124,408 168,408 161,392 131,392" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><line x1="146"' +
    ' y1="392" x2="156" y2="376" stroke="#303030" stroke-width="5" stroke-linecap="round"' +
    '/>',
  ),
  mk('animals-hedgehog', 'جوجه‌تیغی', 'Hedgehog', 2,
    '<path d="M 128 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="372" rx="116" ry="90" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="8"/><ellipse cx="256" cy="390" rx="60"' +
    ' ry="52" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><polygon points="178.08,3' +
    '07.739 185.688,247.739 206.08,307.739" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"6" stroke-linejoin="round"/><polygon points="227.963,292.694 240.559,232.694 255.96' +
    '3,292.694" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/' +
    '><polygon points="281.04,297.519 298.944,237.519 309.04,297.519" fill="#FFFFFF" stro' +
    'ke="#303030" stroke-width="6" stroke-linejoin="round"/><polygon points="325.232,321.' +
    '117 347.555,261.117 353.232,321.117" fill="#FFFFFF" stroke="#303030" stroke-width="6' +
    '" stroke-linejoin="round"/><circle cx="189.36" cy="95.16" r="22" fill="#FFFFFF" stro' +
    'ke="#303030" stroke-width="7"/><circle cx="189.36" cy="95.16" r="12.1" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="5"/><circle cx="322.64" cy="95.16" r="22" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="7"/><circle cx="322.64" cy="95.16" r="12.1" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="256" cy="156" r="98" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="8"/><circle cx="211" cy="146" r="22" fill=' +
    '"#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="212.76" cy="149.08" r="11" ' +
    'fill="#303030" stroke="none"/><circle cx="219.36" cy="138.96" r="3.74" fill="#FFFFFF' +
    '" stroke="none"/><circle cx="301" cy="146" r="22" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="7"/><circle cx="302.76" cy="149.08" r="11" fill="#303030" stroke="none"/' +
    '><circle cx="309.36" cy="138.96" r="3.74" fill="#FFFFFF" stroke="none"/><polygon poi' +
    'nts="243,182 269,182 256,198" fill="#303030" stroke="#303030" stroke-width="5" strok' +
    'e-linejoin="round"/><path d="M 236 198 Q 246 210 256 198 Q 266 210 276 198" fill="no' +
    'ne" stroke="#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"' +
    '/><line x1="175.64" y1="189.8" x2="131.64" y2="187" stroke="#303030" stroke-width="4' +
    '" stroke-linecap="round"/><line x1="175.64" y1="198.2" x2="131.64" y2="201" stroke="' +
    '#303030" stroke-width="4" stroke-linecap="round"/><line x1="336.36" y1="189.8" x2="3' +
    '80.36" y2="187" stroke="#303030" stroke-width="4" stroke-linecap="round"/><line x1="' +
    '336.36" y1="198.2" x2="380.36" y2="201" stroke="#303030" stroke-width="4" stroke-lin' +
    'ecap="round"/><circle cx="168" cy="192" r="14" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="4"/><circle cx="168" cy="192" r="5.6" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="4"/><circle cx="344" cy="192" r="14" fill="#FFFFFF" stroke="#303030" stroke' +
    '-width="4"/><circle cx="344" cy="192" r="5.6" fill="#FFFFFF" stroke="#303030" stroke' +
    '-width="4"/><ellipse cx="212" cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="#30303' +
    '0" stroke-width="7"/><ellipse cx="300" cy="446" rx="27" ry="16" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="7"/><circle cx="146" cy="418" r="21.6" fill="#FFFFFF" stro' +
    'ke="#303030" stroke-width="7"/><path d="M 146 396.4 C 144.2 387.4 144.2 382 147.8 37' +
    '6.6" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-lin' +
    'ejoin="round"/><path d="M 147.8 383.8 C 162.2 378.4 173 383.8 174.8 392.8 C 165.8 39' +
    '6.4 153.2 392.8 147.8 383.8 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stro' +
    'ke-linejoin="round"/>',
  ),
  mk('animals-bat', 'خفاش', 'Bat', 2,
    '<circle cx="430" cy="88" r="42" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><p' +
    'ath d="M 196 214 C 130 154 68 174 42 244 C 94 220 120 244 138 280 C 158 248 178 236 ' +
    '200 242 Z" fill="#FFFFFF" stroke="#303030" stroke-width="8" stroke-linejoin="round"/' +
    '><path d="M 316 214 C 382 154 444 174 470 244 C 418 220 392 244 374 280 C 354 248 33' +
    '4 236 312 242 Z" fill="#FFFFFF" stroke="#303030" stroke-width="8" stroke-linejoin="r' +
    'ound"/><path d="M 72 236 L 122 254 M 100 220 L 130 262 M 440 236 L 390 254 M 412 220' +
    ' L 382 262" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" str' +
    'oke-linejoin="round"/><ellipse cx="256" cy="324" rx="78" ry="96" fill="#FFFFFF" stro' +
    'ke="#303030" stroke-width="8"/><ellipse cx="256" cy="354" rx="44" ry="54" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="6"/><circle cx="256" cy="192" r="74" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="8"/><circle cx="198" cy="134" r="26" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="7"/><circle cx="314" cy="134" r="26" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="7"/><circle cx="228" cy="184" r="22" fill="#FFFFFF"' +
    ' stroke="#303030" stroke-width="7"/><circle cx="229.76" cy="187.08" r="11" fill="#30' +
    '3030" stroke="none"/><circle cx="236.36" cy="176.96" r="3.74" fill="#FFFFFF" stroke=' +
    '"none"/><circle cx="284" cy="184" r="22" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="7"/><circle cx="285.76" cy="187.08" r="11" fill="#303030" stroke="none"/><circle ' +
    'cx="292.36" cy="176.96" r="3.74" fill="#FFFFFF" stroke="none"/><polygon points="247,' +
    '210 265,210 256,221" fill="#303030" stroke="#303030" stroke-width="5" stroke-linejoi' +
    'n="round"/><path d="M 243 226 Q 256 236 269 226" fill="none" stroke="#303030" stroke' +
    '-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M 244 234 L 249 ' +
    '248 M 268 234 L 263 248" fill="none" stroke="#303030" stroke-width="4" stroke-lineca' +
    'p="round" stroke-linejoin="round"/><circle cx="198" cy="216" r="10" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="4"/><circle cx="198" cy="216" r="4" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="4"/><circle cx="314" cy="216" r="10" fill="#FFFFFF" stro' +
    'ke="#303030" stroke-width="4"/><circle cx="314" cy="216" r="4" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="4"/><ellipse cx="232" cy="430" rx="20" ry="12" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="7"/><ellipse cx="280" cy="430" rx="20" ry="12" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="7"/>',
  ),
  mk('animals-skunk', 'راسو', 'Skunk', 2,
    '<path d="M 128 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 344 410 C 448 406 470 302 396 244' +
    ' C 416 300 446 306 438 360 C 426 404 384 412 344 410 Z" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="8" stroke-linejoin="round"/><ellipse cx="256" cy="372" rx="116" ry' +
    '="90" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><ellipse cx="256" cy="390" r' +
    'x="60" ry="52" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="179.84"' +
    ' cy="89.04" r="22" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="179' +
    '.84" cy="89.04" r="12.1" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle c' +
    'x="332.16" cy="89.04" r="22" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circ' +
    'le cx="332.16" cy="89.04" r="12.1" fill="#FFFFFF" stroke="#303030" stroke-width="5"/' +
    '><circle cx="256" cy="158" r="112" fill="#FFFFFF" stroke="#303030" stroke-width="8"/' +
    '><circle cx="211" cy="148" r="24" fill="#FFFFFF" stroke="#303030" stroke-width="7"/>' +
    '<circle cx="212.92" cy="151.36" r="12" fill="#303030" stroke="none"/><circle cx="220' +
    '.12" cy="140.32" r="4.08" fill="#FFFFFF" stroke="none"/><circle cx="301" cy="148" r=' +
    '"24" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="302.92" cy="151.3' +
    '6" r="12" fill="#303030" stroke="none"/><circle cx="310.12" cy="140.32" r="4.08" fil' +
    'l="#FFFFFF" stroke="none"/><polygon points="243,184 269,184 256,200" fill="#303030" ' +
    'stroke="#303030" stroke-width="5" stroke-linejoin="round"/><path d="M 236 200 Q 246 ' +
    '212 256 200 Q 266 212 276 200" fill="none" stroke="#303030" stroke-width="6" stroke-' +
    'linecap="round" stroke-linejoin="round"/><line x1="164.16" y1="191.8" x2="120.16" y2' +
    '="189" stroke="#303030" stroke-width="4" stroke-linecap="round"/><line x1="164.16" y' +
    '1="200.2" x2="120.16" y2="203" stroke="#303030" stroke-width="4" stroke-linecap="rou' +
    'nd"/><line x1="347.84" y1="191.8" x2="391.84" y2="189" stroke="#303030" stroke-width' +
    '="4" stroke-linecap="round"/><line x1="347.84" y1="200.2" x2="391.84" y2="203" strok' +
    'e="#303030" stroke-width="4" stroke-linecap="round"/><circle cx="168" cy="194" r="14' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="168" cy="194" r="5.6' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="344" cy="194" r="14"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="344" cy="194" r="5.6"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="4"/><ellipse cx="212" cy="446" rx="27' +
    '" ry="16" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="300" cy="44' +
    '6" rx="27" ry="16" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><path d="M 232 ' +
    '56 C 224 120 226 220 244 290" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 280 56 C 288 120 286 220 268 290"' +
    ' fill="none" stroke="#303030" stroke-width="8" stroke-linecap="round" stroke-linejoi' +
    'n="round"/><path d="M 392 300 C 380 348 372 380 360 398" fill="none" stroke="#303030' +
    '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
]

const ANIMALS_WOOD: ColoringTemplate[] = [
  mk('animals-bear', 'خرس', 'Bear', 1,
    '<path d="M 128 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 352 396 C 400 392 412 362 396 344' +
    ' C 414 350 424 382 402 404 C 384 414 362 410 352 396 Z" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="7" stroke-linejoin="round"/><ellipse cx="256" cy="372" rx="116" ry' +
    '="90" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><ellipse cx="256" cy="390" r' +
    'x="60" ry="52" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="179.84"' +
    ' cy="89.04" r="34" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="179' +
    '.84" cy="89.04" r="18.7" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle c' +
    'x="332.16" cy="89.04" r="34" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circ' +
    'le cx="332.16" cy="89.04" r="18.7" fill="#FFFFFF" stroke="#303030" stroke-width="5"/' +
    '><circle cx="256" cy="158" r="112" fill="#FFFFFF" stroke="#303030" stroke-width="8"/' +
    '><circle cx="211" cy="148" r="26" fill="#FFFFFF" stroke="#303030" stroke-width="7"/>' +
    '<circle cx="213.08" cy="151.64" r="13" fill="#303030" stroke="none"/><circle cx="220' +
    '.88" cy="139.68" r="4.42" fill="#FFFFFF" stroke="none"/><circle cx="301" cy="148" r=' +
    '"26" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="303.08" cy="151.6' +
    '4" r="13" fill="#303030" stroke="none"/><circle cx="310.88" cy="139.68" r="4.42" fil' +
    'l="#FFFFFF" stroke="none"/><ellipse cx="256" cy="198" rx="54" ry="42" fill="#FFFFFF"' +
    ' stroke="#303030" stroke-width="7"/><polygon points="243,184 269,184 256,199" fill="' +
    '#303030" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><path d="M 239 2' +
    '02 Q 247.5 212 256 202 Q 264.5 212 273 202" fill="none" stroke="#303030" stroke-widt' +
    'h="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="238" cy="192" r="5' +
    '" fill="#303030" stroke="none"/><circle cx="274" cy="192" r="5" fill="#303030" strok' +
    'e="none"/><circle cx="168" cy="194" r="14" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="4"/><circle cx="168" cy="194" r="5.6" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="4"/><circle cx="344" cy="194" r="14" fill="#FFFFFF" stroke="#303030" stroke-wid' +
    'th="4"/><circle cx="344" cy="194" r="5.6" fill="#FFFFFF" stroke="#303030" stroke-wid' +
    'th="4"/><ellipse cx="212" cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="7"/><ellipse cx="300" cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="7"/><path d="M 118 394 C 108 430 114 452 148 452 C 182 452 188' +
    ' 430 178 394 Z" fill="#FFFFFF" stroke="#303030" stroke-width="7" stroke-linejoin="ro' +
    'und"/><rect x="112" y="378" width="72" height="18" rx="8" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="6"/><path d="M 132 404 C 136 400 160 400 164 404" fill="none" st' +
    'roke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('animals-panda', 'پاندا', 'Panda', 2,
    '<path d="M 128 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 256 278 C 348 278 366 360 358 406' +
    ' C 348 448 300 462 256 462 C 212 462 164 448 154 406 C 146 360 164 278 256 278 Z" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="8" stroke-linejoin="round"/><ellipse cx=' +
    '"256" cy="396" rx="58" ry="50" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ci' +
    'rcle cx="179.84" cy="89.04" r="34" fill="#303030" stroke="#303030" stroke-width="7"/' +
    '><circle cx="179.84" cy="89.04" r="18.7" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="5"/><circle cx="332.16" cy="89.04" r="34" fill="#303030" stroke="#303030" stroke-' +
    'width="7"/><circle cx="332.16" cy="89.04" r="18.7" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="5"/><circle cx="256" cy="158" r="112" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="8"/><ellipse cx="211" cy="148" rx="34" ry="40" fill="#303030" stroke="#' +
    '303030" stroke-width="6"/><ellipse cx="301" cy="148" rx="34" ry="40" fill="#303030" ' +
    'stroke="#303030" stroke-width="6"/><circle cx="211" cy="148" r="26" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="7"/><circle cx="213.08" cy="151.64" r="13" fill="#3030' +
    '30" stroke="none"/><circle cx="220.88" cy="139.68" r="4.42" fill="#FFFFFF" stroke="n' +
    'one"/><circle cx="301" cy="148" r="26" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"7"/><circle cx="303.08" cy="151.64" r="13" fill="#303030" stroke="none"/><circle cx' +
    '="310.88" cy="139.68" r="4.42" fill="#FFFFFF" stroke="none"/><polygon points="243,18' +
    '4 269,184 256,200" fill="#303030" stroke="#303030" stroke-width="5" stroke-linejoin=' +
    '"round"/><path d="M 236 200 Q 246 212 256 200 Q 266 212 276 200" fill="none" stroke=' +
    '"#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle c' +
    'x="168" cy="194" r="14" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx' +
    '="168" cy="194" r="5.6" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx' +
    '="344" cy="194" r="14" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx=' +
    '"344" cy="194" r="5.6" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><ellipse cx' +
    '="212" cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><e' +
    'llipse cx="300" cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="7"/>',
  ),
  mk('animals-polar-bear', 'خرس قطبی', 'Polar Bear', 2,
    '<path d="M 128 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 352 396 C 400 392 412 362 396 344' +
    ' C 414 350 424 382 402 404 C 384 414 362 410 352 396 Z" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="7" stroke-linejoin="round"/><ellipse cx="256" cy="372" rx="116" ry' +
    '="90" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><ellipse cx="256" cy="390" r' +
    'x="60" ry="52" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="179.84"' +
    ' cy="89.04" r="22" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="179' +
    '.84" cy="89.04" r="12.1" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle c' +
    'x="332.16" cy="89.04" r="22" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circ' +
    'le cx="332.16" cy="89.04" r="12.1" fill="#FFFFFF" stroke="#303030" stroke-width="5"/' +
    '><circle cx="256" cy="158" r="112" fill="#FFFFFF" stroke="#303030" stroke-width="8"/' +
    '><circle cx="211" cy="148" r="26" fill="#FFFFFF" stroke="#303030" stroke-width="7"/>' +
    '<circle cx="213.08" cy="151.64" r="13" fill="#303030" stroke="none"/><circle cx="220' +
    '.88" cy="139.68" r="4.42" fill="#FFFFFF" stroke="none"/><circle cx="301" cy="148" r=' +
    '"26" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="303.08" cy="151.6' +
    '4" r="13" fill="#303030" stroke="none"/><circle cx="310.88" cy="139.68" r="4.42" fil' +
    'l="#FFFFFF" stroke="none"/><ellipse cx="256" cy="198" rx="54" ry="42" fill="#FFFFFF"' +
    ' stroke="#303030" stroke-width="7"/><polygon points="243,184 269,184 256,199" fill="' +
    '#303030" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><path d="M 239 2' +
    '02 Q 247.5 212 256 202 Q 264.5 212 273 202" fill="none" stroke="#303030" stroke-widt' +
    'h="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="238" cy="192" r="5' +
    '" fill="#303030" stroke="none"/><circle cx="274" cy="192" r="5" fill="#303030" strok' +
    'e="none"/><circle cx="168" cy="194" r="14" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="4"/><circle cx="168" cy="194" r="5.6" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="4"/><circle cx="344" cy="194" r="14" fill="#FFFFFF" stroke="#303030" stroke-wid' +
    'th="4"/><circle cx="344" cy="194" r="5.6" fill="#FFFFFF" stroke="#303030" stroke-wid' +
    'th="4"/><ellipse cx="212" cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="7"/><ellipse cx="300" cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="7"/><path d="M 70 434 C 100 418 140 418 170 432 M 340 430 C 37' +
    '0 416 410 418 442 432" fill="none" stroke="#303030" stroke-width="6" stroke-linecap=' +
    '"round" stroke-linejoin="round"/><path d="M 92.4 110 L 127.6 110 M 97.9 100.1 L 122.' +
    '1 119.9 M 97.9 119.9 L 122.1 100.1" fill="none" stroke="#303030" stroke-width="5" st' +
    'roke-linecap="round" stroke-linejoin="round"/><path d="M 389.6 150 L 418.4 150 M 394' +
    '.1 141.9 L 413.9 158.1 M 394.1 158.1 L 413.9 141.9" fill="none" stroke="#303030" str' +
    'oke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('animals-koala', 'کوالا', 'Koala', 2,
    '<ellipse cx="256" cy="372" rx="116" ry="90" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="8"/><ellipse cx="256" cy="390" rx="60" ry="52" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="6"/><circle cx="179.84" cy="89.04" r="44" fill="#FFFFFF" stroke="#303' +
    '030" stroke-width="7"/><circle cx="179.84" cy="89.04" r="24.2" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="5"/><circle cx="332.16" cy="89.04" r="44" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="7"/><circle cx="332.16" cy="89.04" r="24.2" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="5"/><circle cx="256" cy="158" r="112" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="8"/><circle cx="211" cy="148" r="26" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="7"/><circle cx="213.08" cy="151.64" r="13" fill="#' +
    '303030" stroke="none"/><circle cx="220.88" cy="139.68" r="4.42" fill="#FFFFFF" strok' +
    'e="none"/><circle cx="301" cy="148" r="26" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="7"/><circle cx="303.08" cy="151.64" r="13" fill="#303030" stroke="none"/><circl' +
    'e cx="310.88" cy="139.68" r="4.42" fill="#FFFFFF" stroke="none"/><polygon points="24' +
    '3,184 269,184 256,200" fill="#303030" stroke="#303030" stroke-width="5" stroke-linej' +
    'oin="round"/><path d="M 236 200 Q 246 212 256 200 Q 266 212 276 200" fill="none" str' +
    'oke="#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circ' +
    'le cx="168" cy="194" r="14" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circl' +
    'e cx="168" cy="194" r="5.6" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circl' +
    'e cx="344" cy="194" r="14" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle' +
    ' cx="344" cy="194" r="5.6" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><ellips' +
    'e cx="212" cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="#303030" stroke-width="7"' +
    '/><ellipse cx="300" cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="7"/><ellipse cx="256" cy="188" rx="20" ry="28" fill="#303030" stroke="#303030' +
    '" stroke-width="7"/><path d="M 70 452 L 340 444" fill="none" stroke="#303030" stroke' +
    '-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M 322 414 C 340 ' +
    '398 366 400 376 418 C 362 434 336 434 322 414 Z" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="6" stroke-linejoin="round"/><path d="M 316 442 L 340 420" fill="none" str' +
    'oke="#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('animals-raccoon', 'راکون', 'Raccoon', 2,
    '<path d="M 128 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 344 410 C 448 406 470 302 396 244' +
    ' C 416 300 446 306 438 360 C 426 404 384 412 344 410 Z" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="8" stroke-linejoin="round"/><ellipse cx="256" cy="372" rx="116" ry' +
    '="90" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><ellipse cx="256" cy="390" r' +
    'x="60" ry="52" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="179.84"' +
    ' cy="89.04" r="34" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="179' +
    '.84" cy="89.04" r="18.7" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle c' +
    'x="332.16" cy="89.04" r="34" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circ' +
    'le cx="332.16" cy="89.04" r="18.7" fill="#FFFFFF" stroke="#303030" stroke-width="5"/' +
    '><circle cx="256" cy="158" r="112" fill="#FFFFFF" stroke="#303030" stroke-width="8"/' +
    '><ellipse cx="211" cy="148" rx="34" ry="40" fill="#303030" stroke="#303030" stroke-w' +
    'idth="6"/><ellipse cx="301" cy="148" rx="34" ry="40" fill="#303030" stroke="#303030"' +
    ' stroke-width="6"/><circle cx="211" cy="148" r="26" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="7"/><circle cx="213.08" cy="151.64" r="13" fill="#303030" stroke="none' +
    '"/><circle cx="220.88" cy="139.68" r="4.42" fill="#FFFFFF" stroke="none"/><circle cx' +
    '="301" cy="148" r="26" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx=' +
    '"303.08" cy="151.64" r="13" fill="#303030" stroke="none"/><circle cx="310.88" cy="13' +
    '9.68" r="4.42" fill="#FFFFFF" stroke="none"/><polygon points="243,184 269,184 256,20' +
    '0" fill="#303030" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><path d' +
    '="M 236 200 Q 246 212 256 200 Q 266 212 276 200" fill="none" stroke="#303030" stroke' +
    '-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="168" cy="194"' +
    ' r="14" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="168" cy="194" ' +
    'r="5.6" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="344" cy="194" ' +
    'r="14" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="344" cy="194" r' +
    '="5.6" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><ellipse cx="212" cy="446" ' +
    'rx="27" ry="16" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="300" ' +
    'cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><path d="' +
    'M 372 300 C 388 330 384 366 366 388" fill="none" stroke="#303030" stroke-width="6" s' +
    'troke-linecap="round" stroke-linejoin="round"/><path d="M 398 286 C 414 320 410 356 ' +
    '394 378" fill="none" stroke="#303030" stroke-width="6" stroke-linecap="round" stroke' +
    '-linejoin="round"/>',
  ),
  mk('animals-red-panda', 'پاندای قرمز', 'Red Panda', 2,
    '<path d="M 128 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 350 420 C 444 430 470 380 452 300' +
    ' C 460 372 430 420 348 404 Z" fill="#FFFFFF" stroke="#303030" stroke-width="8" strok' +
    'e-linejoin="round"/><ellipse cx="256" cy="372" rx="116" ry="90" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="8"/><ellipse cx="256" cy="390" rx="60" ry="52" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="6"/><circle cx="179.84" cy="89.04" r="34" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="179.84" cy="89.04" r="18.7" f' +
    'ill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="332.16" cy="89.04" r="3' +
    '4" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="332.16" cy="89.04" ' +
    'r="18.7" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="256" cy="158"' +
    ' r="112" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><ellipse cx="211" cy="148' +
    '" rx="34" ry="40" fill="#303030" stroke="#303030" stroke-width="6"/><ellipse cx="301' +
    '" cy="148" rx="34" ry="40" fill="#303030" stroke="#303030" stroke-width="6"/><circle' +
    ' cx="211" cy="148" r="24" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle ' +
    'cx="212.92" cy="151.36" r="12" fill="#303030" stroke="none"/><circle cx="220.12" cy=' +
    '"140.32" r="4.08" fill="#FFFFFF" stroke="none"/><circle cx="301" cy="148" r="24" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="302.92" cy="151.36" r="12' +
    '" fill="#303030" stroke="none"/><circle cx="310.12" cy="140.32" r="4.08" fill="#FFFF' +
    'FF" stroke="none"/><polygon points="243,184 269,184 256,200" fill="#303030" stroke="' +
    '#303030" stroke-width="5" stroke-linejoin="round"/><path d="M 236 200 Q 246 212 256 ' +
    '200 Q 266 212 276 200" fill="none" stroke="#303030" stroke-width="6" stroke-linecap=' +
    '"round" stroke-linejoin="round"/><circle cx="168" cy="194" r="14" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="4"/><circle cx="168" cy="194" r="5.6" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="4"/><circle cx="344" cy="194" r="14" fill="#FFFFFF" stro' +
    'ke="#303030" stroke-width="4"/><circle cx="344" cy="194" r="5.6" fill="#FFFFFF" stro' +
    'ke="#303030" stroke-width="4"/><ellipse cx="212" cy="446" rx="27" ry="16" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="7"/><ellipse cx="300" cy="446" rx="27" ry="16" f' +
    'ill="#FFFFFF" stroke="#303030" stroke-width="7"/><path d="M 380 420 C 428 416 448 38' +
    '6 446 352" fill="none" stroke="#303030" stroke-width="6" stroke-linecap="round" stro' +
    'ke-linejoin="round"/><path d="M 420 404 C 452 396 462 368 458 338" fill="none" strok' +
    'e="#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('animals-fox', 'روباه', 'Fox', 2,
    '<path d="M 128 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 344 410 C 448 406 470 302 396 244' +
    ' C 416 300 446 306 438 360 C 426 404 384 412 344 410 Z" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="8" stroke-linejoin="round"/><ellipse cx="256" cy="372" rx="116" ry' +
    '="90" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><ellipse cx="256" cy="390" r' +
    'x="60" ry="52" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><polygon points="23' +
    '1.3,103.3 156.3,3.3 163.8,128.3" fill="#FFFFFF" stroke="#303030" stroke-width="7" st' +
    'roke-linejoin="round"/><polygon points="205.175,89.55 174.8,100.8 171.425,44.55" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><polygon poin' +
    'ts="280.7,103.3 355.7,3.3 348.2,128.3" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"7" stroke-linejoin="round"/><polygon points="306.825,89.55 337.2,100.8 340.575,44.5' +
    '5" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><circle' +
    ' cx="256" cy="158" r="112" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><circle' +
    ' cx="211" cy="148" r="26" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle ' +
    'cx="213.08" cy="151.64" r="13" fill="#303030" stroke="none"/><circle cx="220.88" cy=' +
    '"139.68" r="4.42" fill="#FFFFFF" stroke="none"/><circle cx="301" cy="148" r="26" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="303.08" cy="151.64" r="13' +
    '" fill="#303030" stroke="none"/><circle cx="310.88" cy="139.68" r="4.42" fill="#FFFF' +
    'FF" stroke="none"/><polygon points="243,184 269,184 256,200" fill="#303030" stroke="' +
    '#303030" stroke-width="5" stroke-linejoin="round"/><path d="M 236 200 Q 246 212 256 ' +
    '200 Q 266 212 276 200" fill="none" stroke="#303030" stroke-width="6" stroke-linecap=' +
    '"round" stroke-linejoin="round"/><line x1="164.16" y1="191.8" x2="120.16" y2="189" s' +
    'troke="#303030" stroke-width="4" stroke-linecap="round"/><line x1="164.16" y1="200.2' +
    '" x2="120.16" y2="203" stroke="#303030" stroke-width="4" stroke-linecap="round"/><li' +
    'ne x1="347.84" y1="191.8" x2="391.84" y2="189" stroke="#303030" stroke-width="4" str' +
    'oke-linecap="round"/><line x1="347.84" y1="200.2" x2="391.84" y2="203" stroke="#3030' +
    '30" stroke-width="4" stroke-linecap="round"/><circle cx="168" cy="194" r="14" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="168" cy="194" r="5.6" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="344" cy="194" r="14" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="344" cy="194" r="5.6" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="4"/><ellipse cx="212" cy="446" rx="27" ry="16' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="300" cy="446" rx="2' +
    '7" ry="16" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><path d="M 396 262 C 42' +
    '8 276 442 306 436 336" fill="none" stroke="#303030" stroke-width="6" stroke-linecap=' +
    '"round" stroke-linejoin="round"/>',
  ),
  mk('animals-wolf', 'گرگ', 'Wolf', 2,
    '<path d="M 128 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 344 410 C 448 406 470 302 396 244' +
    ' C 416 300 446 306 438 360 C 426 404 384 412 344 410 Z" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="8" stroke-linejoin="round"/><ellipse cx="256" cy="372" rx="116" ry' +
    '="90" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><ellipse cx="256" cy="390" r' +
    'x="60" ry="52" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><polygon points="22' +
    '2.8,100.8 162.8,20.8 168.8,120.8" fill="#FFFFFF" stroke="#303030" stroke-width="7" s' +
    'troke-linejoin="round"/><polygon points="201.9,89.8 177.6,98.8 174.9,53.8" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><polygon points="28' +
    '9.2,100.8 349.2,20.8 343.2,120.8" fill="#FFFFFF" stroke="#303030" stroke-width="7" s' +
    'troke-linejoin="round"/><polygon points="310.1,89.8 334.4,98.8 337.1,53.8" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><circle cx="256" cy' +
    '="158" r="112" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><circle cx="211" cy' +
    '="148" r="26" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="213.08" ' +
    'cy="151.64" r="13" fill="#303030" stroke="none"/><circle cx="220.88" cy="139.68" r="' +
    '4.42" fill="#FFFFFF" stroke="none"/><circle cx="301" cy="148" r="26" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="7"/><circle cx="303.08" cy="151.64" r="13" fill="#303' +
    '030" stroke="none"/><circle cx="310.88" cy="139.68" r="4.42" fill="#FFFFFF" stroke="' +
    'none"/><path d="M 189 118 L 219 126" fill="none" stroke="#303030" stroke-width="7" s' +
    'troke-linecap="round" stroke-linejoin="round"/><path d="M 323 118 L 293 126" fill="n' +
    'one" stroke="#303030" stroke-width="7" stroke-linecap="round" stroke-linejoin="round' +
    '"/><ellipse cx="256" cy="198" rx="54" ry="42" fill="#FFFFFF" stroke="#303030" stroke' +
    '-width="7"/><polygon points="243,184 269,184 256,199" fill="#303030" stroke="#303030' +
    '" stroke-width="5" stroke-linejoin="round"/><path d="M 239 202 Q 247.5 212 256 202 Q' +
    ' 264.5 212 273 202" fill="none" stroke="#303030" stroke-width="6" stroke-linecap="ro' +
    'und" stroke-linejoin="round"/><circle cx="238" cy="192" r="5" fill="#303030" stroke=' +
    '"none"/><circle cx="274" cy="192" r="5" fill="#303030" stroke="none"/><circle cx="16' +
    '8" cy="194" r="14" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="168' +
    '" cy="194" r="5.6" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="344' +
    '" cy="194" r="14" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="344"' +
    ' cy="194" r="5.6" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><ellipse cx="212' +
    '" cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellips' +
    'e cx="300" cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="#303030" stroke-width="7"' +
    '/><circle cx="412" cy="92" r="40" fill="#FFFFFF" stroke="#303030" stroke-width="7"/>' +
    '<path d="M 100.8 110 L 139.2 110 M 106.8 99.2 L 133.2 120.8 M 106.8 120.8 L 133.2 99' +
    '.2" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-line' +
    'join="round"/>',
  ),
  mk('animals-otter', 'سمور آبی', 'Otter', 2,
    '<path d="M 96 440 Q 144 418 192 440 Q 240 462 288 440 Q 336 418 384 440 Q 410 452 42' +
    '8 446" fill="none" stroke="#303030" stroke-width="7" stroke-linecap="round" stroke-l' +
    'inejoin="round"/><ellipse cx="256" cy="372" rx="116" ry="90" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="8"/><ellipse cx="256" cy="390" rx="60" ry="52" fill="#FFFFFF"' +
    ' stroke="#303030" stroke-width="6"/><circle cx="179.84" cy="89.04" r="22" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="7"/><circle cx="179.84" cy="89.04" r="12.1" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="332.16" cy="89.04" r="22" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="332.16" cy="89.04" r="' +
    '12.1" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="256" cy="158" r=' +
    '"112" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><circle cx="211" cy="148" r=' +
    '"26" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="213.08" cy="151.6' +
    '4" r="13" fill="#303030" stroke="none"/><circle cx="220.88" cy="139.68" r="4.42" fil' +
    'l="#FFFFFF" stroke="none"/><circle cx="301" cy="148" r="26" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="7"/><circle cx="303.08" cy="151.64" r="13" fill="#303030" stro' +
    'ke="none"/><circle cx="310.88" cy="139.68" r="4.42" fill="#FFFFFF" stroke="none"/><p' +
    'olygon points="243,184 269,184 256,200" fill="#303030" stroke="#303030" stroke-width' +
    '="5" stroke-linejoin="round"/><path d="M 236 200 Q 246 212 256 200 Q 266 212 276 200' +
    '" fill="none" stroke="#303030" stroke-width="6" stroke-linecap="round" stroke-linejo' +
    'in="round"/><line x1="164.16" y1="187.6" x2="120.16" y2="182" stroke="#303030" strok' +
    'e-width="4" stroke-linecap="round"/><line x1="164.16" y1="196" x2="120.16" y2="196" ' +
    'stroke="#303030" stroke-width="4" stroke-linecap="round"/><line x1="164.16" y1="204.' +
    '4" x2="120.16" y2="210" stroke="#303030" stroke-width="4" stroke-linecap="round"/><l' +
    'ine x1="347.84" y1="187.6" x2="391.84" y2="182" stroke="#303030" stroke-width="4" st' +
    'roke-linecap="round"/><line x1="347.84" y1="196" x2="391.84" y2="196" stroke="#30303' +
    '0" stroke-width="4" stroke-linecap="round"/><line x1="347.84" y1="204.4" x2="391.84"' +
    ' y2="210" stroke="#303030" stroke-width="4" stroke-linecap="round"/><circle cx="168"' +
    ' cy="194" r="14" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="168" ' +
    'cy="194" r="5.6" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="344" ' +
    'cy="194" r="14" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="344" c' +
    'y="194" r="5.6" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><ellipse cx="212" ' +
    'cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse ' +
    'cx="300" cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="#303030" stroke-width="7"/>' +
    '<ellipse cx="256" cy="396" rx="40" ry="14" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="6"/><ellipse cx="214" cy="380" rx="22" ry="16" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="6"/><ellipse cx="298" cy="380" rx="22" ry="16" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="6"/>',
  ),
  mk('animals-beaver', 'بیور', 'Beaver', 2,
    '<path d="M 128 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="372" rx="116" ry="90" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="8"/><ellipse cx="256" cy="390" rx="60"' +
    ' ry="52" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="179.84" cy="8' +
    '9.04" r="22" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="179.84" c' +
    'y="89.04" r="12.1" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="332' +
    '.16" cy="89.04" r="22" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx=' +
    '"332.16" cy="89.04" r="12.1" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circ' +
    'le cx="256" cy="158" r="112" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><circ' +
    'le cx="211" cy="148" r="24" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circl' +
    'e cx="212.92" cy="151.36" r="12" fill="#303030" stroke="none"/><circle cx="220.12" c' +
    'y="140.32" r="4.08" fill="#FFFFFF" stroke="none"/><circle cx="301" cy="148" r="24" f' +
    'ill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="302.92" cy="151.36" r="' +
    '12" fill="#303030" stroke="none"/><circle cx="310.12" cy="140.32" r="4.08" fill="#FF' +
    'FFFF" stroke="none"/><polygon points="243,184 269,184 256,200" fill="#303030" stroke' +
    '="#303030" stroke-width="5" stroke-linejoin="round"/><path d="M 236 200 Q 246 212 25' +
    '6 200 Q 266 212 276 200" fill="none" stroke="#303030" stroke-width="6" stroke-lineca' +
    'p="round" stroke-linejoin="round"/><circle cx="168" cy="194" r="14" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="4"/><circle cx="168" cy="194" r="5.6" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="4"/><circle cx="344" cy="194" r="14" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="4"/><circle cx="344" cy="194" r="5.6" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="4"/><ellipse cx="212" cy="446" rx="27" ry="16" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="300" cy="446" rx="27" ry="16"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="7"/><path d="M 356 400 C 420 396 452 ' +
    '380 456 360 C 440 344 400 344 366 356 Z" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="7" stroke-linejoin="round"/><rect x="247" y="208" width="9" height="16" rx="2" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="4"/><rect x="258" y="208" width="9" heig' +
    'ht="16" rx="2" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><path d="M 150 380 ' +
    'C 170 370 200 366 226 372" fill="none" stroke="#303030" stroke-width="6" stroke-line' +
    'cap="round" stroke-linejoin="round"/>',
  ),
]

const ANIMALS_WILD: ColoringTemplate[] = [
  mk('animals-lion', 'شیر', 'Lion', 2,
    '<path d="M 128 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 350 420 C 444 430 470 380 452 300' +
    ' C 460 372 430 420 348 404 Z" fill="#FFFFFF" stroke="#303030" stroke-width="8" strok' +
    'e-linejoin="round"/><polygon points="256,10 280.972,42.4595 316.464,22.027 327.113,6' +
    '1.5719 367.723,56.2771 362.428,96.887 401.973,107.536 381.541,143.028 414,168 381.54' +
    '1,192.972 401.973,228.464 362.428,239.113 367.723,279.723 327.113,274.428 316.464,31' +
    '3.973 280.972,293.541 256,326 231.028,293.541 195.536,313.973 184.887,274.428 144.27' +
    '7,279.723 149.572,239.113 110.027,228.464 130.459,192.972 98,168 130.459,143.028 110' +
    '.027,107.536 149.572,96.887 144.277,56.2771 184.887,61.5719 195.536,22.027 231.028,4' +
    '2.4595" fill="#FFFFFF" stroke="#303030" stroke-width="7" stroke-linejoin="round"/><e' +
    'llipse cx="256" cy="380" rx="92" ry="62" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="8"/><ellipse cx="256" cy="394" rx="48" ry="38" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6"/><circle cx="256" cy="158" r="112" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="8"/><circle cx="211" cy="148" r="26" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="7"/><circle cx="213.08" cy="151.64" r="13" fill="#303030" stroke="none"/>' +
    '<circle cx="220.88" cy="139.68" r="4.42" fill="#FFFFFF" stroke="none"/><circle cx="3' +
    '01" cy="148" r="26" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="30' +
    '3.08" cy="151.64" r="13" fill="#303030" stroke="none"/><circle cx="310.88" cy="139.6' +
    '8" r="4.42" fill="#FFFFFF" stroke="none"/><polygon points="243,184 269,184 256,200" ' +
    'fill="#303030" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><path d="M' +
    ' 236 200 Q 246 212 256 200 Q 266 212 276 200" fill="none" stroke="#303030" stroke-wi' +
    'dth="6" stroke-linecap="round" stroke-linejoin="round"/><line x1="164.16" y1="191.8"' +
    ' x2="120.16" y2="189" stroke="#303030" stroke-width="4" stroke-linecap="round"/><lin' +
    'e x1="164.16" y1="200.2" x2="120.16" y2="203" stroke="#303030" stroke-width="4" stro' +
    'ke-linecap="round"/><line x1="347.84" y1="191.8" x2="391.84" y2="189" stroke="#30303' +
    '0" stroke-width="4" stroke-linecap="round"/><line x1="347.84" y1="200.2" x2="391.84"' +
    ' y2="203" stroke="#303030" stroke-width="4" stroke-linecap="round"/><line x1="248" y' +
    '1="84" x2="248" y2="100" stroke="#303030" stroke-width="5" stroke-linecap="round"/><' +
    'line x1="264" y1="84" x2="264" y2="100" stroke="#303030" stroke-width="5" stroke-lin' +
    'ecap="round"/><circle cx="168" cy="194" r="14" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="4"/><circle cx="168" cy="194" r="5.6" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="4"/><circle cx="344" cy="194" r="14" fill="#FFFFFF" stroke="#303030" stroke' +
    '-width="4"/><circle cx="344" cy="194" r="5.6" fill="#FFFFFF" stroke="#303030" stroke' +
    '-width="4"/><ellipse cx="212" cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="#30303' +
    '0" stroke-width="7"/><ellipse cx="300" cy="446" rx="27" ry="16" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="7"/><polygon points="430,244 462,224 458,256 430,266" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/>',
  ),
  mk('animals-tiger', 'ببر', 'Tiger', 2,
    '<path d="M 128 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 350 420 C 444 430 470 380 452 300' +
    ' C 460 372 430 420 348 404 Z" fill="#FFFFFF" stroke="#303030" stroke-width="8" strok' +
    'e-linejoin="round"/><ellipse cx="256" cy="372" rx="116" ry="90" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="8"/><ellipse cx="256" cy="390" rx="60" ry="52" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="6"/><path d="M 176 300 C 166 340 170 380 180 428"' +
    ' fill="none" stroke="#303030" stroke-width="8" stroke-linecap="round" stroke-linejoi' +
    'n="round"/><path d="M 232 300 C 222 340 226 380 236 428" fill="none" stroke="#303030' +
    '" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M 288 30' +
    '0 C 278 340 282 380 292 428" fill="none" stroke="#303030" stroke-width="8" stroke-li' +
    'necap="round" stroke-linejoin="round"/><path d="M 344 300 C 334 340 338 380 348 428"' +
    ' fill="none" stroke="#303030" stroke-width="8" stroke-linecap="round" stroke-linejoi' +
    'n="round"/><path d="M 200 292 C 210 316 206 336 214 352" fill="none" stroke="#303030' +
    '" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="' +
    '222.8,100.8 162.8,20.8 168.8,120.8" fill="#FFFFFF" stroke="#303030" stroke-width="7"' +
    ' stroke-linejoin="round"/><polygon points="201.9,89.8 177.6,98.8 174.9,53.8" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><polygon points="' +
    '289.2,100.8 349.2,20.8 343.2,120.8" fill="#FFFFFF" stroke="#303030" stroke-width="7"' +
    ' stroke-linejoin="round"/><polygon points="310.1,89.8 334.4,98.8 337.1,53.8" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><circle cx="256" ' +
    'cy="158" r="112" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><circle cx="211" ' +
    'cy="148" r="26" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="213.08' +
    '" cy="151.64" r="13" fill="#303030" stroke="none"/><circle cx="220.88" cy="139.68" r' +
    '="4.42" fill="#FFFFFF" stroke="none"/><circle cx="301" cy="148" r="26" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="7"/><circle cx="303.08" cy="151.64" r="13" fill="#3' +
    '03030" stroke="none"/><circle cx="310.88" cy="139.68" r="4.42" fill="#FFFFFF" stroke' +
    '="none"/><polygon points="243,184 269,184 256,200" fill="#303030" stroke="#303030" s' +
    'troke-width="5" stroke-linejoin="round"/><path d="M 236 200 Q 246 212 256 200 Q 266 ' +
    '212 276 200" fill="none" stroke="#303030" stroke-width="6" stroke-linecap="round" st' +
    'roke-linejoin="round"/><line x1="164.16" y1="187.6" x2="120.16" y2="182" stroke="#30' +
    '3030" stroke-width="4" stroke-linecap="round"/><line x1="164.16" y1="196" x2="120.16' +
    '" y2="196" stroke="#303030" stroke-width="4" stroke-linecap="round"/><line x1="164.1' +
    '6" y1="204.4" x2="120.16" y2="210" stroke="#303030" stroke-width="4" stroke-linecap=' +
    '"round"/><line x1="347.84" y1="187.6" x2="391.84" y2="182" stroke="#303030" stroke-w' +
    'idth="4" stroke-linecap="round"/><line x1="347.84" y1="196" x2="391.84" y2="196" str' +
    'oke="#303030" stroke-width="4" stroke-linecap="round"/><line x1="347.84" y1="204.4" ' +
    'x2="391.84" y2="210" stroke="#303030" stroke-width="4" stroke-linecap="round"/><line' +
    ' x1="248" y1="84" x2="248" y2="100" stroke="#303030" stroke-width="5" stroke-linecap' +
    '="round"/><line x1="264" y1="84" x2="264" y2="100" stroke="#303030" stroke-width="5"' +
    ' stroke-linecap="round"/><circle cx="168" cy="194" r="14" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="4"/><circle cx="168" cy="194" r="5.6" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="4"/><circle cx="344" cy="194" r="14" fill="#FFFFFF" stroke="#303' +
    '030" stroke-width="4"/><circle cx="344" cy="194" r="5.6" fill="#FFFFFF" stroke="#303' +
    '030" stroke-width="4"/><ellipse cx="212" cy="446" rx="27" ry="16" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="7"/><ellipse cx="300" cy="446" rx="27" ry="16" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="7"/><path d="M 386 320 C 408 312 428 314 444 32' +
    '4" fill="none" stroke="#303030" stroke-width="6" stroke-linecap="round" stroke-linej' +
    'oin="round"/><path d="M 396 352 C 416 346 432 348 444 354" fill="none" stroke="#3030' +
    '30" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M 186 ' +
    '118 L 172 130 M 326 118 L 340 130" fill="none" stroke="#303030" stroke-width="5" str' +
    'oke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('animals-leopard', 'پلنگ', 'Leopard', 2,
    '<path d="M 128 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 350 420 C 444 430 470 380 452 300' +
    ' C 460 372 430 420 348 404 Z" fill="#FFFFFF" stroke="#303030" stroke-width="8" strok' +
    'e-linejoin="round"/><ellipse cx="256" cy="372" rx="116" ry="90" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="8"/><ellipse cx="256" cy="390" rx="60" ry="52" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="6"/><circle cx="206" cy="330" r="17" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="6"/><circle cx="292" cy="344" r="17" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="6"/><circle cx="244" cy="396" r="17" fill="#FFFFFF"' +
    ' stroke="#303030" stroke-width="6"/><circle cx="322" cy="396" r="17" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="6"/><polygon points="222.8,100.8 162.8,20.8 168.8,120' +
    '.8" fill="#FFFFFF" stroke="#303030" stroke-width="7" stroke-linejoin="round"/><polyg' +
    'on points="201.9,89.8 177.6,98.8 174.9,53.8" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="5" stroke-linejoin="round"/><polygon points="289.2,100.8 349.2,20.8 343.2,120' +
    '.8" fill="#FFFFFF" stroke="#303030" stroke-width="7" stroke-linejoin="round"/><polyg' +
    'on points="310.1,89.8 334.4,98.8 337.1,53.8" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="5" stroke-linejoin="round"/><circle cx="256" cy="158" r="112" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="8"/><circle cx="211" cy="148" r="24" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="7"/><circle cx="212.92" cy="151.36" r="12" fill="#3030' +
    '30" stroke="none"/><circle cx="220.12" cy="140.32" r="4.08" fill="#FFFFFF" stroke="n' +
    'one"/><circle cx="301" cy="148" r="24" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"7"/><circle cx="302.92" cy="151.36" r="12" fill="#303030" stroke="none"/><circle cx' +
    '="310.12" cy="140.32" r="4.08" fill="#FFFFFF" stroke="none"/><polygon points="243,18' +
    '4 269,184 256,200" fill="#303030" stroke="#303030" stroke-width="5" stroke-linejoin=' +
    '"round"/><path d="M 236 200 Q 246 212 256 200 Q 266 212 276 200" fill="none" stroke=' +
    '"#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><line x1=' +
    '"164.16" y1="187.6" x2="120.16" y2="182" stroke="#303030" stroke-width="4" stroke-li' +
    'necap="round"/><line x1="164.16" y1="196" x2="120.16" y2="196" stroke="#303030" stro' +
    'ke-width="4" stroke-linecap="round"/><line x1="164.16" y1="204.4" x2="120.16" y2="21' +
    '0" stroke="#303030" stroke-width="4" stroke-linecap="round"/><line x1="347.84" y1="1' +
    '87.6" x2="391.84" y2="182" stroke="#303030" stroke-width="4" stroke-linecap="round"/' +
    '><line x1="347.84" y1="196" x2="391.84" y2="196" stroke="#303030" stroke-width="4" s' +
    'troke-linecap="round"/><line x1="347.84" y1="204.4" x2="391.84" y2="210" stroke="#30' +
    '3030" stroke-width="4" stroke-linecap="round"/><circle cx="168" cy="194" r="14" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="168" cy="194" r="5.6" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="344" cy="194" r="14" fill=' +
    '"#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="344" cy="194" r="5.6" fill=' +
    '"#FFFFFF" stroke="#303030" stroke-width="4"/><ellipse cx="212" cy="446" rx="27" ry="' +
    '16" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="300" cy="446" rx=' +
    '"27" ry="16" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="196" cy="' +
    '96" r="10" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="316" cy="96' +
    '" r="10" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="402" cy="340"' +
    ' r="10" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="426" cy="300" ' +
    'r="9" fill="#FFFFFF" stroke="#303030" stroke-width="5"/>',
  ),
  mk('animals-monkey', 'میمون', 'Monkey', 2,
    '<path d="M 128 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 352 408 C 440 398 458 306 404 262' +
    ' C 434 322 420 384 348 390 Z" fill="#FFFFFF" stroke="#303030" stroke-width="8" strok' +
    'e-linejoin="round"/><ellipse cx="256" cy="372" rx="116" ry="90" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="8"/><ellipse cx="256" cy="390" rx="60" ry="52" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="6"/><circle cx="179.84" cy="89.04" r="34" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="179.84" cy="89.04" r="18.7" f' +
    'ill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="332.16" cy="89.04" r="3' +
    '4" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="332.16" cy="89.04" ' +
    'r="18.7" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="256" cy="158"' +
    ' r="112" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><ellipse cx="256" cy="184' +
    '" rx="62" ry="52" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="211"' +
    ' cy="148" r="26" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="213.0' +
    '8" cy="151.64" r="13" fill="#303030" stroke="none"/><circle cx="220.88" cy="139.68" ' +
    'r="4.42" fill="#FFFFFF" stroke="none"/><circle cx="301" cy="148" r="26" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="7"/><circle cx="303.08" cy="151.64" r="13" fill="#' +
    '303030" stroke="none"/><circle cx="310.88" cy="139.68" r="4.42" fill="#FFFFFF" strok' +
    'e="none"/><polygon points="243,184 269,184 256,200" fill="#303030" stroke="#303030" ' +
    'stroke-width="5" stroke-linejoin="round"/><path d="M 236 200 Q 246 212 256 200 Q 266' +
    ' 212 276 200" fill="none" stroke="#303030" stroke-width="6" stroke-linecap="round" s' +
    'troke-linejoin="round"/><circle cx="168" cy="194" r="14" fill="#FFFFFF" stroke="#303' +
    '030" stroke-width="4"/><circle cx="168" cy="194" r="5.6" fill="#FFFFFF" stroke="#303' +
    '030" stroke-width="4"/><circle cx="344" cy="194" r="14" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="4"/><circle cx="344" cy="194" r="5.6" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="4"/><ellipse cx="212" cy="446" rx="27" ry="16" fill="#FFFFFF" stro' +
    'ke="#303030" stroke-width="7"/><ellipse cx="300" cy="446" rx="27" ry="16" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="7"/><path d="M 110 434 C 116 386 164 372 190 392' +
    ' C 186 398 180 400 174 398 C 150 388 126 402 124 432 Z" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="6" stroke-linejoin="round"/>',
  ),
  mk('animals-gorilla', 'گوریلا', 'Gorilla', 3,
    '<path d="M 128 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="380" rx="128" ry="86" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="8"/><ellipse cx="256" cy="396" rx="70"' +
    ' ry="52" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="188" cy="86" ' +
    'r="22" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="188" cy="86" r=' +
    '"12.1" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="324" cy="86" r=' +
    '"22" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="324" cy="86" r="1' +
    '2.1" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="256" cy="148" r="' +
    '100" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><circle cx="211" cy="138" r="' +
    '24" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="212.92" cy="141.36' +
    '" r="12" fill="#303030" stroke="none"/><circle cx="220.12" cy="130.32" r="4.08" fill' +
    '="#FFFFFF" stroke="none"/><circle cx="301" cy="138" r="24" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="7"/><circle cx="302.92" cy="141.36" r="12" fill="#303030" strok' +
    'e="none"/><circle cx="310.12" cy="130.32" r="4.08" fill="#FFFFFF" stroke="none"/><po' +
    'lygon points="243,174 269,174 256,190" fill="#303030" stroke="#303030" stroke-width=' +
    '"5" stroke-linejoin="round"/><path d="M 236 190 Q 246 202 256 190 Q 266 202 276 190"' +
    ' fill="none" stroke="#303030" stroke-width="6" stroke-linecap="round" stroke-linejoi' +
    'n="round"/><circle cx="168" cy="184" r="14" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="4"/><circle cx="168" cy="184" r="5.6" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="4"/><circle cx="344" cy="184" r="14" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="4"/><circle cx="344" cy="184" r="5.6" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="4"/><ellipse cx="212" cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="7"/><ellipse cx="300" cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="7"/><ellipse cx="146" cy="384" rx="36" ry="66" fill="#FFFFFF"' +
    ' stroke="#303030" stroke-width="8"/><ellipse cx="366" cy="384" rx="36" ry="66" fill=' +
    '"#FFFFFF" stroke="#303030" stroke-width="8"/><path d="M 206 322 C 236 338 276 338 30' +
    '6 322" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-l' +
    'inejoin="round"/>',
  ),
  mk('animals-elephant', 'فیل', 'Elephant', 2,
    '<path d="M 128 464 L 384 464" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="398" rx="122" ry="74" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="8"/><ellipse cx="158" cy="150" rx="64"' +
    ' ry="82" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><ellipse cx="354" cy="150' +
    '" rx="64" ry="82" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><ellipse cx="158' +
    '" cy="150" rx="38" ry="50" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ellips' +
    'e cx="354" cy="150" rx="38" ry="50" fill="#FFFFFF" stroke="#303030" stroke-width="5"' +
    '/><circle cx="256" cy="158" r="88" fill="#FFFFFF" stroke="#303030" stroke-width="8"/' +
    '><circle cx="220" cy="138" r="22" fill="#FFFFFF" stroke="#303030" stroke-width="7"/>' +
    '<circle cx="221.76" cy="141.08" r="11" fill="#303030" stroke="none"/><circle cx="228' +
    '.36" cy="130.96" r="3.74" fill="#FFFFFF" stroke="none"/><circle cx="292" cy="138" r=' +
    '"22" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="293.76" cy="141.0' +
    '8" r="11" fill="#303030" stroke="none"/><circle cx="300.36" cy="130.96" r="3.74" fil' +
    'l="#FFFFFF" stroke="none"/><path d="M 256 172 C 250 232 252 282 244 322 C 240 350 25' +
    '8 362 274 350 C 262 352 254 344 258 328 C 266 290 264 234 268 174 Z" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="8" stroke-linejoin="round"/><path d="M 246 212 C 238 ' +
    '210 232 212 226 216 M 268 214 C 274 212 282 214 288 220" fill="none" stroke="#303030' +
    '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 214 20' +
    '8 C 206 218 206 232 214 242" fill="none" stroke="#303030" stroke-width="6" stroke-li' +
    'necap="round" stroke-linejoin="round"/><path d="M 298 208 C 306 218 306 232 298 242"' +
    ' fill="none" stroke="#303030" stroke-width="6" stroke-linecap="round" stroke-linejoi' +
    'n="round"/><path d="M 245 178 Q 256 186 267 178" fill="none" stroke="#303030" stroke' +
    '-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="182" cy="180"' +
    ' r="12" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="182" cy="180" ' +
    'r="4.8" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="330" cy="180" ' +
    'r="12" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="330" cy="180" r' +
    '="4.8" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><ellipse cx="196" cy="452" ' +
    'rx="30" ry="18" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="316" ' +
    'cy="452" rx="30" ry="18" fill="#FFFFFF" stroke="#303030" stroke-width="7"/>',
  ),
  mk('animals-giraffe', 'زرافه', 'Giraffe', 3,
    '<path d="M 128 496 L 384 496" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><ellipse cx="330" cy="372" rx="94" ry="72" f' +
    'ill="#FFFFFF" stroke="#303030" stroke-width="8"/><path d="M 268 330 C 240 300 234 24' +
    '0 242 170 C 246 130 264 108 288 106 C 312 106 324 126 320 156 C 316 214 314 280 322 ' +
    '330 Z" fill="#FFFFFF" stroke="#303030" stroke-width="8" stroke-linejoin="round"/><el' +
    'lipse cx="286" cy="116" rx="46" ry="34" fill="#FFFFFF" stroke="#303030" stroke-width' +
    '="8"/><line x1="266" y1="88" x2="258" y2="56" stroke="#303030" stroke-width="6" stro' +
    'ke-linecap="round"/><circle cx="256" cy="46" r="12" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="6"/><line x1="300" y1="88" x2="308" y2="56" stroke="#303030" stroke-wi' +
    'dth="6" stroke-linecap="round"/><circle cx="310" cy="46" r="12" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="6"/><circle cx="250" cy="92" r="18" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="6"/><circle cx="322" cy="92" r="18" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="6"/><circle cx="268" cy="106" r="15" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="7"/><circle cx="269.2" cy="108.1" r="7.5" fill="#303030" stroke' +
    '="none"/><circle cx="273.7" cy="101.2" r="3" fill="#FFFFFF" stroke="none"/><path d="' +
    'M 280 132 Q 294 140 308 134" fill="none" stroke="#303030" stroke-width="6" stroke-li' +
    'necap="round" stroke-linejoin="round"/><polygon points="296,338 322,334 330,360 304,' +
    '366" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><poly' +
    'gon points="352,330 380,344 368,368 344,356" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="5" stroke-linejoin="round"/><polygon points="266,226 290,222 296,250 272,254"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><polygon ' +
    'points="264,292 286,296 284,320 262,316" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="5" stroke-linejoin="round"/><rect x="298" y="440" width="26" height="52" rx="10" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="7"/><rect x="356" y="444" width="26" h' +
    'eight="50" rx="10" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="31' +
    '1" cy="494" rx="19" ry="11" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ellip' +
    'se cx="369" cy="496" rx="19" ry="11" fill="#FFFFFF" stroke="#303030" stroke-width="6' +
    '"/><path d="M 424 350 C 468 340 478 302 462 282 C 470 320 452 344 420 336 Z" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="7" stroke-linejoin="round"/>',
  ),
  mk('animals-hippo', 'اسب آبی', 'Hippo', 2,
    '<path d="M 96 440 Q 144 418 192 440 Q 240 462 288 440 Q 336 418 384 440 Q 410 452 42' +
    '8 446" fill="none" stroke="#303030" stroke-width="7" stroke-linecap="round" stroke-l' +
    'inejoin="round"/><ellipse cx="256" cy="380" rx="128" ry="86" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="8"/><ellipse cx="256" cy="396" rx="70" ry="52" fill="#FFFFFF"' +
    ' stroke="#303030" stroke-width="6"/><circle cx="179.84" cy="89.04" r="22" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="7"/><circle cx="179.84" cy="89.04" r="12.1" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="332.16" cy="89.04" r="22" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="332.16" cy="89.04" r="' +
    '12.1" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="256" cy="158" r=' +
    '"112" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><circle cx="211" cy="148" r=' +
    '"26" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="213.08" cy="151.6' +
    '4" r="13" fill="#303030" stroke="none"/><circle cx="220.88" cy="139.68" r="4.42" fil' +
    'l="#FFFFFF" stroke="none"/><circle cx="301" cy="148" r="26" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="7"/><circle cx="303.08" cy="151.64" r="13" fill="#303030" stro' +
    'ke="none"/><circle cx="310.88" cy="139.68" r="4.42" fill="#FFFFFF" stroke="none"/><e' +
    'llipse cx="256" cy="202" rx="66" ry="40" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="7"/><ellipse cx="256" cy="196" rx="44" ry="24" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6"/><circle cx="238" cy="196" r="6" fill="#303030" stroke="none"/><circl' +
    'e cx="274" cy="196" r="6" fill="#303030" stroke="none"/><path d="M 243 216 Q 256 226' +
    ' 269 216" fill="none" stroke="#303030" stroke-width="6" stroke-linecap="round" strok' +
    'e-linejoin="round"/><circle cx="168" cy="194" r="14" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="4"/><circle cx="168" cy="194" r="5.6" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="4"/><circle cx="344" cy="194" r="14" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="4"/><circle cx="344" cy="194" r="5.6" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="4"/><ellipse cx="212" cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="7"/><ellipse cx="300" cy="446" rx="27" ry="16" fill="#FFFFFF"' +
    ' stroke="#303030" stroke-width="7"/>',
  ),
  mk('animals-rhino', 'کرگدن', 'Rhino', 2,
    '<path d="M 128 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="372" rx="116" ry="90" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="8"/><ellipse cx="256" cy="390" rx="60"' +
    ' ry="52" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="179.84" cy="8' +
    '9.04" r="22" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="179.84" c' +
    'y="89.04" r="12.1" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="332' +
    '.16" cy="89.04" r="22" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx=' +
    '"332.16" cy="89.04" r="12.1" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circ' +
    'le cx="256" cy="158" r="112" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><circ' +
    'le cx="211" cy="148" r="26" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circl' +
    'e cx="213.08" cy="151.64" r="13" fill="#303030" stroke="none"/><circle cx="220.88" c' +
    'y="139.68" r="4.42" fill="#FFFFFF" stroke="none"/><circle cx="301" cy="148" r="26" f' +
    'ill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="303.08" cy="151.64" r="' +
    '13" fill="#303030" stroke="none"/><circle cx="310.88" cy="139.68" r="4.42" fill="#FF' +
    'FFFF" stroke="none"/><ellipse cx="256" cy="198" rx="54" ry="42" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="7"/><polygon points="243,184 269,184 256,199" fill="#30303' +
    '0" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><path d="M 239 202 Q 2' +
    '47.5 212 256 202 Q 264.5 212 273 202" fill="none" stroke="#303030" stroke-width="6" ' +
    'stroke-linecap="round" stroke-linejoin="round"/><circle cx="238" cy="192" r="5" fill' +
    '="#303030" stroke="none"/><circle cx="274" cy="192" r="5" fill="#303030" stroke="non' +
    'e"/><circle cx="168" cy="194" r="14" fill="#FFFFFF" stroke="#303030" stroke-width="4' +
    '"/><circle cx="168" cy="194" r="5.6" fill="#FFFFFF" stroke="#303030" stroke-width="4' +
    '"/><circle cx="344" cy="194" r="14" fill="#FFFFFF" stroke="#303030" stroke-width="4"' +
    '/><circle cx="344" cy="194" r="5.6" fill="#FFFFFF" stroke="#303030" stroke-width="4"' +
    '/><ellipse cx="212" cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="7"/><ellipse cx="300" cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="7"/><polygon points="252,126 238,64 276,92" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="7" stroke-linejoin="round"/><path d="M 164 310 C 184 300 206 3' +
    '02 222 312" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" str' +
    'oke-linejoin="round"/><path d="M 300 320 C 318 312 336 314 350 322" fill="none" stro' +
    'ke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('animals-zebra', 'گورخر', 'Zebra', 2,
    '<path d="M 128 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 350 420 C 444 430 470 380 452 300' +
    ' C 460 372 430 420 348 404 Z" fill="#FFFFFF" stroke="#303030" stroke-width="8" strok' +
    'e-linejoin="round"/><ellipse cx="256" cy="372" rx="116" ry="90" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="8"/><ellipse cx="256" cy="390" rx="60" ry="52" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="6"/><path d="M 176 300 C 166 340 170 380 180 428"' +
    ' fill="none" stroke="#303030" stroke-width="8" stroke-linecap="round" stroke-linejoi' +
    'n="round"/><path d="M 218 300 C 208 340 212 380 222 428" fill="none" stroke="#303030' +
    '" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M 260 30' +
    '0 C 250 340 254 380 264 428" fill="none" stroke="#303030" stroke-width="8" stroke-li' +
    'necap="round" stroke-linejoin="round"/><path d="M 302 300 C 292 340 296 380 306 428"' +
    ' fill="none" stroke="#303030" stroke-width="8" stroke-linecap="round" stroke-linejoi' +
    'n="round"/><path d="M 344 300 C 334 340 338 380 348 428" fill="none" stroke="#303030' +
    '" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M 200 29' +
    '2 C 210 316 206 336 214 352" fill="none" stroke="#303030" stroke-width="8" stroke-li' +
    'necap="round" stroke-linejoin="round"/><polygon points="222.8,100.8 162.8,20.8 168.8' +
    ',120.8" fill="#FFFFFF" stroke="#303030" stroke-width="7" stroke-linejoin="round"/><p' +
    'olygon points="201.9,89.8 177.6,98.8 174.9,53.8" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5" stroke-linejoin="round"/><polygon points="289.2,100.8 349.2,20.8 343.2' +
    ',120.8" fill="#FFFFFF" stroke="#303030" stroke-width="7" stroke-linejoin="round"/><p' +
    'olygon points="310.1,89.8 334.4,98.8 337.1,53.8" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5" stroke-linejoin="round"/><circle cx="256" cy="158" r="112" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="8"/><circle cx="211" cy="148" r="26" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="7"/><circle cx="213.08" cy="151.64" r="13" fill="#' +
    '303030" stroke="none"/><circle cx="220.88" cy="139.68" r="4.42" fill="#FFFFFF" strok' +
    'e="none"/><circle cx="301" cy="148" r="26" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="7"/><circle cx="303.08" cy="151.64" r="13" fill="#303030" stroke="none"/><circl' +
    'e cx="310.88" cy="139.68" r="4.42" fill="#FFFFFF" stroke="none"/><ellipse cx="256" c' +
    'y="198" rx="54" ry="42" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><polygon p' +
    'oints="243,184 269,184 256,199" fill="#303030" stroke="#303030" stroke-width="5" str' +
    'oke-linejoin="round"/><path d="M 239 202 Q 247.5 212 256 202 Q 264.5 212 273 202" fi' +
    'll="none" stroke="#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="' +
    'round"/><circle cx="238" cy="192" r="5" fill="#303030" stroke="none"/><circle cx="27' +
    '4" cy="192" r="5" fill="#303030" stroke="none"/><circle cx="168" cy="194" r="14" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="168" cy="194" r="5.6" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="344" cy="194" r="14" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="344" cy="194" r="5.6" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="4"/><ellipse cx="212" cy="446" rx="27" ry=' +
    '"16" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="300" cy="446" rx' +
    '="27" ry="16" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><path d="M 232 46 L ' +
    '240 96 L 226 110 L 242 122" fill="none" stroke="#303030" stroke-width="6" stroke-lin' +
    'ecap="round" stroke-linejoin="round"/><path d="M 392 320 C 410 314 428 316 440 324" ' +
    'fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin' +
    '="round"/>',
  ),
  mk('animals-camel', 'شتر', 'Camel', 3,
    '<path d="M 128 494 L 384 494" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><rect x="178" y="400" width="24" height="88"' +
    ' rx="10" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><rect x="236" y="404" wid' +
    'th="24" height="84" rx="10" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><rect ' +
    'x="330" y="404" width="24" height="84" rx="10" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="7"/><rect x="386" y="400" width="24" height="88" rx="10" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="7"/><ellipse cx="190" cy="492" rx="19" ry="11" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="6"/><ellipse cx="248" cy="492" rx="19" ry="11" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ellipse cx="342" cy="492" rx="19"' +
    ' ry="11" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ellipse cx="398" cy="492' +
    '" rx="19" ry="11" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><path d="M 148 4' +
    '10 C 142 342 180 322 216 322 C 236 322 246 334 254 322 C 264 306 288 296 312 300 C 3' +
    '58 306 392 330 388 372 C 386 400 366 414 340 416 L 196 416 C 172 416 152 416 148 410' +
    ' Z" fill="#FFFFFF" stroke="#303030" stroke-width="8" stroke-linejoin="round"/><path ' +
    'd="M 148 410 C 130 372 124 332 130 292 C 134 262 148 248 168 248 C 188 248 198 264 1' +
    '94 290 C 190 332 188 368 196 404 Z" fill="#FFFFFF" stroke="#303030" stroke-width="8"' +
    ' stroke-linejoin="round"/><ellipse cx="166" cy="234" rx="44" ry="32" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="8"/><circle cx="134" cy="210" r="16" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="6"/><circle cx="198" cy="210" r="16" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="6"/><circle cx="150" cy="226" r="13" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="7"/><circle cx="151.04" cy="227.82" r="6.5" fill="#30303' +
    '0" stroke="none"/><circle cx="154.94" cy="221.84" r="3" fill="#FFFFFF" stroke="none"' +
    '/><path d="M 139 248 Q 150 256 161 248" fill="none" stroke="#303030" stroke-width="6' +
    '" stroke-linecap="round" stroke-linejoin="round"/><polygon points="240,330 330,330 3' +
    '18,392 252,392" fill="#FFFFFF" stroke="#303030" stroke-width="7" stroke-linejoin="ro' +
    'und"/><path d="M 258 348 L 312 348 M 256 374 L 314 374" fill="none" stroke="#303030"' +
    ' stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M 392 400' +
    ' C 430 394 440 370 432 350" fill="#FFFFFF" stroke="#303030" stroke-width="7" stroke-' +
    'linejoin="round"/>',
  ),
  mk('animals-llama', 'لاما', 'Llama', 2,
    '<path d="M 128 464 L 384 464" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="396" rx="108" ry="70" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="8"/><rect x="226" y="220" width="60" h' +
    'eight="118" rx="24" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><circle cx="25' +
    '6" cy="196" r="54" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><ellipse cx="22' +
    '4" cy="150" rx="15" ry="32" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellip' +
    'se cx="288" cy="150" rx="15" ry="32" fill="#FFFFFF" stroke="#303030" stroke-width="7' +
    '"/><circle cx="234" cy="190" r="16" fill="#FFFFFF" stroke="#303030" stroke-width="7"' +
    '/><circle cx="235.28" cy="192.24" r="8" fill="#303030" stroke="none"/><circle cx="24' +
    '0.08" cy="184.88" r="3" fill="#FFFFFF" stroke="none"/><circle cx="278" cy="190" r="1' +
    '6" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="279.28" cy="192.24"' +
    ' r="8" fill="#303030" stroke="none"/><circle cx="284.08" cy="184.88" r="3" fill="#FF' +
    'FFFF" stroke="none"/><ellipse cx="256" cy="222" rx="22" ry="14" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="6"/><circle cx="246" cy="220" r="4" fill="#303030" stroke=' +
    '"none"/><circle cx="266" cy="220" r="4" fill="#303030" stroke="none"/><path d="M 208' +
    ' 254 L 226 276 L 244 256 L 262 278 L 280 256 L 298 274 L 310 254" fill="none" stroke' +
    '="#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><polygon' +
    ' points="180,352 332,352 324,430 188,430" fill="#FFFFFF" stroke="#303030" stroke-wid' +
    'th="7" stroke-linejoin="round"/><path d="M 200 376 L 312 376 M 200 404 L 312 404" fi' +
    'll="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="' +
    'round"/><circle cx="256" cy="390" r="6" fill="#303030" stroke="none"/><path d="M 358' +
    ' 400 C 392 396 400 372 392 356" fill="#FFFFFF" stroke="#303030" stroke-width="7" str' +
    'oke-linejoin="round"/><ellipse cx="206" cy="452" rx="26" ry="16" fill="#FFFFFF" stro' +
    'ke="#303030" stroke-width="7"/><ellipse cx="306" cy="452" rx="26" ry="16" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="7"/>',
  ),
  mk('animals-deer', 'گوزن', 'Deer', 2,
    '<path d="M 128 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 352 396 C 400 392 412 362 396 344' +
    ' C 414 350 424 382 402 404 C 384 414 362 410 352 396 Z" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="7" stroke-linejoin="round"/><ellipse cx="256" cy="372" rx="116" ry' +
    '="90" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><ellipse cx="256" cy="390" r' +
    'x="60" ry="52" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="206" cy' +
    '="330" r="17" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="292" cy=' +
    '"344" r="17" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><polygon points="222.' +
    '8,100.8 162.8,20.8 168.8,120.8" fill="#FFFFFF" stroke="#303030" stroke-width="7" str' +
    'oke-linejoin="round"/><polygon points="201.9,89.8 177.6,98.8 174.9,53.8" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><polygon points="289.' +
    '2,100.8 349.2,20.8 343.2,120.8" fill="#FFFFFF" stroke="#303030" stroke-width="7" str' +
    'oke-linejoin="round"/><polygon points="310.1,89.8 334.4,98.8 337.1,53.8" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><circle cx="256" cy="' +
    '158" r="112" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><path d="M 190 70 C 1' +
    '78 40 182 20 198 8 M 198 34 C 212 30 222 20 226 6" fill="none" stroke="#303030" stro' +
    'ke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M 322 70 C 334' +
    ' 40 330 20 314 8 M 314 34 C 300 30 290 20 286 6" fill="none" stroke="#303030" stroke' +
    '-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="211" cy="148"' +
    ' r="24" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="212.92" cy="15' +
    '1.36" r="12" fill="#303030" stroke="none"/><circle cx="220.12" cy="140.32" r="4.08" ' +
    'fill="#FFFFFF" stroke="none"/><circle cx="301" cy="148" r="24" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="7"/><circle cx="302.92" cy="151.36" r="12" fill="#303030" s' +
    'troke="none"/><circle cx="310.12" cy="140.32" r="4.08" fill="#FFFFFF" stroke="none"/' +
    '><polygon points="243,184 269,184 256,200" fill="#303030" stroke="#303030" stroke-wi' +
    'dth="5" stroke-linejoin="round"/><path d="M 236 200 Q 246 212 256 200 Q 266 212 276 ' +
    '200" fill="none" stroke="#303030" stroke-width="6" stroke-linecap="round" stroke-lin' +
    'ejoin="round"/><circle cx="168" cy="194" r="14" fill="#FFFFFF" stroke="#303030" stro' +
    'ke-width="4"/><circle cx="168" cy="194" r="5.6" fill="#FFFFFF" stroke="#303030" stro' +
    'ke-width="4"/><circle cx="344" cy="194" r="14" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="4"/><circle cx="344" cy="194" r="5.6" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="4"/><ellipse cx="212" cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="7"/><ellipse cx="300" cy="446" rx="27" ry="16" fill="#FFFFFF" stro' +
    'ke="#303030" stroke-width="7"/>',
  ),
  mk('animals-moose', 'گوزن شمالی', 'Moose', 3,
    '<path d="M 128 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="380" rx="128" ry="86" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="8"/><ellipse cx="256" cy="396" rx="70"' +
    ' ry="52" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="179.84" cy="8' +
    '9.04" r="22" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="179.84" c' +
    'y="89.04" r="12.1" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="332' +
    '.16" cy="89.04" r="22" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx=' +
    '"332.16" cy="89.04" r="12.1" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circ' +
    'le cx="256" cy="158" r="112" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><path' +
    ' d="M 178 84 C 130 60 96 66 88 108 C 110 100 128 106 138 122 C 116 122 104 134 104 1' +
    '50 C 126 142 146 146 158 160" fill="none" stroke="#303030" stroke-width="7" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 334 84 C 382 60 416 66 424 108 C ' +
    '402 100 384 106 374 122 C 396 122 408 134 408 150 C 386 142 366 146 354 160" fill="n' +
    'one" stroke="#303030" stroke-width="7" stroke-linecap="round" stroke-linejoin="round' +
    '"/><circle cx="211" cy="148" r="26" fill="#FFFFFF" stroke="#303030" stroke-width="7"' +
    '/><circle cx="213.08" cy="151.64" r="13" fill="#303030" stroke="none"/><circle cx="2' +
    '20.88" cy="139.68" r="4.42" fill="#FFFFFF" stroke="none"/><circle cx="301" cy="148" ' +
    'r="26" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="303.08" cy="151' +
    '.64" r="13" fill="#303030" stroke="none"/><circle cx="310.88" cy="139.68" r="4.42" f' +
    'ill="#FFFFFF" stroke="none"/><ellipse cx="256" cy="202" rx="66" ry="40" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="7"/><ellipse cx="256" cy="196" rx="44" ry="24" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="238" cy="196" r="6" fill=' +
    '"#303030" stroke="none"/><circle cx="274" cy="196" r="6" fill="#303030" stroke="none' +
    '"/><path d="M 243 216 Q 256 226 269 216" fill="none" stroke="#303030" stroke-width="' +
    '6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="168" cy="194" r="14" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="168" cy="194" r="5.6" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="344" cy="194" r="14" f' +
    'ill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="344" cy="194" r="5.6" f' +
    'ill="#FFFFFF" stroke="#303030" stroke-width="4"/><ellipse cx="212" cy="446" rx="27" ' +
    'ry="16" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="300" cy="446"' +
    ' rx="27" ry="16" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><path d="M 256 25' +
    '0 C 252 268 254 282 260 292" fill="none" stroke="#303030" stroke-width="5" stroke-li' +
    'necap="round" stroke-linejoin="round"/>',
  ),
  mk('animals-gazelle', 'غزال', 'Gazelle', 2,
    '<path d="M 128 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 352 396 C 400 392 412 362 396 344' +
    ' C 414 350 424 382 402 404 C 384 414 362 410 352 396 Z" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="7" stroke-linejoin="round"/><ellipse cx="256" cy="372" rx="116" ry' +
    '="90" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><ellipse cx="256" cy="390" r' +
    'x="60" ry="52" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><polygon points="22' +
    '2.8,100.8 162.8,20.8 168.8,120.8" fill="#FFFFFF" stroke="#303030" stroke-width="7" s' +
    'troke-linejoin="round"/><polygon points="201.9,89.8 177.6,98.8 174.9,53.8" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><polygon points="28' +
    '9.2,100.8 349.2,20.8 343.2,120.8" fill="#FFFFFF" stroke="#303030" stroke-width="7" s' +
    'troke-linejoin="round"/><polygon points="310.1,89.8 334.4,98.8 337.1,53.8" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><circle cx="256" cy' +
    '="158" r="112" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><path d="M 196 76 C' +
    ' 178 30 196 8 222 14" fill="none" stroke="#303030" stroke-width="7" stroke-linecap="' +
    'round" stroke-linejoin="round"/><path d="M 316 76 C 334 30 316 8 290 14" fill="none"' +
    ' stroke="#303030" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><' +
    'circle cx="211" cy="148" r="24" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><c' +
    'ircle cx="212.92" cy="151.36" r="12" fill="#303030" stroke="none"/><circle cx="220.1' +
    '2" cy="140.32" r="4.08" fill="#FFFFFF" stroke="none"/><circle cx="301" cy="148" r="2' +
    '4" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="302.92" cy="151.36"' +
    ' r="12" fill="#303030" stroke="none"/><circle cx="310.12" cy="140.32" r="4.08" fill=' +
    '"#FFFFFF" stroke="none"/><polygon points="243,184 269,184 256,200" fill="#303030" st' +
    'roke="#303030" stroke-width="5" stroke-linejoin="round"/><path d="M 236 200 Q 246 21' +
    '2 256 200 Q 266 212 276 200" fill="none" stroke="#303030" stroke-width="6" stroke-li' +
    'necap="round" stroke-linejoin="round"/><circle cx="168" cy="194" r="14" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="4"/><circle cx="168" cy="194" r="5.6" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="4"/><circle cx="344" cy="194" r="14" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="4"/><circle cx="344" cy="194" r="5.6" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="4"/><ellipse cx="212" cy="446" rx="27" ry="16" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="300" cy="446" rx="27" ry=' +
    '"16" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><path d="M 140 430 C 160 424 ' +
    '180 424 200 430" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round' +
    '" stroke-linejoin="round"/><path d="M 320 436 C 340 430 356 430 372 436" fill="none"' +
    ' stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
]

const ANIMALS_FRIENDS: ColoringTemplate[] = [
  mk('animals-kangaroo', 'کانگورو', 'Kangaroo', 3,
    '<path d="M 128 470 L 384 470" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="380" rx="104" ry="92" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="8"/><path d="M 200 372 C 208 442 304 4' +
    '42 312 372 C 306 428 206 428 200 372 Z" fill="#FFFFFF" stroke="#303030" stroke-width' +
    '="7" stroke-linejoin="round"/><circle cx="256" cy="408" r="30" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="7"/><circle cx="246" cy="402" r="9" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="7"/><circle cx="246.72" cy="403.26" r="4.5" fill="#303030" st' +
    'roke="none"/><circle cx="249.42" cy="399.12" r="3" fill="#FFFFFF" stroke="none"/><ci' +
    'rcle cx="266" cy="402" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circ' +
    'le cx="266.72" cy="403.26" r="4.5" fill="#303030" stroke="none"/><circle cx="269.42"' +
    ' cy="399.12" r="3" fill="#FFFFFF" stroke="none"/><circle cx="256" cy="196" r="56" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="8"/><ellipse cx="216" cy="150" rx="20" r' +
    'y="40" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="296" cy="150" ' +
    'rx="20" ry="40" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="232" c' +
    'y="188" r="18" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="233.44"' +
    ' cy="190.52" r="9" fill="#303030" stroke="none"/><circle cx="238.84" cy="182.24" r="' +
    '3.06" fill="#FFFFFF" stroke="none"/><circle cx="280" cy="188" r="18" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="7"/><circle cx="281.44" cy="190.52" r="9" fill="#3030' +
    '30" stroke="none"/><circle cx="286.84" cy="182.24" r="3.06" fill="#FFFFFF" stroke="n' +
    'one"/><ellipse cx="256" cy="224" rx="24" ry="16" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="6"/><circle cx="246" cy="222" r="4" fill="#303030" stroke="none"/><circle' +
    ' cx="266" cy="222" r="4" fill="#303030" stroke="none"/><path d="M 244 240 Q 256 250 ' +
    '268 240" fill="none" stroke="#303030" stroke-width="6" stroke-linecap="round" stroke' +
    '-linejoin="round"/><circle cx="208" cy="212" r="11" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="4"/><circle cx="208" cy="212" r="4.4" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="4"/><circle cx="304" cy="212" r="11" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="4"/><circle cx="304" cy="212" r="4.4" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="4"/><ellipse cx="188" cy="300" rx="26" ry="58" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="7"/><ellipse cx="324" cy="300" rx="26" ry="58" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="7"/><ellipse cx="176" cy="452" rx="34" ry="20" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="336" cy="452" rx="34" ry="2' +
    '0" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="216" cy="458" rx="' +
    '22" ry="13" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ellipse cx="296" cy="' +
    '458" rx="22" ry="13" fill="#FFFFFF" stroke="#303030" stroke-width="6"/>',
  ),
  mk('animals-sloth', 'تنبل', 'Sloth', 2,
    '<path d="M 60 118 L 452 118" fill="none" stroke="#303030" stroke-width="10" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 86 118 C 82 96 96 84 114 88 Z" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 4' +
    '20 118 C 424 96 410 84 394 88 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" st' +
    'roke-linejoin="round"/><path d="M 168 122 C 158 182 162 242 178 272 C 194 298 224 29' +
    '8 236 272 C 220 260 210 232 206 182 C 204 152 202 130 198 122 Z" fill="#FFFFFF" stro' +
    'ke="#303030" stroke-width="8" stroke-linejoin="round"/><path d="M 344 122 C 354 182 ' +
    '350 242 334 272 C 318 298 288 298 276 272 C 292 260 302 232 306 182 C 308 152 310 13' +
    '0 314 122 Z" fill="#FFFFFF" stroke="#303030" stroke-width="8" stroke-linejoin="round' +
    '"/><path d="M 194 288 L 190 306 M 206 290 L 204 308 M 218 288 L 220 306 M 298 288 L ' +
    '302 306 M 310 290 L 312 308 M 322 288 L 320 306" fill="none" stroke="#303030" stroke' +
    '-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="256" cy="212"' +
    ' r="64" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><path d="M 206 202 C 216 1' +
    '90 234 192 240 206 C 232 216 214 218 206 202 Z" fill="#303030" stroke="#303030" stro' +
    'ke-width="6" stroke-linejoin="round"/><path d="M 306 202 C 296 190 278 192 272 206 C' +
    ' 280 216 298 218 306 202 Z" fill="#303030" stroke="#303030" stroke-width="6" stroke-' +
    'linejoin="round"/><circle cx="226" cy="204" r="14" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="7"/><circle cx="227.12" cy="205.96" r="7" fill="#303030" stroke="none"/' +
    '><circle cx="231.32" cy="199.52" r="3" fill="#FFFFFF" stroke="none"/><circle cx="286' +
    '" cy="204" r="14" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="287.' +
    '12" cy="205.96" r="7" fill="#303030" stroke="none"/><circle cx="291.32" cy="199.52" ' +
    'r="3" fill="#FFFFFF" stroke="none"/><path d="M 244 238 Q 256 248 268 238" fill="none' +
    '" stroke="#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<circle cx="204" cy="228" r="10" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><' +
    'circle cx="204" cy="228" r="4" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><ci' +
    'rcle cx="308" cy="228" r="10" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><cir' +
    'cle cx="308" cy="228" r="4" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><ellip' +
    'se cx="256" cy="330" rx="62" ry="74" fill="#FFFFFF" stroke="#303030" stroke-width="8' +
    '"/><path d="M 200 320 C 214 336 298 336 312 320" fill="none" stroke="#303030" stroke' +
    '-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('animals-armadillo', 'آرمادیلو', 'Armadillo', 2,
    '<path d="M 128 458 L 384 458" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 256 152 C 354 152 396 258 388 338' +
    ' C 382 402 330 434 256 434 C 182 434 130 402 124 338 C 116 258 158 152 256 152 Z" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="8" stroke-linejoin="round"/><path d="M 1' +
    '56 258 C 220 238 292 238 356 258" fill="none" stroke="#303030" stroke-width="6" stro' +
    'ke-linecap="round" stroke-linejoin="round"/><path d="M 140 328 C 210 304 302 304 372' +
    ' 328" fill="none" stroke="#303030" stroke-width="6" stroke-linecap="round" stroke-li' +
    'nejoin="round"/><path d="M 162 392 C 224 372 288 372 350 392" fill="none" stroke="#3' +
    '03030" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="' +
    '256" cy="416" r="44" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><circle cx="2' +
    '24" cy="388" r="13" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="28' +
    '8" cy="388" r="13" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="240' +
    '" cy="410" r="13" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="241.' +
    '04" cy="411.82" r="6.5" fill="#303030" stroke="none"/><circle cx="244.94" cy="405.84' +
    '" r="3" fill="#FFFFFF" stroke="none"/><circle cx="272" cy="410" r="13" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="7"/><circle cx="273.04" cy="411.82" r="6.5" fill="#' +
    '303030" stroke="none"/><circle cx="276.94" cy="405.84" r="3" fill="#FFFFFF" stroke="' +
    'none"/><ellipse cx="256" cy="442" rx="18" ry="10" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6"/><circle cx="250" cy="440" r="4" fill="#303030" stroke="none"/><circl' +
    'e cx="262" cy="440" r="4" fill="#303030" stroke="none"/><ellipse cx="150" cy="448" r' +
    'x="22" ry="13" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="362" c' +
    'y="448" rx="22" ry="13" fill="#FFFFFF" stroke="#303030" stroke-width="7"/>',
  ),
  mk('animals-meerkat', 'سوریکات', 'Meerkat', 1,
    '<path d="M 128 468 L 384 468" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><rect x="216" y="210" width="80" height="248' +
    '" rx="34" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><circle cx="256" cy="162' +
    '" r="52" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><circle cx="214" cy="118"' +
    ' r="18" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="298" cy="118" ' +
    'r="18" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="234" cy="154" r' +
    '="16" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="235.28" cy="156.' +
    '24" r="8" fill="#303030" stroke="none"/><circle cx="240.08" cy="148.88" r="3" fill="' +
    '#FFFFFF" stroke="none"/><circle cx="278" cy="154" r="16" fill="#FFFFFF" stroke="#303' +
    '030" stroke-width="7"/><circle cx="279.28" cy="156.24" r="8" fill="#303030" stroke="' +
    'none"/><circle cx="284.08" cy="148.88" r="3" fill="#FFFFFF" stroke="none"/><ellipse ' +
    'cx="256" cy="186" rx="20" ry="12" fill="#FFFFFF" stroke="#303030" stroke-width="6"/>' +
    '<circle cx="247" cy="184" r="4" fill="#303030" stroke="none"/><circle cx="265" cy="1' +
    '84" r="4" fill="#303030" stroke="none"/><path d="M 246 200 Q 256 208 266 200" fill="' +
    'none" stroke="#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="roun' +
    'd"/><circle cx="212" cy="178" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"' +
    '/><circle cx="212" cy="178" r="3.6" fill="#FFFFFF" stroke="#303030" stroke-width="4"' +
    '/><circle cx="300" cy="178" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/>' +
    '<circle cx="300" cy="178" r="3.6" fill="#FFFFFF" stroke="#303030" stroke-width="4"/>' +
    '<ellipse cx="196" cy="302" rx="18" ry="42" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="7"/><ellipse cx="316" cy="302" rx="18" ry="42" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="7"/><ellipse cx="232" cy="464" rx="22" ry="12" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="7"/><ellipse cx="280" cy="464" rx="22" ry="12" fill="#FFFFFF"' +
    ' stroke="#303030" stroke-width="7"/><path d="M 296 432 C 330 422 340 382 336 342" fi' +
    'll="none" stroke="#303030" stroke-width="7" stroke-linecap="round" stroke-linejoin="' +
    'round"/><ellipse cx="336" cy="330" rx="10" ry="16" fill="#303030" stroke="#303030" s' +
    'troke-width="6"/>',
  ),
]

const ANIMALS_FARM: ColoringTemplate[] = [
  mk('animals-horse', 'اسب', 'Horse', 2,
    '<path d="M 128 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 350 420 C 444 430 470 380 452 300' +
    ' C 460 372 430 420 348 404 Z" fill="#FFFFFF" stroke="#303030" stroke-width="8" strok' +
    'e-linejoin="round"/><ellipse cx="256" cy="372" rx="116" ry="90" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="8"/><ellipse cx="256" cy="390" rx="60" ry="52" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="6"/><ellipse cx="191.76" cy="54.46" rx="26" ry="6' +
    '2" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="191.76" cy="62.52"' +
    ' rx="13" ry="38.44" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ellipse cx="3' +
    '20.24" cy="54.46" rx="26" ry="62" fill="#FFFFFF" stroke="#303030" stroke-width="7"/>' +
    '<ellipse cx="320.24" cy="62.52" rx="13" ry="38.44" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="5"/><circle cx="256" cy="158" r="112" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="8"/><circle cx="211" cy="148" r="22" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="7"/><circle cx="212.76" cy="151.08" r="11" fill="#303030" stroke="none"/' +
    '><circle cx="219.36" cy="140.96" r="3.74" fill="#FFFFFF" stroke="none"/><circle cx="' +
    '301" cy="148" r="22" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="3' +
    '02.76" cy="151.08" r="11" fill="#303030" stroke="none"/><circle cx="309.36" cy="140.' +
    '96" r="3.74" fill="#FFFFFF" stroke="none"/><ellipse cx="256" cy="198" rx="54" ry="42' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><polygon points="243,184 269,184' +
    ' 256,199" fill="#303030" stroke="#303030" stroke-width="5" stroke-linejoin="round"/>' +
    '<path d="M 239 202 Q 247.5 212 256 202 Q 264.5 212 273 202" fill="none" stroke="#303' +
    '030" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="23' +
    '8" cy="192" r="5" fill="#303030" stroke="none"/><circle cx="274" cy="192" r="5" fill' +
    '="#303030" stroke="none"/><circle cx="168" cy="194" r="14" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="4"/><circle cx="168" cy="194" r="5.6" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="4"/><circle cx="344" cy="194" r="14" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="4"/><circle cx="344" cy="194" r="5.6" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="4"/><ellipse cx="212" cy="446" rx="27" ry="16" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="7"/><ellipse cx="300" cy="446" rx="27" ry="16" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="7"/><path d="M 196 92 C 186 120 188 150 200 17' +
    '2" fill="none" stroke="#303030" stroke-width="7" stroke-linecap="round" stroke-linej' +
    'oin="round"/><path d="M 316 92 C 326 120 324 150 312 172" fill="none" stroke="#30303' +
    '0" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('animals-pony', 'پونی', 'Pony', 1,
    '<path d="M 128 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 350 420 C 444 430 470 380 452 300' +
    ' C 460 372 430 420 348 404 Z" fill="#FFFFFF" stroke="#303030" stroke-width="8" strok' +
    'e-linejoin="round"/><ellipse cx="256" cy="372" rx="116" ry="90" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="8"/><ellipse cx="256" cy="390" rx="60" ry="52" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="6"/><ellipse cx="196.96" cy="54.66" rx="26" ry="6' +
    '2" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="196.96" cy="62.72"' +
    ' rx="13" ry="38.44" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ellipse cx="3' +
    '15.04" cy="54.66" rx="26" ry="62" fill="#FFFFFF" stroke="#303030" stroke-width="7"/>' +
    '<ellipse cx="315.04" cy="62.72" rx="13" ry="38.44" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="5"/><circle cx="256" cy="152" r="102" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="8"/><circle cx="211" cy="142" r="24" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="7"/><circle cx="212.92" cy="145.36" r="12" fill="#303030" stroke="none"/' +
    '><circle cx="220.12" cy="134.32" r="4.08" fill="#FFFFFF" stroke="none"/><circle cx="' +
    '301" cy="142" r="24" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="3' +
    '02.92" cy="145.36" r="12" fill="#303030" stroke="none"/><circle cx="310.12" cy="134.' +
    '32" r="4.08" fill="#FFFFFF" stroke="none"/><ellipse cx="256" cy="192" rx="54" ry="42' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><polygon points="243,178 269,178' +
    ' 256,193" fill="#303030" stroke="#303030" stroke-width="5" stroke-linejoin="round"/>' +
    '<path d="M 239 196 Q 247.5 206 256 196 Q 264.5 206 273 196" fill="none" stroke="#303' +
    '030" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="23' +
    '8" cy="186" r="5" fill="#303030" stroke="none"/><circle cx="274" cy="186" r="5" fill' +
    '="#303030" stroke="none"/><circle cx="168" cy="188" r="14" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="4"/><circle cx="168" cy="188" r="5.6" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="4"/><circle cx="344" cy="188" r="14" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="4"/><circle cx="344" cy="188" r="5.6" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="4"/><ellipse cx="212" cy="446" rx="27" ry="16" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="7"/><ellipse cx="300" cy="446" rx="27" ry="16" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="7"/><circle cx="196" cy="84" r="22" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="6"/><circle cx="256" cy="66" r="24" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="6"/><circle cx="316" cy="84" r="22" fill="#FFFFFF"' +
    ' stroke="#303030" stroke-width="6"/><circle cx="150" cy="424" r="20.4" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="7"/><path d="M 150 403.6 C 148.3 395.1 148.3 390 15' +
    '1.7 384.9" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stro' +
    'ke-linejoin="round"/><path d="M 151.7 391.7 C 165.3 386.6 175.5 391.7 177.2 400.2 C ' +
    '168.7 403.6 156.8 400.2 151.7 391.7 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"5" stroke-linejoin="round"/>',
  ),
  mk('animals-donkey', 'الاغ', 'Donkey', 2,
    '<path d="M 128 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 356 408 C 430 400 444 330 400 292' +
    ' C 436 318 442 384 356 396" fill="none" stroke="#303030" stroke-width="7" stroke-lin' +
    'ecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="372" rx="116" ry="90" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="8"/><ellipse cx="256" cy="390" rx="60" r' +
    'y="52" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ellipse cx="191.76" cy="46' +
    '.76" rx="30" ry="76" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="' +
    '191.76" cy="56.64" rx="15" ry="47.12" fill="#FFFFFF" stroke="#303030" stroke-width="' +
    '5"/><ellipse cx="320.24" cy="46.76" rx="30" ry="76" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="7"/><ellipse cx="320.24" cy="56.64" rx="15" ry="47.12" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="5"/><circle cx="256" cy="158" r="112" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="8"/><circle cx="211" cy="148" r="22" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="7"/><circle cx="212.76" cy="151.08" r="11" fill="#3030' +
    '30" stroke="none"/><circle cx="219.36" cy="140.96" r="3.74" fill="#FFFFFF" stroke="n' +
    'one"/><circle cx="301" cy="148" r="22" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"7"/><circle cx="302.76" cy="151.08" r="11" fill="#303030" stroke="none"/><circle cx' +
    '="309.36" cy="140.96" r="3.74" fill="#FFFFFF" stroke="none"/><ellipse cx="256" cy="1' +
    '98" rx="54" ry="42" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><polygon point' +
    's="243,184 269,184 256,199" fill="#303030" stroke="#303030" stroke-width="5" stroke-' +
    'linejoin="round"/><path d="M 239 202 Q 247.5 212 256 202 Q 264.5 212 273 202" fill="' +
    'none" stroke="#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="roun' +
    'd"/><circle cx="238" cy="192" r="5" fill="#303030" stroke="none"/><circle cx="274" c' +
    'y="192" r="5" fill="#303030" stroke="none"/><circle cx="168" cy="194" r="14" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="168" cy="194" r="5.6" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="344" cy="194" r="14" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="4"/><circle cx="344" cy="194" r="5.6" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="4"/><ellipse cx="212" cy="446" rx="27" ry="16"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="300" cy="446" rx="27' +
    '" ry="16" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><path d="M 196 330 L 316' +
    ' 330 M 236 300 L 236 360" fill="none" stroke="#303030" stroke-width="6" stroke-linec' +
    'ap="round" stroke-linejoin="round"/>',
  ),
  mk('animals-cow', 'گاو', 'Cow', 2,
    '<path d="M 128 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 356 408 C 430 400 444 330 400 292' +
    ' C 436 318 442 384 356 396" fill="none" stroke="#303030" stroke-width="7" stroke-lin' +
    'ecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="380" rx="128" ry="86" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="8"/><ellipse cx="256" cy="396" rx="70" r' +
    'y="52" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="206" cy="330" r' +
    '="17" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="292" cy="344" r=' +
    '"17" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="244" cy="396" r="' +
    '17" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="322" cy="396" r="1' +
    '7" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="179.84" cy="89.04" ' +
    'r="34" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="179.84" cy="89.' +
    '04" r="18.7" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="332.16" c' +
    'y="89.04" r="34" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="332.1' +
    '6" cy="89.04" r="18.7" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx=' +
    '"256" cy="158" r="112" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><path d="M ' +
    '174 78 C 148 62 132 66 124 84 C 142 84 158 92 172 100 Z" fill="#FFFFFF" stroke="#303' +
    '030" stroke-width="7" stroke-linejoin="round"/><path d="M 338 78 C 364 62 380 66 388' +
    ' 84 C 370 84 354 92 340 100 Z" fill="#FFFFFF" stroke="#303030" stroke-width="7" stro' +
    'ke-linejoin="round"/><circle cx="211" cy="148" r="24" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="7"/><circle cx="212.92" cy="151.36" r="12" fill="#303030" stroke="no' +
    'ne"/><circle cx="220.12" cy="140.32" r="4.08" fill="#FFFFFF" stroke="none"/><circle ' +
    'cx="301" cy="148" r="24" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle c' +
    'x="302.92" cy="151.36" r="12" fill="#303030" stroke="none"/><circle cx="310.12" cy="' +
    '140.32" r="4.08" fill="#FFFFFF" stroke="none"/><ellipse cx="256" cy="202" rx="66" ry' +
    '="40" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="256" cy="196" r' +
    'x="44" ry="24" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="238" cy' +
    '="196" r="6" fill="#303030" stroke="none"/><circle cx="274" cy="196" r="6" fill="#30' +
    '3030" stroke="none"/><path d="M 243 216 Q 256 226 269 216" fill="none" stroke="#3030' +
    '30" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="168' +
    '" cy="194" r="14" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="168"' +
    ' cy="194" r="5.6" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="344"' +
    ' cy="194" r="14" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="344" ' +
    'cy="194" r="5.6" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><ellipse cx="212"' +
    ' cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse' +
    ' cx="300" cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="#303030" stroke-width="7"/' +
    '>',
  ),
  mk('animals-bull', 'گاو نر', 'Bull', 2,
    '<path d="M 128 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 356 408 C 430 400 444 330 400 292' +
    ' C 436 318 442 384 356 396" fill="none" stroke="#303030" stroke-width="7" stroke-lin' +
    'ecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="380" rx="128" ry="86" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="8"/><ellipse cx="256" cy="396" rx="70" r' +
    'y="52" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="179.84" cy="89.' +
    '04" r="22" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="179.84" cy=' +
    '"89.04" r="12.1" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="332.1' +
    '6" cy="89.04" r="22" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="3' +
    '32.16" cy="89.04" r="12.1" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle' +
    ' cx="256" cy="158" r="112" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><path d' +
    '="M 172 84 C 140 58 122 60 116 82 C 140 78 158 90 174 104 Z" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="7" stroke-linejoin="round"/><path d="M 340 84 C 372 58 390 60' +
    ' 396 82 C 372 78 354 90 338 104 Z" fill="#FFFFFF" stroke="#303030" stroke-width="7" ' +
    'stroke-linejoin="round"/><circle cx="211" cy="148" r="22" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="7"/><circle cx="212.76" cy="151.08" r="11" fill="#303030" stroke' +
    '="none"/><circle cx="219.36" cy="140.96" r="3.74" fill="#FFFFFF" stroke="none"/><cir' +
    'cle cx="301" cy="148" r="22" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circ' +
    'le cx="302.76" cy="151.08" r="11" fill="#303030" stroke="none"/><circle cx="309.36" ' +
    'cy="140.96" r="3.74" fill="#FFFFFF" stroke="none"/><path d="M 189 118 L 219 126" fil' +
    'l="none" stroke="#303030" stroke-width="7" stroke-linecap="round" stroke-linejoin="r' +
    'ound"/><path d="M 323 118 L 293 126" fill="none" stroke="#303030" stroke-width="7" s' +
    'troke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="202" rx="66" ry' +
    '="40" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="256" cy="196" r' +
    'x="44" ry="24" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="238" cy' +
    '="196" r="6" fill="#303030" stroke="none"/><circle cx="274" cy="196" r="6" fill="#30' +
    '3030" stroke="none"/><path d="M 243 216 Q 256 226 269 216" fill="none" stroke="#3030' +
    '30" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="168' +
    '" cy="194" r="14" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="168"' +
    ' cy="194" r="5.6" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="344"' +
    ' cy="194" r="14" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="344" ' +
    'cy="194" r="5.6" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><ellipse cx="212"' +
    ' cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse' +
    ' cx="300" cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="#303030" stroke-width="7"/' +
    '><circle cx="256" cy="226" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="6"/>',
  ),
  mk('animals-goat', 'بز', 'Goat', 2,
    '<path d="M 128 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 352 396 C 400 392 412 362 396 344' +
    ' C 414 350 424 382 402 404 C 384 414 362 410 352 396 Z" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="7" stroke-linejoin="round"/><ellipse cx="256" cy="372" rx="116" ry' +
    '="90" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><ellipse cx="256" cy="390" r' +
    'x="60" ry="52" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><polygon points="22' +
    '2.8,100.8 162.8,20.8 168.8,120.8" fill="#FFFFFF" stroke="#303030" stroke-width="7" s' +
    'troke-linejoin="round"/><polygon points="201.9,89.8 177.6,98.8 174.9,53.8" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><polygon points="28' +
    '9.2,100.8 349.2,20.8 343.2,120.8" fill="#FFFFFF" stroke="#303030" stroke-width="7" s' +
    'troke-linejoin="round"/><polygon points="310.1,89.8 334.4,98.8 337.1,53.8" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><circle cx="256" cy' +
    '="158" r="112" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><polygon points="19' +
    '0,74 170,24 206,60" fill="#FFFFFF" stroke="#303030" stroke-width="7" stroke-linejoin' +
    '="round"/><polygon points="322,74 342,24 306,60" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="7" stroke-linejoin="round"/><circle cx="211" cy="148" r="22" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="7"/><circle cx="212.76" cy="151.08" r="11" fill="#' +
    '303030" stroke="none"/><circle cx="219.36" cy="140.96" r="3.74" fill="#FFFFFF" strok' +
    'e="none"/><circle cx="301" cy="148" r="22" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="7"/><circle cx="302.76" cy="151.08" r="11" fill="#303030" stroke="none"/><circl' +
    'e cx="309.36" cy="140.96" r="3.74" fill="#FFFFFF" stroke="none"/><polygon points="24' +
    '3,184 269,184 256,200" fill="#303030" stroke="#303030" stroke-width="5" stroke-linej' +
    'oin="round"/><path d="M 236 200 Q 246 212 256 200 Q 266 212 276 200" fill="none" str' +
    'oke="#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circ' +
    'le cx="168" cy="194" r="14" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circl' +
    'e cx="168" cy="194" r="5.6" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circl' +
    'e cx="344" cy="194" r="14" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle' +
    ' cx="344" cy="194" r="5.6" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><ellips' +
    'e cx="212" cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="#303030" stroke-width="7"' +
    '/><ellipse cx="300" cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="7"/><polygon points="246,224 266,224 256,266" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="6" stroke-linejoin="round"/>',
  ),
  mk('animals-sheep', 'گوسفند', 'Sheep', 2,
    '<path d="M 128 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="372" rx="116" ry="90" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="8"/><ellipse cx="256" cy="390" rx="60"' +
    ' ry="52" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="180" cy="340"' +
    ' r="34" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="230" cy="312" ' +
    'r="34" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="290" cy="316" r' +
    '="34" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="338" cy="348" r=' +
    '"34" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="200" cy="408" r="' +
    '34" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="268" cy="428" r="3' +
    '4" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="330" cy="408" r="34' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="179.84" cy="89.04" r' +
    '="22" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="179.84" cy="89.0' +
    '4" r="12.1" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="332.16" cy' +
    '="89.04" r="22" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="332.16' +
    '" cy="89.04" r="12.1" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="' +
    '256" cy="158" r="112" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><circle cx="' +
    '211" cy="148" r="22" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="2' +
    '12.76" cy="151.08" r="11" fill="#303030" stroke="none"/><circle cx="219.36" cy="140.' +
    '96" r="3.74" fill="#FFFFFF" stroke="none"/><circle cx="301" cy="148" r="22" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="7"/><circle cx="302.76" cy="151.08" r="11" fil' +
    'l="#303030" stroke="none"/><circle cx="309.36" cy="140.96" r="3.74" fill="#FFFFFF" s' +
    'troke="none"/><polygon points="243,184 269,184 256,200" fill="#303030" stroke="#3030' +
    '30" stroke-width="5" stroke-linejoin="round"/><path d="M 236 200 Q 246 212 256 200 Q' +
    ' 266 212 276 200" fill="none" stroke="#303030" stroke-width="6" stroke-linecap="roun' +
    'd" stroke-linejoin="round"/><circle cx="168" cy="194" r="14" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="4"/><circle cx="168" cy="194" r="5.6" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="4"/><circle cx="344" cy="194" r="14" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="4"/><circle cx="344" cy="194" r="5.6" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="4"/><ellipse cx="212" cy="446" rx="27" ry="16" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="7"/><ellipse cx="300" cy="446" rx="27" ry="16" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="206" cy="96" r="24" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="7"/><circle cx="256" cy="78" r="26" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="7"/><circle cx="306" cy="96" r="24" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="7"/>',
  ),
  mk('animals-lamb', 'بره', 'Lamb', 1,
    '<path d="M 128 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="372" rx="116" ry="90" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="8"/><ellipse cx="256" cy="390" rx="60"' +
    ' ry="52" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="180" cy="340"' +
    ' r="34" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="230" cy="312" ' +
    'r="34" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="290" cy="316" r' +
    '="34" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="338" cy="348" r=' +
    '"34" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="200" cy="408" r="' +
    '34" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="268" cy="428" r="3' +
    '4" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="330" cy="408" r="34' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="185.28" cy="91.68" r' +
    '="22" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="185.28" cy="91.6' +
    '8" r="12.1" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="326.72" cy' +
    '="91.68" r="22" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="326.72' +
    '" cy="91.68" r="12.1" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="' +
    '256" cy="156" r="104" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><circle cx="' +
    '211" cy="146" r="22" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="2' +
    '12.76" cy="149.08" r="11" fill="#303030" stroke="none"/><circle cx="219.36" cy="138.' +
    '96" r="3.74" fill="#FFFFFF" stroke="none"/><circle cx="301" cy="146" r="22" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="7"/><circle cx="302.76" cy="149.08" r="11" fil' +
    'l="#303030" stroke="none"/><circle cx="309.36" cy="138.96" r="3.74" fill="#FFFFFF" s' +
    'troke="none"/><polygon points="243,182 269,182 256,198" fill="#303030" stroke="#3030' +
    '30" stroke-width="5" stroke-linejoin="round"/><path d="M 236 198 Q 246 210 256 198 Q' +
    ' 266 210 276 198" fill="none" stroke="#303030" stroke-width="6" stroke-linecap="roun' +
    'd" stroke-linejoin="round"/><circle cx="168" cy="192" r="14" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="4"/><circle cx="168" cy="192" r="5.6" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="4"/><circle cx="344" cy="192" r="14" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="4"/><circle cx="344" cy="192" r="5.6" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="4"/><ellipse cx="212" cy="446" rx="27" ry="16" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="7"/><ellipse cx="300" cy="446" rx="27" ry="16" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="212" cy="102" r="20" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="256" cy="88" r="22" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="6"/><circle cx="300" cy="102" r="20" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="6"/><circle cx="150" cy="402" r="11.7" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="5"/><circle cx="167.119" cy="414.438" r="11.7" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="160.58" cy="434.562" r' +
    '="11.7" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="139.42" cy="43' +
    '4.562" r="11.7" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="132.88' +
    '1" cy="414.438" r="11.7" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle c' +
    'x="150" cy="420" r="8.1" fill="#FFFFFF" stroke="#303030" stroke-width="5"/>',
  ),
  mk('animals-pig', 'خوک', 'Pig', 1,
    '<path d="M 128 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 256 278 C 348 278 366 360 358 406' +
    ' C 348 448 300 462 256 462 C 212 462 164 448 154 406 C 146 360 164 278 256 278 Z" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="8" stroke-linejoin="round"/><ellipse cx=' +
    '"256" cy="396" rx="58" ry="50" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ci' +
    'rcle cx="179.84" cy="89.04" r="34" fill="#FFFFFF" stroke="#303030" stroke-width="7"/' +
    '><circle cx="179.84" cy="89.04" r="18.7" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="5"/><circle cx="332.16" cy="89.04" r="34" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="7"/><circle cx="332.16" cy="89.04" r="18.7" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="5"/><circle cx="256" cy="158" r="112" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="8"/><circle cx="211" cy="148" r="24" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="7"/><circle cx="212.92" cy="151.36" r="12" fill="#303030" stroke="none"/' +
    '><circle cx="220.12" cy="140.32" r="4.08" fill="#FFFFFF" stroke="none"/><circle cx="' +
    '301" cy="148" r="24" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="3' +
    '02.92" cy="151.36" r="12" fill="#303030" stroke="none"/><circle cx="310.12" cy="140.' +
    '32" r="4.08" fill="#FFFFFF" stroke="none"/><ellipse cx="256" cy="194" rx="40" ry="28' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="244" cy="194" r="6" ' +
    'fill="#303030" stroke="none"/><circle cx="268" cy="194" r="6" fill="#303030" stroke=' +
    '"none"/><circle cx="168" cy="194" r="14" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="4"/><circle cx="168" cy="194" r="5.6" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="4"/><circle cx="344" cy="194" r="14" fill="#FFFFFF" stroke="#303030" stroke-width' +
    '="4"/><circle cx="344" cy="194" r="5.6" fill="#FFFFFF" stroke="#303030" stroke-width' +
    '="4"/><ellipse cx="212" cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="7"/><ellipse cx="300" cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="7"/><path d="M 356 400 C 400 396 412 366 396 348 C 386 336 368 3' +
    '42 372 356 C 376 366 390 364 390 354" fill="none" stroke="#303030" stroke-width="6" ' +
    'stroke-linecap="round" stroke-linejoin="round"/>',
  ),
]

const ANIMALS_SEA: ColoringTemplate[] = [
  mk('animals-whale', 'نهنگ', 'Whale', 1,
    '<path d="M 96 446 Q 144 424 192 446 Q 240 468 288 446 Q 336 424 384 446 Q 410 458 42' +
    '8 452" fill="none" stroke="#303030" stroke-width="7" stroke-linecap="round" stroke-l' +
    'inejoin="round"/><path d="M 96 340 C 96 250 170 196 268 196 C 356 196 408 250 406 32' +
    '0 C 405 356 388 388 352 398 L 140 398 C 112 390 96 376 96 340 Z" fill="#FFFFFF" stro' +
    'ke="#303030" stroke-width="8" stroke-linejoin="round"/><polygon points="402,300 466,' +
    '250 452,318 466,376 400,344" fill="#FFFFFF" stroke="#303030" stroke-width="8" stroke' +
    '-linejoin="round"/><path d="M 240 398 C 226 432 286 432 272 398 Z" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="7" stroke-linejoin="round"/><circle cx="180" cy="290" r' +
    '="22" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="181.76" cy="293.' +
    '08" r="11" fill="#303030" stroke="none"/><circle cx="188.36" cy="282.96" r="3.74" fi' +
    'll="#FFFFFF" stroke="none"/><path d="M 130 330 Q 160 348 196 340" fill="none" stroke' +
    '="#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle ' +
    'cx="128" cy="330" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle c' +
    'x="128" cy="330" r="4.8" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle c' +
    'x="232" cy="330" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx' +
    '="232" cy="330" r="4.8" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><path d="M' +
    ' 268 196 C 266 160 262 130 256 106" fill="none" stroke="#303030" stroke-width="7" st' +
    'roke-linecap="round" stroke-linejoin="round"/><circle cx="244" cy="84" r="10" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="272" cy="78" r="10" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="5"/><circle cx="258" cy="56" r="10" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="5"/>',
  ),
  mk('animals-dolphin', 'دلفین', 'Dolphin', 2,
    '<path d="M 96 452 Q 144 430 192 452 Q 240 474 288 452 Q 336 430 384 452 Q 410 464 42' +
    '8 458" fill="none" stroke="#303030" stroke-width="7" stroke-linecap="round" stroke-l' +
    'inejoin="round"/><path d="M 118 356 C 130 272 206 228 292 242 C 352 254 392 296 398 ' +
    '342 C 372 322 344 314 322 320 C 352 340 366 366 366 396 L 200 396 C 158 396 128 386 ' +
    '118 356 Z" fill="#FFFFFF" stroke="#303030" stroke-width="8" stroke-linejoin="round"/' +
    '><polygon points="396,342 460,296 446,362 460,418 396,392" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="8" stroke-linejoin="round"/><path d="M 268 244 C 276 208 316 20' +
    '2 334 228 C 314 222 294 230 286 252 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"8" stroke-linejoin="round"/><circle cx="330" cy="298" r="18" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="7"/><circle cx="331.44" cy="300.52" r="9" fill="#303030" str' +
    'oke="none"/><circle cx="336.84" cy="292.24" r="3.06" fill="#FFFFFF" stroke="none"/><' +
    'path d="M 148 352 C 130 348 116 336 112 320 C 124 332 138 340 152 340 Z" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="7" stroke-linejoin="round"/><path d="M 140 366 Q ' +
    '162 378 186 372" fill="none" stroke="#303030" stroke-width="6" stroke-linecap="round' +
    '" stroke-linejoin="round"/><circle cx="278" cy="336" r="10" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="4"/><circle cx="278" cy="336" r="4" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="4"/><circle cx="362" cy="336" r="10" fill="#FFFFFF" stroke="#303' +
    '030" stroke-width="4"/><circle cx="362" cy="336" r="4" fill="#FFFFFF" stroke="#30303' +
    '0" stroke-width="4"/>',
  ),
  mk('animals-shark', 'کوسه', 'Shark', 2,
    '<path d="M 96 452 Q 144 430 192 452 Q 240 474 288 452 Q 336 430 384 452 Q 410 464 42' +
    '8 458" fill="none" stroke="#303030" stroke-width="7" stroke-linecap="round" stroke-l' +
    'inejoin="round"/><path d="M 88 316 C 100 258 180 218 278 226 C 358 234 406 274 414 3' +
    '18 C 378 298 348 294 328 300 L 150 348 C 116 348 92 340 88 316 Z" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="8" stroke-linejoin="round"/><polygon points="410,318 470' +
    ',268 454,338 468,398 408,368" fill="#FFFFFF" stroke="#303030" stroke-width="8" strok' +
    'e-linejoin="round"/><path d="M 266 226 C 270 188 310 180 330 204 C 310 200 290 210 2' +
    '84 234 Z" fill="#FFFFFF" stroke="#303030" stroke-width="8" stroke-linejoin="round"/>' +
    '<path d="M 198 266 L 202 292 M 224 258 L 228 286 M 250 254 L 254 280" fill="none" st' +
    'roke="#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><cir' +
    'cle cx="328" cy="294" r="18" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circ' +
    'le cx="329.44" cy="296.52" r="9" fill="#303030" stroke="none"/><circle cx="334.84" c' +
    'y="288.24" r="3.06" fill="#FFFFFF" stroke="none"/><path d="M 152 346 L 160 330 L 168' +
    ' 346 L 176 330 L 184 346 L 192 332" fill="none" stroke="#303030" stroke-width="6" st' +
    'roke-linecap="round" stroke-linejoin="round"/><path d="M 148 352 Q 176 366 210 358" ' +
    'fill="none" stroke="#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin' +
    '="round"/>',
  ),
  mk('animals-fish', 'ماهی', 'Fish', 1,
    '<circle cx="180" cy="122" r="14" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><' +
    'circle cx="214" cy="92" r="10" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ci' +
    'rcle cx="148" cy="88" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ellip' +
    'se cx="250" cy="300" rx="128" ry="90" fill="#FFFFFF" stroke="#303030" stroke-width="' +
    '8"/><polygon points="374,300 450,240 438,300 450,360" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="8" stroke-linejoin="round"/><polygon points="214,236 258,180 296,232' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="7" stroke-linejoin="round"/><polygon' +
    ' points="222,366 262,420 300,364" fill="#FFFFFF" stroke="#303030" stroke-width="7" s' +
    'troke-linejoin="round"/><polygon points="302,300 352,272 352,328" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="7" stroke-linejoin="round"/><circle cx="190" cy="282" r=' +
    '"22" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="191.76" cy="285.0' +
    '8" r="11" fill="#303030" stroke="none"/><circle cx="198.36" cy="274.96" r="3.74" fil' +
    'l="#FFFFFF" stroke="none"/><path d="M 130 316 Q 148 330 168 322" fill="none" stroke=' +
    '"#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="' +
    'M 210 250 C 230 260 250 260 268 250" fill="none" stroke="#303030" stroke-width="5" s' +
    'troke-linecap="round" stroke-linejoin="round"/><circle cx="146" cy="318" r="11" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="146" cy="318" r="4.4" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="234" cy="318" r="11" fill=' +
    '"#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="234" cy="318" r="4.4" fill=' +
    '"#FFFFFF" stroke="#303030" stroke-width="4"/>',
  ),
  mk('animals-goldfish', 'ماهی طلایی', 'Goldfish', 1,
    '<circle cx="396" cy="108" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><' +
    'circle cx="428" cy="140" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><el' +
    'lipse cx="226" cy="292" rx="108" ry="84" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="8"/><path d="M 330 278 C 416 236 468 258 488 310 C 456 300 436 306 426 320 C 448 ' +
    '336 456 366 440 390 C 416 380 396 360 384 336 C 368 320 348 306 330 296 Z" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="8" stroke-linejoin="round"/><path d="M 208 220 ' +
    'C 218 178 250 166 280 182 C 258 188 242 206 236 228 Z" fill="#FFFFFF" stroke="#30303' +
    '0" stroke-width="7" stroke-linejoin="round"/><circle cx="158" cy="274" r="20" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="159.6" cy="276.8" r="10" fil' +
    'l="#303030" stroke="none"/><circle cx="165.6" cy="267.6" r="3.4" fill="#FFFFFF" stro' +
    'ke="none"/><path d="M 106 300 Q 122 314 140 308" fill="none" stroke="#303030" stroke' +
    '-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="116" cy="306"' +
    ' r="10" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="116" cy="306" ' +
    'r="4" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="200" cy="306" r=' +
    '"10" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="200" cy="306" r="' +
    '4" fill="#FFFFFF" stroke="#303030" stroke-width="4"/>',
  ),
  mk('animals-clownfish', 'ماهی پری', 'Clownfish', 2,
    '<circle cx="160" cy="110" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><' +
    'circle cx="194" cy="84" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ell' +
    'ipse cx="248" cy="300" rx="124" ry="88" fill="#FFFFFF" stroke="#303030" stroke-width' +
    '="8"/><path d="M 196 220 C 212 258 212 342 196 380 L 230 386 C 248 342 248 258 230 2' +
    '14 Z" fill="#FFFFFF" stroke="#303030" stroke-width="7" stroke-linejoin="round"/><pat' +
    'h d="M 294 218 C 308 258 308 342 294 378 L 322 374 C 338 338 338 258 322 222 Z" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="7" stroke-linejoin="round"/><polygon point' +
    's="368,300 444,246 432,300 444,354" fill="#FFFFFF" stroke="#303030" stroke-width="8"' +
    ' stroke-linejoin="round"/><circle cx="178" cy="280" r="20" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="7"/><circle cx="179.6" cy="282.8" r="10" fill="#303030" stroke=' +
    '"none"/><circle cx="185.6" cy="273.6" r="3.4" fill="#FFFFFF" stroke="none"/><path d=' +
    '"M 120 314 Q 136 326 154 320" fill="none" stroke="#303030" stroke-width="6" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><circle cx="136" cy="316" r="10" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="4"/><circle cx="136" cy="316" r="4" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="4"/><circle cx="220" cy="316" r="10" fill="#FFFFFF"' +
    ' stroke="#303030" stroke-width="4"/><circle cx="220" cy="316" r="4" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="4"/>',
  ),
  mk('animals-octopus', 'اختاپوس', 'Octopus', 2,
    '<path d="M 96 456 Q 144 434 192 456 Q 240 478 288 456 Q 336 434 384 456 Q 410 468 42' +
    '8 462" fill="none" stroke="#303030" stroke-width="7" stroke-linecap="round" stroke-l' +
    'inejoin="round"/><circle cx="256" cy="212" r="102" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="8"/><circle cx="216" cy="202" r="24" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="7"/><circle cx="217.92" cy="205.36" r="12" fill="#303030" stroke="none"/' +
    '><circle cx="225.12" cy="194.32" r="4.08" fill="#FFFFFF" stroke="none"/><circle cx="' +
    '296" cy="202" r="24" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="2' +
    '97.92" cy="205.36" r="12" fill="#303030" stroke="none"/><circle cx="305.12" cy="194.' +
    '32" r="4.08" fill="#FFFFFF" stroke="none"/><path d="M 241 250 Q 256 262 271 250" fil' +
    'l="none" stroke="#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="r' +
    'ound"/><circle cx="184" cy="240" r="12" fill="#FFFFFF" stroke="#303030" stroke-width' +
    '="4"/><circle cx="184" cy="240" r="4.8" fill="#FFFFFF" stroke="#303030" stroke-width' +
    '="4"/><circle cx="328" cy="240" r="12" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"4"/><circle cx="328" cy="240" r="4.8" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"4"/><path d="M 172 292 C 132 330 118 370 132 402 C 140 420 160 420 164 404 C 154 40' +
    '0 150 390 154 376 C 160 352 172 330 186 312" fill="none" stroke="#303030" stroke-wid' +
    'th="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M 214 308 C 198 350 ' +
    '194 390 206 420 C 214 438 234 436 236 420 C 226 414 222 404 226 388 C 232 360 234 33' +
    '6 232 314" fill="none" stroke="#303030" stroke-width="9" stroke-linecap="round" stro' +
    'ke-linejoin="round"/><path d="M 256 314 L 256 430 C 256 448 278 448 278 432" fill="n' +
    'one" stroke="#303030" stroke-width="9" stroke-linecap="round" stroke-linejoin="round' +
    '"/><path d="M 298 308 C 314 350 318 390 306 420 C 298 438 278 436 276 420 C 286 414 ' +
    '290 404 286 388 C 280 360 278 336 280 314" fill="none" stroke="#303030" stroke-width' +
    '="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M 340 292 C 380 330 39' +
    '4 370 380 402 C 372 420 352 420 348 404 C 358 400 362 390 358 376 C 352 352 340 330 ' +
    '326 312" fill="none" stroke="#303030" stroke-width="9" stroke-linecap="round" stroke' +
    '-linejoin="round"/><circle cx="140" cy="360" r="5" fill="#303030" stroke="none"/><ci' +
    'rcle cx="206" cy="380" r="5" fill="#303030" stroke="none"/><circle cx="310" cy="380"' +
    ' r="5" fill="#303030" stroke="none"/><circle cx="372" cy="360" r="5" fill="#303030" ' +
    'stroke="none"/>',
  ),
  mk('animals-jellyfish', 'عروس دریایی', 'Jellyfish', 1,
    '<path d="M 96 452 Q 144 434 192 452 Q 240 470 288 452 Q 336 434 384 452 Q 408 462 42' +
    '8 456" fill="none" stroke="#303030" stroke-width="7" stroke-linecap="round" stroke-l' +
    'inejoin="round"/><path d="M 150 250 C 150 160 200 110 256 110 C 312 110 362 160 362 ' +
    '250 C 362 288 340 302 256 302 C 172 302 150 288 150 250 Z" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="8" stroke-linejoin="round"/><path d="M 150 250 C 190 262 220 26' +
    '2 256 250 C 292 238 322 238 362 250" fill="none" stroke="#303030" stroke-width="5" s' +
    'troke-linecap="round" stroke-linejoin="round"/><path d="M 176 302 C 162 342 190 382 ' +
    '170 432" fill="none" stroke="#303030" stroke-width="6" stroke-linecap="round" stroke' +
    '-linejoin="round"/><path d="M 216 302 C 202 342 230 382 210 432" fill="none" stroke=' +
    '"#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="' +
    'M 256 302 C 242 342 270 382 250 432" fill="none" stroke="#303030" stroke-width="6" s' +
    'troke-linecap="round" stroke-linejoin="round"/><path d="M 296 302 C 282 342 310 382 ' +
    '290 432" fill="none" stroke="#303030" stroke-width="6" stroke-linecap="round" stroke' +
    '-linejoin="round"/><path d="M 336 302 C 322 342 350 382 330 432" fill="none" stroke=' +
    '"#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle c' +
    'x="222" cy="210" r="20" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx' +
    '="223.6" cy="212.8" r="10" fill="#303030" stroke="none"/><circle cx="229.6" cy="203.' +
    '6" r="3.4" fill="#FFFFFF" stroke="none"/><circle cx="290" cy="210" r="20" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="7"/><circle cx="291.6" cy="212.8" r="10" fill="#' +
    '303030" stroke="none"/><circle cx="297.6" cy="203.6" r="3.4" fill="#FFFFFF" stroke="' +
    'none"/><path d="M 244 252 Q 256 262 268 252" fill="none" stroke="#303030" stroke-wid' +
    'th="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="196" cy="240" r="' +
    '11" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="196" cy="240" r="4' +
    '.4" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="316" cy="240" r="1' +
    '1" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="316" cy="240" r="4.' +
    '4" fill="#FFFFFF" stroke="#303030" stroke-width="4"/>',
  ),
  mk('animals-crab', 'خرچنگ', 'Crab', 2,
    '<path d="M 96 452 Q 144 430 192 452 Q 240 474 288 452 Q 336 430 384 452 Q 410 464 42' +
    '8 458" fill="none" stroke="#303030" stroke-width="7" stroke-linecap="round" stroke-l' +
    'inejoin="round"/><path d="M 190 380 C 160 410 130 416 106 404 M 176 396 C 152 420 13' +
    '2 428 116 424" fill="none" stroke="#303030" stroke-width="7" stroke-linecap="round" ' +
    'stroke-linejoin="round"/><path d="M 322 380 C 352 410 382 416 406 404 M 336 396 C 36' +
    '0 420 380 428 396 424" fill="none" stroke="#303030" stroke-width="7" stroke-linecap=' +
    '"round" stroke-linejoin="round"/><line x1="226" y1="258" x2="216" y2="210" stroke="#' +
    '303030" stroke-width="6" stroke-linecap="round"/><line x1="286" y1="258" x2="296" y2' +
    '="210" stroke="#303030" stroke-width="6" stroke-linecap="round"/><circle cx="214" cy' +
    '="196" r="22" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="298" cy=' +
    '"196" r="22" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="214" cy="' +
    '196" r="9" fill="#303030" stroke="none"/><circle cx="298" cy="196" r="9" fill="#3030' +
    '30" stroke="none"/><ellipse cx="256" cy="330" rx="108" ry="78" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="8"/><path d="M 243 350 Q 256 360 269 350" fill="none" strok' +
    'e="#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle' +
    ' cx="192" cy="342" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle ' +
    'cx="192" cy="342" r="4.8" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle ' +
    'cx="320" cy="342" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle c' +
    'x="320" cy="342" r="4.8" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><path d="' +
    'M 148 298 C 104 278 84 298 90 328 C 96 354 124 358 142 342 C 128 338 122 328 128 318' +
    ' C 134 308 142 304 148 310 Z" fill="#FFFFFF" stroke="#303030" stroke-width="7" strok' +
    'e-linejoin="round"/><path d="M 364 298 C 408 278 428 298 422 328 C 416 354 388 358 3' +
    '70 342 C 384 338 390 328 384 318 C 378 308 370 304 364 310 Z" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="7" stroke-linejoin="round"/>',
  ),
  mk('animals-lobster', 'لابستر', 'Lobster', 2,
    '<path d="M 96 458 Q 144 436 192 458 Q 240 480 288 458 Q 336 436 384 458 Q 410 470 42' +
    '8 464" fill="none" stroke="#303030" stroke-width="7" stroke-linecap="round" stroke-l' +
    'inejoin="round"/><ellipse cx="256" cy="352" rx="84" ry="90" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="8"/><path d="M 190 302 C 220 294 292 294 322 302 M 186 352 C 2' +
    '20 344 292 344 326 352 M 192 402 C 224 394 288 394 320 402" fill="none" stroke="#303' +
    '030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="2' +
    '56" cy="222" rx="58" ry="52" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><circ' +
    'le cx="236" cy="206" r="14" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circl' +
    'e cx="237.12" cy="207.96" r="7" fill="#303030" stroke="none"/><circle cx="241.32" cy' +
    '="201.52" r="3" fill="#FFFFFF" stroke="none"/><circle cx="276" cy="206" r="14" fill=' +
    '"#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="277.12" cy="207.96" r="7" f' +
    'ill="#303030" stroke="none"/><circle cx="281.32" cy="201.52" r="3" fill="#FFFFFF" st' +
    'roke="none"/><path d="M 236 178 L 220 132 M 276 178 L 292 132" fill="none" stroke="#' +
    '303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx=' +
    '"218" cy="124" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="2' +
    '94" cy="124" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 245 ' +
    '252 Q 256 260 267 252" fill="none" stroke="#303030" stroke-width="6" stroke-linecap=' +
    '"round" stroke-linejoin="round"/><path d="M 168 320 C 120 300 96 324 104 356 C 112 3' +
    '86 144 388 162 370 C 148 364 144 352 150 342 C 156 332 164 328 168 334 Z" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="7" stroke-linejoin="round"/><path d="M 344 320 C' +
    ' 392 300 416 324 408 356 C 400 386 368 388 350 370 C 364 364 368 352 362 342 C 356 3' +
    '32 348 328 344 334 Z" fill="#FFFFFF" stroke="#303030" stroke-width="7" stroke-linejo' +
    'in="round"/><path d="M 236 440 L 236 458 M 276 440 L 276 458" fill="none" stroke="#3' +
    '03030" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('animals-shrimp', 'میگو', 'Shrimp', 2,
    '<path d="M 96 450 Q 144 428 192 450 Q 240 472 288 450 Q 336 428 384 450 Q 410 462 42' +
    '8 456" fill="none" stroke="#303030" stroke-width="7" stroke-linecap="round" stroke-l' +
    'inejoin="round"/><path d="M 142 330 C 152 252 220 212 300 222 C 368 232 408 280 398 ' +
    '330 C 392 366 358 388 318 384 C 348 366 360 340 348 310 C 334 274 288 258 248 270 C ' +
    '204 284 180 320 188 360 C 170 352 146 350 142 330 Z" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="8" stroke-linejoin="round"/><ellipse cx="138" cy="302" rx="40" ry="46' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><circle cx="128" cy="290" r="14"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="129.12" cy="291.96" r' +
    '="7" fill="#303030" stroke="none"/><circle cx="133.32" cy="285.52" r="3" fill="#FFFF' +
    'FF" stroke="none"/><path d="M 108 264 C 92 242 88 222 92 202" fill="none" stroke="#3' +
    '03030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M 1' +
    '18 258 C 110 234 110 212 116 194" fill="none" stroke="#303030" stroke-width="5" stro' +
    'ke-linecap="round" stroke-linejoin="round"/><path d="M 300 386 L 296 418 M 330 378 L' +
    ' 334 410 M 358 360 L 370 388" fill="none" stroke="#303030" stroke-width="6" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 123 320 Q 132 328 141 320" fill="' +
    'none" stroke="#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="roun' +
    'd"/>',
  ),
  mk('animals-seahorse', 'اسب دریایی', 'Seahorse', 3,
    '<path d="M 96 458 Q 144 436 192 458 Q 240 480 288 458 Q 336 436 384 458 Q 410 470 42' +
    '8 464" fill="none" stroke="#303030" stroke-width="7" stroke-linecap="round" stroke-l' +
    'inejoin="round"/><ellipse cx="236" cy="152" rx="40" ry="30" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="8"/><path d="M 202 140 C 170 138 158 150 160 164 C 162 174 174' +
    ' 178 186 174 Z" fill="#FFFFFF" stroke="#303030" stroke-width="7" stroke-linejoin="ro' +
    'und"/><circle cx="242" cy="144" r="13" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"7"/><circle cx="243.04" cy="145.82" r="6.5" fill="#303030" stroke="none"/><circle c' +
    'x="246.94" cy="139.84" r="3" fill="#FFFFFF" stroke="none"/><path d="M 252 134 C 246 ' +
    '114 252 98 268 94 C 262 106 262 120 268 132 Z" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="6" stroke-linejoin="round"/><path d="M 222 174 C 202 212 204 262 224 298 C ' +
    '242 328 270 342 298 334 C 332 324 346 290 332 264 C 322 286 302 298 284 290 C 262 28' +
    '0 252 252 256 222 C 258 200 260 184 252 172 Z" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="8" stroke-linejoin="round"/><path d="M 220 232 C 234 228 248 230 258 238 M ' +
    '216 270 C 230 266 246 268 258 276" fill="none" stroke="#303030" stroke-width="5" str' +
    'oke-linecap="round" stroke-linejoin="round"/><path d="M 332 264 C 354 272 350 302 32' +
    '8 306 C 338 314 358 308 362 292 C 366 308 354 324 334 324" fill="none" stroke="#3030' +
    '30" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M 238 ' +
    '302 C 222 322 218 342 224 358 C 234 350 246 332 252 316 Z" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="7" stroke-linejoin="round"/>',
  ),
  mk('animals-starfish', 'ستارهٔ دریایی', 'Starfish', 1,
    '<polygon points="256,116 297,209 399,220 323,288 344,387 256,336 168,387 189,288 113' +
    ',220 215,209" fill="#FFFFFF" stroke="#303030" stroke-width="8" stroke-linejoin="roun' +
    'd"/><circle cx="230" cy="250" r="16" fill="#FFFFFF" stroke="#303030" stroke-width="7' +
    '"/><circle cx="231.28" cy="252.24" r="8" fill="#303030" stroke="none"/><circle cx="2' +
    '36.08" cy="244.88" r="3" fill="#FFFFFF" stroke="none"/><circle cx="282" cy="250" r="' +
    '16" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="283.28" cy="252.24' +
    '" r="8" fill="#303030" stroke="none"/><circle cx="288.08" cy="244.88" r="3" fill="#F' +
    'FFFFF" stroke="none"/><path d="M 246 288 Q 256 297 266 288" fill="none" stroke="#303' +
    '030" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="16' +
    '0" cy="202" r="5" fill="#303030" stroke="none"/><circle cx="352" cy="202" r="5" fill' +
    '="#303030" stroke="none"/><circle cx="256" cy="394" r="5" fill="#303030" stroke="non' +
    'e"/><circle cx="148" cy="328" r="5" fill="#303030" stroke="none"/><circle cx="364" c' +
    'y="328" r="5" fill="#303030" stroke="none"/><circle cx="212" cy="274" r="10" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="212" cy="274" r="4" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="4"/><circle cx="300" cy="274" r="10" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="4"/><circle cx="300" cy="274" r="4" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="4"/><circle cx="120" cy="122" r="12" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="5"/><circle cx="396" cy="118" r="10" fill="#FFFFFF"' +
    ' stroke="#303030" stroke-width="5"/>',
  ),
  mk('animals-seal', 'فوک', 'Seal', 1,
    '<path d="M 118 452 C 130 420 200 412 256 416 C 320 420 380 428 394 452 Z" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="8" stroke-linejoin="round"/><path d="M 150 424 C' +
    ' 140 350 180 290 260 284 C 330 280 380 320 380 370 C 380 400 360 420 330 424 Z" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="8" stroke-linejoin="round"/><ellipse cx="1' +
    '78" cy="300" rx="44" ry="38" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><circ' +
    'le cx="168" cy="292" r="14" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circl' +
    'e cx="169.12" cy="293.96" r="7" fill="#303030" stroke="none"/><circle cx="173.32" cy' +
    '="287.52" r="3" fill="#FFFFFF" stroke="none"/><polygon points="142,306 158,306 150,3' +
    '16" fill="#303030" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><line ' +
    'x1="136" y1="311.8" x2="106" y2="309" stroke="#303030" stroke-width="4" stroke-linec' +
    'ap="round"/><line x1="136" y1="320.2" x2="106" y2="323" stroke="#303030" stroke-widt' +
    'h="4" stroke-linecap="round"/><line x1="168" y1="311.8" x2="198" y2="309" stroke="#3' +
    '03030" stroke-width="4" stroke-linecap="round"/><line x1="168" y1="320.2" x2="198" y' +
    '2="323" stroke="#303030" stroke-width="4" stroke-linecap="round"/><path d="M 158 322' +
    ' Q 172 332 188 326" fill="none" stroke="#303030" stroke-width="6" stroke-linecap="ro' +
    'und" stroke-linejoin="round"/><path d="M 152 424 C 132 430 120 444 122 452 L 170 452' +
    ' C 162 442 158 432 152 424 Z" fill="#FFFFFF" stroke="#303030" stroke-width="7" strok' +
    'e-linejoin="round"/><path d="M 320 424 C 340 432 348 444 344 452 L 300 452 C 306 440' +
    ' 312 430 320 424 Z" fill="#FFFFFF" stroke="#303030" stroke-width="7" stroke-linejoin' +
    '="round"/><circle cx="136" cy="262" r="32" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="7"/><path d="M 136 294 L 146 306" fill="none" stroke="#303030" stroke-width="5"' +
    ' stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('animals-walrus', 'گرمار', 'Walrus', 2,
    '<path d="M 108 452 C 140 430 200 424 256 424 C 320 424 380 432 404 452 Z" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="8" stroke-linejoin="round"/><path d="M 150 428 C' +
    ' 138 360 176 300 256 296 C 336 292 376 340 372 392 C 370 412 356 426 336 428 Z" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="8" stroke-linejoin="round"/><ellipse cx="1' +
    '80" cy="312" rx="48" ry="42" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><circ' +
    'le cx="166" cy="300" r="14" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circl' +
    'e cx="167.12" cy="301.96" r="7" fill="#303030" stroke="none"/><circle cx="171.32" cy' +
    '="295.52" r="3" fill="#FFFFFF" stroke="none"/><circle cx="204" cy="300" r="14" fill=' +
    '"#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="205.12" cy="301.96" r="7" f' +
    'ill="#303030" stroke="none"/><circle cx="209.32" cy="295.52" r="3" fill="#FFFFFF" st' +
    'roke="none"/><ellipse cx="184" cy="334" rx="26" ry="18" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="6"/><circle cx="176" cy="330" r="5" fill="#303030" stroke="none"/>' +
    '<circle cx="194" cy="330" r="5" fill="#303030" stroke="none"/><path d="M 170 352 L 1' +
    '66 404 M 200 354 L 200 406" fill="none" stroke="#303030" stroke-width="8" stroke-lin' +
    'ecap="round" stroke-linejoin="round"/><line x1="158" y1="333.8" x2="132" y2="331" st' +
    'roke="#303030" stroke-width="4" stroke-linecap="round"/><line x1="158" y1="342.2" x2' +
    '="132" y2="345" stroke="#303030" stroke-width="4" stroke-linecap="round"/><line x1="' +
    '210" y1="333.8" x2="236" y2="331" stroke="#303030" stroke-width="4" stroke-linecap="' +
    'round"/><line x1="210" y1="342.2" x2="236" y2="345" stroke="#303030" stroke-width="4' +
    '" stroke-linecap="round"/><path d="M 150 428 C 132 436 124 444 126 452 L 168 452 C 1' +
    '62 442 156 434 150 428 Z" fill="#FFFFFF" stroke="#303030" stroke-width="7" stroke-li' +
    'nejoin="round"/>',
  ),
  mk('animals-turtle', 'لاک‌پشت', 'Turtle', 2,
    '<path d="M 128 470 L 384 470" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 256 170 C 348 170 396 250 388 330' +
    ' C 382 400 328 438 256 438 C 184 438 130 400 124 330 C 116 250 164 170 256 170 Z" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="8" stroke-linejoin="round"/><path d="M 2' +
    '56 212 L 256 262 M 180 252 L 214 284 M 332 252 L 298 284 M 158 322 L 206 314 M 354 3' +
    '22 L 306 314 M 212 368 L 242 348 M 300 368 L 270 348" fill="none" stroke="#303030" s' +
    'troke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="256" cy=' +
    '"300" r="88" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="256" cy="' +
    '452" r="44" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><circle cx="238" cy="4' +
    '44" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="238.96" cy=' +
    '"445.68" r="6" fill="#303030" stroke="none"/><circle cx="242.56" cy="440.16" r="3" f' +
    'ill="#FFFFFF" stroke="none"/><circle cx="274" cy="444" r="12" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="7"/><circle cx="274.96" cy="445.68" r="6" fill="#303030" str' +
    'oke="none"/><circle cx="278.56" cy="440.16" r="3" fill="#FFFFFF" stroke="none"/><pat' +
    'h d="M 246 464 Q 256 472 266 464" fill="none" stroke="#303030" stroke-width="6" stro' +
    'ke-linecap="round" stroke-linejoin="round"/><ellipse cx="146" cy="452" rx="24" ry="1' +
    '5" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="366" cy="452" rx="' +
    '24" ry="15" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="214" cy="' +
    '460" rx="20" ry="11" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ellipse cx="' +
    '298" cy="460" rx="20" ry="11" fill="#FFFFFF" stroke="#303030" stroke-width="6"/>',
  ),
]

const ANIMALS_CREEP: ColoringTemplate[] = [
  mk('animals-frog', 'قورباغه', 'Frog', 1,
    '<path d="M 130 452 C 150 434 220 428 256 430 C 300 432 360 438 382 452 Z" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="8" stroke-linejoin="round"/><ellipse cx="256" cy' +
    '="350" rx="118" ry="98" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><ellipse c' +
    'x="256" cy="382" rx="66" ry="54" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><' +
    'circle cx="178" cy="220" r="34" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><c' +
    'ircle cx="334" cy="220" r="34" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><ci' +
    'rcle cx="178" cy="220" r="22" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><cir' +
    'cle cx="179.76" cy="223.08" r="11" fill="#303030" stroke="none"/><circle cx="186.36"' +
    ' cy="212.96" r="3.74" fill="#FFFFFF" stroke="none"/><circle cx="334" cy="220" r="22"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="335.76" cy="223.08" r' +
    '="11" fill="#303030" stroke="none"/><circle cx="342.36" cy="212.96" r="3.74" fill="#' +
    'FFFFFF" stroke="none"/><path d="M 176 302 Q 256 338 336 302" fill="none" stroke="#30' +
    '3030" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="2' +
    '40" cy="268" r="4" fill="#303030" stroke="none"/><circle cx="272" cy="268" r="4" fil' +
    'l="#303030" stroke="none"/><circle cx="168" cy="302" r="14" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="4"/><circle cx="168" cy="302" r="5.6" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="4"/><circle cx="344" cy="302" r="14" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="4"/><circle cx="344" cy="302" r="5.6" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="4"/><path d="M 158 404 C 130 418 122 438 134 450 L 172 450 C 16' +
    '0 442 158 426 166 414 Z" fill="#FFFFFF" stroke="#303030" stroke-width="7" stroke-lin' +
    'ejoin="round"/><path d="M 354 404 C 382 418 390 438 378 450 L 340 450 C 352 442 354 ' +
    '426 346 414 Z" fill="#FFFFFF" stroke="#303030" stroke-width="7" stroke-linejoin="rou' +
    'nd"/>',
  ),
  mk('animals-toad', 'وزغ', 'Toad', 2,
    '<path d="M 128 458 L 384 458" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="358" rx="128" ry="92" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="8"/><circle cx="172" cy="232" r="30" f' +
    'ill="#FFFFFF" stroke="#303030" stroke-width="8"/><circle cx="340" cy="232" r="30" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="8"/><circle cx="172" cy="232" r="20" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="173.6" cy="234.8" r="10" ' +
    'fill="#303030" stroke="none"/><circle cx="179.6" cy="225.6" r="3.4" fill="#FFFFFF" s' +
    'troke="none"/><circle cx="340" cy="232" r="20" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="7"/><circle cx="341.6" cy="234.8" r="10" fill="#303030" stroke="none"/><cir' +
    'cle cx="347.6" cy="225.6" r="3.4" fill="#FFFFFF" stroke="none"/><path d="M 164 316 Q' +
    ' 256 352 348 316" fill="none" stroke="#303030" stroke-width="7" stroke-linecap="roun' +
    'd" stroke-linejoin="round"/><circle cx="240" cy="280" r="4" fill="#303030" stroke="n' +
    'one"/><circle cx="272" cy="280" r="4" fill="#303030" stroke="none"/><circle cx="196"' +
    ' cy="320" r="6" fill="#303030" stroke="none"/><circle cx="320" cy="322" r="6" fill="' +
    '#303030" stroke="none"/><circle cx="230" cy="402" r="6" fill="#303030" stroke="none"' +
    '/><circle cx="286" cy="404" r="6" fill="#303030" stroke="none"/><circle cx="164" cy=' +
    '"316" r="13" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="164" cy="' +
    '316" r="5.2" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="348" cy="' +
    '316" r="13" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="348" cy="3' +
    '16" r="5.2" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><ellipse cx="180" cy="' +
    '448" rx="26" ry="14" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="' +
    '332" cy="448" rx="26" ry="14" fill="#FFFFFF" stroke="#303030" stroke-width="7"/>',
  ),
  mk('animals-snake', 'مار', 'Snake', 2,
    '<ellipse cx="256" cy="360" rx="130" ry="62" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="8"/><ellipse cx="256" cy="330" rx="104" ry="52" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="8"/><ellipse cx="256" cy="306" rx="78" ry="42" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="8"/><path d="M 178 282 C 172 224 192 172 238 150 C 272 134 ' +
    '308 144 316 170 C 322 192 306 208 284 204 C 298 198 304 186 298 174 C 290 158 264 15' +
    '6 242 170 C 208 190 194 234 200 280 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"8" stroke-linejoin="round"/><ellipse cx="264" cy="162" rx="52" ry="36" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="8"/><circle cx="246" cy="154" r="13" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="7"/><circle cx="247.04" cy="155.82" r="6.5" fill="#' +
    '303030" stroke="none"/><circle cx="250.94" cy="149.84" r="3" fill="#FFFFFF" stroke="' +
    'none"/><circle cx="282" cy="154" r="13" fill="#FFFFFF" stroke="#303030" stroke-width' +
    '="7"/><circle cx="283.04" cy="155.82" r="6.5" fill="#303030" stroke="none"/><circle ' +
    'cx="286.94" cy="149.84" r="3" fill="#FFFFFF" stroke="none"/><path d="M 288 178 L 318' +
    ' 178 M 318 178 L 330 170 M 318 178 L 330 186" fill="none" stroke="#303030" stroke-wi' +
    'dth="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M 200 356 C 230 348' +
    ' 282 348 312 356 M 216 326 C 240 320 272 320 296 326" fill="none" stroke="#303030" s' +
    'troke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="224" cy=' +
    '"174" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="224" cy="1' +
    '74" r="3.6" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="304" cy="1' +
    '74" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="304" cy="174' +
    '" r="3.6" fill="#FFFFFF" stroke="#303030" stroke-width="4"/>',
  ),
  mk('animals-lizard', 'مارمولک', 'Lizard', 2,
    '<path d="M 128 458 L 384 458" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 150 380 C 160 320 210 290 270 296' +
    ' C 320 302 350 330 352 364 C 350 388 330 404 300 404 L 190 404 C 168 404 148 398 150' +
    ' 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="8" stroke-linejoin="round"/><e' +
    'llipse cx="160" cy="300" rx="40" ry="34" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="8"/><circle cx="150" cy="292" r="13" fill="#FFFFFF" stroke="#303030" stroke-width' +
    '="7"/><circle cx="151.04" cy="293.82" r="6.5" fill="#303030" stroke="none"/><circle ' +
    'cx="154.94" cy="287.84" r="3" fill="#FFFFFF" stroke="none"/><path d="M 136 314 Q 146' +
    ' 322 156 314" fill="none" stroke="#303030" stroke-width="6" stroke-linecap="round" s' +
    'troke-linejoin="round"/><path d="M 352 368 C 402 360 428 330 424 296 C 422 274 404 2' +
    '66 390 276 C 402 280 408 292 404 304 C 398 326 374 344 348 348" fill="none" stroke="' +
    '#303030" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><polygon p' +
    'oints="220,298 230,272 244,298" fill="#FFFFFF" stroke="#303030" stroke-width="5" str' +
    'oke-linejoin="round"/><polygon points="260,298 272,270 286,298" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5" stroke-linejoin="round"/><polygon points="300,304 314,2' +
    '78 326,308" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"' +
    '/><path d="M 196 398 C 180 422 172 440 178 452 C 186 444 198 428 208 412 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="7" stroke-linejoin="round"/><path d="M 300 404' +
    ' C 292 428 290 444 298 454 C 306 446 314 428 318 412 Z" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="7" stroke-linejoin="round"/>',
  ),
  mk('animals-crocodile', 'کروکودیل', 'Crocodile', 3,
    '<path d="M 128 458 L 384 458" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 120 340 C 140 300 200 280 270 284' +
    ' C 330 288 370 310 384 340 C 372 372 340 390 300 390 L 180 390 C 146 388 116 372 120' +
    ' 340 Z" fill="#FFFFFF" stroke="#303030" stroke-width="8" stroke-linejoin="round"/><p' +
    'ath d="M 130 320 C 108 312 84 316 72 334 C 62 350 70 366 88 368 C 108 370 126 360 13' +
    '6 348 Z" fill="#FFFFFF" stroke="#303030" stroke-width="8" stroke-linejoin="round"/><' +
    'path d="M 76 338 L 96 326 L 108 340 L 122 330" fill="none" stroke="#303030" stroke-w' +
    'idth="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M 78 356 L 94 366 ' +
    'L 108 354 L 120 364" fill="none" stroke="#303030" stroke-width="6" stroke-linecap="r' +
    'ound" stroke-linejoin="round"/><circle cx="96" cy="310" r="12" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="6"/><circle cx="122" cy="304" r="10" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="6"/><circle cx="98" cy="308" r="9" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="7"/><circle cx="98.72" cy="309.26" r="4.5" fill="#303030" strok' +
    'e="none"/><circle cx="101.42" cy="305.12" r="3" fill="#FFFFFF" stroke="none"/><polyg' +
    'on points="220,286 232,262 246,288" fill="#FFFFFF" stroke="#303030" stroke-width="5"' +
    ' stroke-linejoin="round"/><polygon points="270,288 284,262 298,290" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="5" stroke-linejoin="round"/><polygon points="320,296 3' +
    '36,272 348,300" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="ro' +
    'und"/><path d="M 384 340 C 430 330 456 300 462 268 C 466 310 452 356 400 372 C 394 3' +
    '60 388 348 384 340 Z" fill="#FFFFFF" stroke="#303030" stroke-width="8" stroke-linejo' +
    'in="round"/><rect x="200" y="390" width="24" height="56" rx="10" fill="#FFFFFF" stro' +
    'ke="#303030" stroke-width="7"/><rect x="300" y="390" width="24" height="56" rx="10" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="212" cy="450" rx="18"' +
    ' ry="10" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ellipse cx="312" cy="450' +
    '" rx="18" ry="10" fill="#FFFFFF" stroke="#303030" stroke-width="6"/>',
  ),
  mk('animals-chameleon', 'آفتاب‌پرست', 'Chameleon', 3,
    '<path d="M 70 150 L 440 150" fill="none" stroke="#303030" stroke-width="9" stroke-li' +
    'necap="round" stroke-linejoin="round"/><path d="M 92 150 C 88 130 100 120 116 124 Z"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="' +
    'M 396 150 C 400 132 390 122 376 126 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"6" stroke-linejoin="round"/><path d="M 180 152 C 170 220 186 290 240 312 C 288 330 ' +
    '340 314 356 276 C 366 250 352 232 332 238 C 348 246 350 262 338 274 C 320 292 284 29' +
    '2 258 272 C 226 246 216 200 222 152 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"8" stroke-linejoin="round"/><path d="M 356 276 C 390 286 404 262 392 246 C 384 236 ' +
    '370 242 374 254 C 377 262 386 260 386 252" fill="none" stroke="#303030" stroke-width' +
    '="7" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="206" cy="192" rx="' +
    '46" ry="40" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><circle cx="200" cy="1' +
    '84" r="22" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="200" cy="18' +
    '4" r="9" fill="#303030" stroke="none"/><path d="M 166 206 C 156 212 148 220 144 230 ' +
    'L 172 234 C 164 226 162 216 166 206 Z" fill="none" stroke="#303030" stroke-width="6"' +
    ' stroke-linecap="round" stroke-linejoin="round"/><polygon points="250,168 262,146 27' +
    '6,170" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><po' +
    'lygon points="290,176 304,156 316,182" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"5" stroke-linejoin="round"/><path d="M 180 152 C 174 138 182 128 194 130 C 188 138 ' +
    '188 146 192 152 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin=' +
    '"round"/><path d="M 234 152 C 230 138 238 128 250 130 C 244 138 244 146 248 152 Z" f' +
    'ill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M ' +
    '173 216 Q 182 224 191 216" fill="none" stroke="#303030" stroke-width="6" stroke-line' +
    'cap="round" stroke-linejoin="round"/>',
  ),
  mk('animals-snail', 'حلزون', 'Snail', 1,
    '<path d="M 90 448 L 430 448" fill="none" stroke="#303030" stroke-width="7" stroke-li' +
    'necap="round" stroke-linejoin="round"/><path d="M 140 448 C 130 400 150 372 190 368 ' +
    'L 330 368 C 370 372 390 400 384 448 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"8" stroke-linejoin="round"/><circle cx="300" cy="282" r="94" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="8"/><path d="M 240 282 a 60 60 0 1 1 120 0 a 44 44 0 1 0 -88' +
    ' 0 a 28 28 0 1 1 56 0" fill="none" stroke="#303030" stroke-width="6" stroke-linecap=' +
    '"round" stroke-linejoin="round"/><ellipse cx="170" cy="402" rx="44" ry="34" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="8"/><circle cx="160" cy="390" r="12" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="7"/><circle cx="160.96" cy="391.68" r="6" fill=' +
    '"#303030" stroke="none"/><circle cx="164.56" cy="386.16" r="3" fill="#FFFFFF" stroke' +
    '="none"/><line x1="150" y1="358" x2="140" y2="318" stroke="#303030" stroke-width="6"' +
    ' stroke-linecap="round"/><circle cx="138" cy="308" r="12" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="6"/><line x1="186" y1="360" x2="196" y2="322" stroke="#303030" s' +
    'troke-width="6" stroke-linecap="round"/><circle cx="198" cy="312" r="12" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="6"/><path d="M 163 418 Q 172 426 181 418" fill="n' +
    'one" stroke="#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="round' +
    '"/>',
  ),
]

const ANIMALS_BIRDS: ColoringTemplate[] = [
  mk('animals-penguin', 'پنگوئن', 'Penguin', 1,
    '<path d="M 96 452 Q 144 430 192 452 Q 240 474 288 452 Q 336 430 384 452 Q 410 464 42' +
    '8 458" fill="none" stroke="#303030" stroke-width="7" stroke-linecap="round" stroke-l' +
    'inejoin="round"/><ellipse cx="256" cy="320" rx="108" ry="128" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="8"/><ellipse cx="256" cy="350" rx="70" ry="88" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="6"/><path d="M 148 262 C 130 302 132 352 158 382 C ' +
    '150 332 156 292 172 264 Z" fill="#FFFFFF" stroke="#303030" stroke-width="7" stroke-l' +
    'inejoin="round"/><path d="M 364 262 C 382 302 380 352 354 382 C 362 332 356 292 340 ' +
    '264 Z" fill="#FFFFFF" stroke="#303030" stroke-width="7" stroke-linejoin="round"/><ci' +
    'rcle cx="256" cy="190" r="76" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><pat' +
    'h d="M 180 192 C 180 148 214 114 256 114 C 298 114 332 148 332 192 C 332 168 300 142' +
    ' 256 142 C 212 142 180 168 180 192 Z" fill="#303030" stroke="#303030" stroke-width="' +
    '6" stroke-linejoin="round"/><circle cx="230" cy="194" r="18" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="7"/><circle cx="231.44" cy="196.52" r="9" fill="#303030" stro' +
    'ke="none"/><circle cx="236.84" cy="188.24" r="3.06" fill="#FFFFFF" stroke="none"/><c' +
    'ircle cx="282" cy="194" r="18" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ci' +
    'rcle cx="283.44" cy="196.52" r="9" fill="#303030" stroke="none"/><circle cx="288.84"' +
    ' cy="188.24" r="3.06" fill="#FFFFFF" stroke="none"/><polygon points="243,218 269,218' +
    ' 256,240" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/>' +
    '<polygon points="216,452 246,452 240,470 222,470" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><polygon points="266,452 296,452 290,470 272' +
    ',470" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/>',
  ),
  mk('animals-owl', 'جغد', 'Owl', 2,
    '<path d="M 130 456 L 382 456" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="320" rx="104" ry="118"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="8"/><circle cx="256" cy="186" r="92" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="8"/><polygon points="182,130 162,76 21' +
    '8,112" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><po' +
    'lygon points="330,130 350,76 294,112" fill="#FFFFFF" stroke="#303030" stroke-width="' +
    '6" stroke-linejoin="round"/><circle cx="222" cy="176" r="30" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="7"/><circle cx="224.4" cy="180.2" r="15" fill="#303030" strok' +
    'e="none"/><circle cx="233.4" cy="166.4" r="5.1" fill="#FFFFFF" stroke="none"/><circl' +
    'e cx="290" cy="176" r="30" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle' +
    ' cx="292.4" cy="180.2" r="15" fill="#303030" stroke="none"/><circle cx="301.4" cy="1' +
    '66.4" r="5.1" fill="#FFFFFF" stroke="none"/><polygon points="244,214 268,214 256,236' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d=' +
    '"M 196 130 Q 256 118 316 130" fill="none" stroke="#303030" stroke-width="5" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 200 300 L 256 340 L 312 300" fill' +
    '="none" stroke="#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="ro' +
    'und"/><path d="M 212 342 L 256 378 L 300 342" fill="none" stroke="#303030" stroke-wi' +
    'dth="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="186" cy="260" r=' +
    '"16" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="326" cy="260" r="' +
    '16" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 232 438 L 232 456 M' +
    ' 280 438 L 280 456" fill="none" stroke="#303030" stroke-width="7" stroke-linecap="ro' +
    'und" stroke-linejoin="round"/>',
  ),
  mk('animals-parrot', 'طوطی', 'Parrot', 2,
    '<path d="M 140 460 L 390 460" fill="none" stroke="#303030" stroke-width="9" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><polygon points="414,380 470,318 460,398 416' +
    ',430" fill="#FFFFFF" stroke="#303030" stroke-width="7" stroke-linejoin="round"/><ell' +
    'ipse cx="256" cy="340" rx="96" ry="104" fill="#FFFFFF" stroke="#303030" stroke-width' +
    '="8"/><path d="M 286 298.6 C 352.6 313 356.2 379.6 298.6 403 C 278.8 376 277 325.6 2' +
    '86 298.6 Z" fill="#FFFFFF" stroke="#303030" stroke-width="7" stroke-linejoin="round"' +
    '/><circle cx="256" cy="190" r="66" fill="#FFFFFF" stroke="#303030" stroke-width="8"/' +
    '><polygon points="218,134 234,96 254,128" fill="#FFFFFF" stroke="#303030" stroke-wid' +
    'th="6" stroke-linejoin="round"/><polygon points="294,134 310,92 328,124" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><polygon points="256,' +
    '126 272,88 290,124" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><circle cx="232" cy="182" r="16" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="7"/><circle cx="233.28" cy="184.24" r="8" fill="#303030" stroke="none"/><circle' +
    ' cx="238.08" cy="176.88" r="3" fill="#FFFFFF" stroke="none"/><circle cx="280" cy="18' +
    '2" r="16" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="281.28" cy="' +
    '184.24" r="8" fill="#303030" stroke="none"/><circle cx="286.08" cy="176.88" r="3" fi' +
    'll="#FFFFFF" stroke="none"/><path d="M 268 204 C 300 208 312 228 300 248 C 292 238 2' +
    '76 234 262 236 Z" fill="#FFFFFF" stroke="#303030" stroke-width="7" stroke-linejoin="' +
    'round"/><path d="M 226 380 L 226 458 M 286 380 L 286 458" fill="none" stroke="#30303' +
    '0" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="210"' +
    ' cy="208" r="10" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="210" ' +
    'cy="208" r="4" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="302" cy' +
    '="208" r="10" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="302" cy=' +
    '"208" r="4" fill="#FFFFFF" stroke="#303030" stroke-width="4"/>',
  ),
  mk('animals-flamingo', 'فلامینگو', 'Flamingo', 2,
    '<path d="M 96 460 Q 144 438 192 460 Q 240 482 288 460 Q 336 438 384 460 Q 410 472 42' +
    '8 466" fill="none" stroke="#303030" stroke-width="7" stroke-linecap="round" stroke-l' +
    'inejoin="round"/><ellipse cx="300" cy="350" rx="92" ry="70" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="8"/><path d="M 322 312 C 352 292 362 262 352 232 C 344 202 322' +
    ' 182 298 182 C 276 182 264 198 268 216 C 272 234 288 240 302 234 Z" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="8" stroke-linejoin="round"/><ellipse cx="262" cy="192"' +
    ' rx="30" ry="24" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><circle cx="256" ' +
    'cy="184" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="256.96' +
    '" cy="185.68" r="6" fill="#303030" stroke="none"/><circle cx="260.56" cy="180.16" r=' +
    '"3" fill="#FFFFFF" stroke="none"/><path d="M 236 198 C 222 206 220 218 232 224 C 240' +
    ' 220 246 212 248 204 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-line' +
    'join="round"/><path d="M 340 330 C 380 320 400 340 396 366 C 380 356 358 356 344 364' +
    ' Z" fill="#FFFFFF" stroke="#303030" stroke-width="7" stroke-linejoin="round"/><path ' +
    'd="M 280 418 L 280 460 M 280 440 L 266 462" fill="none" stroke="#303030" stroke-widt' +
    'h="7" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('animals-duck', 'اردک', 'Duck', 1,
    '<path d="M 96 452 Q 144 430 192 452 Q 240 474 288 452 Q 336 430 384 452 Q 410 464 42' +
    '8 458" fill="none" stroke="#303030" stroke-width="7" stroke-linecap="round" stroke-l' +
    'inejoin="round"/><polygon points="330,372 398,340 392,396 326,408" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="7" stroke-linejoin="round"/><ellipse cx="246" cy="350" ' +
    'rx="96" ry="84" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><path d="M 300 310' +
    ' C 360 300 380 340 366 372 C 348 356 322 352 304 362 Z" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="7" stroke-linejoin="round"/><circle cx="216" cy="210" r="62" fill=' +
    '"#FFFFFF" stroke="#303030" stroke-width="8"/><circle cx="194" cy="200" r="14" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="195.12" cy="201.96" r="7" fi' +
    'll="#303030" stroke="none"/><circle cx="199.32" cy="195.52" r="3" fill="#FFFFFF" str' +
    'oke="none"/><circle cx="238" cy="200" r="14" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="7"/><circle cx="239.12" cy="201.96" r="7" fill="#303030" stroke="none"/><circ' +
    'le cx="243.32" cy="195.52" r="3" fill="#FFFFFF" stroke="none"/><polygon points="188,' +
    '221 244,221 236,243 196,243" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke' +
    '-linejoin="round"/><circle cx="172" cy="226" r="10" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="4"/><circle cx="172" cy="226" r="4" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="4"/><circle cx="260" cy="226" r="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="4"/><circle cx="260" cy="226" r="4" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="4"/>',
  ),
  mk('animals-duckling', 'جوجهٔ اردک', 'Duckling', 1,
    '<path d="M 96 448 Q 144 426 192 448 Q 240 470 288 448 Q 336 426 384 448 Q 410 460 42' +
    '8 454" fill="none" stroke="#303030" stroke-width="7" stroke-linecap="round" stroke-l' +
    'inejoin="round"/><ellipse cx="246" cy="360" rx="76" ry="66" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="8"/><polygon points="318,380 366,362 360,400 314,406" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="210" c' +
    'y="250" r="48" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><path d="M 162 232 ' +
    'C 164 196 186 172 212 170 C 238 168 258 190 258 222 L 244 208 L 232 224 L 218 206 L ' +
    '204 222 L 190 206 L 176 222 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><circle cx="192" cy="246" r="12" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="7"/><circle cx="192.96" cy="247.68" r="6" fill="#303030" stroke="non' +
    'e"/><circle cx="196.56" cy="242.16" r="3" fill="#FFFFFF" stroke="none"/><circle cx="' +
    '228" cy="246" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="2' +
    '28.96" cy="247.68" r="6" fill="#303030" stroke="none"/><circle cx="232.56" cy="242.1' +
    '6" r="3" fill="#FFFFFF" stroke="none"/><polygon points="190,264 230,264 222,280 198,' +
    '280" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path' +
    ' d="M 216 336 C 250 330 280 340 292 356" fill="none" stroke="#303030" stroke-width="' +
    '6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="174" cy="262" r="9" f' +
    'ill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="174" cy="262" r="3.6" f' +
    'ill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="246" cy="262" r="9" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="246" cy="262" r="3.6" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="4"/>',
  ),
  mk('animals-chicken', 'مرغ', 'Chicken', 1,
    '<path d="M 128 456 L 384 456" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><polygon points="330,360 400,320 394,380 324' +
    ',396" fill="#FFFFFF" stroke="#303030" stroke-width="7" stroke-linejoin="round"/><ell' +
    'ipse cx="250" cy="350" rx="94" ry="92" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"8"/><path d="M 300 306 C 356 298 374 340 358 372 C 342 356 318 352 302 360 Z" fill=' +
    '"#FFFFFF" stroke="#303030" stroke-width="7" stroke-linejoin="round"/><circle cx="214' +
    '" cy="218" r="58" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><polygon points=' +
    '"190,170 198,144 206,170 214,144 222,170 230,144 238,170" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="6" stroke-linejoin="round"/><circle cx="194" cy="208" r="14" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="195.12" cy="209.96" r="7"' +
    ' fill="#303030" stroke="none"/><circle cx="199.32" cy="203.52" r="3" fill="#FFFFFF" ' +
    'stroke="none"/><circle cx="234" cy="208" r="14" fill="#FFFFFF" stroke="#303030" stro' +
    'ke-width="7"/><circle cx="235.12" cy="209.96" r="7" fill="#303030" stroke="none"/><c' +
    'ircle cx="239.32" cy="203.52" r="3" fill="#FFFFFF" stroke="none"/><polygon points="2' +
    '02,232 226,232 214,252" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-line' +
    'join="round"/><circle cx="214" cy="268" r="12" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="5"/><path d="M 232 442 L 232 456 M 278 442 L 278 456" fill="none" stroke="#' +
    '303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx=' +
    '"172" cy="226" r="10" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="' +
    '172" cy="226" r="4" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="25' +
    '6" cy="226" r="10" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="256' +
    '" cy="226" r="4" fill="#FFFFFF" stroke="#303030" stroke-width="4"/>',
  ),
  mk('animals-chick', 'جوجه', 'Chick', 1,
    '<path d="M 128 452 L 384 452" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 168 452 C 160 420 176 398 210 392' +
    ' L 302 392 C 336 398 352 420 344 452 Z" fill="#FFFFFF" stroke="#303030" stroke-width' +
    '="7" stroke-linejoin="round"/><path d="M 168 422 L 188 406 L 208 422 L 228 406 L 248' +
    ' 422 L 268 406 L 288 422 L 308 406 L 328 422" fill="none" stroke="#303030" stroke-wi' +
    'dth="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="256" cy="300" r=' +
    '"64" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><circle cx="196" cy="254" r="' +
    '18" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="316" cy="254" r="1' +
    '8" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="234" cy="288" r="14' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="235.12" cy="289.96" ' +
    'r="7" fill="#303030" stroke="none"/><circle cx="239.32" cy="283.52" r="3" fill="#FFF' +
    'FFF" stroke="none"/><circle cx="278" cy="288" r="14" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="7"/><circle cx="279.12" cy="289.96" r="7" fill="#303030" stroke="none' +
    '"/><circle cx="283.32" cy="283.52" r="3" fill="#FFFFFF" stroke="none"/><polygon poin' +
    'ts="246,312 266,312 256,328" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke' +
    '-linejoin="round"/><polygon points="243,248 249.5,226 256,248 262.5,226 269,248" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="2' +
    '10" cy="318" r="10" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="21' +
    '0" cy="318" r="4" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="302"' +
    ' cy="318" r="10" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="302" ' +
    'cy="318" r="4" fill="#FFFFFF" stroke="#303030" stroke-width="4"/>',
  ),
  mk('animals-rooster', 'خروس', 'Rooster', 2,
    '<path d="M 128 456 L 384 456" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 330 380 C 420 350 448 270 414 226' +
    '" fill="none" stroke="#303030" stroke-width="8" stroke-linecap="round" stroke-linejo' +
    'in="round"/><polygon points="398,232 438,214 414,250" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="6" stroke-linejoin="round"/><polygon points="420,268 456,258 428,292' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><ellipse' +
    ' cx="250" cy="356" rx="92" ry="88" fill="#FFFFFF" stroke="#303030" stroke-width="8"/' +
    '><path d="M 280 310.9 C 342.9 324.5 346.3 387.4 291.9 409.5 C 273.2 384 271.5 336.4 ' +
    '280 310.9 Z" fill="#FFFFFF" stroke="#303030" stroke-width="7" stroke-linejoin="round' +
    '"/><circle cx="214" cy="214" r="58" fill="#FFFFFF" stroke="#303030" stroke-width="8"' +
    '/><polygon points="188.5,166 197,136 205.5,166 214,136 222.5,166 231,136 239.5,166" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle cx' +
    '="194" cy="204" r="14" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx=' +
    '"195.12" cy="205.96" r="7" fill="#303030" stroke="none"/><circle cx="199.32" cy="199' +
    '.52" r="3" fill="#FFFFFF" stroke="none"/><circle cx="234" cy="204" r="14" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="7"/><circle cx="235.12" cy="205.96" r="7" fill="' +
    '#303030" stroke="none"/><circle cx="239.32" cy="199.52" r="3" fill="#FFFFFF" stroke=' +
    '"none"/><polygon points="201,228 227,228 214,248" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><circle cx="196" cy="262" r="13" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="5"/><circle cx="232" cy="262" r="13" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><path d="M 230 444 L 230 456 M 282 444 L 282 4' +
    '56" fill="none" stroke="#303030" stroke-width="6" stroke-linecap="round" stroke-line' +
    'join="round"/><circle cx="172" cy="222" r="10" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="4"/><circle cx="172" cy="222" r="4" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="4"/><circle cx="256" cy="222" r="10" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="4"/><circle cx="256" cy="222" r="4" fill="#FFFFFF" stroke="#303030" stroke-wid' +
    'th="4"/>',
  ),
  mk('animals-turkey', 'بوقلمون', 'Turkey', 3,
    '<polygon points="171.428,369.218 60.5439,328.86 83.5602,283.688 181.387,349.673" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="1' +
    '23.24" cy="332.355" r="7" fill="#303030" stroke="none"/><polygon points="181.387,349' +
    '.673 83.5602,283.688 116.821,245.426 195.778,333.117" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="6" stroke-linejoin="round"/><circle cx="143.548" cy="302.247" r="7" ' +
    'fill="#303030" stroke="none"/><polygon points="195.778,333.117 116.821,245.426 158.3' +
    '5,216.347 213.748,320.535" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-l' +
    'inejoin="round"/><circle cx="170.537" cy="277.946" r="7" fill="#303030" stroke="none' +
    '"/><polygon points="213.748,320.535 158.35,216.347 205.68,198.178 234.227,312.673" f' +
    'ill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle cx=' +
    '"202.603" cy="260.897" r="7" fill="#303030" stroke="none"/><polygon points="234.227,' +
    '312.673 205.68,198.178 256,192 256,310" fill="#FFFFFF" stroke="#303030" stroke-width' +
    '="6" stroke-linejoin="round"/><circle cx="237.841" cy="252.111" r="7" fill="#303030"' +
    ' stroke="none"/><polygon points="256,310 256,192 306.32,198.178 277.773,312.673" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="2' +
    '74.159" cy="252.111" r="7" fill="#303030" stroke="none"/><polygon points="277.773,31' +
    '2.673 306.32,198.178 353.65,216.347 298.252,320.535" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="6" stroke-linejoin="round"/><circle cx="309.397" cy="260.897" r="7" f' +
    'ill="#303030" stroke="none"/><ellipse cx="256" cy="360" rx="82" ry="96" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="8"/><circle cx="256" cy="232" r="56" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="8"/><circle cx="236" cy="224" r="13" fill="#FFFFFF"' +
    ' stroke="#303030" stroke-width="7"/><circle cx="237.04" cy="225.82" r="6.5" fill="#3' +
    '03030" stroke="none"/><circle cx="240.94" cy="219.84" r="3" fill="#FFFFFF" stroke="n' +
    'one"/><circle cx="276" cy="224" r="13" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"7"/><circle cx="277.04" cy="225.82" r="6.5" fill="#303030" stroke="none"/><circle c' +
    'x="280.94" cy="219.84" r="3" fill="#FFFFFF" stroke="none"/><polygon points="245,248 ' +
    '267,248 256,266" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="r' +
    'ound"/><path d="M 250 268 C 246 294 262 298 266 278 C 262 274 254 272 250 268 Z" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><path d="M 23' +
    '6 456 L 236 472 M 276 456 L 276 472" fill="none" stroke="#303030" stroke-width="6" s' +
    'troke-linecap="round" stroke-linejoin="round"/><circle cx="214" cy="240" r="9" fill=' +
    '"#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="214" cy="240" r="3.6" fill=' +
    '"#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="298" cy="240" r="9" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="298" cy="240" r="3.6" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="4"/>',
  ),
  mk('animals-peacock', 'طاووس', 'Peacock', 3,
    '<path d="M 90 420 C 100 240 180 130 256 118 C 332 130 412 240 422 420" fill="none" s' +
    'troke="#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><pa' +
    'th d="M 111.111 261.177 L 55.0874 246.166" fill="none" stroke="#303030" stroke-width' +
    '="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="55.0874" cy="246.16' +
    '6" r="20" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="55.0874" cy=' +
    '"246.166" r="8" fill="#303030" stroke="none"/><path d="M 126.096 225 L 75.8667 196" ' +
    'fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin' +
    '="round"/><circle cx="75.8667" cy="196" r="20" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="6"/><circle cx="75.8667" cy="196" r="8" fill="#303030" stroke="none"/><path' +
    ' d="M 149.934 193.934 L 108.922 152.922" fill="none" stroke="#303030" stroke-width="' +
    '5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="108.922" cy="152.922"' +
    ' r="20" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="108.922" cy="1' +
    '52.922" r="8" fill="#303030" stroke="none"/><path d="M 181 170.096 L 152 119.867" fi' +
    'll="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="' +
    'round"/><circle cx="152" cy="119.867" r="20" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="6"/><circle cx="152" cy="119.867" r="8" fill="#303030" stroke="none"/><path d' +
    '="M 217.177 155.111 L 202.166 99.0874" fill="none" stroke="#303030" stroke-width="5"' +
    ' stroke-linecap="round" stroke-linejoin="round"/><circle cx="202.166" cy="99.0874" r' +
    '="20" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="202.166" cy="99.' +
    '0874" r="8" fill="#303030" stroke="none"/><path d="M 256 150 L 256 92" fill="none" s' +
    'troke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><ci' +
    'rcle cx="256" cy="92" r="20" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circ' +
    'le cx="256" cy="92" r="8" fill="#303030" stroke="none"/><path d="M 294.823 155.111 L' +
    ' 309.834 99.0874" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="roun' +
    'd" stroke-linejoin="round"/><circle cx="309.834" cy="99.0874" r="20" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="6"/><circle cx="309.834" cy="99.0874" r="8" fill="#30' +
    '3030" stroke="none"/><ellipse cx="256" cy="380" rx="66" ry="84" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="8"/><path d="M 282 344.4 C 326.4 354 328.8 398.4 290.4 414' +
    ' C 277.2 396 276 362.4 282 344.4 Z" fill="#FFFFFF" stroke="#303030" stroke-width="7"' +
    ' stroke-linejoin="round"/><circle cx="256" cy="262" r="50" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="8"/><circle cx="238" cy="254" r="12" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="7"/><circle cx="238.96" cy="255.68" r="6" fill="#303030" stroke=' +
    '"none"/><circle cx="242.56" cy="250.16" r="3" fill="#FFFFFF" stroke="none"/><circle ' +
    'cx="274" cy="254" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle c' +
    'x="274.96" cy="255.68" r="6" fill="#303030" stroke="none"/><circle cx="278.56" cy="2' +
    '50.16" r="3" fill="#FFFFFF" stroke="none"/><polygon points="246,276 266,276 256,292"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="' +
    'M 236 214 L 228 186 M 256 212 L 256 182 M 276 214 L 284 186" fill="none" stroke="#30' +
    '3030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="2' +
    '28" cy="180" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="256' +
    '" cy="176" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="284" ' +
    'cy="180" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 238 462 ' +
    'L 238 478 M 274 462 L 274 478" fill="none" stroke="#303030" stroke-width="6" stroke-' +
    'linecap="round" stroke-linejoin="round"/><circle cx="220" cy="268" r="9" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="4"/><circle cx="220" cy="268" r="3.6" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="4"/><circle cx="292" cy="268" r="9" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="4"/><circle cx="292" cy="268" r="3.6" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="4"/>',
  ),
  mk('animals-toucan', 'توکان', 'Toucan', 2,
    '<path d="M 140 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="350" rx="88" ry="100" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="8"/><path d="M 284 307.2 C 343.2 320 3' +
    '46.4 379.2 295.2 400 C 277.6 376 276 331.2 284 307.2 Z" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="7" stroke-linejoin="round"/><circle cx="238" cy="200" r="58" fill=' +
    '"#FFFFFF" stroke="#303030" stroke-width="8"/><circle cx="226" cy="190" r="16" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="227.28" cy="192.24" r="8" fi' +
    'll="#303030" stroke="none"/><circle cx="232.08" cy="184.88" r="3" fill="#FFFFFF" str' +
    'oke="none"/><path d="M 288 186 C 350 176 404 196 412 224 C 404 234 380 238 356 236 C' +
    ' 322 232 298 220 288 206 Z" fill="#FFFFFF" stroke="#303030" stroke-width="7" stroke-' +
    'linejoin="round"/><path d="M 290 210 C 320 226 356 236 390 238 C 380 258 344 266 312' +
    ' 256 C 296 248 288 230 290 210 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" s' +
    'troke-linejoin="round"/><polygon points="240,148 256,122 274,150" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="5" stroke-linejoin="round"/><path d="M 226 300 L 226 460' +
    ' M 270 300 L 270 460" fill="none" stroke="#303030" stroke-width="6" stroke-linecap="' +
    'round" stroke-linejoin="round"/><circle cx="200" cy="216" r="9" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="4"/><circle cx="200" cy="216" r="3.6" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="4"/><circle cx="276" cy="216" r="9" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="4"/><circle cx="276" cy="216" r="3.6" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="4"/>',
  ),
  mk('animals-eagle', 'عقاب', 'Eagle', 2,
    '<path d="M 166 300 C 110 260 70 280 60 330 C 110 320 140 330 160 350 Z" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="7" stroke-linejoin="round"/><path d="M 346 300 C 4' +
    '02 260 442 280 452 330 C 402 320 372 330 352 350 Z" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="7" stroke-linejoin="round"/><path d="M 92 316 L 138 322 M 112 300 L 15' +
    '0 314 M 420 316 L 374 322 M 400 300 L 362 314" fill="none" stroke="#303030" stroke-w' +
    'idth="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="360" ' +
    'rx="82" ry="92" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><ellipse cx="256" ' +
    'cy="388" rx="48" ry="56" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle c' +
    'x="256" cy="216" r="62" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><path d="M' +
    ' 210 196 L 244 206 M 302 196 L 268 206" fill="none" stroke="#303030" stroke-width="7' +
    '" stroke-linecap="round" stroke-linejoin="round"/><circle cx="234" cy="212" r="14" f' +
    'ill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="235.12" cy="213.96" r="' +
    '7" fill="#303030" stroke="none"/><circle cx="239.32" cy="207.52" r="3" fill="#FFFFFF' +
    '" stroke="none"/><circle cx="278" cy="212" r="14" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="7"/><circle cx="279.12" cy="213.96" r="7" fill="#303030" stroke="none"/>' +
    '<circle cx="283.32" cy="207.52" r="3" fill="#FFFFFF" stroke="none"/><path d="M 238 2' +
    '40 Q 256 232 278 240 Q 290 242 286 256 Q 280 276 262 278 Q 244 272 238 240 Z" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 236 4' +
    '52 L 236 470 M 276 452 L 276 470" fill="none" stroke="#303030" stroke-width="6" stro' +
    'ke-linecap="round" stroke-linejoin="round"/><polygon points="220,470 246,470 238,484' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><polygon' +
    ' points="262,470 288,470 280,484" fill="#FFFFFF" stroke="#303030" stroke-width="5" s' +
    'troke-linejoin="round"/>',
  ),
  mk('animals-sparrow', 'گنجشک', 'Sparrow', 1,
    '<path d="M 128 452 L 384 452" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><circle cx="200" cy="470" r="5" fill="#30303' +
    '0" stroke="none"/><circle cx="224" cy="464" r="4" fill="#303030" stroke="none"/><cir' +
    'cle cx="310" cy="468" r="5" fill="#303030" stroke="none"/><polygon points="320,366 3' +
    '86,344 378,396 316,402" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-line' +
    'join="round"/><ellipse cx="244" cy="342" rx="78" ry="74" fill="#FFFFFF" stroke="#303' +
    '030" stroke-width="8"/><path d="M 288 312 C 336 306 352 342 340 370 C 326 356 304 35' +
    '2 290 360 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round' +
    '"/><circle cx="204" cy="232" r="50" fill="#FFFFFF" stroke="#303030" stroke-width="8"' +
    '/><circle cx="186" cy="224" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="7"/' +
    '><circle cx="186.96" cy="225.68" r="6" fill="#303030" stroke="none"/><circle cx="190' +
    '.56" cy="220.16" r="3" fill="#FFFFFF" stroke="none"/><circle cx="222" cy="224" r="12' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="222.96" cy="225.68" ' +
    'r="6" fill="#303030" stroke="none"/><circle cx="226.56" cy="220.16" r="3" fill="#FFF' +
    'FFF" stroke="none"/><polygon points="195,248 213,248 204,264" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 170 300 C 178 284 192' +
    ' 278 206 282" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" s' +
    'troke-linejoin="round"/><path d="M 226 416 L 226 440 M 268 416 L 268 440" fill="none' +
    '" stroke="#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<circle cx="168" cy="240" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><c' +
    'ircle cx="168" cy="240" r="3.6" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><c' +
    'ircle cx="240" cy="240" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><cir' +
    'cle cx="240" cy="240" r="3.6" fill="#FFFFFF" stroke="#303030" stroke-width="4"/>',
  ),
  mk('animals-pigeon', 'کبوتر', 'Pigeon', 1,
    '<path d="M 128 454 L 384 454" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><polygon points="330,380 410,356 400,412 324' +
    ',420" fill="#FFFFFF" stroke="#303030" stroke-width="7" stroke-linejoin="round"/><ell' +
    'ipse cx="252" cy="348" rx="84" ry="88" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"8"/><ellipse cx="252" cy="372" rx="52" ry="56" fill="#FFFFFF" stroke="#303030" stro' +
    'ke-width="6"/><path d="M 282 307.2 C 341.2 320 344.4 379.2 293.2 400 C 275.6 376 274' +
    ' 331.2 282 307.2 Z" fill="#FFFFFF" stroke="#303030" stroke-width="7" stroke-linejoin' +
    '="round"/><circle cx="238" cy="218" r="50" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="8"/><circle cx="221" cy="210" r="12" fill="#FFFFFF" stroke="#303030" stroke-wid' +
    'th="7"/><circle cx="221.96" cy="211.68" r="6" fill="#303030" stroke="none"/><circle ' +
    'cx="225.56" cy="206.16" r="3" fill="#FFFFFF" stroke="none"/><circle cx="255" cy="210' +
    '" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="255.96" cy="2' +
    '11.68" r="6" fill="#303030" stroke="none"/><circle cx="259.56" cy="206.16" r="3" fil' +
    'l="#FFFFFF" stroke="none"/><polygon points="230,234 246,234 238,248" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="6" stroke-linejoin="round"/><polygon points="196,254 ' +
    '216,240 222,262 204,272" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-lin' +
    'ejoin="round"/><path d="M 224 436 L 224 454 M 272 436 L 272 454" fill="none" stroke=' +
    '"#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle c' +
    'x="204" cy="230" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx=' +
    '"204" cy="230" r="3.6" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx=' +
    '"272" cy="230" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="2' +
    '72" cy="230" r="3.6" fill="#FFFFFF" stroke="#303030" stroke-width="4"/>',
  ),
  mk('animals-swan', 'قو', 'Swan', 2,
    '<path d="M 96 452 Q 144 430 192 452 Q 240 474 288 452 Q 336 430 384 452 Q 410 464 42' +
    '8 458" fill="none" stroke="#303030" stroke-width="7" stroke-linecap="round" stroke-l' +
    'inejoin="round"/><path d="M 150 380 C 150 330 200 300 260 300 C 330 300 380 330 378 ' +
    '380 C 376 412 340 428 260 428 C 190 428 150 412 150 380 Z" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="8" stroke-linejoin="round"/><path d="M 170 330 C 160 280 162 22' +
    '0 178 180 C 190 150 214 138 236 148 C 252 156 254 174 244 186 C 232 198 222 216 218 ' +
    '240 C 212 276 214 310 222 336 Z" fill="#FFFFFF" stroke="#303030" stroke-width="8" st' +
    'roke-linejoin="round"/><ellipse cx="230" cy="156" rx="34" ry="26" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="8"/><circle cx="224" cy="148" r="12" fill="#FFFFFF" stro' +
    'ke="#303030" stroke-width="7"/><circle cx="224.96" cy="149.68" r="6" fill="#303030" ' +
    'stroke="none"/><circle cx="228.56" cy="144.16" r="3" fill="#FFFFFF" stroke="none"/><' +
    'polygon points="206,152 176,162 206,172" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="6" stroke-linejoin="round"/><path d="M 180 372 C 220 384 300 384 344 372" fill="n' +
    'one" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round' +
    '"/><path d="M 330 320 C 366 306 384 330 378 356 C 362 346 340 344 326 350 Z" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/>',
  ),
  mk('animals-stork', 'لک‌لک', 'Stork', 2,
    '<path d="M 128 460 L 384 460" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 158 178 L 132 150" fill="none" st' +
    'roke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><pat' +
    'h d="M 96 128 C 110 106 150 102 166 124 C 158 146 116 150 96 128 Z" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="7" stroke-linejoin="round"/><path d="M 122 110 L 130 1' +
    '48 M 148 114 L 138 148" fill="none" stroke="#303030" stroke-width="4" stroke-linecap' +
    '="round" stroke-linejoin="round"/><circle cx="150" cy="200" r="42" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="8"/><circle cx="142" cy="192" r="11" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="7"/><circle cx="142.88" cy="193.54" r="5.5" fill="#30303' +
    '0" stroke="none"/><circle cx="146.18" cy="188.48" r="3" fill="#FFFFFF" stroke="none"' +
    '/><path d="M 186 192 L 140 158 L 132 170 L 178 212 Z" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="6" stroke-linejoin="round"/><path d="M 168 238 C 182 282 192 330 196' +
    ' 360 C 198 376 190 382 178 380" fill="none" stroke="#303030" stroke-width="8" stroke' +
    '-linecap="round" stroke-linejoin="round"/><ellipse cx="262" cy="388" rx="86" ry="60"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="8"/><path d="M 300 352 C 340 344 358 ' +
    '368 348 394 C 334 382 312 380 300 388 Z" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="6" stroke-linejoin="round"/><path d="M 240 446 L 236 460 M 300 444 L 304 460" fil' +
    'l="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="r' +
    'ound"/>',
  ),
  mk('animals-woodpecker', 'دارکوب', 'Woodpecker', 2,
    '<rect x="356" y="96" width="66" height="372" rx="12" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="8"/><path d="M 372 140 C 390 160 390 190 372 210 M 410 250 C 394 270 ' +
    '394 300 410 320 M 374 360 C 392 380 392 404 376 420" fill="none" stroke="#303030" st' +
    'roke-width="5" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="250" cy=' +
    '"330" rx="74" ry="80" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><path d="M 2' +
    '88 296 C 322 288 338 314 330 340 C 316 330 296 330 282 342 Z" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="244" cy="208" r="52"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="8"/><polygon points="206,174 194,136 ' +
    '228,158" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><' +
    'polygon points="234,160 228,120 260,150" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="6" stroke-linejoin="round"/><circle cx="232" cy="200" r="14" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="7"/><circle cx="233.12" cy="201.96" r="7" fill="#303030" s' +
    'troke="none"/><circle cx="237.32" cy="195.52" r="3" fill="#FFFFFF" stroke="none"/><p' +
    'ath d="M 288 208 L 354 216 L 352 230 L 288 226 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><polygon points="296,404 344,424 328,448 286' +
    ',422" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><pat' +
    'h d="M 240 452 L 240 466" fill="none" stroke="#303030" stroke-width="6" stroke-linec' +
    'ap="round" stroke-linejoin="round"/><circle cx="210" cy="222" r="8" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="4"/><circle cx="210" cy="222" r="3.2" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="4"/><circle cx="278" cy="222" r="8" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="4"/><circle cx="278" cy="222" r="3.2" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="4"/>',
  ),
  mk('animals-ostrich', 'شترمرغ', 'Ostrich', 3,
    '<path d="M 128 468 L 384 468" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="320" rx="96" ry="88" f' +
    'ill="#FFFFFF" stroke="#303030" stroke-width="8"/><circle cx="190" cy="290" r="26" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="322" cy="300" r="26" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="256" cy="262" r="26" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="6"/><path d="M 320 340 C 360 330 380 300 3' +
    '82 260 C 384 220 376 190 366 172" fill="none" stroke="#303030" stroke-width="8" stro' +
    'ke-linecap="round" stroke-linejoin="round"/><ellipse cx="366" cy="156" rx="30" ry="2' +
    '4" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><circle cx="360" cy="148" r="12' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="360.96" cy="149.68" ' +
    'r="6" fill="#303030" stroke="none"/><circle cx="364.56" cy="144.16" r="3" fill="#FFF' +
    'FFF" stroke="none"/><polygon points="344,160 322,168 344,178" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 210 406 L 202 468 M 2' +
    '14 436 L 196 452" fill="none" stroke="#303030" stroke-width="6" stroke-linecap="roun' +
    'd" stroke-linejoin="round"/><path d="M 302 406 L 310 468 M 306 436 L 324 452" fill="' +
    'none" stroke="#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="roun' +
    'd"/><path d="M 170 350 C 140 360 130 380 138 396 C 156 388 172 376 180 362 Z" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/>',
  ),
]

const ANIMALS_BUGS: ColoringTemplate[] = [
  mk('animals-bee', 'زنبور', 'Bee', 1,
    '<circle cx="120" cy="150" r="6" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><c' +
    'ircle cx="150" cy="126" r="6" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><cir' +
    'cle cx="184" cy="114" r="6" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><ellip' +
    'se cx="206" cy="176" rx="44" ry="30" fill="#FFFFFF" stroke="#303030" stroke-width="7' +
    '"/><ellipse cx="300" cy="174" rx="44" ry="30" fill="#FFFFFF" stroke="#303030" stroke' +
    '-width="7"/><ellipse cx="256" cy="300" rx="108" ry="92" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="8"/><path d="M 190 218 C 206 260 206 340 190 382 L 226 386 C 244 3' +
    '40 244 260 226 214 Z" fill="#303030" stroke="#303030" stroke-width="7" stroke-linejo' +
    'in="round"/><path d="M 292 218 C 306 260 306 340 292 382 L 324 378 C 340 338 340 262' +
    ' 324 214 Z" fill="#303030" stroke="#303030" stroke-width="7" stroke-linejoin="round"' +
    '/><polygon points="256,392 268,422 244,422" fill="#303030" stroke="#303030" stroke-w' +
    'idth="6" stroke-linejoin="round"/><path d="M 206 148 C 200 130 188 122 174 124 M 300' +
    ' 148 C 306 130 318 122 332 124" fill="none" stroke="#303030" stroke-width="5" stroke' +
    '-linecap="round" stroke-linejoin="round"/><circle cx="174" cy="120" r="8" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="5"/><circle cx="332" cy="120" r="8" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><circle cx="222" cy="250" r="20" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="7"/><circle cx="223.6" cy="252.8" r="10" fill="#303' +
    '030" stroke="none"/><circle cx="229.6" cy="243.6" r="3.4" fill="#FFFFFF" stroke="non' +
    'e"/><circle cx="290" cy="250" r="20" fill="#FFFFFF" stroke="#303030" stroke-width="7' +
    '"/><circle cx="291.6" cy="252.8" r="10" fill="#303030" stroke="none"/><circle cx="29' +
    '7.6" cy="243.6" r="3.4" fill="#FFFFFF" stroke="none"/><path d="M 245 292 Q 256 301 2' +
    '67 292" fill="none" stroke="#303030" stroke-width="6" stroke-linecap="round" stroke-' +
    'linejoin="round"/><circle cx="198" cy="282" r="11" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="4"/><circle cx="198" cy="282" r="4.4" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="4"/><circle cx="314" cy="282" r="11" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="4"/><circle cx="314" cy="282" r="4.4" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="4"/>',
  ),
  mk('animals-butterfly', 'پروانه', 'Butterfly', 2,
    '<circle cx="200" cy="96" r="10" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><c' +
    'ircle cx="312" cy="96" r="10" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><pat' +
    'h d="M 244 180 C 230 140 220 110 206 98 M 268 180 C 282 140 292 110 306 98" fill="no' +
    'ne" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"' +
    '/><path d="M 236 200 C 160 120 60 130 70 220 C 76 280 150 300 232 270 Z" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="8" stroke-linejoin="round"/><path d="M 276 200 C ' +
    '352 120 452 130 442 220 C 436 280 362 300 280 270 Z" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="8" stroke-linejoin="round"/><path d="M 238 268 C 170 300 130 360 160 ' +
    '410 C 190 446 250 420 262 350 Z" fill="#FFFFFF" stroke="#303030" stroke-width="8" st' +
    'roke-linejoin="round"/><path d="M 274 268 C 342 300 382 360 352 410 C 322 446 262 42' +
    '0 250 350 Z" fill="#FFFFFF" stroke="#303030" stroke-width="8" stroke-linejoin="round' +
    '"/><circle cx="160" cy="210" r="34" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    '/><circle cx="352" cy="210" r="34" fill="#FFFFFF" stroke="#303030" stroke-width="6"/' +
    '><circle cx="200" cy="370" r="26" fill="#FFFFFF" stroke="#303030" stroke-width="6"/>' +
    '<circle cx="312" cy="370" r="26" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><' +
    'ellipse cx="256" cy="240" rx="24" ry="66" fill="#FFFFFF" stroke="#303030" stroke-wid' +
    'th="7"/><circle cx="256" cy="170" r="26" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="7"/><circle cx="246" cy="164" r="8" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"7"/><circle cx="246.64" cy="165.12" r="4" fill="#303030" stroke="none"/><circle cx=' +
    '"249.04" cy="161.44" r="3" fill="#FFFFFF" stroke="none"/><circle cx="266" cy="164" r' +
    '="8" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="266.64" cy="165.1' +
    '2" r="4" fill="#303030" stroke="none"/><circle cx="269.04" cy="161.44" r="3" fill="#' +
    'FFFFFF" stroke="none"/><circle cx="256" cy="300" r="6" fill="#303030" stroke="none"/' +
    '><circle cx="256" cy="330" r="6" fill="#303030" stroke="none"/><circle cx="256" cy="' +
    '360" r="6" fill="#303030" stroke="none"/>',
  ),
  mk('animals-ladybug', 'کفشدوزک', 'Ladybug', 1,
    '<path d="M 180 130 C 172 112 178 96 194 92 M 332 130 C 340 112 334 96 318 92" fill="' +
    'none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="roun' +
    'd"/><circle cx="196" cy="90" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="5"/' +
    '><circle cx="316" cy="90" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><c' +
    'ircle cx="256" cy="190" r="56" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><ci' +
    'rcle cx="236" cy="180" r="14" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><cir' +
    'cle cx="237.12" cy="181.96" r="7" fill="#303030" stroke="none"/><circle cx="241.32" ' +
    'cy="175.52" r="3" fill="#FFFFFF" stroke="none"/><circle cx="276" cy="180" r="14" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="277.12" cy="181.96" r="7"' +
    ' fill="#303030" stroke="none"/><circle cx="281.32" cy="175.52" r="3" fill="#FFFFFF" ' +
    'stroke="none"/><path d="M 246 210 Q 256 218 266 210" fill="none" stroke="#303030" st' +
    'roke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M 130 320 C ' +
    '130 240 180 200 256 200 C 332 200 382 240 382 320 C 382 400 332 440 256 440 C 180 44' +
    '0 130 400 130 320 Z" fill="#FFFFFF" stroke="#303030" stroke-width="8" stroke-linejoi' +
    'n="round"/><path d="M 256 200 L 256 440" fill="none" stroke="#303030" stroke-width="' +
    '7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="196" cy="270" r="18" ' +
    'fill="#303030" stroke="none"/><circle cx="316" cy="270" r="18" fill="#303030" stroke' +
    '="none"/><circle cx="170" cy="340" r="16" fill="#303030" stroke="none"/><circle cx="' +
    '342" cy="340" r="16" fill="#303030" stroke="none"/><circle cx="256" cy="300" r="15" ' +
    'fill="#303030" stroke="none"/><circle cx="210" cy="390" r="14" fill="#303030" stroke' +
    '="none"/><circle cx="302" cy="390" r="14" fill="#303030" stroke="none"/>',
  ),
  mk('animals-dragonfly', 'سنجاقک', 'Dragonfly', 2,
    '<ellipse cx="256" cy="150" rx="30" ry="24" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="8"/><circle cx="242" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-wid' +
    'th="7"/><circle cx="242.96" cy="143.68" r="6" fill="#303030" stroke="none"/><circle ' +
    'cx="246.56" cy="138.16" r="3" fill="#FFFFFF" stroke="none"/><circle cx="270" cy="142' +
    '" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="270.96" cy="1' +
    '43.68" r="6" fill="#303030" stroke="none"/><circle cx="274.56" cy="138.16" r="3" fil' +
    'l="#FFFFFF" stroke="none"/><ellipse cx="256" cy="240" rx="20" ry="84" fill="#FFFFFF"' +
    ' stroke="#303030" stroke-width="7"/><path d="M 244 200 L 268 200 M 244 240 L 268 240' +
    ' M 244 280 L 268 280" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="' +
    'round" stroke-linejoin="round"/><path d="M 256 324 C 256 360 250 390 240 410" fill="' +
    'none" stroke="#303030" stroke-width="7" stroke-linecap="round" stroke-linejoin="roun' +
    'd"/><ellipse cx="150" cy="210" rx="84" ry="26" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="7"/><ellipse cx="362" cy="210" rx="84" ry="26" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="7"/><ellipse cx="160" cy="266" rx="74" ry="22" fill="#FFFFFF" stro' +
    'ke="#303030" stroke-width="7"/><ellipse cx="352" cy="266" rx="74" ry="22" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="7"/><path d="M 84 210 L 216 210 M 296 210 L 428 ' +
    '210" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-lin' +
    'ejoin="round"/>',
  ),
  mk('animals-spider', 'عنکبوت', 'Spider', 2,
    '<path d="M 452 64 L 452 190 M 452 64 L 344 64 M 452 64 L 366 128 M 452 64 L 414 168 ' +
    'M 452 64 L 330 108" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="ro' +
    'und" stroke-linejoin="round"/><path d="M 388 84 C 400 120 420 150 448 172 M 366 64 C' +
    ' 380 110 408 148 452 118" fill="none" stroke="#303030" stroke-width="4" stroke-linec' +
    'ap="round" stroke-linejoin="round"/><circle cx="256" cy="300" r="84" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="8"/><circle cx="256" cy="190" r="52" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="8"/><circle cx="238" cy="182" r="13" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="7"/><circle cx="239.04" cy="183.82" r="6.5" fill="#3030' +
    '30" stroke="none"/><circle cx="242.94" cy="177.84" r="3" fill="#FFFFFF" stroke="none' +
    '"/><circle cx="274" cy="182" r="13" fill="#FFFFFF" stroke="#303030" stroke-width="7"' +
    '/><circle cx="275.04" cy="183.82" r="6.5" fill="#303030" stroke="none"/><circle cx="' +
    '278.94" cy="177.84" r="3" fill="#FFFFFF" stroke="none"/><path d="M 247 210 Q 256 218' +
    ' 265 210" fill="none" stroke="#303030" stroke-width="6" stroke-linecap="round" strok' +
    'e-linejoin="round"/><path d="M 176 262 C 120 242 90 212 80 172" fill="none" stroke="' +
    '#303030" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M' +
    ' 170 292 C 110 292 80 282 60 252" fill="none" stroke="#303030" stroke-width="7" stro' +
    'ke-linecap="round" stroke-linejoin="round"/><path d="M 172 322 C 116 332 90 352 78 3' +
    '82" fill="none" stroke="#303030" stroke-width="7" stroke-linecap="round" stroke-line' +
    'join="round"/><path d="M 186 352 C 140 382 120 412 116 442" fill="none" stroke="#303' +
    '030" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M 336' +
    ' 262 C 392 242 422 212 432 172" fill="none" stroke="#303030" stroke-width="7" stroke' +
    '-linecap="round" stroke-linejoin="round"/><path d="M 342 292 C 402 292 432 282 452 2' +
    '52" fill="none" stroke="#303030" stroke-width="7" stroke-linecap="round" stroke-line' +
    'join="round"/><path d="M 340 322 C 396 332 422 352 434 382" fill="none" stroke="#303' +
    '030" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M 326' +
    ' 352 C 372 382 392 412 396 442" fill="none" stroke="#303030" stroke-width="7" stroke' +
    '-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('animals-ant', 'مورچه', 'Ant', 1,
    '<path d="M 256 96 C 300 60 360 66 380 104 C 344 128 292 124 256 96 Z" fill="#FFFFFF"' +
    ' stroke="#303030" stroke-width="7" stroke-linejoin="round"/><path d="M 262 94 L 366 ' +
    '100" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-lin' +
    'ejoin="round"/><circle cx="256" cy="170" r="34" fill="#FFFFFF" stroke="#303030" stro' +
    'ke-width="8"/><circle cx="244" cy="162" r="9" fill="#FFFFFF" stroke="#303030" stroke' +
    '-width="7"/><circle cx="244.72" cy="163.26" r="4.5" fill="#303030" stroke="none"/><c' +
    'ircle cx="247.42" cy="159.12" r="3" fill="#FFFFFF" stroke="none"/><circle cx="268" c' +
    'y="162" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="268.72" ' +
    'cy="163.26" r="4.5" fill="#303030" stroke="none"/><circle cx="271.42" cy="159.12" r=' +
    '"3" fill="#FFFFFF" stroke="none"/><path d="M 234 146 C 222 128 210 120 196 122 M 278' +
    ' 146 C 290 128 302 120 316 122" fill="none" stroke="#303030" stroke-width="5" stroke' +
    '-linecap="round" stroke-linejoin="round"/><circle cx="196" cy="118" r="8" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="5"/><circle cx="316" cy="118" r="8" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><ellipse cx="256" cy="260" rx="30" ry="42" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="8"/><ellipse cx="256" cy="360" rx="44" ry' +
    '="52" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><path d="M 236 286 C 200 300' +
    ' 180 320 170 344 M 276 286 C 312 300 332 320 342 344" fill="none" stroke="#303030" s' +
    'troke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M 232 340 C' +
    ' 200 356 184 376 176 400 M 280 340 C 312 356 328 376 336 400" fill="none" stroke="#3' +
    '03030" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M 2' +
    '40 390 C 216 404 204 420 200 438 M 272 390 C 296 404 308 420 312 438" fill="none" st' +
    'roke="#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
]

const ANIMALS_MORE: ColoringTemplate[] = [
  mk('animals-mole', 'موش کور', 'Mole', 1,
    '<path d="M 128 452 L 384 452" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 170 452 C 190 430 230 420 256 422' +
    ' C 290 424 330 432 344 452" fill="none" stroke="#303030" stroke-width="6" stroke-lin' +
    'ecap="round" stroke-linejoin="round"/><circle cx="200" cy="430" r="5" fill="#303030"' +
    ' stroke="none"/><circle cx="300" cy="428" r="5" fill="#303030" stroke="none"/><circl' +
    'e cx="256" cy="414" r="5" fill="#303030" stroke="none"/><ellipse cx="256" cy="340" r' +
    'x="104" ry="100" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><circle cx="256" ' +
    'cy="218" r="72" fill="#FFFFFF" stroke="#303030" stroke-width="8"/><circle cx="220" c' +
    'y="196" r="7" fill="#303030" stroke="none"/><circle cx="292" cy="196" r="7" fill="#3' +
    '03030" stroke="none"/><ellipse cx="256" cy="240" rx="34" ry="24" fill="#FFFFFF" stro' +
    'ke="#303030" stroke-width="7"/><circle cx="256" cy="236" r="7" fill="#303030" stroke' +
    '="none"/><line x1="222" y1="235.8" x2="192" y2="233" stroke="#303030" stroke-width="' +
    '4" stroke-linecap="round"/><line x1="222" y1="244.2" x2="192" y2="247" stroke="#3030' +
    '30" stroke-width="4" stroke-linecap="round"/><line x1="290" y1="235.8" x2="320" y2="' +
    '233" stroke="#303030" stroke-width="4" stroke-linecap="round"/><line x1="290" y1="24' +
    '4.2" x2="320" y2="247" stroke="#303030" stroke-width="4" stroke-linecap="round"/><el' +
    'lipse cx="180" cy="400" rx="26" ry="20" fill="#FFFFFF" stroke="#303030" stroke-width' +
    '="7"/><ellipse cx="332" cy="400" rx="26" ry="20" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="7"/><ellipse cx="220" cy="442" rx="22" ry="12" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="7"/><ellipse cx="292" cy="442" rx="22" ry="12" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="7"/>',
  ),
  mk('animals-porcupine', 'پورکوپاین', 'Porcupine', 2,
    '<path d="M 128 462 L 384 462" fill="none" stroke="#303030" stroke-width="8" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 256 278 C 348 278 366 360 358 406' +
    ' C 348 448 300 462 256 462 C 212 462 164 448 154 406 C 146 360 164 278 256 278 Z" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="8" stroke-linejoin="round"/><ellipse cx=' +
    '"256" cy="396" rx="58" ry="50" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><po' +
    'lygon points="145.112,335.855 149.423,275.855 173.112,335.855" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="6" stroke-linejoin="round"/><polygon points="163.031,317.59' +
    '7 169.134,257.597 191.031,317.597" fill="#FFFFFF" stroke="#303030" stroke-width="6" ' +
    'stroke-linejoin="round"/><polygon points="186.37,303.623 194.807,243.623 214.37,303.' +
    '623" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><poly' +
    'gon points="213.528,294.891 224.68,234.891 241.528,294.891" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="6" stroke-linejoin="round"/><polygon points="242.64,292.001 25' +
    '6.704,232.001 270.64,292.001" fill="#FFFFFF" stroke="#303030" stroke-width="6" strok' +
    'e-linejoin="round"/><polygon points="271.708,295.152 288.679,235.152 299.708,295.152' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><polygon' +
    ' points="298.737,304.127 318.411,244.127 326.737,304.127" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="6" stroke-linejoin="round"/><polygon points="321.872,318.31 343.' +
    '859,258.31 349.872,318.31" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-l' +
    'inejoin="round"/><polygon points="339.524,336.728 363.276,276.728 367.524,336.728" f' +
    'ill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle cx=' +
    '"190.72" cy="104.32" r="22" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circl' +
    'e cx="190.72" cy="104.32" r="12.1" fill="#FFFFFF" stroke="#303030" stroke-width="5"/' +
    '><circle cx="321.28" cy="104.32" r="22" fill="#FFFFFF" stroke="#303030" stroke-width' +
    '="7"/><circle cx="321.28" cy="104.32" r="12.1" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="5"/><circle cx="256" cy="164" r="96" fill="#FFFFFF" stroke="#303030" stroke' +
    '-width="8"/><circle cx="211" cy="154" r="22" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="7"/><circle cx="212.76" cy="157.08" r="11" fill="#303030" stroke="none"/><cir' +
    'cle cx="219.36" cy="146.96" r="3.74" fill="#FFFFFF" stroke="none"/><circle cx="301" ' +
    'cy="154" r="22" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="302.76' +
    '" cy="157.08" r="11" fill="#303030" stroke="none"/><circle cx="309.36" cy="146.96" r' +
    '="3.74" fill="#FFFFFF" stroke="none"/><ellipse cx="256" cy="200" rx="40" ry="28" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="244" cy="200" r="6" fill=' +
    '"#303030" stroke="none"/><circle cx="268" cy="200" r="6" fill="#303030" stroke="none' +
    '"/><circle cx="168" cy="200" r="14" fill="#FFFFFF" stroke="#303030" stroke-width="4"' +
    '/><circle cx="168" cy="200" r="5.6" fill="#FFFFFF" stroke="#303030" stroke-width="4"' +
    '/><circle cx="344" cy="200" r="14" fill="#FFFFFF" stroke="#303030" stroke-width="4"/' +
    '><circle cx="344" cy="200" r="5.6" fill="#FFFFFF" stroke="#303030" stroke-width="4"/' +
    '><ellipse cx="212" cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="7"/><ellipse cx="300" cy="446" rx="27" ry="16" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="7"/>',
  ),
]

export const ANIMALS_TEMPLATES: ColoringTemplate[] = [
  ...ANIMALS_PETS, ...ANIMALS_WOOD, ...ANIMALS_WILD, ...ANIMALS_FRIENDS, ...ANIMALS_FARM,
  ...ANIMALS_SEA, ...ANIMALS_CREEP, ...ANIMALS_BIRDS, ...ANIMALS_BUGS, ...ANIMALS_MORE,
]
