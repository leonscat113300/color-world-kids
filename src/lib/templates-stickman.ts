// ============================================================ FUNNY STICKMEN
// دسته ۵ «استیک‌من‌های بامزه» — 100 hand-crafted stick figures inspired by the
// reference painter stickman: thin stick limbs (narrow capsules), round head,
// expressive face with open smile + blush, oval feet, one unique prop-set each.
// Style contract: viewBox "0 0 512 512", colorable fill="#FFFFFF",
// details fill="#303030", strokes stroke="#303030" width 7/6/5/4.

import { ColoringTemplate, svgWrap } from './template-types'

const mk = (
  id: string, fa: string, en: string, difficulty: 1 | 2 | 3, body: string,
): ColoringTemplate => ({ id, fa, en, category: 'stickman', difficulty, svg: svgWrap(body) })

const STICKMAN_FUN: ColoringTemplate[] = [
  mk('stick-brush', 'نقاش', 'Painter', 1,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 253.443 253.13 A 5.5 5.5 0 0 1 258.557 262.87 L 178.557 304.87 A ' +
    '5.5 5.5 0 0 1 173.443 295.13 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 256.591 263.468 A 5.5 5.5 0 0 1 255.409 252.532 L 3' +
    '29.409 244.532 A 5.5 5.5 0 0 1 330.591 255.468 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303030"' +
    ' stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><c' +
    'ircle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ci' +
    'rcle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy="13' +
    '7.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 240 170 Q 256 190 272 170 Z" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><circle cx="2' +
    '18" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="294' +
    '" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><path d="M 194 11' +
    '4 C 198 86 236 76 264 78 C 296 80 318 96 316 114 C 286 122 226 122 194 114 Z" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="226"' +
    ' cy="94" r="5" fill="#303030" stroke="none"/><circle cx="250" cy="86" r="5" fill="#3' +
    '03030" stroke="none"/><circle cx="278" cy="92" r="5" fill="#303030" stroke="none"/><' +
    'circle cx="298" cy="100" r="5" fill="#303030" stroke="none"/><path d="M 314 116 L 33' +
    '0 120" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-l' +
    'inejoin="round"/><ellipse cx="176" cy="310" rx="46" ry="34" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="6"/><circle cx="194" cy="288" r="9" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="5"/><circle cx="154" cy="306" r="7" fill="#303030" stroke="none"' +
    '/><circle cx="170" cy="296" r="7" fill="#303030" stroke="none"/><circle cx="186" cy=' +
    '"308" r="7" fill="#303030" stroke="none"/><circle cx="160" cy="324" r="7" fill="#303' +
    '030" stroke="none"/><circle cx="180" cy="322" r="7" fill="#303030" stroke="none"/><p' +
    'ath d="M 333.561 252.752 A 4.5 4.5 0 0 1 326.439 247.248 L 360.439 203.248 A 4.5 4.5' +
    ' 0 0 1 367.561 208.752 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-li' +
    'nejoin="round"/><circle cx="364" cy="200" r="8" fill="#FFFFFF" stroke="#303030" stro' +
    'ke-width="5"/><circle cx="364" cy="200" r="4" fill="#303030" stroke="none"/>',
  ),
  mk('stick-soccer', 'بازیکن فوتبال', 'Soccer Player', 2,
    '<path d="M 251.102 376.535 A 6 6 0 0 1 260.898 383.465 L 202.898 465.465 A 6 6 0 0 1' +
    ' 193.102 458.535 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><ellipse cx="202" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 253.706 385.544 A 6 6 0 0 1 258.294 374.456 L 316.294 ' +
    '398.456 A 6 6 0 0 1 311.706 409.544 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"6" stroke-linejoin="round"/><path d="M 318.933 407.415 A 6 6 0 0 1 309.067 400.585 ' +
    'L 345.067 348.585 A 6 6 0 0 1 354.933 355.415 Z" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="6" stroke-linejoin="round"/><ellipse cx="354" cy="358" rx="17" ry="10" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 2' +
    '02 L 262 380 A 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    ' stroke-linejoin="round"/><path d="M 252.607 253.671 A 5.5 5.5 0 0 1 259.393 262.329' +
    ' L 185.393 320.329 A 5.5 5.5 0 0 1 178.607 311.671 Z" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="6" stroke-linejoin="round"/><path d="M 253.833 263.055 A 5.5 5.5 0 0' +
    ' 1 258.167 252.945 L 328.167 282.945 A 5.5 5.5 0 0 1 323.833 293.055 Z" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="1' +
    '50" r="54" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="14' +
    '2" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144' +
    '" r="6" fill="#303030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFF' +
    'FFF" stroke="none"/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><circle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><ci' +
    'rcle cx="280.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 238 170 Q ' +
    '256 192 274 170 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin=' +
    '"round"/><path d="M 247 179 Q 256 185 265 179" fill="none" stroke="#303030" stroke-w' +
    'idth="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="218" cy="160" r' +
    '="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="294" cy="160" r="' +
    '9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><path d="M 204 114 C 206 88 306' +
    ' 88 308 114 C 276 122 236 122 204 114 Z" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="6" stroke-linejoin="round"/><path d="M 306 110 L 326 108 L 318 122 Z" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><circle cx="240" cy="' +
    '102" r="4" fill="#303030" stroke="none"/><circle cx="266" cy="100" r="4" fill="#3030' +
    '30" stroke="none"/><circle cx="182" cy="316" r="8" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="5"/><circle cx="326" cy="288" r="8" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><polygon points="312,448 348,448 340,416 320,416" fill="#FFFFFF" stro' +
    'ke="#303030" stroke-width="5" stroke-linejoin="round"/><path d="M 320 416 C 314 404 ' +
    '346 404 340 416" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round' +
    '" stroke-linejoin="round"/><path d="M 324 436 L 336 436" fill="none" stroke="#303030' +
    '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('stick-basket', 'بسکتبال‌باز', 'Basketball Player', 2,
    '<path d="M 250.677 377.232 A 6 6 0 0 1 261.323 382.768 L 235.323 432.768 A 6 6 0 0 1' +
    ' 224.677 427.232 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><path d="M 234.933 426.585 A 6 6 0 0 1 225.067 433.415 L 207.067 407.415 A' +
    ' 6 6 0 0 1 216.933 400.585 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" strok' +
    'e-linejoin="round"/><ellipse cx="216" cy="410" rx="17" ry="10" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="5"/><path d="M 250.677 382.768 A 6 6 0 0 1 261.323 377.232 ' +
    'L 287.323 427.232 A 6 6 0 0 1 276.677 432.768 Z" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="6" stroke-linejoin="round"/><path d="M 286.933 433.415 A 6 6 0 0 1 277.06' +
    '7 426.585 L 295.067 400.585 A 6 6 0 0 1 304.933 407.415 Z" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="6" stroke-linejoin="round"/><ellipse cx="304" cy="410" rx="17" ' +
    'ry="10" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0' +
    ' 0 1 262 202 L 262 380 A 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke' +
    '-width="6" stroke-linejoin="round"/><path d="M 260.111 254.346 A 5.5 5.5 0 0 1 251.8' +
    '89 261.654 L 187.889 189.654 A 5.5 5.5 0 0 1 196.111 182.346 Z" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 260.111 261.654 A 5' +
    '.5 5.5 0 0 1 251.889 254.346 L 315.889 182.346 A 5.5 5.5 0 0 1 324.111 189.654 Z" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="' +
    '256" cy="150" r="54" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="2' +
    '36" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="23' +
    '7" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" ' +
    'fill="#FFFFFF" stroke="none"/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="5"/><circle cx="277" cy="144" r="6" fill="#303030" stroke="' +
    'none"/><circle cx="280.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M ' +
    '238 170 Q 256 192 274 170 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke' +
    '-linejoin="round"/><path d="M 247 179 Q 256 185 265 179" fill="none" stroke="#303030' +
    '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="218" ' +
    'cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="294" cy' +
    '="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><path d="M 204 114 C ' +
    '206 88 306 88 308 114 C 276 122 236 122 204 114 Z" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="6" stroke-linejoin="round"/><path d="M 306 110 L 326 108 L 318 122 Z" f' +
    'ill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><circle cx=' +
    '"240" cy="102" r="4" fill="#303030" stroke="none"/><circle cx="266" cy="100" r="4" f' +
    'ill="#303030" stroke="none"/><circle cx="192" cy="186" r="8" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="5"/><circle cx="320" cy="186" r="8" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="5"/><circle cx="256" cy="340" r="24" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="6"/><path d="M 232 340 C 244.0 328.0 268.0 328.0 280 340 M 256 3' +
    '16 C 246.4 332.8 246.4 347.2 256 364" fill="none" stroke="#303030" stroke-width="4" ' +
    'stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('stick-tennis', 'تنیس‌باز', 'Tennis Player', 2,
    '<path d="M 251.326 376.238 A 6 6 0 0 1 260.674 383.762 L 194.674 465.762 A 6 6 0 0 1' +
    ' 185.326 458.238 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><ellipse cx="194" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 251.326 383.762 A 6 6 0 0 1 260.674 376.238 L 326.674 ' +
    '458.238 A 6 6 0 0 1 317.326 465.762 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"6" stroke-linejoin="round"/><ellipse cx="326" cy="468" rx="17" ry="10" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 3' +
    '80 A 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-li' +
    'nejoin="round"/><path d="M 252.421 253.824 A 5.5 5.5 0 0 1 259.579 262.176 L 189.579' +
    ' 322.176 A 5.5 5.5 0 0 1 182.421 313.824 Z" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="6" stroke-linejoin="round"/><path d="M 258.744 262.766 A 5.5 5.5 0 0 1 253.256' +
    ' 253.234 L 319.256 215.234 A 5.5 5.5 0 0 1 324.744 224.766 Z" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fi' +
    'll="#303030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" strok' +
    'e="none"/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="5"/><circle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="2' +
    '80.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 240 170 Q 256 190 27' +
    '2 170 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><' +
    'circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><ci' +
    'rcle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><path' +
    ' d="M 204 114 C 206 88 240 78 270 82 C 300 86 308 102 306 114 Z" fill="#FFFFFF" stro' +
    'ke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 302 110 C 326 110 ' +
    '336 116 334 122 C 318 120 306 118 302 116 Z" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="5" stroke-linejoin="round"/><circle cx="186" cy="318" r="8" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="5"/><ellipse cx="336" cy="194" rx="20" ry="26" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6"/><path d="M 328 212 L 314 236" fill="none" ' +
    'stroke="#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><p' +
    'ath d="M 326 180 L 346 206 M 346 180 L 326 206" fill="none" stroke="#303030" stroke-' +
    'width="3" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('stick-baseball', 'بیسبال‌باز', 'Baseball Player', 2,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 252.215 254.01 A 5.5 5.5 0 0 1 259.785 261.99 L 181.785 335.99 A ' +
    '5.5 5.5 0 0 1 174.215 328.01 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 252.215 261.99 A 5.5 5.5 0 0 1 259.785 254.01 L 337' +
    '.785 328.01 A 5.5 5.5 0 0 1 330.215 335.99 Z" fill="#FFFFFF" stroke="#303030" stroke' +
    '-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303030" str' +
    'oke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><circl' +
    'e cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle' +
    ' cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy="137.8"' +
    ' r="3" fill="#FFFFFF" stroke="none"/><path d="M 240 170 Q 256 190 272 170 Z" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><circle cx="218" ' +
    'cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="294" cy' +
    '="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><path d="M 308 114 C ' +
    '306 88 272 78 242 82 C 212 86 204 102 206 114 Z" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="6" stroke-linejoin="round"/><path d="M 210 110 C 186 110 176 116 178 122 ' +
    'C 194 120 206 118 210 116 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke' +
    '-linejoin="round"/><circle cx="178" cy="332" r="8" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="5"/><path d="M 346.434 342.757 A 7 7 0 0 1 333.566 337.243 L 357.566 28' +
    '1.243 A 7 7 0 0 1 370.434 286.757 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6' +
    '" stroke-linejoin="round"/><circle cx="366" cy="280" r="8" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="5"/>',
  ),
  mk('stick-golf', 'گلف‌باز', 'Golfer', 2,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 252.361 253.876 A 5.5 5.5 0 0 1 259.639 262.124 L 191.639 322.124' +
    ' A 5.5 5.5 0 0 1 184.361 313.876 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    ' stroke-linejoin="round"/><path d="M 255.866 263.498 A 5.5 5.5 0 0 1 256.134 252.502' +
    ' L 338.134 254.502 A 5.5 5.5 0 0 1 337.866 265.498 Z" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303' +
    '030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"' +
    '/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/' +
    '><circle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy' +
    '="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 240 170 Q 256 190 272 170 Z"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><circle c' +
    'x="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx=' +
    '"294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><path d="M 20' +
    '4 114 C 206 88 240 78 270 82 C 300 86 308 102 306 114 Z" fill="#FFFFFF" stroke="#303' +
    '030" stroke-width="6" stroke-linejoin="round"/><path d="M 302 110 C 326 110 336 116 ' +
    '334 122 C 318 120 306 118 302 116 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5' +
    '" stroke-linejoin="round"/><circle cx="188" cy="318" r="8" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="5"/><path d="M 334 266 L 340 220 L 354 208" fill="none" stroke=' +
    '"#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="' +
    'M 348 202 C 358 204 362 212 356 216" fill="none" stroke="#303030" stroke-width="5" s' +
    'troke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('stick-bowling', 'بولینگ‌باز', 'Bowling Player', 2,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 252.215 254.01 A 5.5 5.5 0 0 1 259.785 261.99 L 181.785 335.99 A ' +
    '5.5 5.5 0 0 1 174.215 328.01 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 252.215 261.99 A 5.5 5.5 0 0 1 259.785 254.01 L 337' +
    '.785 328.01 A 5.5 5.5 0 0 1 330.215 335.99 Z" fill="#FFFFFF" stroke="#303030" stroke' +
    '-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303030" str' +
    'oke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><circl' +
    'e cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle' +
    ' cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy="137.8"' +
    ' r="3" fill="#FFFFFF" stroke="none"/><path d="M 240 170 Q 256 190 272 170 Z" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><circle cx="218" ' +
    'cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="294" cy' +
    '="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="178" cy="' +
    '332" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="334" cy="33' +
    '2" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="404" cy="430"' +
    ' r="20" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><polygon points="438,438 4' +
    '32,406 438,398 446,406 442,438" fill="#FFFFFF" stroke="#303030" stroke-width="5" str' +
    'oke-linejoin="round"/><polygon points="460,438 456,410 462,402 468,410 464,438" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><path d="M 388' +
    ' 420 C 398 412 412 412 420 418" fill="none" stroke="#303030" stroke-width="4" stroke' +
    '-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('stick-archer', 'تیرانداز', 'Archer', 2,
    '<path d="M 251.326 376.238 A 6 6 0 0 1 260.674 383.762 L 194.674 465.762 A 6 6 0 0 1' +
    ' 185.326 458.238 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><ellipse cx="194" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 251.326 383.762 A 6 6 0 0 1 260.674 376.238 L 326.674 ' +
    '458.238 A 6 6 0 0 1 317.326 465.762 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"6" stroke-linejoin="round"/><ellipse cx="326" cy="468" rx="17" ry="10" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 3' +
    '80 A 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-li' +
    'nejoin="round"/><path d="M 252.421 253.824 A 5.5 5.5 0 0 1 259.579 262.176 L 189.579' +
    ' 322.176 A 5.5 5.5 0 0 1 182.421 313.824 Z" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="6" stroke-linejoin="round"/><path d="M 258.744 262.766 A 5.5 5.5 0 0 1 253.256' +
    ' 253.234 L 319.256 215.234 A 5.5 5.5 0 0 1 324.744 224.766 Z" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fi' +
    'll="#303030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" strok' +
    'e="none"/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="5"/><circle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="2' +
    '80.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 240 170 Q 256 190 27' +
    '2 170 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><' +
    'circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><ci' +
    'rcle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><path' +
    ' d="M 204 114 C 206 88 306 88 308 114 C 276 122 236 122 204 114 Z" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 306 110 L 326 10' +
    '8 L 318 122 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="rou' +
    'nd"/><circle cx="240" cy="102" r="4" fill="#303030" stroke="none"/><circle cx="266" ' +
    'cy="100" r="4" fill="#303030" stroke="none"/><circle cx="186" cy="318" r="8" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 312 176 Q 344 214 312 250" fil' +
    'l="none" stroke="#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="r' +
    'ound"/><line x1="312" y1="176" x2="312" y2="250" stroke="#303030" stroke-width="4" s' +
    'troke-linecap="round"/><line x1="312" y1="216" x2="374" y2="214" stroke="#303030" st' +
    'roke-width="3" stroke-linecap="round"/>',
  ),
  mk('stick-runner', 'دونده', 'Runner', 1,
    '<path d="M 250.822 376.969 A 6 6 0 0 1 261.178 383.031 L 213.178 465.031 A 6 6 0 0 1' +
    ' 202.822 458.969 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><ellipse cx="212" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 251.2 383.6 A 6 6 0 0 1 260.8 376.4 L 302.8 432.4 A 6 ' +
    '6 0 0 1 293.2 439.6 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linej' +
    'oin="round"/><path d="M 301.559 440.83 A 6 6 0 0 1 294.441 431.17 L 332.441 403.17 A' +
    ' 6 6 0 0 1 339.559 412.83 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke' +
    '-linejoin="round"/><ellipse cx="340" cy="414" rx="17" ry="10" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6 0' +
    ' 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><path d="M 253.733 252.989 A 5.5 5.5 0 0 1 258.267 263.011 L 174.267 301.011 A' +
    ' 5.5 5.5 0 0 1 169.733 290.989 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" s' +
    'troke-linejoin="round"/><path d="M 253.934 263.097 A 5.5 5.5 0 0 1 258.066 252.903 L' +
    ' 332.066 282.903 A 5.5 5.5 0 0 1 327.934 293.097 Z" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#30303' +
    '0" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/>' +
    '<circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><' +
    'circle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy="' +
    '137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 238 170 Q 256 192 274 170 Z" f' +
    'ill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><path d="M ' +
    '247 179 Q 256 185 265 179" fill="none" stroke="#303030" stroke-width="4" stroke-line' +
    'cap="round" stroke-linejoin="round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="4"/><path d="M 204 114 C 206 88 306 88 308 114 C 276 12' +
    '2 236 122 204 114 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoi' +
    'n="round"/><path d="M 306 110 L 326 108 L 318 122 Z" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5" stroke-linejoin="round"/><circle cx="240" cy="102" r="4" fill="#30' +
    '3030" stroke="none"/><circle cx="266" cy="100" r="4" fill="#303030" stroke="none"/><' +
    'circle cx="172" cy="296" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ci' +
    'rcle cx="330" cy="288" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path' +
    ' d="M 126 316 L 150 316 M 120 344 L 142 344" fill="none" stroke="#303030" stroke-wid' +
    'th="4" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('stick-jumper', 'پرنده', 'Jumper', 1,
    '<path d="M 250.677 377.232 A 6 6 0 0 1 261.323 382.768 L 235.323 432.768 A 6 6 0 0 1' +
    ' 224.677 427.232 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><path d="M 234.933 426.585 A 6 6 0 0 1 225.067 433.415 L 207.067 407.415 A' +
    ' 6 6 0 0 1 216.933 400.585 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" strok' +
    'e-linejoin="round"/><ellipse cx="216" cy="410" rx="17" ry="10" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="5"/><path d="M 250.677 382.768 A 6 6 0 0 1 261.323 377.232 ' +
    'L 287.323 427.232 A 6 6 0 0 1 276.677 432.768 Z" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="6" stroke-linejoin="round"/><path d="M 286.933 433.415 A 6 6 0 0 1 277.06' +
    '7 426.585 L 295.067 400.585 A 6 6 0 0 1 304.933 407.415 Z" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="6" stroke-linejoin="round"/><ellipse cx="304" cy="410" rx="17" ' +
    'ry="10" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0' +
    ' 0 1 262 202 L 262 380 A 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke' +
    '-width="6" stroke-linejoin="round"/><path d="M 260.111 254.346 A 5.5 5.5 0 0 1 251.8' +
    '89 261.654 L 187.889 189.654 A 5.5 5.5 0 0 1 196.111 182.346 Z" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 260.111 261.654 A 5' +
    '.5 5.5 0 0 1 251.889 254.346 L 315.889 182.346 A 5.5 5.5 0 0 1 324.111 189.654 Z" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="' +
    '256" cy="150" r="54" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><path d="M 22' +
    '6 142 Q 236 133 246 142" fill="none" stroke="#303030" stroke-width="5" stroke-lineca' +
    'p="round" stroke-linejoin="round"/><path d="M 266 142 Q 276 133 286 142" fill="none"' +
    ' stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><' +
    'path d="M 238 170 Q 256 192 274 170 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"5" stroke-linejoin="round"/><path d="M 247 179 Q 256 185 265 179" fill="none" strok' +
    'e="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle' +
    ' cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle c' +
    'x="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx=' +
    '"192" cy="186" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="3' +
    '20" cy="186" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 180 ' +
    '470 C 190 458 206 458 214 468" fill="none" stroke="#303030" stroke-width="4" stroke-' +
    'linecap="round" stroke-linejoin="round"/><path d="M 298 468 C 306 456 322 456 330 46' +
    '6" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linej' +
    'oin="round"/>',
  ),
  mk('stick-dancer', 'رقاص', 'Dancer', 2,
    '<path d="M 250.743 377.108 A 6 6 0 0 1 261.257 382.892 L 217.257 462.892 A 6 6 0 0 1' +
    ' 206.743 457.108 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><ellipse cx="216" cy="466" rx="17" ry="10" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 250.92 383.193 A 6 6 0 0 1 261.08 376.807 L 305.08 446' +
    '.807 A 6 6 0 0 1 294.92 453.193 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" ' +
    'stroke-linejoin="round"/><ellipse cx="304" cy="456" rx="17" ry="10" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A' +
    ' 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejo' +
    'in="round"/><path d="M 257.493 252.707 A 5.5 5.5 0 0 1 254.507 263.293 L 176.507 241' +
    '.293 A 5.5 5.5 0 0 1 179.493 230.707 Z" fill="#FFFFFF" stroke="#303030" stroke-width' +
    '="6" stroke-linejoin="round"/><path d="M 252.663 262.372 A 5.5 5.5 0 0 1 259.337 253' +
    '.628 L 335.337 311.628 A 5.5 5.5 0 0 1 328.663 320.372 Z" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="' +
    '#303030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="n' +
    'one"/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"5"/><circle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8' +
    '" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 270 17' +
    '4" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linej' +
    'oin="round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="4"/><circle cx="208" cy="100" r="8" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="4"/><circle cx="219.413" cy="108.292" r="8" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="4"/><circle cx="215.053" cy="121.708" r="8" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="4"/><circle cx="200.947" cy="121.708" r="8" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="4"/><circle cx="196.587" cy="108.292" r="8" fill="#FFFFFF" stro' +
    'ke="#303030" stroke-width="4"/><circle cx="208" cy="112" r="6" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="4"/><circle cx="178" cy="236" r="8" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="5"/><circle cx="332" cy="316" r="8" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="5"/><path d="M 178 236 C 148 258 138 300 158 332" fill="none" s' +
    'troke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('stick-singer', 'خواننده', 'Singer', 1,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 253.443 253.13 A 5.5 5.5 0 0 1 258.557 262.87 L 178.557 304.87 A ' +
    '5.5 5.5 0 0 1 173.443 295.13 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 256.591 263.468 A 5.5 5.5 0 0 1 255.409 252.532 L 3' +
    '29.409 244.532 A 5.5 5.5 0 0 1 330.591 255.468 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="138" r="14" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><circle cx="237" cy="140" r="7" fill="#303030"' +
    ' stroke="none"/><circle cx="241.6" cy="133.1" r="3" fill="#FFFFFF" stroke="none"/><c' +
    'ircle cx="276" cy="138" r="14" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ci' +
    'rcle cx="277" cy="140" r="7" fill="#303030" stroke="none"/><circle cx="281.6" cy="13' +
    '3.1" r="3" fill="#FFFFFF" stroke="none"/><path d="M 240 170 Q 256 190 272 170 Z" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><circle cx="2' +
    '18" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="294' +
    '" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="176" ' +
    'cy="300" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="330" cy' +
    '="226" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><rect x="325" y="236' +
    '" width="10" height="30" rx="4" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><p' +
    'ath d="M 325 266 C 328 276 332 276 335 266" fill="none" stroke="#303030" stroke-widt' +
    'h="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 366 176 L 366 150 C' +
    ' 372 146 378 148 380 154" fill="none" stroke="#303030" stroke-width="4" stroke-linec' +
    'ap="round" stroke-linejoin="round"/><circle cx="363" cy="179" r="5" fill="#303030" s' +
    'troke="none"/><path d="M 388 168 L 388 144 C 394 140 400 142 402 148" fill="none" st' +
    'roke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><cir' +
    'cle cx="385" cy="171" r="5" fill="#303030" stroke="none"/>',
  ),
  mk('stick-guitarist', 'گیتاریست', 'Guitarist', 2,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 252.215 254.01 A 5.5 5.5 0 0 1 259.785 261.99 L 181.785 335.99 A ' +
    '5.5 5.5 0 0 1 174.215 328.01 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 252.215 261.99 A 5.5 5.5 0 0 1 259.785 254.01 L 337' +
    '.785 328.01 A 5.5 5.5 0 0 1 330.215 335.99 Z" fill="#FFFFFF" stroke="#303030" stroke' +
    '-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303030" str' +
    'oke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><circl' +
    'e cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle' +
    ' cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy="137.8"' +
    ' r="3" fill="#FFFFFF" stroke="none"/><path d="M 238 170 Q 256 192 274 170 Z" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><path d="M 247 17' +
    '9 Q 256 185 265 179" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="r' +
    'ound" stroke-linejoin="round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="4"/><circle cx="178" cy="332" r="8" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="5"/><circle cx="334" cy="338" r="24" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="6"/><circle cx="336" cy="306" r="16" fill="#FFFFFF" stroke="#303' +
    '030" stroke-width="6"/><circle cx="334" cy="336" r="8" fill="#FFFFFF" stroke="#30303' +
    '0" stroke-width="4"/><line x1="336" y1="290" x2="336" y2="324" stroke="#303030" stro' +
    'ke-width="3" stroke-linecap="round"/><rect x="330" y="282" width="12" height="10" rx' +
    '="3" fill="#FFFFFF" stroke="#303030" stroke-width="4"/>',
  ),
  mk('stick-drummer', 'درامر', 'Drummer', 2,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 253.443 253.13 A 5.5 5.5 0 0 1 258.557 262.87 L 178.557 304.87 A ' +
    '5.5 5.5 0 0 1 173.443 295.13 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 256.591 263.468 A 5.5 5.5 0 0 1 255.409 252.532 L 3' +
    '29.409 244.532 A 5.5 5.5 0 0 1 330.591 255.468 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303030"' +
    ' stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><c' +
    'ircle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ci' +
    'rcle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy="13' +
    '7.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 238 170 Q 256 192 274 170 Z" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><path d="M 24' +
    '7 179 Q 256 185 265 179" fill="none" stroke="#303030" stroke-width="4" stroke-lineca' +
    'p="round" stroke-linejoin="round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stro' +
    'ke="#303030" stroke-width="4"/><circle cx="176" cy="300" r="8" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="5"/><circle cx="330" cy="250" r="8" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="5"/><ellipse cx="334" cy="320" rx="32" ry="12" fill="#FFFFFF"' +
    ' stroke="#303030" stroke-width="6"/><path d="M 302 320 L 302 346 M 366 320 L 366 346' +
    ' M 302 346 C 324 354 344 354 366 346" fill="none" stroke="#303030" stroke-width="5" ' +
    'stroke-linecap="round" stroke-linejoin="round"/><path d="M 356.8 288.4 A 4 4 0 0 1 3' +
    '63.2 283.6 L 381.2 307.6 A 4 4 0 0 1 374.8 312.4 Z" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="6" stroke-linejoin="round"/><path d="M 341.324 282.973 A 4 4 0 0 1 346' +
    '.676 277.027 L 366.676 295.027 A 4 4 0 0 1 361.324 300.973 Z" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="6" stroke-linejoin="round"/>',
  ),
  mk('stick-pianist', 'پیانیست', 'Pianist', 2,
    '<path d="M 251.437 376.104 A 6 6 0 0 1 260.563 383.896 L 190.563 465.896 A 6 6 0 0 1' +
    ' 181.437 458.104 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><ellipse cx="190" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 251.437 383.896 A 6 6 0 0 1 260.563 376.104 L 330.563 ' +
    '458.104 A 6 6 0 0 1 321.437 465.896 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"6" stroke-linejoin="round"/><ellipse cx="330" cy="468" rx="17" ry="10" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 3' +
    '80 A 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-li' +
    'nejoin="round"/><path d="M 252.3 253.93 A 5.5 5.5 0 0 1 259.7 262.07 L 215.7 302.07 ' +
    'A 5.5 5.5 0 0 1 208.3 293.93 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 206.961 295.795 A 5.5 5.5 0 0 1 217.039 300.205 L 2' +
    '03.039 332.205 A 5.5 5.5 0 0 1 192.961 327.795 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><path d="M 252.3 262.07 A 5.5 5.5 0 0 1 259.' +
    '7 253.93 L 303.7 293.93 A 5.5 5.5 0 0 1 296.3 302.07 Z" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="6" stroke-linejoin="round"/><path d="M 294.961 300.205 A 5.5 5.5 0' +
    ' 0 1 305.039 295.795 L 319.039 327.795 A 5.5 5.5 0 0 1 308.961 332.205 Z" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy=' +
    '"150" r="54" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="' +
    '142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="237" cy="1' +
    '44" r="6" fill="#303030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#F' +
    'FFFFF" stroke="none"/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#30303' +
    '0" stroke-width="5"/><circle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><' +
    'circle cx="280.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 ' +
    'Q 256 185 270 174" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="rou' +
    'nd" stroke-linejoin="round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="4"/><circle cx="198" cy="330" r="8" fill="#FFFFFF" stroke="#303' +
    '030" stroke-width="5"/><circle cx="314" cy="330" r="8" fill="#FFFFFF" stroke="#30303' +
    '0" stroke-width="5"/><path d="M 196 340 L 316 340" fill="none" stroke="#303030" stro' +
    'ke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M 216 340 L 21' +
    '6 352 M 236 340 L 236 352 M 256 340 L 256 352 M 276 340 L 276 352 M 296 340 L 296 35' +
    '2" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linej' +
    'oin="round"/>',
  ),
  mk('stick-violinist', 'ویولنیست', 'Violinist', 3,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 252.361 253.876 A 5.5 5.5 0 0 1 259.639 262.124 L 191.639 322.124' +
    ' A 5.5 5.5 0 0 1 184.361 313.876 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    ' stroke-linejoin="round"/><path d="M 255.866 263.498 A 5.5 5.5 0 0 1 256.134 252.502' +
    ' L 338.134 254.502 A 5.5 5.5 0 0 1 337.866 265.498 Z" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303' +
    '030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"' +
    '/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/' +
    '><circle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy' +
    '="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 240 170 Q 256 190 272 170 Z"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><circle c' +
    'x="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx=' +
    '"294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="1' +
    '88" cy="318" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="338' +
    '" cy="260" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="214" ' +
    'cy="250" r="24" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="216" c' +
    'y="218" r="16" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="214" cy' +
    '="248" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><line x1="216" y1="20' +
    '2" x2="216" y2="236" stroke="#303030" stroke-width="3" stroke-linecap="round"/><rect' +
    ' x="210" y="194" width="12" height="10" rx="3" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="4"/><path d="M 354 230 L 318 290" fill="none" stroke="#303030" stroke-width' +
    '="6" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('stick-trumpeter', 'ترومپت‌زن', 'Trumpet Player', 2,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 253.443 253.13 A 5.5 5.5 0 0 1 258.557 262.87 L 178.557 304.87 A ' +
    '5.5 5.5 0 0 1 173.443 295.13 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 256.591 263.468 A 5.5 5.5 0 0 1 255.409 252.532 L 3' +
    '29.409 244.532 A 5.5 5.5 0 0 1 330.591 255.468 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303030"' +
    ' stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><c' +
    'ircle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ci' +
    'rcle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy="13' +
    '7.8" r="3" fill="#FFFFFF" stroke="none"/><circle cx="256" cy="176" r="7" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="5"/><circle cx="218" cy="160" r="9" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="4"/><circle cx="176" cy="300" r="8" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="5"/><circle cx="330" cy="250" r="8" fill="#FFFFFF" stro' +
    'ke="#303030" stroke-width="5"/><path d="M 274 172 C 302 168 320 164 336 158" fill="n' +
    'one" stroke="#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="round' +
    '"/><polygon points="336,146 360,154 336,166" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="5" stroke-linejoin="round"/><path d="M 344 138 L 338 154" fill="none" stroke=' +
    '"#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('stick-flutist', 'فلوت‌زن', 'Flute Player', 2,
    '<path d="M 251.437 376.104 A 6 6 0 0 1 260.563 383.896 L 190.563 465.896 A 6 6 0 0 1' +
    ' 181.437 458.104 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><ellipse cx="190" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 251.437 383.896 A 6 6 0 0 1 260.563 376.104 L 330.563 ' +
    '458.104 A 6 6 0 0 1 321.437 465.896 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"6" stroke-linejoin="round"/><ellipse cx="330" cy="468" rx="17" ry="10" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 3' +
    '80 A 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-li' +
    'nejoin="round"/><path d="M 252.479 253.775 A 5.5 5.5 0 0 1 259.521 262.225 L 187.521' +
    ' 322.225 A 5.5 5.5 0 0 1 180.479 313.775 Z" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="6" stroke-linejoin="round"/><path d="M 258.365 262.966 A 5.5 5.5 0 0 1 253.635' +
    ' 253.034 L 295.635 233.034 A 5.5 5.5 0 0 1 300.365 242.966 Z" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 302.664 235.085 A 5.5' +
    ' 5.5 0 0 1 293.336 240.915 L 273.336 208.915 A 5.5 5.5 0 0 1 282.664 203.085 Z" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="25' +
    '6" cy="150" r="54" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236' +
    '" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="237"' +
    ' cy="144" r="6" fill="#303030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fi' +
    'll="#FFFFFF" stroke="none"/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="5"/><circle cx="277" cy="144" r="6" fill="#303030" stroke="no' +
    'ne"/><circle cx="280.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 24' +
    '2 174 Q 256 185 270 174" fill="none" stroke="#303030" stroke-width="5" stroke-lineca' +
    'p="round" stroke-linejoin="round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stro' +
    'ke="#303030" stroke-width="4"/><circle cx="184" cy="318" r="8" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="5"/><circle cx="278" cy="206" r="8" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="5"/><path d="M 274 176 L 344 190" fill="none" stroke="#303030' +
    '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="284" ' +
    'cy="178" r="3" fill="#303030" stroke="none"/><circle cx="298" cy="181" r="3" fill="#' +
    '303030" stroke="none"/><circle cx="312" cy="184" r="3" fill="#303030" stroke="none"/' +
    '>',
  ),
  mk('stick-skiper', 'طناب‌زن', 'Rope Skipper', 2,
    '<path d="M 250.677 377.232 A 6 6 0 0 1 261.323 382.768 L 235.323 432.768 A 6 6 0 0 1' +
    ' 224.677 427.232 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><path d="M 234.933 426.585 A 6 6 0 0 1 225.067 433.415 L 207.067 407.415 A' +
    ' 6 6 0 0 1 216.933 400.585 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" strok' +
    'e-linejoin="round"/><ellipse cx="216" cy="410" rx="17" ry="10" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="5"/><path d="M 250.677 382.768 A 6 6 0 0 1 261.323 377.232 ' +
    'L 287.323 427.232 A 6 6 0 0 1 276.677 432.768 Z" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="6" stroke-linejoin="round"/><path d="M 286.933 433.415 A 6 6 0 0 1 277.06' +
    '7 426.585 L 295.067 400.585 A 6 6 0 0 1 304.933 407.415 Z" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="6" stroke-linejoin="round"/><ellipse cx="304" cy="410" rx="17" ' +
    'ry="10" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0' +
    ' 0 1 262 202 L 262 380 A 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke' +
    '-width="6" stroke-linejoin="round"/><path d="M 260.111 254.346 A 5.5 5.5 0 0 1 251.8' +
    '89 261.654 L 187.889 189.654 A 5.5 5.5 0 0 1 196.111 182.346 Z" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 260.111 261.654 A 5' +
    '.5 5.5 0 0 1 251.889 254.346 L 315.889 182.346 A 5.5 5.5 0 0 1 324.111 189.654 Z" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="' +
    '256" cy="150" r="54" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><path d="M 22' +
    '6 142 Q 236 133 246 142" fill="none" stroke="#303030" stroke-width="5" stroke-lineca' +
    'p="round" stroke-linejoin="round"/><path d="M 266 142 Q 276 133 286 142" fill="none"' +
    ' stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><' +
    'path d="M 238 170 Q 256 192 274 170 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"5" stroke-linejoin="round"/><path d="M 247 179 Q 256 185 265 179" fill="none" strok' +
    'e="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle' +
    ' cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle c' +
    'x="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx=' +
    '"192" cy="186" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="3' +
    '20" cy="186" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 150 ' +
    '244 C 168 428 344 428 362 244" fill="none" stroke="#303030" stroke-width="5" stroke-' +
    'linecap="round" stroke-linejoin="round"/>',
  ),
  mk('stick-hula', 'هولاهوپ‌باز', 'Hula Hoop Dancer', 2,
    '<path d="M 250.743 377.108 A 6 6 0 0 1 261.257 382.892 L 217.257 462.892 A 6 6 0 0 1' +
    ' 206.743 457.108 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><ellipse cx="216" cy="466" rx="17" ry="10" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 250.92 383.193 A 6 6 0 0 1 261.08 376.807 L 305.08 446' +
    '.807 A 6 6 0 0 1 294.92 453.193 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" ' +
    'stroke-linejoin="round"/><ellipse cx="304" cy="456" rx="17" ry="10" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A' +
    ' 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejo' +
    'in="round"/><path d="M 257.493 252.707 A 5.5 5.5 0 0 1 254.507 263.293 L 176.507 241' +
    '.293 A 5.5 5.5 0 0 1 179.493 230.707 Z" fill="#FFFFFF" stroke="#303030" stroke-width' +
    '="6" stroke-linejoin="round"/><path d="M 252.663 262.372 A 5.5 5.5 0 0 1 259.337 253' +
    '.628 L 335.337 311.628 A 5.5 5.5 0 0 1 328.663 320.372 Z" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="' +
    '#303030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="n' +
    'one"/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"5"/><circle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8' +
    '" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 270 17' +
    '4" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linej' +
    'oin="round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="4"/><circle cx="178" cy="236" r="8" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="5"/><circle cx="332" cy="316" r="8" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"5"/><ellipse cx="256" cy="334" rx="58" ry="20" fill="#FFFFFF" stroke="#303030" stro' +
    'ke-width="6"/>',
  ),
  mk('stick-lifter', 'وزنه‌بردار', 'Weightlifter', 2,
    '<path d="M 251.326 376.238 A 6 6 0 0 1 260.674 383.762 L 194.674 465.762 A 6 6 0 0 1' +
    ' 185.326 458.238 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><ellipse cx="194" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 251.326 383.762 A 6 6 0 0 1 260.674 376.238 L 326.674 ' +
    '458.238 A 6 6 0 0 1 317.326 465.762 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"6" stroke-linejoin="round"/><ellipse cx="326" cy="468" rx="17" ry="10" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 3' +
    '80 A 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-li' +
    'nejoin="round"/><path d="M 260.4 254.7 A 5.5 5.5 0 0 1 251.6 261.3 L 191.6 181.3 A 5' +
    '.5 5.5 0 0 1 200.4 174.7 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-' +
    'linejoin="round"/><path d="M 260.4 261.3 A 5.5 5.5 0 0 1 251.6 254.7 L 311.6 174.7 A' +
    ' 5.5 5.5 0 0 1 320.4 181.3 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" strok' +
    'e-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303030" stroke="none"/><cir' +
    'cle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><circle cx="276" cy="1' +
    '42" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="277" cy="14' +
    '4" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy="137.8" r="3" fill="#FF' +
    'FFFF" stroke="none"/><path d="M 238 170 Q 256 192 274 170 Z" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="5" stroke-linejoin="round"/><path d="M 247 179 Q 256 185 265 ' +
    '179" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-lin' +
    'ejoin="round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="4"/><circle cx="196" cy="178" r="8" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="5"/><circle cx="316" cy="178" r="8" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="5"/><line x1="196" y1="182" x2="316" y2="182" stroke="#303030" stroke-width="6" s' +
    'troke-linecap="round"/><rect x="184" y="164" width="16" height="36" rx="5" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="5"/><rect x="312" y="164" width="16" height="36' +
    '" rx="5" fill="#FFFFFF" stroke="#303030" stroke-width="5"/>',
  ),
  mk('stick-karate', 'کاراته‌کار', 'Karate Kid', 2,
    '<path d="M 251.102 376.535 A 6 6 0 0 1 260.898 383.465 L 202.898 465.465 A 6 6 0 0 1' +
    ' 193.102 458.535 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><ellipse cx="202" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 253.706 385.544 A 6 6 0 0 1 258.294 374.456 L 316.294 ' +
    '398.456 A 6 6 0 0 1 311.706 409.544 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"6" stroke-linejoin="round"/><path d="M 318.933 407.415 A 6 6 0 0 1 309.067 400.585 ' +
    'L 345.067 348.585 A 6 6 0 0 1 354.933 355.415 Z" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="6" stroke-linejoin="round"/><ellipse cx="354" cy="358" rx="17" ry="10" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 2' +
    '02 L 262 380 A 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    ' stroke-linejoin="round"/><path d="M 252.607 253.671 A 5.5 5.5 0 0 1 259.393 262.329' +
    ' L 185.393 320.329 A 5.5 5.5 0 0 1 178.607 311.671 Z" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="6" stroke-linejoin="round"/><path d="M 253.833 263.055 A 5.5 5.5 0 0' +
    ' 1 258.167 252.945 L 328.167 282.945 A 5.5 5.5 0 0 1 323.833 293.055 Z" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="1' +
    '50" r="54" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="14' +
    '2" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144' +
    '" r="6" fill="#303030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFF' +
    'FFF" stroke="none"/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><circle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><ci' +
    'rcle cx="280.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 240 170 Q ' +
    '256 190 272 170 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin=' +
    '"round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"4"/><path d="M 204 114 C 206 88 306 88 308 114 C 276 122 236 122 204 114 Z" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 306 11' +
    '0 L 326 108 L 318 122 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-lin' +
    'ejoin="round"/><circle cx="240" cy="102" r="4" fill="#303030" stroke="none"/><circle' +
    ' cx="266" cy="100" r="4" fill="#303030" stroke="none"/><circle cx="182" cy="316" r="' +
    '8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="326" cy="288" r="8"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 224 382 C 220 396 268 ' +
    '396 264 382" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" st' +
    'roke-linejoin="round"/><polygon points="236,390 252,390 250,400 238,400" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="4" stroke-linejoin="round"/>',
  ),
  mk('stick-skater', 'اسکیت‌باز', 'Skateboarder', 2,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 253.443 253.13 A 5.5 5.5 0 0 1 258.557 262.87 L 178.557 304.87 A ' +
    '5.5 5.5 0 0 1 173.443 295.13 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 256.591 263.468 A 5.5 5.5 0 0 1 255.409 252.532 L 3' +
    '29.409 244.532 A 5.5 5.5 0 0 1 330.591 255.468 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303030"' +
    ' stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><c' +
    'ircle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ci' +
    'rcle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy="13' +
    '7.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 270 174" fill=' +
    '"none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="rou' +
    'nd"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4' +
    '"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/' +
    '><path d="M 308 114 C 306 88 272 78 242 82 C 212 86 204 102 206 114 Z" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 210 110 C 18' +
    '6 110 176 116 178 122 C 194 120 206 118 210 116 Z" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="5" stroke-linejoin="round"/><circle cx="176" cy="300" r="8" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="5"/><circle cx="330" cy="250" r="8" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="5"/><path d="M 222 478 C 236 472 276 472 290 478" f' +
    'ill="none" stroke="#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin=' +
    '"round"/><circle cx="234" cy="488" r="8" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="5"/><circle cx="278" cy="488" r="8" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"5"/>',
  ),
  mk('stick-swimmer', 'شناگر', 'Swimmer', 2,
    '<path d="M 251.326 376.238 A 6 6 0 0 1 260.674 383.762 L 194.674 465.762 A 6 6 0 0 1' +
    ' 185.326 458.238 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><ellipse cx="194" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 251.326 383.762 A 6 6 0 0 1 260.674 376.238 L 326.674 ' +
    '458.238 A 6 6 0 0 1 317.326 465.762 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"6" stroke-linejoin="round"/><ellipse cx="326" cy="468" rx="17" ry="10" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 3' +
    '80 A 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-li' +
    'nejoin="round"/><path d="M 252.421 253.824 A 5.5 5.5 0 0 1 259.579 262.176 L 189.579' +
    ' 322.176 A 5.5 5.5 0 0 1 182.421 313.824 Z" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="6" stroke-linejoin="round"/><path d="M 258.744 262.766 A 5.5 5.5 0 0 1 253.256' +
    ' 253.234 L 319.256 215.234 A 5.5 5.5 0 0 1 324.744 224.766 Z" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fi' +
    'll="#303030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" strok' +
    'e="none"/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="5"/><circle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="2' +
    '80.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 238 170 Q 256 192 27' +
    '4 170 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><' +
    'path d="M 247 179 Q 256 185 265 179" fill="none" stroke="#303030" stroke-width="4" s' +
    'troke-linecap="round" stroke-linejoin="round"/><circle cx="218" cy="160" r="9" fill=' +
    '"#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="294" cy="160" r="9" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="4"/><path d="M 234 138 C 242 132 270 132 278 ' +
    '138" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-lin' +
    'ejoin="round"/><path d="M 236 130 C 244 124 268 124 276 130" fill="none" stroke="#30' +
    '3030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="1' +
    '86" cy="318" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="322' +
    '" cy="220" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 110 47' +
    '0 Q 160 450 210 470 Q 260 490 310 470 Q 355 454 402 470" fill="none" stroke="#303030' +
    '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('stick-climber', 'کوه‌نورد', 'Mountain Climber', 3,
    '<path d="M 251.326 376.238 A 6 6 0 0 1 260.674 383.762 L 194.674 465.762 A 6 6 0 0 1' +
    ' 185.326 458.238 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><ellipse cx="194" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 251.326 383.762 A 6 6 0 0 1 260.674 376.238 L 326.674 ' +
    '458.238 A 6 6 0 0 1 317.326 465.762 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"6" stroke-linejoin="round"/><ellipse cx="326" cy="468" rx="17" ry="10" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 3' +
    '80 A 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-li' +
    'nejoin="round"/><path d="M 252.421 253.824 A 5.5 5.5 0 0 1 259.579 262.176 L 189.579' +
    ' 322.176 A 5.5 5.5 0 0 1 182.421 313.824 Z" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="6" stroke-linejoin="round"/><path d="M 258.744 262.766 A 5.5 5.5 0 0 1 253.256' +
    ' 253.234 L 319.256 215.234 A 5.5 5.5 0 0 1 324.744 224.766 Z" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fi' +
    'll="#303030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" strok' +
    'e="none"/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="5"/><circle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="2' +
    '80.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 240 170 Q 256 190 27' +
    '2 170 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><' +
    'circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><ci' +
    'rcle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><path' +
    ' d="M 204 114 C 206 88 240 78 270 82 C 300 86 308 102 306 114 Z" fill="#FFFFFF" stro' +
    'ke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 302 110 C 326 110 ' +
    '336 116 334 122 C 318 120 306 118 302 116 Z" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="5" stroke-linejoin="round"/><circle cx="186" cy="318" r="8" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="5"/><circle cx="322" cy="220" r="8" fill="#FFFFFF" stro' +
    'ke="#303030" stroke-width="5"/><path d="M 90 462 L 152 318 L 198 404" fill="none" st' +
    'roke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><pol' +
    'ygon points="146,322 152,300 158,322" fill="#FFFFFF" stroke="#303030" stroke-width="' +
    '4" stroke-linejoin="round"/><line x1="120" y1="366" x2="120" y2="296" stroke="#30303' +
    '0" stroke-width="5" stroke-linecap="round"/><polygon points="120,296 160,304 120,318' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/>',
  ),
  mk('stick-reader', 'کتاب‌خوان', 'Reader', 1,
    '<path d="M 251.437 376.104 A 6 6 0 0 1 260.563 383.896 L 190.563 465.896 A 6 6 0 0 1' +
    ' 181.437 458.104 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><ellipse cx="190" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 251.437 383.896 A 6 6 0 0 1 260.563 376.104 L 330.563 ' +
    '458.104 A 6 6 0 0 1 321.437 465.896 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"6" stroke-linejoin="round"/><ellipse cx="330" cy="468" rx="17" ry="10" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 3' +
    '80 A 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-li' +
    'nejoin="round"/><path d="M 252.3 253.93 A 5.5 5.5 0 0 1 259.7 262.07 L 215.7 302.07 ' +
    'A 5.5 5.5 0 0 1 208.3 293.93 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 206.961 295.795 A 5.5 5.5 0 0 1 217.039 300.205 L 2' +
    '03.039 332.205 A 5.5 5.5 0 0 1 192.961 327.795 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><path d="M 252.3 262.07 A 5.5 5.5 0 0 1 259.' +
    '7 253.93 L 303.7 293.93 A 5.5 5.5 0 0 1 296.3 302.07 Z" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="6" stroke-linejoin="round"/><path d="M 294.961 300.205 A 5.5 5.5 0' +
    ' 0 1 305.039 295.795 L 319.039 327.795 A 5.5 5.5 0 0 1 308.961 332.205 Z" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy=' +
    '"150" r="54" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><path d="M 226 142 Q ' +
    '236 133 246 142" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round' +
    '" stroke-linejoin="round"/><path d="M 266 142 Q 276 133 286 142" fill="none" stroke=' +
    '"#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="' +
    'M 242 174 Q 256 185 270 174" fill="none" stroke="#303030" stroke-width="5" stroke-li' +
    'necap="round" stroke-linejoin="round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="4"/><circle cx="198" cy="330" r="8" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="5"/><circle cx="314" cy="330" r="8" fill="#FFFFFF" stro' +
    'ke="#303030" stroke-width="5"/><path d="M 222 330 C 236 320 252 320 256 330 C 260 32' +
    '0 276 320 290 330 L 290 350 C 276 342 260 342 256 350 C 252 342 236 342 222 350 Z" f' +
    'ill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><path d="M ' +
    '256 330 L 256 350" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="rou' +
    'nd" stroke-linejoin="round"/>',
  ),
  mk('stick-writer', 'نویسنده', 'Writer', 1,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 253.443 253.13 A 5.5 5.5 0 0 1 258.557 262.87 L 178.557 304.87 A ' +
    '5.5 5.5 0 0 1 173.443 295.13 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 256.591 263.468 A 5.5 5.5 0 0 1 255.409 252.532 L 3' +
    '29.409 244.532 A 5.5 5.5 0 0 1 330.591 255.468 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303030"' +
    ' stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><c' +
    'ircle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ci' +
    'rcle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy="13' +
    '7.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 270 174" fill=' +
    '"none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="rou' +
    'nd"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4' +
    '"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/' +
    '><rect x="170" y="282" width="40" height="34" rx="4" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 178 292 L 202 292 M 178 300 L 202 300 M 178 308 L 194 ' +
    '308" fill="none" stroke="#303030" stroke-width="3" stroke-linecap="round" stroke-lin' +
    'ejoin="round"/><path d="M 223.13 311.565 A 3.5 3.5 0 0 1 216.87 308.435 L 234.87 272' +
    '.435 A 3.5 3.5 0 0 1 241.13 275.565 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"6" stroke-linejoin="round"/><path d="M 335.289 268.833 A 6 6 0 0 1 324.711 263.167 ' +
    'L 354.711 207.167 A 6 6 0 0 1 365.289 212.833 Z" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="6" stroke-linejoin="round"/><polygon points="356,204 366,214 360,216" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="4" stroke-linejoin="round"/>',
  ),
  mk('stick-thinker', 'متفکر', 'Thinker', 1,
    '<path d="M 251.437 376.104 A 6 6 0 0 1 260.563 383.896 L 190.563 465.896 A 6 6 0 0 1' +
    ' 181.437 458.104 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><ellipse cx="190" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 251.437 383.896 A 6 6 0 0 1 260.563 376.104 L 330.563 ' +
    '458.104 A 6 6 0 0 1 321.437 465.896 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"6" stroke-linejoin="round"/><ellipse cx="330" cy="468" rx="17" ry="10" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 3' +
    '80 A 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-li' +
    'nejoin="round"/><path d="M 252.479 253.775 A 5.5 5.5 0 0 1 259.521 262.225 L 187.521' +
    ' 322.225 A 5.5 5.5 0 0 1 180.479 313.775 Z" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="6" stroke-linejoin="round"/><path d="M 258.365 262.966 A 5.5 5.5 0 0 1 253.635' +
    ' 253.034 L 295.635 233.034 A 5.5 5.5 0 0 1 300.365 242.966 Z" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 302.664 235.085 A 5.5' +
    ' 5.5 0 0 1 293.336 240.915 L 273.336 208.915 A 5.5 5.5 0 0 1 282.664 203.085 Z" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="25' +
    '6" cy="150" r="54" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236' +
    '" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="237"' +
    ' cy="144" r="6" fill="#303030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fi' +
    'll="#FFFFFF" stroke="none"/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="5"/><circle cx="277" cy="144" r="6" fill="#303030" stroke="no' +
    'ne"/><circle cx="280.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><circle cx="2' +
    '56" cy="176" r="5" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="218' +
    '" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="294" ' +
    'cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="184" cy' +
    '="318" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="278" cy="' +
    '206" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 316 160 C 31' +
    '0 146 336 142 334 158 C 332 168 324 168 324 178" fill="none" stroke="#303030" stroke' +
    '-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="324" cy="186"' +
    ' r="4" fill="#303030" stroke="none"/>',
  ),
  mk('stick-sleeper', 'خواب‌آلو', 'Sleepy Head', 1,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 253.443 253.13 A 5.5 5.5 0 0 1 258.557 262.87 L 178.557 304.87 A ' +
    '5.5 5.5 0 0 1 173.443 295.13 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 256.591 263.468 A 5.5 5.5 0 0 1 255.409 252.532 L 3' +
    '29.409 244.532 A 5.5 5.5 0 0 1 330.591 255.468 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="7"/><path d="M 226 142 Q 236 133 246 142" fill="n' +
    'one" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round' +
    '"/><path d="M 266 142 Q 276 133 286 142" fill="none" stroke="#303030" stroke-width="' +
    '5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="256" cy="176" r="5" f' +
    'ill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="218" cy="160" r="9" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="294" cy="160" r="9" fill=' +
    '"#FFFFFF" stroke="#303030" stroke-width="4"/><path d="M 206 112 C 210 86 262 82 284 ' +
    '68 C 300 58 308 64 302 74 C 294 82 264 94 258 110 Z" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5" stroke-linejoin="round"/><circle cx="306" cy="70" r="9" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="5"/><path d="M 206 112 C 236 120 264 118 258 110' +
    '" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejo' +
    'in="round"/><circle cx="176" cy="300" r="8" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="5"/><circle cx="330" cy="250" r="8" fill="#FFFFFF" stroke="#303030" stroke-wid' +
    'th="5"/><path d="M 330 176 L 342 176 L 330 190 L 344 190" fill="none" stroke="#30303' +
    '0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 350 1' +
    '96 L 360 196 L 350 206 L 362 206" fill="none" stroke="#303030" stroke-width="3" stro' +
    'ke-linecap="round" stroke-linejoin="round"/><path d="M 366 212 L 372 212 L 366 218 L' +
    ' 374 218" fill="none" stroke="#303030" stroke-width="3" stroke-linecap="round" strok' +
    'e-linejoin="round"/>',
  ),
  mk('stick-cookman', 'آشپز', 'Chef', 2,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 253.443 253.13 A 5.5 5.5 0 0 1 258.557 262.87 L 178.557 304.87 A ' +
    '5.5 5.5 0 0 1 173.443 295.13 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 256.591 263.468 A 5.5 5.5 0 0 1 255.409 252.532 L 3' +
    '29.409 244.532 A 5.5 5.5 0 0 1 330.591 255.468 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303030"' +
    ' stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><c' +
    'ircle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ci' +
    'rcle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy="13' +
    '7.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 238 170 Q 256 192 274 170 Z" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><path d="M 24' +
    '7 179 Q 256 185 265 179" fill="none" stroke="#303030" stroke-width="4" stroke-lineca' +
    'p="round" stroke-linejoin="round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stro' +
    'ke="#303030" stroke-width="4"/><rect x="222" y="98" width="68" height="34" rx="8" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="234" cy="88" r="17" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="258" cy="80" r="19" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="280" cy="90" r="15" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6"/><path d="M 234 122 L 236 130 M 278 122 L 2' +
    '80 130" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-' +
    'linejoin="round"/><circle cx="176" cy="300" r="8" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="5"/><path d="M 333.35 252.185 A 4 4 0 0 1 326.65 247.815 L 356.65 201.81' +
    '5 A 4 4 0 0 1 363.35 206.185 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><ellipse cx="362" cy="196" rx="8" ry="11" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="4"/><path d="M 370 414 C 370 398 422 398 422 414 C 420 428' +
    ' 372 428 370 414 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin' +
    '="round"/><rect x="366" y="402" width="60" height="8" rx="4" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="4"/><path d="M 382 394 C 378 386 388 386 384 378 M 406 394 C ' +
    '402 386 412 386 408 378" fill="none" stroke="#303030" stroke-width="3" stroke-lineca' +
    'p="round" stroke-linejoin="round"/><path d="M 438.527 369.985 A 4 4 0 0 1 445.473 36' +
    '6.015 L 461.473 394.015 A 4 4 0 0 1 454.527 397.985 Z" fill="#FFFFFF" stroke="#30303' +
    '0" stroke-width="6" stroke-linejoin="round"/><ellipse cx="460" cy="402" rx="9" ry="1' +
    '2" fill="#FFFFFF" stroke="#303030" stroke-width="4"/>',
  ),
  mk('stick-baker', 'نانوا', 'Baker', 2,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 253.443 253.13 A 5.5 5.5 0 0 1 258.557 262.87 L 178.557 304.87 A ' +
    '5.5 5.5 0 0 1 173.443 295.13 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 256.591 263.468 A 5.5 5.5 0 0 1 255.409 252.532 L 3' +
    '29.409 244.532 A 5.5 5.5 0 0 1 330.591 255.468 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303030"' +
    ' stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><c' +
    'ircle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ci' +
    'rcle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy="13' +
    '7.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 270 174" fill=' +
    '"none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="rou' +
    'nd"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4' +
    '"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/' +
    '><rect x="222" y="98" width="68" height="34" rx="8" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="6"/><circle cx="234" cy="88" r="17" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6"/><circle cx="258" cy="80" r="19" fill="#FFFFFF" stroke="#303030" stro' +
    'ke-width="6"/><circle cx="280" cy="90" r="15" fill="#FFFFFF" stroke="#303030" stroke' +
    '-width="6"/><path d="M 234 122 L 236 130 M 278 122 L 280 130" fill="none" stroke="#3' +
    '03030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="' +
    '176" cy="300" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 304' +
    ' 262 C 300 236 326 230 338 242 C 352 232 370 244 364 262 Z" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="5" stroke-linejoin="round"/><path d="M 318 244 L 352 252 M 322' +
    ' 252 L 350 258" fill="none" stroke="#303030" stroke-width="3" stroke-linecap="round"' +
    ' stroke-linejoin="round"/>',
  ),
  mk('stick-doctor', 'دکتر', 'Doctor', 2,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 253.443 253.13 A 5.5 5.5 0 0 1 258.557 262.87 L 178.557 304.87 A ' +
    '5.5 5.5 0 0 1 173.443 295.13 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 256.591 263.468 A 5.5 5.5 0 0 1 255.409 252.532 L 3' +
    '29.409 244.532 A 5.5 5.5 0 0 1 330.591 255.468 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303030"' +
    ' stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><c' +
    'ircle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ci' +
    'rcle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy="13' +
    '7.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 270 174" fill=' +
    '"none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="rou' +
    'nd"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4' +
    '"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/' +
    '><circle cx="176" cy="300" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><' +
    'rect x="310" y="236" width="40" height="28" rx="6" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="5"/><path d="M 330 244 L 330 256 M 324 250 L 336 250" fill="none" strok' +
    'e="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d' +
    '="M 220 266 C 212 290 220 312 240 316 C 252 318 258 310 256 302" fill="none" stroke=' +
    '"#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle c' +
    'x="256" cy="298" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx=' +
    '"220" cy="260" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="2' +
    '32" cy="260" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/>',
  ),
  mk('stick-nurse', 'پرستار', 'Nurse', 2,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 253.443 253.13 A 5.5 5.5 0 0 1 258.557 262.87 L 178.557 304.87 A ' +
    '5.5 5.5 0 0 1 173.443 295.13 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 256.591 263.468 A 5.5 5.5 0 0 1 255.409 252.532 L 3' +
    '29.409 244.532 A 5.5 5.5 0 0 1 330.591 255.468 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303030"' +
    ' stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><c' +
    'ircle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ci' +
    'rcle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy="13' +
    '7.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 270 174" fill=' +
    '"none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="rou' +
    'nd"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4' +
    '"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/' +
    '><path d="M 216 112 C 218 94 294 94 296 112 Z" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="6" stroke-linejoin="round"/><path d="M 256 98 L 256 106 M 252 102 L 260 102' +
    '" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejo' +
    'in="round"/><circle cx="176" cy="300" r="8" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="5"/><path d="M 337.236 257.333 A 3.5 3.5 0 0 1 330.764 254.667 L 344.764 220.6' +
    '67 A 3.5 3.5 0 0 1 351.236 223.333 Z" fill="#FFFFFF" stroke="#303030" stroke-width="' +
    '6" stroke-linejoin="round"/><circle cx="350" cy="216" r="7" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="4"/><polygon points="356,254 374,254 374,272 356,272" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="4" stroke-linejoin="round"/><path d="M 365 258' +
    ' L 365 268 M 360 263 L 370 263" fill="none" stroke="#303030" stroke-width="3" stroke' +
    '-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('stick-fireman', 'آتش‌نشان', 'Firefighter', 2,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 253.443 253.13 A 5.5 5.5 0 0 1 258.557 262.87 L 178.557 304.87 A ' +
    '5.5 5.5 0 0 1 173.443 295.13 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 256.591 263.468 A 5.5 5.5 0 0 1 255.409 252.532 L 3' +
    '29.409 244.532 A 5.5 5.5 0 0 1 330.591 255.468 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303030"' +
    ' stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><c' +
    'ircle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ci' +
    'rcle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy="13' +
    '7.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 238 170 Q 256 192 274 170 Z" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><path d="M 24' +
    '7 179 Q 256 185 265 179" fill="none" stroke="#303030" stroke-width="4" stroke-lineca' +
    'p="round" stroke-linejoin="round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stro' +
    'ke="#303030" stroke-width="4"/><path d="M 212 110 C 214 86 298 86 300 110 Z" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><rect x="198" y="' +
    '110" width="116" height="12" rx="6" fill="#FFFFFF" stroke="#303030" stroke-width="5"' +
    '/><path d="M 242 88 L 242 106 M 270 88 L 270 106" fill="none" stroke="#303030" strok' +
    'e-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="176" cy="300' +
    '" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 324 258 C 300 2' +
    '66 286 252 290 236 C 294 224 310 224 314 234" fill="none" stroke="#303030" stroke-wi' +
    'dth="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="326" cy="260" r=' +
    '"8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 290 232 L 294 222" ' +
    'fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin' +
    '="round"/>',
  ),
  mk('stick-police', 'پلیس', 'Police Officer', 2,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 252.361 253.876 A 5.5 5.5 0 0 1 259.639 262.124 L 191.639 322.124' +
    ' A 5.5 5.5 0 0 1 184.361 313.876 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    ' stroke-linejoin="round"/><path d="M 255.866 263.498 A 5.5 5.5 0 0 1 256.134 252.502' +
    ' L 338.134 254.502 A 5.5 5.5 0 0 1 337.866 265.498 Z" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303' +
    '030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"' +
    '/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/' +
    '><circle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy' +
    '="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 240 170 Q 256 190 272 170 Z"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><circle c' +
    'x="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx=' +
    '"294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><path d="M 20' +
    '6 116 C 208 90 304 90 306 116 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" st' +
    'roke-linejoin="round"/><path d="M 302 112 C 328 114 334 120 330 124 C 316 122 306 12' +
    '0 302 118 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round' +
    '"/><circle cx="256" cy="102" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/' +
    '><circle cx="256" cy="102" r="4" fill="#303030" stroke="none"/><circle cx="188" cy="' +
    '318" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><polygon points="328,22' +
    '4 348,224 344,244 332,244" fill="#FFFFFF" stroke="#303030" stroke-width="4" stroke-l' +
    'inejoin="round"/><path d="M 330 228 L 346 228" fill="none" stroke="#303030" stroke-w' +
    'idth="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="364" cy="266" r' +
    '="10" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 374 266 L 390 262' +
    ' M 374 270 L 390 272" fill="none" stroke="#303030" stroke-width="3" stroke-linecap="' +
    'round" stroke-linejoin="round"/>',
  ),
  mk('stick-spaceman', 'فضانورد', 'Astronaut', 2,
    '<path d="M 250.677 377.232 A 6 6 0 0 1 261.323 382.768 L 235.323 432.768 A 6 6 0 0 1' +
    ' 224.677 427.232 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><path d="M 234.933 426.585 A 6 6 0 0 1 225.067 433.415 L 207.067 407.415 A' +
    ' 6 6 0 0 1 216.933 400.585 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" strok' +
    'e-linejoin="round"/><ellipse cx="216" cy="410" rx="17" ry="10" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="5"/><path d="M 250.677 382.768 A 6 6 0 0 1 261.323 377.232 ' +
    'L 287.323 427.232 A 6 6 0 0 1 276.677 432.768 Z" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="6" stroke-linejoin="round"/><path d="M 286.933 433.415 A 6 6 0 0 1 277.06' +
    '7 426.585 L 295.067 400.585 A 6 6 0 0 1 304.933 407.415 Z" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="6" stroke-linejoin="round"/><ellipse cx="304" cy="410" rx="17" ' +
    'ry="10" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0' +
    ' 0 1 262 202 L 262 380 A 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke' +
    '-width="6" stroke-linejoin="round"/><path d="M 260.111 254.346 A 5.5 5.5 0 0 1 251.8' +
    '89 261.654 L 187.889 189.654 A 5.5 5.5 0 0 1 196.111 182.346 Z" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 260.111 261.654 A 5' +
    '.5 5.5 0 0 1 251.889 254.346 L 315.889 182.346 A 5.5 5.5 0 0 1 324.111 189.654 Z" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="' +
    '256" cy="150" r="54" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="2' +
    '36" cy="138" r="14" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="23' +
    '7" cy="140" r="7" fill="#303030" stroke="none"/><circle cx="241.6" cy="133.1" r="3" ' +
    'fill="#FFFFFF" stroke="none"/><circle cx="276" cy="138" r="14" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="5"/><circle cx="277" cy="140" r="7" fill="#303030" stroke="' +
    'none"/><circle cx="281.6" cy="133.1" r="3" fill="#FFFFFF" stroke="none"/><path d="M ' +
    '242 174 Q 256 185 270 174" fill="none" stroke="#303030" stroke-width="5" stroke-line' +
    'cap="round" stroke-linejoin="round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="4"/><circle cx="256" cy="150" r="66" fill="none" stroke' +
    '="#303030" stroke-width="6"/><rect x="230" y="210" width="52" height="14" rx="6" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 298 90 C 308 76 322 80 326' +
    ' 90" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-lin' +
    'ejoin="round"/><circle cx="192" cy="186" r="8" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="5"/><line x1="320" y1="212" x2="320" y2="142" stroke="#303030" stroke-width' +
    '="5" stroke-linecap="round"/><polygon points="320,142 360,150 320,164" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="5" stroke-linejoin="round"/>',
  ),
  mk('stick-angel', 'فرشته', 'Angel', 2,
    '<path d="M 251.326 376.238 A 6 6 0 0 1 260.674 383.762 L 194.674 465.762 A 6 6 0 0 1' +
    ' 185.326 458.238 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><ellipse cx="194" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 251.326 383.762 A 6 6 0 0 1 260.674 376.238 L 326.674 ' +
    '458.238 A 6 6 0 0 1 317.326 465.762 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"6" stroke-linejoin="round"/><ellipse cx="326" cy="468" rx="17" ry="10" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 3' +
    '80 A 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-li' +
    'nejoin="round"/><path d="M 260.4 254.7 A 5.5 5.5 0 0 1 251.6 261.3 L 191.6 181.3 A 5' +
    '.5 5.5 0 0 1 200.4 174.7 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-' +
    'linejoin="round"/><path d="M 260.4 261.3 A 5.5 5.5 0 0 1 251.6 254.7 L 311.6 174.7 A' +
    ' 5.5 5.5 0 0 1 320.4 181.3 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" strok' +
    'e-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="7"/><path d="M 226 142 Q 236 133 246 142" fill="none" stroke="#303030' +
    '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M 266 14' +
    '2 Q 276 133 286 142" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="r' +
    'ound" stroke-linejoin="round"/><path d="M 242 174 Q 256 185 270 174" fill="none" str' +
    'oke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circ' +
    'le cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle' +
    ' cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><ellipse ' +
    'cx="256" cy="80" rx="34" ry="10" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><' +
    'circle cx="196" cy="178" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ci' +
    'rcle cx="316" cy="178" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path' +
    ' d="M 198 292 C 154 262 140 298 182 318 C 188 310 194 300 198 292 Z" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="5" stroke-linejoin="round"/><path d="M 314 292 C 358 ' +
    '262 372 298 330 318 C 324 310 318 300 314 292 Z" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5" stroke-linejoin="round"/>',
  ),
  mk('stick-fairy', 'پری کوچولو', 'Little Fairy', 2,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 252.353 253.883 A 5.5 5.5 0 0 1 259.647 262.117 L 189.647 324.117' +
    ' A 5.5 5.5 0 0 1 182.353 315.883 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    ' stroke-linejoin="round"/><path d="M 258.167 263.055 A 5.5 5.5 0 0 1 253.833 252.945' +
    ' L 295.833 234.945 A 5.5 5.5 0 0 1 300.167 245.055 Z" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="6" stroke-linejoin="round"/><path d="M 303.094 242.075 A 5.5 5.5 0 0' +
    ' 1 292.906 237.925 L 314.906 183.925 A 5.5 5.5 0 0 1 325.094 188.075 Z" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="1' +
    '50" r="54" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="14' +
    '2" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144' +
    '" r="6" fill="#303030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFF' +
    'FFF" stroke="none"/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><circle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><ci' +
    'rcle cx="280.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q ' +
    '256 185 270 174" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round' +
    '" stroke-linejoin="round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303' +
    '030" stroke-width="4"/><circle cx="208" cy="100" r="8" fill="#FFFFFF" stroke="#30303' +
    '0" stroke-width="4"/><circle cx="219.413" cy="108.292" r="8" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="4"/><circle cx="215.053" cy="121.708" r="8" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="4"/><circle cx="200.947" cy="121.708" r="8" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="4"/><circle cx="196.587" cy="108.292" r="8" fill=' +
    '"#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="208" cy="112" r="6" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="186" cy="320" r="8" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="5"/><path d="M 322.935 187.907 A 3.5 3.5 0 0 1 ' +
    '317.065 184.093 L 343.065 144.093 A 3.5 3.5 0 0 1 348.935 147.907 Z" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="6" stroke-linejoin="round"/><polygon points="354,130 ' +
    '360,142 348,142" fill="#FFFFFF" stroke="#303030" stroke-width="4" stroke-linejoin="r' +
    'ound"/><circle cx="364" cy="152" r="5" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"3"/><circle cx="350" cy="156" r="4" fill="#FFFFFF" stroke="#303030" stroke-width="3' +
    '"/><path d="M 198 292 C 154 262 140 298 182 318 C 188 310 194 300 198 292 Z" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><path d="M 314 29' +
    '2 C 358 262 372 298 330 318 C 324 310 318 300 314 292 Z" fill="#FFFFFF" stroke="#303' +
    '030" stroke-width="5" stroke-linejoin="round"/>',
  ),
  mk('stick-wizard', 'جادوگر', 'Wizard', 2,
    '<path d="M 251.326 376.238 A 6 6 0 0 1 260.674 383.762 L 194.674 465.762 A 6 6 0 0 1' +
    ' 185.326 458.238 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><ellipse cx="194" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 251.326 383.762 A 6 6 0 0 1 260.674 376.238 L 326.674 ' +
    '458.238 A 6 6 0 0 1 317.326 465.762 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"6" stroke-linejoin="round"/><ellipse cx="326" cy="468" rx="17" ry="10" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 3' +
    '80 A 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-li' +
    'nejoin="round"/><path d="M 252.421 253.824 A 5.5 5.5 0 0 1 259.579 262.176 L 189.579' +
    ' 322.176 A 5.5 5.5 0 0 1 182.421 313.824 Z" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="6" stroke-linejoin="round"/><path d="M 258.744 262.766 A 5.5 5.5 0 0 1 253.256' +
    ' 253.234 L 319.256 215.234 A 5.5 5.5 0 0 1 324.744 224.766 Z" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fi' +
    'll="#303030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" strok' +
    'e="none"/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="5"/><circle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="2' +
    '80.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 27' +
    '0 174" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-l' +
    'inejoin="round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="4"/><polygon points="216,108 300,108 258,44" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="5" stroke-linejoin="round"/><ellipse cx="256" cy="112" rx="52" ry="1' +
    '0" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><polygon points="248,82 264,74 ' +
    '258,90" fill="#FFFFFF" stroke="#303030" stroke-width="4" stroke-linejoin="round"/><c' +
    'ircle cx="272" cy="62" r="5" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circ' +
    'le cx="186" cy="318" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d' +
    '="M 324.935 221.907 A 3.5 3.5 0 0 1 319.065 218.093 L 345.065 178.093 A 3.5 3.5 0 0 ' +
    '1 350.935 181.907 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoi' +
    'n="round"/><polygon points="356,164 362,176 350,176" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="4" stroke-linejoin="round"/><circle cx="366" cy="186" r="5" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="3"/><circle cx="352" cy="190" r="4" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="3"/><polygon points="150,180 156,192 144,192" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="4" stroke-linejoin="round"/><circle cx="1' +
    '70" cy="214" r="5" fill="#FFFFFF" stroke="#303030" stroke-width="3"/>',
  ),
  mk('stick-pirate', 'دزد دریایی', 'Pirate', 2,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 252.361 253.876 A 5.5 5.5 0 0 1 259.639 262.124 L 191.639 322.124' +
    ' A 5.5 5.5 0 0 1 184.361 313.876 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    ' stroke-linejoin="round"/><path d="M 255.866 263.498 A 5.5 5.5 0 0 1 256.134 252.502' +
    ' L 338.134 254.502 A 5.5 5.5 0 0 1 337.866 265.498 Z" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303' +
    '030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"' +
    '/><path d="M 266 144 Q 276 134 286 142" fill="none" stroke="#303030" stroke-width="5' +
    '" stroke-linecap="round" stroke-linejoin="round"/><path d="M 238 170 Q 256 192 274 1' +
    '70 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><pat' +
    'h d="M 247 179 Q 256 185 265 179" fill="none" stroke="#303030" stroke-width="4" stro' +
    'ke-linecap="round" stroke-linejoin="round"/><circle cx="218" cy="160" r="9" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="4"/><circle cx="294" cy="160" r="9" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="4"/><polygon points="274,128 300,134 300,154 274' +
    ',152" fill="#303030" stroke="#303030" stroke-width="4" stroke-linejoin="round"/><pat' +
    'h d="M 274 130 L 246 124" fill="none" stroke="#303030" stroke-width="4" stroke-linec' +
    'ap="round" stroke-linejoin="round"/><path d="M 204 114 C 208 88 242 80 268 84 C 296 ' +
    '88 306 102 306 114 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejo' +
    'in="round"/><path d="M 304 108 C 322 114 330 128 322 140 C 314 130 308 120 304 114 Z' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><circle ' +
    'cx="238" cy="98" r="5" fill="#303030" stroke="none"/><circle cx="266" cy="96" r="5" ' +
    'fill="#303030" stroke="none"/><circle cx="188" cy="318" r="8" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="5"/><path d="M 338 270 C 340 250 352 244 358 254 C 362 262 3' +
    '56 268 350 266" fill="none" stroke="#303030" stroke-width="6" stroke-linecap="round"' +
    ' stroke-linejoin="round"/><circle cx="334" cy="272" r="7" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="4"/>',
  ),
  mk('stick-knight', 'شوالیه', 'Knight', 3,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 252.215 254.01 A 5.5 5.5 0 0 1 259.785 261.99 L 181.785 335.99 A ' +
    '5.5 5.5 0 0 1 174.215 328.01 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 252.215 261.99 A 5.5 5.5 0 0 1 259.785 254.01 L 337' +
    '.785 328.01 A 5.5 5.5 0 0 1 330.215 335.99 Z" fill="#FFFFFF" stroke="#303030" stroke' +
    '-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303030" str' +
    'oke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><circl' +
    'e cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle' +
    ' cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy="137.8"' +
    ' r="3" fill="#FFFFFF" stroke="none"/><path d="M 240 170 Q 256 190 272 170 Z" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><circle cx="218" ' +
    'cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="294" cy' +
    '="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><path d="M 206 120 C ' +
    '206 86 306 86 306 120 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-lin' +
    'ejoin="round"/><path d="M 306 112 C 320 118 320 138 310 144" fill="none" stroke="#30' +
    '3030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M 24' +
    '2 100 L 270 100" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round' +
    '" stroke-linejoin="round"/><path d="M 134 308 C 158 302 174 310 176 326 C 172 346 15' +
    '4 358 134 362 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="r' +
    'ound"/><path d="M 154 316 L 154 348" fill="none" stroke="#303030" stroke-width="3" s' +
    'troke-linecap="round" stroke-linejoin="round"/><path d="M 342 340 L 372 288" fill="n' +
    'one" stroke="#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="round' +
    '"/><path d="M 364 282 L 380 294" fill="none" stroke="#303030" stroke-width="5" strok' +
    'e-linecap="round" stroke-linejoin="round"/><path d="M 336 334 L 350 346" fill="none"' +
    ' stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('stick-ninja', 'نینجا', 'Ninja', 2,
    '<path d="M 251.102 376.535 A 6 6 0 0 1 260.898 383.465 L 202.898 465.465 A 6 6 0 0 1' +
    ' 193.102 458.535 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><ellipse cx="202" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 253.706 385.544 A 6 6 0 0 1 258.294 374.456 L 316.294 ' +
    '398.456 A 6 6 0 0 1 311.706 409.544 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"6" stroke-linejoin="round"/><path d="M 318.933 407.415 A 6 6 0 0 1 309.067 400.585 ' +
    'L 345.067 348.585 A 6 6 0 0 1 354.933 355.415 Z" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="6" stroke-linejoin="round"/><ellipse cx="354" cy="358" rx="17" ry="10" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 2' +
    '02 L 262 380 A 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    ' stroke-linejoin="round"/><path d="M 252.607 253.671 A 5.5 5.5 0 0 1 259.393 262.329' +
    ' L 185.393 320.329 A 5.5 5.5 0 0 1 178.607 311.671 Z" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="6" stroke-linejoin="round"/><path d="M 253.833 263.055 A 5.5 5.5 0 0' +
    ' 1 258.167 252.945 L 328.167 282.945 A 5.5 5.5 0 0 1 323.833 293.055 Z" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="1' +
    '50" r="54" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><path d="M 226 142 Q 23' +
    '6 133 246 142" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" ' +
    'stroke-linejoin="round"/><path d="M 266 142 Q 276 133 286 142" fill="none" stroke="#' +
    '303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx=' +
    '"218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="2' +
    '94" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><rect x="222" y' +
    '="160" width="68" height="26" rx="12" fill="#303030" stroke="#303030" stroke-width="' +
    '5"/><path d="M 204 114 C 206 88 306 88 308 114 C 276 122 236 122 204 114 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 306 110' +
    ' L 326 108 L 318 122 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-line' +
    'join="round"/><circle cx="240" cy="102" r="4" fill="#303030" stroke="none"/><circle ' +
    'cx="266" cy="100" r="4" fill="#303030" stroke="none"/><circle cx="182" cy="316" r="8' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 332 294 L 360 246" fi' +
    'll="none" stroke="#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="' +
    'round"/><path d="M 352 240 L 368 252" fill="none" stroke="#303030" stroke-width="5" ' +
    'stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('stick-caped', 'ابرقهرمان', 'Superhero', 2,
    '<path d="M 250.677 377.232 A 6 6 0 0 1 261.323 382.768 L 235.323 432.768 A 6 6 0 0 1' +
    ' 224.677 427.232 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><path d="M 234.933 426.585 A 6 6 0 0 1 225.067 433.415 L 207.067 407.415 A' +
    ' 6 6 0 0 1 216.933 400.585 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" strok' +
    'e-linejoin="round"/><ellipse cx="216" cy="410" rx="17" ry="10" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="5"/><path d="M 250.677 382.768 A 6 6 0 0 1 261.323 377.232 ' +
    'L 287.323 427.232 A 6 6 0 0 1 276.677 432.768 Z" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="6" stroke-linejoin="round"/><path d="M 286.933 433.415 A 6 6 0 0 1 277.06' +
    '7 426.585 L 295.067 400.585 A 6 6 0 0 1 304.933 407.415 Z" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="6" stroke-linejoin="round"/><ellipse cx="304" cy="410" rx="17" ' +
    'ry="10" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0' +
    ' 0 1 262 202 L 262 380 A 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke' +
    '-width="6" stroke-linejoin="round"/><path d="M 260.111 254.346 A 5.5 5.5 0 0 1 251.8' +
    '89 261.654 L 187.889 189.654 A 5.5 5.5 0 0 1 196.111 182.346 Z" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 260.111 261.654 A 5' +
    '.5 5.5 0 0 1 251.889 254.346 L 315.889 182.346 A 5.5 5.5 0 0 1 324.111 189.654 Z" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="' +
    '256" cy="150" r="54" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="2' +
    '36" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="23' +
    '7" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" ' +
    'fill="#FFFFFF" stroke="none"/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="5"/><circle cx="277" cy="144" r="6" fill="#303030" stroke="' +
    'none"/><circle cx="280.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M ' +
    '238 170 Q 256 192 274 170 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke' +
    '-linejoin="round"/><path d="M 247 179 Q 256 185 265 179" fill="none" stroke="#303030' +
    '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="218" ' +
    'cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="294" cy' +
    '="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="192" cy="' +
    '186" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="320" cy="18' +
    '6" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 216 254 C 204 ' +
    '298 212 334 198 360 C 236 346 276 346 312 360 C 300 332 308 296 296 254 Z" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><polygon points="24' +
    '8,292 264,292 256,308" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linej' +
    'oin="round"/>',
  ),
  mk('stick-king', 'پادشاه', 'King', 2,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 253.443 253.13 A 5.5 5.5 0 0 1 258.557 262.87 L 178.557 304.87 A ' +
    '5.5 5.5 0 0 1 173.443 295.13 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 256.591 263.468 A 5.5 5.5 0 0 1 255.409 252.532 L 3' +
    '29.409 244.532 A 5.5 5.5 0 0 1 330.591 255.468 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303030"' +
    ' stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><c' +
    'ircle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ci' +
    'rcle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy="13' +
    '7.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 270 174" fill=' +
    '"none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="rou' +
    'nd"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4' +
    '"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/' +
    '><polygon points="212,114 212,84 232,102 256,76 280,102 300,84 300,114" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><circle cx="256" cy="8' +
    '8" r="4" fill="#303030" stroke="none"/><circle cx="226" cy="96" r="4" fill="#303030"' +
    ' stroke="none"/><circle cx="286" cy="96" r="4" fill="#303030" stroke="none"/><circle' +
    ' cx="176" cy="300" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="' +
    'M 333.989 264.295 A 4 4 0 0 1 326.011 263.705 L 330.011 209.705 A 4 4 0 0 1 337.989 ' +
    '210.295 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/' +
    '><circle cx="335" cy="202" r="10" fill="#FFFFFF" stroke="#303030" stroke-width="5"/>' +
    '<circle cx="335" cy="202" r="4" fill="#303030" stroke="none"/>',
  ),
  mk('stick-clown', 'دلقک', 'Clown', 2,
    '<path d="M 250.743 377.108 A 6 6 0 0 1 261.257 382.892 L 217.257 462.892 A 6 6 0 0 1' +
    ' 206.743 457.108 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><ellipse cx="216" cy="466" rx="17" ry="10" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 250.92 383.193 A 6 6 0 0 1 261.08 376.807 L 305.08 446' +
    '.807 A 6 6 0 0 1 294.92 453.193 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" ' +
    'stroke-linejoin="round"/><ellipse cx="304" cy="456" rx="17" ry="10" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A' +
    ' 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejo' +
    'in="round"/><path d="M 257.493 252.707 A 5.5 5.5 0 0 1 254.507 263.293 L 176.507 241' +
    '.293 A 5.5 5.5 0 0 1 179.493 230.707 Z" fill="#FFFFFF" stroke="#303030" stroke-width' +
    '="6" stroke-linejoin="round"/><path d="M 252.663 262.372 A 5.5 5.5 0 0 1 259.337 253' +
    '.628 L 335.337 311.628 A 5.5 5.5 0 0 1 328.663 320.372 Z" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="7"/><path d="M 226 142 Q 236 133 246 142"' +
    ' fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoi' +
    'n="round"/><path d="M 266 142 Q 276 133 286 142" fill="none" stroke="#303030" stroke' +
    '-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M 236 168 Q 256 ' +
    '196 276 168 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="rou' +
    'nd"/><path d="M 246 180 Q 256 187 266 180" fill="none" stroke="#303030" stroke-width' +
    '="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="218" cy="160" r="9"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="294" cy="160" r="9" f' +
    'ill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="256" cy="160" r="8" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="4"/><polygon points="226,108 290,108 262,' +
    '58" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><circl' +
    'e cx="262" cy="54" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="' +
    'M 236 96 L 280 96 M 244 84 L 272 84" fill="none" stroke="#303030" stroke-width="4" s' +
    'troke-linecap="round" stroke-linejoin="round"/><circle cx="178" cy="236" r="8" fill=' +
    '"#FFFFFF" stroke="#303030" stroke-width="5"/><ellipse cx="332" cy="282" rx="20" ry="' +
    '26" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 332 308 C 330 318 3' +
    '34 322 332 328" fill="none" stroke="#303030" stroke-width="3" stroke-linecap="round"' +
    ' stroke-linejoin="round"/><path d="M 326 276 C 330 272 336 274 340 278" fill="none" ' +
    'stroke="#303030" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('stick-cowboy', 'کابوی', 'Cowboy', 2,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 252.361 253.876 A 5.5 5.5 0 0 1 259.639 262.124 L 191.639 322.124' +
    ' A 5.5 5.5 0 0 1 184.361 313.876 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    ' stroke-linejoin="round"/><path d="M 255.866 263.498 A 5.5 5.5 0 0 1 256.134 252.502' +
    ' L 338.134 254.502 A 5.5 5.5 0 0 1 337.866 265.498 Z" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303' +
    '030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"' +
    '/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/' +
    '><circle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy' +
    '="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 270 174" f' +
    'ill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin=' +
    '"round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"4"/><ellipse cx="256" cy="116" rx="62" ry="12" fill="#FFFFFF" stroke="#303030" stro' +
    'ke-width="6"/><path d="M 222 114 C 224 90 288 90 290 114 Z" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="6" stroke-linejoin="round"/><path d="M 222 112 C 218 124 294 1' +
    '24 290 112" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" str' +
    'oke-linejoin="round"/><circle cx="188" cy="318" r="8" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="5"/><circle cx="338" cy="260" r="8" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="5"/><path d="M 334 258 C 384 246 404 288 382 320 C 362 350 318 342 330' +
    ' 308" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-li' +
    'nejoin="round"/><circle cx="354" cy="296" r="22" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/>',
  ),
  mk('stick-skier', 'اسکی‌باز', 'Skier', 2,
    '<path d="M 251.102 376.535 A 6 6 0 0 1 260.898 383.465 L 202.898 465.465 A 6 6 0 0 1' +
    ' 193.102 458.535 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><ellipse cx="202" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 253.706 385.544 A 6 6 0 0 1 258.294 374.456 L 316.294 ' +
    '398.456 A 6 6 0 0 1 311.706 409.544 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"6" stroke-linejoin="round"/><path d="M 318.933 407.415 A 6 6 0 0 1 309.067 400.585 ' +
    'L 345.067 348.585 A 6 6 0 0 1 354.933 355.415 Z" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="6" stroke-linejoin="round"/><ellipse cx="354" cy="358" rx="17" ry="10" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 2' +
    '02 L 262 380 A 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    ' stroke-linejoin="round"/><path d="M 252.607 253.671 A 5.5 5.5 0 0 1 259.393 262.329' +
    ' L 185.393 320.329 A 5.5 5.5 0 0 1 178.607 311.671 Z" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="6" stroke-linejoin="round"/><path d="M 253.833 263.055 A 5.5 5.5 0 0' +
    ' 1 258.167 252.945 L 328.167 282.945 A 5.5 5.5 0 0 1 323.833 293.055 Z" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="1' +
    '50" r="54" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="14' +
    '2" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144' +
    '" r="6" fill="#303030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFF' +
    'FFF" stroke="none"/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><circle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><ci' +
    'rcle cx="280.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 238 170 Q ' +
    '256 192 274 170 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin=' +
    '"round"/><path d="M 247 179 Q 256 185 265 179" fill="none" stroke="#303030" stroke-w' +
    'idth="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="218" cy="160" r' +
    '="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="294" cy="160" r="' +
    '9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><path d="M 212 110 C 214 86 298' +
    ' 86 300 110 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="rou' +
    'nd"/><rect x="198" y="110" width="116" height="12" rx="6" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="5"/><path d="M 242 88 L 242 106 M 270 88 L 270 106" fill="none" ' +
    'stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><c' +
    'ircle cx="182" cy="316" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><cir' +
    'cle cx="326" cy="288" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path ' +
    'd="M 140 482 L 250 470 M 164 492 L 274 480" fill="none" stroke="#303030" stroke-widt' +
    'h="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M 192 306 L 198 260 L' +
    ' 212 248" fill="none" stroke="#303030" stroke-width="6" stroke-linecap="round" strok' +
    'e-linejoin="round"/><path d="M 206 242 C 216 244 220 252 214 256" fill="none" stroke' +
    '="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('stick-boarder', 'اسنوبردباز', 'Snowboarder', 2,
    '<path d="M 250.677 377.232 A 6 6 0 0 1 261.323 382.768 L 235.323 432.768 A 6 6 0 0 1' +
    ' 224.677 427.232 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><path d="M 234.933 426.585 A 6 6 0 0 1 225.067 433.415 L 207.067 407.415 A' +
    ' 6 6 0 0 1 216.933 400.585 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" strok' +
    'e-linejoin="round"/><ellipse cx="216" cy="410" rx="17" ry="10" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="5"/><path d="M 250.677 382.768 A 6 6 0 0 1 261.323 377.232 ' +
    'L 287.323 427.232 A 6 6 0 0 1 276.677 432.768 Z" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="6" stroke-linejoin="round"/><path d="M 286.933 433.415 A 6 6 0 0 1 277.06' +
    '7 426.585 L 295.067 400.585 A 6 6 0 0 1 304.933 407.415 Z" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="6" stroke-linejoin="round"/><ellipse cx="304" cy="410" rx="17" ' +
    'ry="10" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0' +
    ' 0 1 262 202 L 262 380 A 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke' +
    '-width="6" stroke-linejoin="round"/><path d="M 260.111 254.346 A 5.5 5.5 0 0 1 251.8' +
    '89 261.654 L 187.889 189.654 A 5.5 5.5 0 0 1 196.111 182.346 Z" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 260.111 261.654 A 5' +
    '.5 5.5 0 0 1 251.889 254.346 L 315.889 182.346 A 5.5 5.5 0 0 1 324.111 189.654 Z" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="' +
    '256" cy="150" r="54" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="2' +
    '36" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="23' +
    '7" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" ' +
    'fill="#FFFFFF" stroke="none"/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="5"/><circle cx="277" cy="144" r="6" fill="#303030" stroke="' +
    'none"/><circle cx="280.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M ' +
    '242 174 Q 256 185 270 174" fill="none" stroke="#303030" stroke-width="5" stroke-line' +
    'cap="round" stroke-linejoin="round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="4"/><path d="M 212 110 C 214 86 298 86 300 110 Z" fill=' +
    '"#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><rect x="198" y' +
    '="110" width="116" height="12" rx="6" fill="#FFFFFF" stroke="#303030" stroke-width="' +
    '5"/><path d="M 242 88 L 242 106 M 270 88 L 270 106" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="192" cy="1' +
    '86" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="320" cy="186' +
    '" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 156 468 C 196 4' +
    '90 316 490 356 468" fill="none" stroke="#303030" stroke-width="6" stroke-linecap="ro' +
    'und" stroke-linejoin="round"/>',
  ),
  mk('stick-surfer', 'موج‌سوار', 'Surfer', 2,
    '<path d="M 250.677 377.232 A 6 6 0 0 1 261.323 382.768 L 235.323 432.768 A 6 6 0 0 1' +
    ' 224.677 427.232 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><path d="M 234.933 426.585 A 6 6 0 0 1 225.067 433.415 L 207.067 407.415 A' +
    ' 6 6 0 0 1 216.933 400.585 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" strok' +
    'e-linejoin="round"/><ellipse cx="216" cy="410" rx="17" ry="10" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="5"/><path d="M 250.677 382.768 A 6 6 0 0 1 261.323 377.232 ' +
    'L 287.323 427.232 A 6 6 0 0 1 276.677 432.768 Z" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="6" stroke-linejoin="round"/><path d="M 286.933 433.415 A 6 6 0 0 1 277.06' +
    '7 426.585 L 295.067 400.585 A 6 6 0 0 1 304.933 407.415 Z" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="6" stroke-linejoin="round"/><ellipse cx="304" cy="410" rx="17" ' +
    'ry="10" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0' +
    ' 0 1 262 202 L 262 380 A 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke' +
    '-width="6" stroke-linejoin="round"/><path d="M 260.111 254.346 A 5.5 5.5 0 0 1 251.8' +
    '89 261.654 L 187.889 189.654 A 5.5 5.5 0 0 1 196.111 182.346 Z" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 260.111 261.654 A 5' +
    '.5 5.5 0 0 1 251.889 254.346 L 315.889 182.346 A 5.5 5.5 0 0 1 324.111 189.654 Z" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="' +
    '256" cy="150" r="54" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="2' +
    '36" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="23' +
    '7" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" ' +
    'fill="#FFFFFF" stroke="none"/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="5"/><circle cx="277" cy="144" r="6" fill="#303030" stroke="' +
    'none"/><circle cx="280.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M ' +
    '242 174 Q 256 185 270 174" fill="none" stroke="#303030" stroke-width="5" stroke-line' +
    'cap="round" stroke-linejoin="round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="4"/><circle cx="192" cy="186" r="8" fill="#FFFFFF" stro' +
    'ke="#303030" stroke-width="5"/><circle cx="320" cy="186" r="8" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="5"/><polygon points="150,470 256,490 362,470 256,452" fill=' +
    '"#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><path d="M 106 ' +
    '500 C 146 486 176 504 216 496" fill="none" stroke="#303030" stroke-width="5" stroke-' +
    'linecap="round" stroke-linejoin="round"/>',
  ),
  mk('stick-fisherman', 'ماهیگیر', 'Fisherman', 2,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 253.443 253.13 A 5.5 5.5 0 0 1 258.557 262.87 L 178.557 304.87 A ' +
    '5.5 5.5 0 0 1 173.443 295.13 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 256.591 263.468 A 5.5 5.5 0 0 1 255.409 252.532 L 3' +
    '29.409 244.532 A 5.5 5.5 0 0 1 330.591 255.468 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303030"' +
    ' stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><c' +
    'ircle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ci' +
    'rcle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy="13' +
    '7.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 270 174" fill=' +
    '"none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="rou' +
    'nd"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4' +
    '"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/' +
    '><ellipse cx="256" cy="110" rx="58" ry="13" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="5"/><path d="M 220 108 C 222 88 290 88 292 108 Z" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="5" stroke-linejoin="round"/><circle cx="176" cy="300" r="8" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 334.091 251.875 A 4.5 4.5 0 0' +
    ' 1 325.909 248.125 L 369.909 152.125 A 4.5 4.5 0 0 1 378.091 155.875 Z" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 374 154 C 3' +
    '86 190 384 230 378 258" fill="none" stroke="#303030" stroke-width="3" stroke-linecap' +
    '="round" stroke-linejoin="round"/><circle cx="376" cy="270" r="14" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="4"/><polygon points="388,266 398,270 388,274" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="4" stroke-linejoin="round"/>',
  ),
  mk('stick-gardener', 'باغبان', 'Gardener', 2,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 252.361 253.876 A 5.5 5.5 0 0 1 259.639 262.124 L 191.639 322.124' +
    ' A 5.5 5.5 0 0 1 184.361 313.876 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    ' stroke-linejoin="round"/><path d="M 255.866 263.498 A 5.5 5.5 0 0 1 256.134 252.502' +
    ' L 338.134 254.502 A 5.5 5.5 0 0 1 337.866 265.498 Z" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303' +
    '030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"' +
    '/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/' +
    '><circle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy' +
    '="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 270 174" f' +
    'ill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin=' +
    '"round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"4"/><ellipse cx="256" cy="112" rx="64" ry="12" fill="#FFFFFF" stroke="#303030" stro' +
    'ke-width="5"/><path d="M 224 108 C 226 90 286 90 288 108 Z" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="5" stroke-linejoin="round"/><path d="M 226 102 C 246 94 266 94' +
    ' 286 102" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" strok' +
    'e-linejoin="round"/><circle cx="188" cy="318" r="8" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="5"/><path d="M 338 270 L 340 220" fill="none" stroke="#303030" stroke-' +
    'width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M 326 220 L 354 2' +
    '20 M 328 228 L 352 228 M 330 236 L 350 236" fill="none" stroke="#303030" stroke-widt' +
    'h="4" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('stick-photog', 'عکاس', 'Photographer', 2,
    '<path d="M 251.326 376.238 A 6 6 0 0 1 260.674 383.762 L 194.674 465.762 A 6 6 0 0 1' +
    ' 185.326 458.238 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><ellipse cx="194" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 251.326 383.762 A 6 6 0 0 1 260.674 376.238 L 326.674 ' +
    '458.238 A 6 6 0 0 1 317.326 465.762 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"6" stroke-linejoin="round"/><ellipse cx="326" cy="468" rx="17" ry="10" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 3' +
    '80 A 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-li' +
    'nejoin="round"/><path d="M 252.421 253.824 A 5.5 5.5 0 0 1 259.579 262.176 L 189.579' +
    ' 322.176 A 5.5 5.5 0 0 1 182.421 313.824 Z" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="6" stroke-linejoin="round"/><path d="M 258.744 262.766 A 5.5 5.5 0 0 1 253.256' +
    ' 253.234 L 319.256 215.234 A 5.5 5.5 0 0 1 324.744 224.766 Z" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fi' +
    'll="#303030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" strok' +
    'e="none"/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="5"/><circle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="2' +
    '80.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 27' +
    '0 174" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-l' +
    'inejoin="round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="4"/><path d="M 204 114 C 206 88 240 78 270 82 C 300 86 308 102 306 114 Z" f' +
    'ill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M ' +
    '302 110 C 326 110 336 116 334 122 C 318 120 306 118 302 116 Z" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="5" stroke-linejoin="round"/><circle cx="186" cy="318" r="8"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="5"/><rect x="296" y="204" width="52" ' +
    'height="34" rx="6" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="322' +
    '" cy="222" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="322"' +
    ' cy="222" r="6" fill="#FFFFFF" stroke="#303030" stroke-width="3"/><rect x="312" y="1' +
    '98" width="12" height="8" rx="2" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><' +
    'circle cx="340" cy="212" r="4" fill="#303030" stroke="none"/>',
  ),
  mk('stick-hiker', 'پیاده‌رو', 'Hiker', 2,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 252.215 254.01 A 5.5 5.5 0 0 1 259.785 261.99 L 181.785 335.99 A ' +
    '5.5 5.5 0 0 1 174.215 328.01 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 252.215 261.99 A 5.5 5.5 0 0 1 259.785 254.01 L 337' +
    '.785 328.01 A 5.5 5.5 0 0 1 330.215 335.99 Z" fill="#FFFFFF" stroke="#303030" stroke' +
    '-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303030" str' +
    'oke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><circl' +
    'e cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle' +
    ' cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy="137.8"' +
    ' r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 270 174" fill="non' +
    'e" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/' +
    '><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><' +
    'circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><pa' +
    'th d="M 204 114 C 206 88 240 78 270 82 C 300 86 308 102 306 114 Z" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 302 110 C 326 11' +
    '0 336 116 334 122 C 318 120 306 118 302 116 Z" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="5" stroke-linejoin="round"/><path d="M 174 358 L 186 286" fill="none" strok' +
    'e="#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d' +
    '="M 180 346 L 198 342" fill="none" stroke="#303030" stroke-width="5" stroke-linecap=' +
    '"round" stroke-linejoin="round"/><circle cx="334" cy="332" r="8" fill="#FFFFFF" stro' +
    'ke="#303030" stroke-width="5"/><rect x="128" y="308" width="40" height="44" rx="12" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 128 324 C 118 326 118 3' +
    '38 128 338 M 168 324 C 178 326 178 338 168 338" fill="none" stroke="#303030" stroke-' +
    'width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="138" y="300" widt' +
    'h="20" height="10" rx="4" fill="#FFFFFF" stroke="#303030" stroke-width="4"/>',
  ),
  mk('stick-tourist', 'گردشگر', 'Tourist', 1,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 252.215 254.01 A 5.5 5.5 0 0 1 259.785 261.99 L 181.785 335.99 A ' +
    '5.5 5.5 0 0 1 174.215 328.01 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 252.215 261.99 A 5.5 5.5 0 0 1 259.785 254.01 L 337' +
    '.785 328.01 A 5.5 5.5 0 0 1 330.215 335.99 Z" fill="#FFFFFF" stroke="#303030" stroke' +
    '-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303030" str' +
    'oke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><circl' +
    'e cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle' +
    ' cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy="137.8"' +
    ' r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 270 174" fill="non' +
    'e" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/' +
    '><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><' +
    'circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><el' +
    'lipse cx="256" cy="112" rx="60" ry="12" fill="#FFFFFF" stroke="#303030" stroke-width' +
    '="5"/><path d="M 226 110 C 228 84 284 84 286 110 Z" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="5" stroke-linejoin="round"/><path d="M 226 98 L 286 98" fill="none" st' +
    'roke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><cir' +
    'cle cx="178" cy="332" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path ' +
    'd="M 300 318 L 322 312 L 344 320 L 368 314 L 368 346 L 346 352 L 324 344 L 300 350 Z' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><path d=' +
    '"M 322 312 L 324 344 M 344 320 L 346 352" fill="none" stroke="#303030" stroke-width=' +
    '"3" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('stick-teacher', 'معلم', 'Teacher', 2,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 252.361 253.876 A 5.5 5.5 0 0 1 259.639 262.124 L 191.639 322.124' +
    ' A 5.5 5.5 0 0 1 184.361 313.876 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    ' stroke-linejoin="round"/><path d="M 255.866 263.498 A 5.5 5.5 0 0 1 256.134 252.502' +
    ' L 338.134 254.502 A 5.5 5.5 0 0 1 337.866 265.498 Z" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303' +
    '030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"' +
    '/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/' +
    '><circle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy' +
    '="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 270 174" f' +
    'ill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin=' +
    '"round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"4"/><circle cx="236" cy="142" r="15" fill="#FFFFFF" stroke="#303030" stroke-width="' +
    '5"/><circle cx="276" cy="142" r="15" fill="#FFFFFF" stroke="#303030" stroke-width="5' +
    '"/><path d="M 251 142 L 261 142" fill="none" stroke="#303030" stroke-width="4" strok' +
    'e-linecap="round" stroke-linejoin="round"/><path d="M 221 140 L 210 136 M 291 140 L ' +
    '302 136" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke' +
    '-linejoin="round"/><circle cx="188" cy="318" r="8" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="5"/><rect x="318" y="250" width="40" height="24" rx="3" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="5"/><path d="M 324 258 L 352 258" fill="none" stroke=' +
    '"#303030" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="' +
    'M 370.432 275.756 A 3 3 0 0 1 365.568 272.244 L 391.568 236.244 A 3 3 0 0 1 396.432 ' +
    '239.756 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/' +
    '><circle cx="396" cy="234" r="5" fill="#FFFFFF" stroke="#303030" stroke-width="4"/>',
  ),
  mk('stick-student', 'دانش‌آموز', 'Student', 1,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 253.443 253.13 A 5.5 5.5 0 0 1 258.557 262.87 L 178.557 304.87 A ' +
    '5.5 5.5 0 0 1 173.443 295.13 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 256.591 263.468 A 5.5 5.5 0 0 1 255.409 252.532 L 3' +
    '29.409 244.532 A 5.5 5.5 0 0 1 330.591 255.468 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303030"' +
    ' stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><c' +
    'ircle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ci' +
    'rcle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy="13' +
    '7.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 270 174" fill=' +
    '"none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="rou' +
    'nd"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4' +
    '"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/' +
    '><path d="M 308 114 C 306 88 272 78 242 82 C 212 86 204 102 206 114 Z" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 210 110 C 18' +
    '6 110 176 116 178 122 C 194 120 206 118 210 116 Z" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="5" stroke-linejoin="round"/><circle cx="176" cy="300" r="8" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="5"/><path d="M 335.289 268.833 A 6 6 0 0 1 324.71' +
    '1 263.167 L 354.711 207.167 A 6 6 0 0 1 365.289 212.833 Z" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="6" stroke-linejoin="round"/><polygon points="356,204 366,214 36' +
    '0,216" fill="#FFFFFF" stroke="#303030" stroke-width="4" stroke-linejoin="round"/><re' +
    'ct x="128" y="308" width="40" height="44" rx="12" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="5"/><path d="M 128 324 C 118 326 118 338 128 338 M 168 324 C 178 326 178' +
    ' 338 168 338" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" s' +
    'troke-linejoin="round"/><rect x="138" y="300" width="20" height="10" rx="4" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="4"/>',
  ),
  mk('stick-baby', 'کودک با بادکنک', 'Baby With Balloon', 1,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 253.443 253.13 A 5.5 5.5 0 0 1 258.557 262.87 L 178.557 304.87 A ' +
    '5.5 5.5 0 0 1 173.443 295.13 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 256.591 263.468 A 5.5 5.5 0 0 1 255.409 252.532 L 3' +
    '29.409 244.532 A 5.5 5.5 0 0 1 330.591 255.468 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="138" r="14" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><circle cx="237" cy="140" r="7" fill="#303030"' +
    ' stroke="none"/><circle cx="241.6" cy="133.1" r="3" fill="#FFFFFF" stroke="none"/><c' +
    'ircle cx="276" cy="138" r="14" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ci' +
    'rcle cx="277" cy="140" r="7" fill="#303030" stroke="none"/><circle cx="281.6" cy="13' +
    '3.1" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 270 174" fill=' +
    '"none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="rou' +
    'nd"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4' +
    '"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/' +
    '><circle cx="176" cy="306" r="20" fill="#FFFFFF" stroke="#303030" stroke-width="5"/>' +
    '<circle cx="176" cy="278" r="15" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><' +
    'circle cx="163" cy="268" r="7" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><ci' +
    'rcle cx="189" cy="268" r="7" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circ' +
    'le cx="166" cy="280" r="4" fill="#FFFFFF" stroke="#303030" stroke-width="3"/><circle' +
    ' cx="186" cy="280" r="4" fill="#FFFFFF" stroke="#303030" stroke-width="3"/><circle c' +
    'x="158" cy="314" r="7" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx=' +
    '"194" cy="314" r="7" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><ellipse cx="' +
    '176" cy="310" rx="8" ry="6" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><ellip' +
    'se cx="330" cy="216" rx="20" ry="26" fill="#FFFFFF" stroke="#303030" stroke-width="5' +
    '"/><path d="M 330 242 C 328 252 332 256 330 262" fill="none" stroke="#303030" stroke' +
    '-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M 324 210 C 328 ' +
    '206 334 208 338 212" fill="none" stroke="#303030" stroke-width="3" stroke-linecap="r' +
    'ound" stroke-linejoin="round"/>',
  ),
  mk('stick-grandma', 'مادربزرگ', 'Grandma', 2,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 253.443 253.13 A 5.5 5.5 0 0 1 258.557 262.87 L 178.557 304.87 A ' +
    '5.5 5.5 0 0 1 173.443 295.13 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 256.591 263.468 A 5.5 5.5 0 0 1 255.409 252.532 L 3' +
    '29.409 244.532 A 5.5 5.5 0 0 1 330.591 255.468 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303030"' +
    ' stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><c' +
    'ircle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ci' +
    'rcle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy="13' +
    '7.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 270 174" fill=' +
    '"none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="rou' +
    'nd"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4' +
    '"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/' +
    '><circle cx="236" cy="142" r="15" fill="#FFFFFF" stroke="#303030" stroke-width="5"/>' +
    '<circle cx="276" cy="142" r="15" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><' +
    'path d="M 251 142 L 261 142" fill="none" stroke="#303030" stroke-width="4" stroke-li' +
    'necap="round" stroke-linejoin="round"/><path d="M 221 140 L 210 136 M 291 140 L 302 ' +
    '136" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-lin' +
    'ejoin="round"/><circle cx="206" cy="98" r="13" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="5"/><circle cx="208" cy="100" r="8" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="4"/><circle cx="219.413" cy="108.292" r="8" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="4"/><circle cx="215.053" cy="121.708" r="8" fill="#FFFFFF" stroke="#303' +
    '030" stroke-width="4"/><circle cx="200.947" cy="121.708" r="8" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="4"/><circle cx="196.587" cy="108.292" r="8" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="4"/><circle cx="208" cy="112" r="6" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="4"/><path d="M 176 322 L 176 276 C 176 262 192 262 192 ' +
    '274" fill="none" stroke="#303030" stroke-width="6" stroke-linecap="round" stroke-lin' +
    'ejoin="round"/><circle cx="330" cy="250" r="8" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="5"/>',
  ),
  mk('stick-grandpa', 'پدربزرگ', 'Grandpa', 2,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 253.443 253.13 A 5.5 5.5 0 0 1 258.557 262.87 L 178.557 304.87 A ' +
    '5.5 5.5 0 0 1 173.443 295.13 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 256.591 263.468 A 5.5 5.5 0 0 1 255.409 252.532 L 3' +
    '29.409 244.532 A 5.5 5.5 0 0 1 330.591 255.468 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303030"' +
    ' stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><c' +
    'ircle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ci' +
    'rcle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy="13' +
    '7.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 270 174" fill=' +
    '"none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="rou' +
    'nd"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4' +
    '"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/' +
    '><path d="M 242 166 Q 256 174 270 166" fill="none" stroke="#303030" stroke-width="5"' +
    ' stroke-linecap="round" stroke-linejoin="round"/><path d="M 212 110 C 226 100 286 10' +
    '0 300 110" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stro' +
    'ke-linejoin="round"/><path d="M 176 322 L 176 276 C 176 262 192 262 192 274" fill="n' +
    'one" stroke="#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="round' +
    '"/><circle cx="330" cy="250" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/' +
    '>',
  ),
  mk('stick-mom', 'مامان', 'Mom', 1,
    '<path d="M 251.437 376.104 A 6 6 0 0 1 260.563 383.896 L 190.563 465.896 A 6 6 0 0 1' +
    ' 181.437 458.104 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><ellipse cx="190" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 251.437 383.896 A 6 6 0 0 1 260.563 376.104 L 330.563 ' +
    '458.104 A 6 6 0 0 1 321.437 465.896 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"6" stroke-linejoin="round"/><ellipse cx="330" cy="468" rx="17" ry="10" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 3' +
    '80 A 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-li' +
    'nejoin="round"/><path d="M 252.3 253.93 A 5.5 5.5 0 0 1 259.7 262.07 L 215.7 302.07 ' +
    'A 5.5 5.5 0 0 1 208.3 293.93 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 206.961 295.795 A 5.5 5.5 0 0 1 217.039 300.205 L 2' +
    '03.039 332.205 A 5.5 5.5 0 0 1 192.961 327.795 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><path d="M 252.3 262.07 A 5.5 5.5 0 0 1 259.' +
    '7 253.93 L 303.7 293.93 A 5.5 5.5 0 0 1 296.3 302.07 Z" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="6" stroke-linejoin="round"/><path d="M 294.961 300.205 A 5.5 5.5 0' +
    ' 0 1 305.039 295.795 L 319.039 327.795 A 5.5 5.5 0 0 1 308.961 332.205 Z" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy=' +
    '"150" r="54" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="' +
    '142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="237" cy="1' +
    '44" r="6" fill="#303030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#F' +
    'FFFFF" stroke="none"/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#30303' +
    '0" stroke-width="5"/><circle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><' +
    'circle cx="280.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 ' +
    'Q 256 185 270 174" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="rou' +
    'nd" stroke-linejoin="round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="4"/><circle cx="208" cy="100" r="8" fill="#FFFFFF" stroke="#303' +
    '030" stroke-width="4"/><circle cx="219.413" cy="108.292" r="8" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="4"/><circle cx="215.053" cy="121.708" r="8" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="4"/><circle cx="200.947" cy="121.708" r="8" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="4"/><circle cx="196.587" cy="108.292" r="8" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="208" cy="112" r="6" fill=' +
    '"#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="198" cy="330" r="8" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="314" cy="330" r="8" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="5"/><path d="M 256 332.0 C 228.0 312.0 242.0 29' +
    '2.0 256 310.0 C 270.0 292.0 284.0 312.0 256 332.0 Z" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5" stroke-linejoin="round"/>',
  ),
  mk('stick-dad', 'بابا', 'Dad', 1,
    '<path d="M 251.437 376.104 A 6 6 0 0 1 260.563 383.896 L 190.563 465.896 A 6 6 0 0 1' +
    ' 181.437 458.104 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><ellipse cx="190" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 251.437 383.896 A 6 6 0 0 1 260.563 376.104 L 330.563 ' +
    '458.104 A 6 6 0 0 1 321.437 465.896 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"6" stroke-linejoin="round"/><ellipse cx="330" cy="468" rx="17" ry="10" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 3' +
    '80 A 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-li' +
    'nejoin="round"/><path d="M 252.3 253.93 A 5.5 5.5 0 0 1 259.7 262.07 L 215.7 302.07 ' +
    'A 5.5 5.5 0 0 1 208.3 293.93 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 206.961 295.795 A 5.5 5.5 0 0 1 217.039 300.205 L 2' +
    '03.039 332.205 A 5.5 5.5 0 0 1 192.961 327.795 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><path d="M 252.3 262.07 A 5.5 5.5 0 0 1 259.' +
    '7 253.93 L 303.7 293.93 A 5.5 5.5 0 0 1 296.3 302.07 Z" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="6" stroke-linejoin="round"/><path d="M 294.961 300.205 A 5.5 5.5 0' +
    ' 0 1 305.039 295.795 L 319.039 327.795 A 5.5 5.5 0 0 1 308.961 332.205 Z" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy=' +
    '"150" r="54" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="' +
    '142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="237" cy="1' +
    '44" r="6" fill="#303030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#F' +
    'FFFFF" stroke="none"/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#30303' +
    '0" stroke-width="5"/><circle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><' +
    'circle cx="280.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 ' +
    'Q 256 185 270 174" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="rou' +
    'nd" stroke-linejoin="round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="4"/><path d="M 212 108 L 300 108" fill="none" stroke="#303030" ' +
    'stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="198" cy' +
    '="330" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><rect x="300" y="328"' +
    ' width="30" height="24" rx="4" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><pa' +
    'th d="M 308 328 C 308 320 320 320 320 328" fill="none" stroke="#303030" stroke-width' +
    '="4" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('stick-kite', 'بادبادک‌باز', 'Kite Flyer', 2,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 252.361 253.876 A 5.5 5.5 0 0 1 259.639 262.124 L 191.639 322.124' +
    ' A 5.5 5.5 0 0 1 184.361 313.876 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    ' stroke-linejoin="round"/><path d="M 255.866 263.498 A 5.5 5.5 0 0 1 256.134 252.502' +
    ' L 338.134 254.502 A 5.5 5.5 0 0 1 337.866 265.498 Z" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303' +
    '030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"' +
    '/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/' +
    '><circle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy' +
    '="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 270 174" f' +
    'ill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin=' +
    '"round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"4"/><circle cx="188" cy="318" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5' +
    '"/><polygon points="338,200 364,232 338,266 312,232" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5" stroke-linejoin="round"/><path d="M 338 200 L 338 266 M 312 232 L ' +
    '364 232" fill="none" stroke="#303030" stroke-width="3" stroke-linecap="round" stroke' +
    '-linejoin="round"/><path d="M 338 266 C 324 286 312 298 298 304" fill="none" stroke=' +
    '"#303030" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('stick-bubbler', 'بادکنک‌فروش', 'Balloon Seller', 2,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 253.443 253.13 A 5.5 5.5 0 0 1 258.557 262.87 L 178.557 304.87 A ' +
    '5.5 5.5 0 0 1 173.443 295.13 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 256.591 263.468 A 5.5 5.5 0 0 1 255.409 252.532 L 3' +
    '29.409 244.532 A 5.5 5.5 0 0 1 330.591 255.468 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303030"' +
    ' stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><c' +
    'ircle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ci' +
    'rcle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy="13' +
    '7.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 270 174" fill=' +
    '"none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="rou' +
    'nd"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4' +
    '"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/' +
    '><circle cx="176" cy="300" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><' +
    'ellipse cx="304" cy="210" rx="17" ry="23" fill="#FFFFFF" stroke="#303030" stroke-wid' +
    'th="4"/><path d="M 304 233 C 302 243 306 249 330 280" fill="none" stroke="#303030" s' +
    'troke-width="3" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="330" cy' +
    '="198" rx="19" ry="25" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><path d="M ' +
    '330 223 C 328 233 332 239 330 280" fill="none" stroke="#303030" stroke-width="3" str' +
    'oke-linecap="round" stroke-linejoin="round"/><ellipse cx="354" cy="214" rx="16" ry="' +
    '22" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><path d="M 354 236 C 352 246 3' +
    '56 252 330 280" fill="none" stroke="#303030" stroke-width="3" stroke-linecap="round"' +
    ' stroke-linejoin="round"/><ellipse cx="322" cy="224" rx="14" ry="20" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="4"/><path d="M 322 244 C 320 254 324 260 330 280" fil' +
    'l="none" stroke="#303030" stroke-width="3" stroke-linecap="round" stroke-linejoin="r' +
    'ound"/>',
  ),
  mk('stick-icecream', 'بستنی‌فروش', 'Ice Cream Seller', 1,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 253.443 253.13 A 5.5 5.5 0 0 1 258.557 262.87 L 178.557 304.87 A ' +
    '5.5 5.5 0 0 1 173.443 295.13 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 256.591 263.468 A 5.5 5.5 0 0 1 255.409 252.532 L 3' +
    '29.409 244.532 A 5.5 5.5 0 0 1 330.591 255.468 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303030"' +
    ' stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><c' +
    'ircle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ci' +
    'rcle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy="13' +
    '7.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 270 174" fill=' +
    '"none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="rou' +
    'nd"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4' +
    '"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/' +
    '><circle cx="176" cy="300" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><' +
    'polygon points="318,244 342,244 330,274" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="5" stroke-linejoin="round"/><circle cx="330" cy="236" r="13" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><circle cx="322" cy="228" r="9" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="4"/><circle cx="336" cy="226" r="8" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="4"/>',
  ),
  mk('stick-popcorn', 'پاپ‌کورن‌فروش', 'Popcorn Seller', 2,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 253.443 253.13 A 5.5 5.5 0 0 1 258.557 262.87 L 178.557 304.87 A ' +
    '5.5 5.5 0 0 1 173.443 295.13 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 256.591 263.468 A 5.5 5.5 0 0 1 255.409 252.532 L 3' +
    '29.409 244.532 A 5.5 5.5 0 0 1 330.591 255.468 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303030"' +
    ' stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><c' +
    'ircle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ci' +
    'rcle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy="13' +
    '7.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 270 174" fill=' +
    '"none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="rou' +
    'nd"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4' +
    '"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/' +
    '><circle cx="176" cy="300" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><' +
    'polygon points="314,266 318,238 342,238 346,266" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5" stroke-linejoin="round"/><path d="M 320 252 L 340 252" fill="none" str' +
    'oke="#303030" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circ' +
    'le cx="318" cy="230" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle' +
    ' cx="332" cy="224" r="10" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle ' +
    'cx="344" cy="232" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="4"/>',
  ),
  mk('stick-cook', 'سرآشپز در حال پخت', 'Cooking Chef', 2,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 253.443 253.13 A 5.5 5.5 0 0 1 258.557 262.87 L 178.557 304.87 A ' +
    '5.5 5.5 0 0 1 173.443 295.13 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 256.591 263.468 A 5.5 5.5 0 0 1 255.409 252.532 L 3' +
    '29.409 244.532 A 5.5 5.5 0 0 1 330.591 255.468 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303030"' +
    ' stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><c' +
    'ircle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ci' +
    'rcle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy="13' +
    '7.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 238 170 Q 256 192 274 170 Z" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><path d="M 24' +
    '7 179 Q 256 185 265 179" fill="none" stroke="#303030" stroke-width="4" stroke-lineca' +
    'p="round" stroke-linejoin="round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stro' +
    'ke="#303030" stroke-width="4"/><rect x="222" y="98" width="68" height="34" rx="8" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="234" cy="88" r="17" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="258" cy="80" r="19" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="280" cy="90" r="15" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6"/><path d="M 234 122 L 236 130 M 278 122 L 2' +
    '80 130" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-' +
    'linejoin="round"/><circle cx="176" cy="300" r="8" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="5"/><path d="M 330 254 L 370 234" fill="none" stroke="#303030" stroke-wi' +
    'dth="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="382" cy="230" r=' +
    '"20" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="390" cy="218" r="' +
    '7" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="386" cy="234" r="4"' +
    ' fill="#303030" stroke="none"/>',
  ),
  mk('stick-artist', 'نقاش روی سه‌پایه', 'Easel Painter', 3,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 252.361 253.876 A 5.5 5.5 0 0 1 259.639 262.124 L 191.639 322.124' +
    ' A 5.5 5.5 0 0 1 184.361 313.876 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    ' stroke-linejoin="round"/><path d="M 255.866 263.498 A 5.5 5.5 0 0 1 256.134 252.502' +
    ' L 338.134 254.502 A 5.5 5.5 0 0 1 337.866 265.498 Z" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303' +
    '030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"' +
    '/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/' +
    '><circle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy' +
    '="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 270 174" f' +
    'ill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin=' +
    '"round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"4"/><path d="M 194 114 C 198 86 236 76 264 78 C 296 80 318 96 316 114 C 286 122 226' +
    ' 122 194 114 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><circle cx="226" cy="94" r="5" fill="#303030" stroke="none"/><circle cx="250" ' +
    'cy="86" r="5" fill="#303030" stroke="none"/><circle cx="278" cy="92" r="5" fill="#30' +
    '3030" stroke="none"/><circle cx="298" cy="100" r="5" fill="#303030" stroke="none"/><' +
    'path d="M 314 116 L 330 120" fill="none" stroke="#303030" stroke-width="5" stroke-li' +
    'necap="round" stroke-linejoin="round"/><circle cx="188" cy="318" r="8" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="5"/><circle cx="338" cy="260" r="8" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="5"/><path d="M 362 426 L 392 360 L 422 426 M 392 360 ' +
    'L 392 426" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stro' +
    'ke-linejoin="round"/><rect x="366" y="366" width="52" height="34" rx="3" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="5"/><path d="M 376 386 C 386 376 400 392 408 382"' +
    ' fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoi' +
    'n="round"/>',
  ),
  mk('stick-selfie', 'سلفی‌گیر', 'Selfie Taker', 1,
    '<path d="M 251.326 376.238 A 6 6 0 0 1 260.674 383.762 L 194.674 465.762 A 6 6 0 0 1' +
    ' 185.326 458.238 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><ellipse cx="194" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 251.326 383.762 A 6 6 0 0 1 260.674 376.238 L 326.674 ' +
    '458.238 A 6 6 0 0 1 317.326 465.762 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"6" stroke-linejoin="round"/><ellipse cx="326" cy="468" rx="17" ry="10" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 3' +
    '80 A 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-li' +
    'nejoin="round"/><path d="M 252.421 253.824 A 5.5 5.5 0 0 1 259.579 262.176 L 189.579' +
    ' 322.176 A 5.5 5.5 0 0 1 182.421 313.824 Z" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="6" stroke-linejoin="round"/><path d="M 258.744 262.766 A 5.5 5.5 0 0 1 253.256' +
    ' 253.234 L 319.256 215.234 A 5.5 5.5 0 0 1 324.744 224.766 Z" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="138" r="14" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="237" cy="140" r="7" fi' +
    'll="#303030" stroke="none"/><circle cx="241.6" cy="133.1" r="3" fill="#FFFFFF" strok' +
    'e="none"/><circle cx="276" cy="138" r="14" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="5"/><circle cx="277" cy="140" r="7" fill="#303030" stroke="none"/><circle cx="2' +
    '81.6" cy="133.1" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 27' +
    '0 174" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-l' +
    'inejoin="round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="4"/><circle cx="186" cy="318" r="8" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="5"/><rect x="312" y="194" width="20" height="36" rx="5" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="5"/><path d="M 318 202 L 326 202" fill="none" stroke="#3030' +
    '30" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M 338 ' +
    '186 L 344 178 M 344 190 L 352 186" fill="none" stroke="#303030" stroke-width="3" str' +
    'oke-linecap="round" stroke-linejoin="round"/><polygon points="368,158 378,174 370,17' +
    '4 380,190" fill="#FFFFFF" stroke="#303030" stroke-width="4" stroke-linejoin="round"/' +
    '>',
  ),
  mk('stick-gamer', 'بازی‌کننده', 'Gamer', 2,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 252.215 254.01 A 5.5 5.5 0 0 1 259.785 261.99 L 181.785 335.99 A ' +
    '5.5 5.5 0 0 1 174.215 328.01 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 252.215 261.99 A 5.5 5.5 0 0 1 259.785 254.01 L 337' +
    '.785 328.01 A 5.5 5.5 0 0 1 330.215 335.99 Z" fill="#FFFFFF" stroke="#303030" stroke' +
    '-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303030" str' +
    'oke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><circl' +
    'e cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle' +
    ' cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy="137.8"' +
    ' r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 270 174" fill="non' +
    'e" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/' +
    '><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><' +
    'circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><ci' +
    'rcle cx="178" cy="332" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path' +
    ' d="M 308 322 C 308 338 324 342 334 336 C 344 342 360 338 360 322 C 352 312 316 312 ' +
    '308 322 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/' +
    '><circle cx="320" cy="328" r="4" fill="#303030" stroke="none"/><circle cx="348" cy="' +
    '328" r="4" fill="#303030" stroke="none"/><circle cx="334" cy="326" r="4" fill="#3030' +
    '30" stroke="none"/>',
  ),
  mk('stick-coder', 'برنامه‌نویس', 'Coder', 2,
    '<path d="M 251.437 376.104 A 6 6 0 0 1 260.563 383.896 L 190.563 465.896 A 6 6 0 0 1' +
    ' 181.437 458.104 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><ellipse cx="190" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 251.437 383.896 A 6 6 0 0 1 260.563 376.104 L 330.563 ' +
    '458.104 A 6 6 0 0 1 321.437 465.896 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"6" stroke-linejoin="round"/><ellipse cx="330" cy="468" rx="17" ry="10" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 3' +
    '80 A 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-li' +
    'nejoin="round"/><path d="M 252.3 253.93 A 5.5 5.5 0 0 1 259.7 262.07 L 215.7 302.07 ' +
    'A 5.5 5.5 0 0 1 208.3 293.93 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 206.961 295.795 A 5.5 5.5 0 0 1 217.039 300.205 L 2' +
    '03.039 332.205 A 5.5 5.5 0 0 1 192.961 327.795 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><path d="M 252.3 262.07 A 5.5 5.5 0 0 1 259.' +
    '7 253.93 L 303.7 293.93 A 5.5 5.5 0 0 1 296.3 302.07 Z" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="6" stroke-linejoin="round"/><path d="M 294.961 300.205 A 5.5 5.5 0' +
    ' 0 1 305.039 295.795 L 319.039 327.795 A 5.5 5.5 0 0 1 308.961 332.205 Z" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy=' +
    '"150" r="54" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="' +
    '142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="237" cy="1' +
    '44" r="6" fill="#303030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#F' +
    'FFFFF" stroke="none"/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#30303' +
    '0" stroke-width="5"/><circle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><' +
    'circle cx="280.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 ' +
    'Q 256 185 270 174" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="rou' +
    'nd" stroke-linejoin="round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="4"/><circle cx="236" cy="142" r="15" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="5"/><circle cx="276" cy="142" r="15" fill="#FFFFFF" stroke="#303' +
    '030" stroke-width="5"/><path d="M 251 142 L 261 142" fill="none" stroke="#303030" st' +
    'roke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 221 140 L ' +
    '210 136 M 291 140 L 302 136" fill="none" stroke="#303030" stroke-width="4" stroke-li' +
    'necap="round" stroke-linejoin="round"/><circle cx="198" cy="330" r="8" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="5"/><circle cx="314" cy="330" r="8" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="5"/><rect x="234" y="336" width="44" height="30" rx="' +
    '3" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 226 366 L 286 366 L ' +
    '280 378 L 232 378 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoi' +
    'n="round"/><path d="M 242 346 L 250 346 M 258 346 L 268 346" fill="none" stroke="#30' +
    '3030" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('stick-yoga', 'یوگا‌باز', 'Yoga Pose', 2,
    '<path d="M 250.743 377.108 A 6 6 0 0 1 261.257 382.892 L 217.257 462.892 A 6 6 0 0 1' +
    ' 206.743 457.108 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><ellipse cx="216" cy="466" rx="17" ry="10" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 250.92 383.193 A 6 6 0 0 1 261.08 376.807 L 305.08 446' +
    '.807 A 6 6 0 0 1 294.92 453.193 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" ' +
    'stroke-linejoin="round"/><ellipse cx="304" cy="456" rx="17" ry="10" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A' +
    ' 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejo' +
    'in="round"/><path d="M 257.493 252.707 A 5.5 5.5 0 0 1 254.507 263.293 L 176.507 241' +
    '.293 A 5.5 5.5 0 0 1 179.493 230.707 Z" fill="#FFFFFF" stroke="#303030" stroke-width' +
    '="6" stroke-linejoin="round"/><path d="M 252.663 262.372 A 5.5 5.5 0 0 1 259.337 253' +
    '.628 L 335.337 311.628 A 5.5 5.5 0 0 1 328.663 320.372 Z" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="7"/><path d="M 226 142 Q 236 133 246 142"' +
    ' fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoi' +
    'n="round"/><path d="M 266 142 Q 276 133 286 142" fill="none" stroke="#303030" stroke' +
    '-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M 242 174 Q 256 ' +
    '185 270 174" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" st' +
    'roke-linejoin="round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#30303' +
    '0" stroke-width="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="4"/><circle cx="208" cy="100" r="8" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="4"/><circle cx="219.413" cy="108.292" r="8" fill="#FFFFFF" stroke="#303' +
    '030" stroke-width="4"/><circle cx="215.053" cy="121.708" r="8" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="4"/><circle cx="200.947" cy="121.708" r="8" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="4"/><circle cx="196.587" cy="108.292" r="8" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="4"/><circle cx="208" cy="112" r="6" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="4"/><circle cx="178" cy="236" r="8" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="5"/><circle cx="332" cy="316" r="8" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="5"/>',
  ),
  mk('stick-meditate', 'مراقبه', 'Meditation', 2,
    '<path d="M 251.166 376.446 A 6 6 0 0 1 260.834 383.554 L 210.834 451.554 A 6 6 0 0 1' +
    ' 201.166 444.446 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><ellipse cx="210" cy="454" rx="17" ry="10" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 251.166 383.554 A 6 6 0 0 1 260.834 376.446 L 310.834 ' +
    '444.446 A 6 6 0 0 1 301.166 451.554 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"6" stroke-linejoin="round"/><ellipse cx="310" cy="454" rx="17" ry="10" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 3' +
    '80 A 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-li' +
    'nejoin="round"/><path d="M 252.217 254.007 A 5.5 5.5 0 0 1 259.783 261.993 L 183.783' +
    ' 333.993 A 5.5 5.5 0 0 1 176.217 326.007 Z" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="6" stroke-linejoin="round"/><path d="M 252.217 261.993 A 5.5 5.5 0 0 1 259.783' +
    ' 254.007 L 335.783 326.007 A 5.5 5.5 0 0 1 328.217 333.993 Z" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="7"/><path d="M 226 142 Q 236 133 246 ' +
    '142" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-lin' +
    'ejoin="round"/><path d="M 266 142 Q 276 133 286 142" fill="none" stroke="#303030" st' +
    'roke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M 242 174 Q ' +
    '256 185 270 174" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round' +
    '" stroke-linejoin="round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303' +
    '030" stroke-width="4"/><circle cx="208" cy="100" r="8" fill="#FFFFFF" stroke="#30303' +
    '0" stroke-width="4"/><circle cx="219.413" cy="108.292" r="8" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="4"/><circle cx="215.053" cy="121.708" r="8" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="4"/><circle cx="200.947" cy="121.708" r="8" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="4"/><circle cx="196.587" cy="108.292" r="8" fill=' +
    '"#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="208" cy="112" r="6" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="180" cy="330" r="8" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="5"/><circle cx="332" cy="330" r="8" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="5"/><path d="M 200 452 C 230 470 282 470 312 452"' +
    ' fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoi' +
    'n="round"/>',
  ),
  mk('stick-stretch', 'حرکت کششی', 'Stretching', 1,
    '<path d="M 251.326 376.238 A 6 6 0 0 1 260.674 383.762 L 194.674 465.762 A 6 6 0 0 1' +
    ' 185.326 458.238 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><ellipse cx="194" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 251.326 383.762 A 6 6 0 0 1 260.674 376.238 L 326.674 ' +
    '458.238 A 6 6 0 0 1 317.326 465.762 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"6" stroke-linejoin="round"/><ellipse cx="326" cy="468" rx="17" ry="10" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 3' +
    '80 A 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-li' +
    'nejoin="round"/><path d="M 260.4 254.7 A 5.5 5.5 0 0 1 251.6 261.3 L 191.6 181.3 A 5' +
    '.5 5.5 0 0 1 200.4 174.7 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-' +
    'linejoin="round"/><path d="M 260.4 261.3 A 5.5 5.5 0 0 1 251.6 254.7 L 311.6 174.7 A' +
    ' 5.5 5.5 0 0 1 320.4 181.3 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" strok' +
    'e-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303030" stroke="none"/><cir' +
    'cle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><circle cx="276" cy="1' +
    '42" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="277" cy="14' +
    '4" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy="137.8" r="3" fill="#FF' +
    'FFFF" stroke="none"/><path d="M 242 174 Q 256 185 270 174" fill="none" stroke="#3030' +
    '30" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="218' +
    '" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="294" ' +
    'cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="196" cy' +
    '="178" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="316" cy="' +
    '178" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/>',
  ),
  mk('stick-pushup', 'شنا سوئدی', 'Push-up', 3,
    '<path d="M 110 472 L 410 472" fill="none" stroke="#303030" stroke-width="6" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 240.548 397.273 A 5.5 5.5 0 0 1 2' +
    '51.452 398.727 L 243.452 458.727 A 5.5 5.5 0 0 1 232.548 457.273 Z" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 256.514 401.608' +
    ' A 5.5 5.5 0 0 1 267.486 402.392 L 263.486 458.392 A 5.5 5.5 0 0 1 252.514 457.608 Z' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d=' +
    '"M 230.218 401.729 A 6 6 0 0 1 233.782 390.271 L 323.782 418.271 A 6 6 0 0 1 320.218' +
    ' 429.729 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"' +
    '/><path d="M 316.224 429.999 A 5.5 5.5 0 0 1 323.776 422.001 L 359.776 456.001 A 5.5' +
    ' 5.5 0 0 1 352.224 463.999 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" strok' +
    'e-linejoin="round"/><ellipse cx="360" cy="466" rx="15" ry="9" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="5"/><path d="M 332.996 422.607 A 5.5 5.5 0 0 1 339.004 413.3' +
    '93 L 385.004 443.393 A 5.5 5.5 0 0 1 378.996 452.607 Z" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="6" stroke-linejoin="round"/><ellipse cx="386" cy="454" rx="15" ry=' +
    '"9" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="196" cy="368" r="4' +
    '6" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="182" cy="360" r="11' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="183" cy="362" r="5.5' +
    '" fill="#303030" stroke="none"/><circle cx="186.4" cy="356.15" r="3" fill="#FFFFFF" ' +
    'stroke="none"/><circle cx="212" cy="360" r="11" fill="#FFFFFF" stroke="#303030" stro' +
    'ke-width="5"/><circle cx="213" cy="362" r="5.5" fill="#303030" stroke="none"/><circl' +
    'e cx="216.4" cy="356.15" r="3" fill="#FFFFFF" stroke="none"/><path d="M 184 384 Q 19' +
    '6 396 208 384 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="r' +
    'ound"/><circle cx="164" cy="378" r="8" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"4"/><circle cx="228" cy="378" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="4' +
    '"/>',
  ),
  mk('stick-five', 'دست به هوا', 'High Five', 1,
    '<path d="M 251.326 376.238 A 6 6 0 0 1 260.674 383.762 L 194.674 465.762 A 6 6 0 0 1' +
    ' 185.326 458.238 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><ellipse cx="194" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 251.326 383.762 A 6 6 0 0 1 260.674 376.238 L 326.674 ' +
    '458.238 A 6 6 0 0 1 317.326 465.762 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"6" stroke-linejoin="round"/><ellipse cx="326" cy="468" rx="17" ry="10" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 3' +
    '80 A 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-li' +
    'nejoin="round"/><path d="M 260.4 254.7 A 5.5 5.5 0 0 1 251.6 261.3 L 191.6 181.3 A 5' +
    '.5 5.5 0 0 1 200.4 174.7 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-' +
    'linejoin="round"/><path d="M 260.4 261.3 A 5.5 5.5 0 0 1 251.6 254.7 L 311.6 174.7 A' +
    ' 5.5 5.5 0 0 1 320.4 181.3 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" strok' +
    'e-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="7"/><path d="M 226 142 Q 236 133 246 142" fill="none" stroke="#303030' +
    '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M 266 14' +
    '2 Q 276 133 286 142" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="r' +
    'ound" stroke-linejoin="round"/><path d="M 238 170 Q 256 192 274 170 Z" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><path d="M 247 179 Q 25' +
    '6 185 265 179" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" ' +
    'stroke-linejoin="round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303' +
    '030" stroke-width="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#30303' +
    '0" stroke-width="4"/><circle cx="196" cy="178" r="8" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><circle cx="316" cy="178" r="8" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="5"/><path d="M 316 160 L 322 148 M 330 172 L 342 166 M 300 168 L 292 15' +
    '8" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linej' +
    'oin="round"/>',
  ),
  mk('stick-thumb', 'پاس بده', 'Thumbs Up', 1,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 252.361 253.876 A 5.5 5.5 0 0 1 259.639 262.124 L 191.639 322.124' +
    ' A 5.5 5.5 0 0 1 184.361 313.876 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    ' stroke-linejoin="round"/><path d="M 255.866 263.498 A 5.5 5.5 0 0 1 256.134 252.502' +
    ' L 338.134 254.502 A 5.5 5.5 0 0 1 337.866 265.498 Z" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303' +
    '030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"' +
    '/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/' +
    '><circle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy' +
    '="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 238 170 Q 256 192 274 170 Z"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><path d="' +
    'M 247 179 Q 256 185 265 179" fill="none" stroke="#303030" stroke-width="4" stroke-li' +
    'necap="round" stroke-linejoin="round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="4"/><circle cx="188" cy="318" r="8" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="5"/><circle cx="346" cy="266" r="13" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="5"/><path d="M 342 258 C 340 238 350 230 356 238 C 360 2' +
    '44 358 252 354 254" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="ro' +
    'und" stroke-linejoin="round"/>',
  ),
  mk('stick-party', 'جشن‌گیر', 'Celebrating', 2,
    '<path d="M 251.326 376.238 A 6 6 0 0 1 260.674 383.762 L 194.674 465.762 A 6 6 0 0 1' +
    ' 185.326 458.238 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><ellipse cx="194" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 251.326 383.762 A 6 6 0 0 1 260.674 376.238 L 326.674 ' +
    '458.238 A 6 6 0 0 1 317.326 465.762 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"6" stroke-linejoin="round"/><ellipse cx="326" cy="468" rx="17" ry="10" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 3' +
    '80 A 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-li' +
    'nejoin="round"/><path d="M 260.4 254.7 A 5.5 5.5 0 0 1 251.6 261.3 L 191.6 181.3 A 5' +
    '.5 5.5 0 0 1 200.4 174.7 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-' +
    'linejoin="round"/><path d="M 260.4 261.3 A 5.5 5.5 0 0 1 251.6 254.7 L 311.6 174.7 A' +
    ' 5.5 5.5 0 0 1 320.4 181.3 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" strok' +
    'e-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303030" stroke="none"/><cir' +
    'cle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><circle cx="276" cy="1' +
    '42" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="277" cy="14' +
    '4" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy="137.8" r="3" fill="#FF' +
    'FFFF" stroke="none"/><path d="M 236 168 Q 256 196 276 168 Z" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="5" stroke-linejoin="round"/><path d="M 246 180 Q 256 187 266 ' +
    '180" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-lin' +
    'ejoin="round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="4"/><polygon points="226,108 290,108 262,58" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="5" stroke-linejoin="round"/><circle cx="262" cy="54" r="8" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="5"/><path d="M 236 96 L 280 96 M 244 84 L 272 84"' +
    ' fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoi' +
    'n="round"/><rect x="176" y="166" width="40" height="28" rx="4" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="5"/><path d="M 176 178 L 216 178 M 196 166 L 196 194" fill=' +
    '"none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="rou' +
    'nd"/><path d="M 188 162 C 182 152 194 152 196 160 C 198 152 210 152 204 162" fill="n' +
    'one" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round' +
    '"/><circle cx="316" cy="178" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/' +
    '><circle cx="276" cy="176" r="5" fill="#FFFFFF" stroke="#303030" stroke-width="3"/><' +
    'circle cx="316" cy="166" r="4" fill="#FFFFFF" stroke="#303030" stroke-width="3"/><ci' +
    'rcle cx="344" cy="190" r="5" fill="#FFFFFF" stroke="#303030" stroke-width="3"/><poly' +
    'gon points="288,190 296,184 294,196" fill="#FFFFFF" stroke="#303030" stroke-width="3' +
    '" stroke-linejoin="round"/><polygon points="328,172 336,166 334,178" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="3" stroke-linejoin="round"/><path d="M 336 204 L 344 ' +
    '212 M 276 202 L 284 194" fill="none" stroke="#303030" stroke-width="3" stroke-lineca' +
    'p="round" stroke-linejoin="round"/>',
  ),
  mk('stick-winner', 'برنده', 'Winner', 2,
    '<path d="M 251.326 376.238 A 6 6 0 0 1 260.674 383.762 L 194.674 465.762 A 6 6 0 0 1' +
    ' 185.326 458.238 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><ellipse cx="194" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 251.326 383.762 A 6 6 0 0 1 260.674 376.238 L 326.674 ' +
    '458.238 A 6 6 0 0 1 317.326 465.762 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"6" stroke-linejoin="round"/><ellipse cx="326" cy="468" rx="17" ry="10" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 3' +
    '80 A 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-li' +
    'nejoin="round"/><path d="M 260.4 254.7 A 5.5 5.5 0 0 1 251.6 261.3 L 191.6 181.3 A 5' +
    '.5 5.5 0 0 1 200.4 174.7 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-' +
    'linejoin="round"/><path d="M 260.4 261.3 A 5.5 5.5 0 0 1 251.6 254.7 L 311.6 174.7 A' +
    ' 5.5 5.5 0 0 1 320.4 181.3 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" strok' +
    'e-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="7"/><path d="M 226 142 Q 236 133 246 142" fill="none" stroke="#303030' +
    '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M 266 14' +
    '2 Q 276 133 286 142" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="r' +
    'ound" stroke-linejoin="round"/><path d="M 238 170 Q 256 192 274 170 Z" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><path d="M 247 179 Q 25' +
    '6 185 265 179" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" ' +
    'stroke-linejoin="round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303' +
    '030" stroke-width="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#30303' +
    '0" stroke-width="4"/><circle cx="196" cy="178" r="8" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 298 148 L 334 148 C 332 172 322 180 316 180 C 310 180 ' +
    '300 172 298 148 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin=' +
    '"round"/><path d="M 298 154 C 286 154 288 170 302 172 M 334 154 C 346 154 344 170 33' +
    '0 172" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-l' +
    'inejoin="round"/><line x1="316" y1="180" x2="316" y2="194" stroke="#303030" stroke-w' +
    'idth="5" stroke-linecap="round"/><rect x="302" y="194" width="28" height="8" rx="2" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="4"/>',
  ),
  mk('stick-medal', 'مدال‌باز', 'Medal Winner', 2,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 253.443 253.13 A 5.5 5.5 0 0 1 258.557 262.87 L 178.557 304.87 A ' +
    '5.5 5.5 0 0 1 173.443 295.13 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 256.591 263.468 A 5.5 5.5 0 0 1 255.409 252.532 L 3' +
    '29.409 244.532 A 5.5 5.5 0 0 1 330.591 255.468 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303030"' +
    ' stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><c' +
    'ircle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ci' +
    'rcle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy="13' +
    '7.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 270 174" fill=' +
    '"none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="rou' +
    'nd"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4' +
    '"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/' +
    '><circle cx="176" cy="300" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><' +
    'circle cx="330" cy="250" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><pa' +
    'th d="M 262 272 L 272 292 L 282 272" fill="none" stroke="#303030" stroke-width="4" s' +
    'troke-linecap="round" stroke-linejoin="round"/><circle cx="272" cy="308" r="15" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="5"/><polygon points="272,300 277,308 274,3' +
    '16 270,316 267,308" fill="#FFFFFF" stroke="#303030" stroke-width="4" stroke-linejoin' +
    '="round"/>',
  ),
  mk('stick-sweet', 'دل‌باز', 'Heart Friend', 1,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 253.443 253.13 A 5.5 5.5 0 0 1 258.557 262.87 L 178.557 304.87 A ' +
    '5.5 5.5 0 0 1 173.443 295.13 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 256.591 263.468 A 5.5 5.5 0 0 1 255.409 252.532 L 3' +
    '29.409 244.532 A 5.5 5.5 0 0 1 330.591 255.468 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303030"' +
    ' stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><c' +
    'ircle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ci' +
    'rcle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy="13' +
    '7.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 270 174" fill=' +
    '"none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="rou' +
    'nd"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4' +
    '"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/' +
    '><circle cx="208" cy="100" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><' +
    'circle cx="219.413" cy="108.292" r="8" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"4"/><circle cx="215.053" cy="121.708" r="8" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="4"/><circle cx="200.947" cy="121.708" r="8" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="4"/><circle cx="196.587" cy="108.292" r="8" fill="#FFFFFF" stroke="#303' +
    '030" stroke-width="4"/><circle cx="208" cy="112" r="6" fill="#FFFFFF" stroke="#30303' +
    '0" stroke-width="4"/><circle cx="176" cy="300" r="8" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 330 266.0 C 302.0 246.0 316.0 226.0 330 244.0 C 344.0 ' +
    '226.0 358.0 246.0 330 266.0 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stro' +
    'ke-linejoin="round"/>',
  ),
  mk('stick-kiss', 'بوس‌فرستنده', 'Blowing Kiss', 1,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 252.353 253.883 A 5.5 5.5 0 0 1 259.647 262.117 L 189.647 324.117' +
    ' A 5.5 5.5 0 0 1 182.353 315.883 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    ' stroke-linejoin="round"/><path d="M 258.167 263.055 A 5.5 5.5 0 0 1 253.833 252.945' +
    ' L 295.833 234.945 A 5.5 5.5 0 0 1 300.167 245.055 Z" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="6" stroke-linejoin="round"/><path d="M 303.094 242.075 A 5.5 5.5 0 0' +
    ' 1 292.906 237.925 L 314.906 183.925 A 5.5 5.5 0 0 1 325.094 188.075 Z" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="1' +
    '50" r="54" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="14' +
    '2" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144' +
    '" r="6" fill="#303030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFF' +
    'FFF" stroke="none"/><path d="M 266 144 Q 276 134 286 142" fill="none" stroke="#30303' +
    '0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="256"' +
    ' cy="176" r="5" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="218" c' +
    'y="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="294" cy=' +
    '"160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="208" cy="1' +
    '00" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="219.413" cy=' +
    '"108.292" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="215.05' +
    '3" cy="121.708" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="' +
    '200.947" cy="121.708" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circl' +
    'e cx="196.587" cy="108.292" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="4"/>' +
    '<circle cx="208" cy="112" r="6" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><c' +
    'ircle cx="186" cy="320" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><cir' +
    'cle cx="320" cy="186" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path ' +
    'd="M 344 202.0 C 323.0 187.0 333.5 172.0 344 185.5 C 354.5 172.0 365.0 187.0 344 202' +
    '.0 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/>',
  ),
  mk('stick-laugh', 'خنده‌رو', 'Laughing', 1,
    '<path d="M 250.743 377.108 A 6 6 0 0 1 261.257 382.892 L 217.257 462.892 A 6 6 0 0 1' +
    ' 206.743 457.108 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><ellipse cx="216" cy="466" rx="17" ry="10" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 250.92 383.193 A 6 6 0 0 1 261.08 376.807 L 305.08 446' +
    '.807 A 6 6 0 0 1 294.92 453.193 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" ' +
    'stroke-linejoin="round"/><ellipse cx="304" cy="456" rx="17" ry="10" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A' +
    ' 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejo' +
    'in="round"/><path d="M 257.493 252.707 A 5.5 5.5 0 0 1 254.507 263.293 L 176.507 241' +
    '.293 A 5.5 5.5 0 0 1 179.493 230.707 Z" fill="#FFFFFF" stroke="#303030" stroke-width' +
    '="6" stroke-linejoin="round"/><path d="M 252.663 262.372 A 5.5 5.5 0 0 1 259.337 253' +
    '.628 L 335.337 311.628 A 5.5 5.5 0 0 1 328.663 320.372 Z" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="7"/><path d="M 226 142 Q 236 133 246 142"' +
    ' fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoi' +
    'n="round"/><path d="M 266 142 Q 276 133 286 142" fill="none" stroke="#303030" stroke' +
    '-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M 236 168 Q 256 ' +
    '196 276 168 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="rou' +
    'nd"/><path d="M 246 180 Q 256 187 266 180" fill="none" stroke="#303030" stroke-width' +
    '="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="218" cy="160" r="9"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="294" cy="160" r="9" f' +
    'ill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="178" cy="236" r="8" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="332" cy="316" r="8" fill=' +
    '"#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 214 130 C 210 140 214 148 22' +
    '0 152" fill="none" stroke="#303030" stroke-width="3" stroke-linecap="round" stroke-l' +
    'inejoin="round"/><path d="M 300 130 C 304 140 300 148 294 152" fill="none" stroke="#' +
    '303030" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('stick-wow', 'حیرت‌زده', 'Surprised', 1,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 252.215 254.01 A 5.5 5.5 0 0 1 259.785 261.99 L 181.785 335.99 A ' +
    '5.5 5.5 0 0 1 174.215 328.01 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 252.215 261.99 A 5.5 5.5 0 0 1 259.785 254.01 L 337' +
    '.785 328.01 A 5.5 5.5 0 0 1 330.215 335.99 Z" fill="#FFFFFF" stroke="#303030" stroke' +
    '-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="7"/><circle cx="236" cy="138" r="14" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="5"/><circle cx="237" cy="140" r="7" fill="#303030" str' +
    'oke="none"/><circle cx="241.6" cy="133.1" r="3" fill="#FFFFFF" stroke="none"/><circl' +
    'e cx="276" cy="138" r="14" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle' +
    ' cx="277" cy="140" r="7" fill="#303030" stroke="none"/><circle cx="281.6" cy="133.1"' +
    ' r="3" fill="#FFFFFF" stroke="none"/><ellipse cx="256" cy="176" rx="9" ry="12" fill=' +
    '"#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="218" cy="160" r="9" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="294" cy="160" r="9" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="4"/><circle cx="178" cy="332" r="8" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="5"/><circle cx="334" cy="332" r="8" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="5"/><path d="M 344 196 L 348 176" fill="none" strok' +
    'e="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle' +
    ' cx="349" cy="168" r="3" fill="#303030" stroke="none"/><path d="M 168 196 L 164 176"' +
    ' fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoi' +
    'n="round"/><circle cx="163" cy="168" r="3" fill="#303030" stroke="none"/>',
  ),
  mk('stick-cool', 'باشکصفت', 'Cool Guy', 1,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 252.215 254.01 A 5.5 5.5 0 0 1 259.785 261.99 L 181.785 335.99 A ' +
    '5.5 5.5 0 0 1 174.215 328.01 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 252.215 261.99 A 5.5 5.5 0 0 1 259.785 254.01 L 337' +
    '.785 328.01 A 5.5 5.5 0 0 1 330.215 335.99 Z" fill="#FFFFFF" stroke="#303030" stroke' +
    '-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="7"/><path d="M 238 170 Q 256 192 274 170 Z" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><path d="M 247 179 ' +
    'Q 256 185 265 179" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="rou' +
    'nd" stroke-linejoin="round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="4"/><rect x="220" y="134" width="30" height="18" rx="8" fill="#' +
    '303030" stroke="#303030" stroke-width="5"/><rect x="262" y="134" width="30" height="' +
    '18" rx="8" fill="#303030" stroke="#303030" stroke-width="5"/><path d="M 250 140 L 26' +
    '2 140" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-l' +
    'inejoin="round"/><path d="M 220 138 L 208 134 M 292 138 L 304 134" fill="none" strok' +
    'e="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle' +
    ' cx="178" cy="332" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle c' +
    'x="334" cy="332" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/>',
  ),
  mk('stick-detective', 'کارآگاه', 'Detective', 2,
    '<path d="M 251.437 376.104 A 6 6 0 0 1 260.563 383.896 L 190.563 465.896 A 6 6 0 0 1' +
    ' 181.437 458.104 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><ellipse cx="190" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 251.437 383.896 A 6 6 0 0 1 260.563 376.104 L 330.563 ' +
    '458.104 A 6 6 0 0 1 321.437 465.896 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"6" stroke-linejoin="round"/><ellipse cx="330" cy="468" rx="17" ry="10" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 3' +
    '80 A 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-li' +
    'nejoin="round"/><path d="M 252.479 253.775 A 5.5 5.5 0 0 1 259.521 262.225 L 187.521' +
    ' 322.225 A 5.5 5.5 0 0 1 180.479 313.775 Z" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="6" stroke-linejoin="round"/><path d="M 258.365 262.966 A 5.5 5.5 0 0 1 253.635' +
    ' 253.034 L 295.635 233.034 A 5.5 5.5 0 0 1 300.365 242.966 Z" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 302.664 235.085 A 5.5' +
    ' 5.5 0 0 1 293.336 240.915 L 273.336 208.915 A 5.5 5.5 0 0 1 282.664 203.085 Z" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="25' +
    '6" cy="150" r="54" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236' +
    '" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="237"' +
    ' cy="144" r="6" fill="#303030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fi' +
    'll="#FFFFFF" stroke="none"/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="5"/><circle cx="277" cy="144" r="6" fill="#303030" stroke="no' +
    'ne"/><circle cx="280.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 24' +
    '0 170 Q 256 190 272 170 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-l' +
    'inejoin="round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="4"/><path d="M 202 110 C 204 90 308 90 310 110 Z" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="6" stroke-linejoin="round"/><ellipse cx="200" cy="126" rx="14" ' +
    'ry="18" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ellipse cx="312" cy="126"' +
    ' rx="14" ry="18" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 248 10' +
    '2 C 256 94 272 96 278 104" fill="none" stroke="#303030" stroke-width="4" stroke-line' +
    'cap="round" stroke-linejoin="round"/><circle cx="184" cy="318" r="8" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="5"/><circle cx="294" cy="194" r="16" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="6"/><path d="M 283 206 L 270 220" fill="none" stroke="' +
    '#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('stick-scientist', 'دانشمند', 'Scientist', 2,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 253.443 253.13 A 5.5 5.5 0 0 1 258.557 262.87 L 178.557 304.87 A ' +
    '5.5 5.5 0 0 1 173.443 295.13 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 256.591 263.468 A 5.5 5.5 0 0 1 255.409 252.532 L 3' +
    '29.409 244.532 A 5.5 5.5 0 0 1 330.591 255.468 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303030"' +
    ' stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><c' +
    'ircle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ci' +
    'rcle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy="13' +
    '7.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 270 174" fill=' +
    '"none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="rou' +
    'nd"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4' +
    '"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/' +
    '><circle cx="236" cy="142" r="15" fill="#FFFFFF" stroke="#303030" stroke-width="5"/>' +
    '<circle cx="276" cy="142" r="15" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><' +
    'path d="M 251 142 L 261 142" fill="none" stroke="#303030" stroke-width="4" stroke-li' +
    'necap="round" stroke-linejoin="round"/><path d="M 221 140 L 210 136 M 291 140 L 302 ' +
    '136" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-lin' +
    'ejoin="round"/><circle cx="176" cy="300" r="8" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="5"/><polygon points="322,228 338,228 347,262 313,262" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="5" stroke-linejoin="round"/><path d="M 323 252 L 337 252" f' +
    'ill="none" stroke="#303030" stroke-width="3" stroke-linecap="round" stroke-linejoin=' +
    '"round"/><circle cx="330" cy="256" r="3" fill="#303030" stroke="none"/>',
  ),
  mk('stick-sweeper', 'جاروکش', 'Sweeper', 2,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 253.443 253.13 A 5.5 5.5 0 0 1 258.557 262.87 L 178.557 304.87 A ' +
    '5.5 5.5 0 0 1 173.443 295.13 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 256.591 263.468 A 5.5 5.5 0 0 1 255.409 252.532 L 3' +
    '29.409 244.532 A 5.5 5.5 0 0 1 330.591 255.468 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303030"' +
    ' stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><c' +
    'ircle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ci' +
    'rcle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy="13' +
    '7.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 270 174" fill=' +
    '"none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="rou' +
    'nd"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4' +
    '"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/' +
    '><circle cx="176" cy="300" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><' +
    'path d="M 333.834 281.14 A 4 4 0 0 1 326.166 278.86 L 348.166 204.86 A 4 4 0 0 1 355' +
    '.834 207.14 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="rou' +
    'nd"/><path d="M 344 204 L 364 204 L 360 230 L 342 230 Z" fill="#FFFFFF" stroke="#303' +
    '030" stroke-width="5" stroke-linejoin="round"/><path d="M 342 220 L 362 220 M 342 21' +
    '4 L 363 214" fill="none" stroke="#303030" stroke-width="3" stroke-linecap="round" st' +
    'roke-linejoin="round"/>',
  ),
  mk('stick-washer', 'شستشوگر', 'Washer', 2,
    '<path d="M 251.437 376.104 A 6 6 0 0 1 260.563 383.896 L 190.563 465.896 A 6 6 0 0 1' +
    ' 181.437 458.104 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><ellipse cx="190" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 251.437 383.896 A 6 6 0 0 1 260.563 376.104 L 330.563 ' +
    '458.104 A 6 6 0 0 1 321.437 465.896 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"6" stroke-linejoin="round"/><ellipse cx="330" cy="468" rx="17" ry="10" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 3' +
    '80 A 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-li' +
    'nejoin="round"/><path d="M 252.3 253.93 A 5.5 5.5 0 0 1 259.7 262.07 L 215.7 302.07 ' +
    'A 5.5 5.5 0 0 1 208.3 293.93 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 206.961 295.795 A 5.5 5.5 0 0 1 217.039 300.205 L 2' +
    '03.039 332.205 A 5.5 5.5 0 0 1 192.961 327.795 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><path d="M 252.3 262.07 A 5.5 5.5 0 0 1 259.' +
    '7 253.93 L 303.7 293.93 A 5.5 5.5 0 0 1 296.3 302.07 Z" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="6" stroke-linejoin="round"/><path d="M 294.961 300.205 A 5.5 5.5 0' +
    ' 0 1 305.039 295.795 L 319.039 327.795 A 5.5 5.5 0 0 1 308.961 332.205 Z" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy=' +
    '"150" r="54" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="' +
    '142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="237" cy="1' +
    '44" r="6" fill="#303030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#F' +
    'FFFFF" stroke="none"/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#30303' +
    '0" stroke-width="5"/><circle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><' +
    'circle cx="280.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 ' +
    'Q 256 185 270 174" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="rou' +
    'nd" stroke-linejoin="round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="4"/><circle cx="198" cy="330" r="8" fill="#FFFFFF" stroke="#303' +
    '030" stroke-width="5"/><rect x="298" y="320" width="32" height="22" rx="6" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="5"/><circle cx="288" cy="304" r="7" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="4"/><circle cx="304" cy="294" r="9" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="4"/><circle cx="322" cy="302" r="7" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="4"/><circle cx="336" cy="292" r="6" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="4"/><circle cx="346" cy="308" r="6" fill="#FFFFFF" stro' +
    'ke="#303030" stroke-width="4"/><circle cx="160" cy="300" r="9" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="4"/><circle cx="146" cy="330" r="7" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="4"/><circle cx="370" cy="300" r="9" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="4"/><circle cx="384" cy="332" r="7" fill="#FFFFFF" stroke="#303' +
    '030" stroke-width="4"/>',
  ),
  mk('stick-shopper', 'خریدار', 'Shopper', 1,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 252.215 254.01 A 5.5 5.5 0 0 1 259.785 261.99 L 181.785 335.99 A ' +
    '5.5 5.5 0 0 1 174.215 328.01 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 252.215 261.99 A 5.5 5.5 0 0 1 259.785 254.01 L 337' +
    '.785 328.01 A 5.5 5.5 0 0 1 330.215 335.99 Z" fill="#FFFFFF" stroke="#303030" stroke' +
    '-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303030" str' +
    'oke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><circl' +
    'e cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle' +
    ' cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy="137.8"' +
    ' r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 270 174" fill="non' +
    'e" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/' +
    '><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><' +
    'circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><ci' +
    'rcle cx="208" cy="100" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circ' +
    'le cx="219.413" cy="108.292" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="4"/' +
    '><circle cx="215.053" cy="121.708" r="8" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="4"/><circle cx="200.947" cy="121.708" r="8" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="4"/><circle cx="196.587" cy="108.292" r="8" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="4"/><circle cx="208" cy="112" r="6" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="4"/><circle cx="178" cy="332" r="8" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><rect x="302" y="320" width="26" height="30" rx="5" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="5"/><path d="M 308 320 C 306 310 322 310 320 320" fill=' +
    '"none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="rou' +
    'nd"/><rect x="340" y="320" width="26" height="30" rx="5" fill="#FFFFFF" stroke="#303' +
    '030" stroke-width="5"/><path d="M 346 320 C 344 310 360 310 358 320" fill="none" str' +
    'oke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('stick-carrier', 'باربر', 'Box Carrier', 2,
    '<path d="M 251.326 376.238 A 6 6 0 0 1 260.674 383.762 L 194.674 465.762 A 6 6 0 0 1' +
    ' 185.326 458.238 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><ellipse cx="194" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 251.326 383.762 A 6 6 0 0 1 260.674 376.238 L 326.674 ' +
    '458.238 A 6 6 0 0 1 317.326 465.762 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"6" stroke-linejoin="round"/><ellipse cx="326" cy="468" rx="17" ry="10" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 3' +
    '80 A 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-li' +
    'nejoin="round"/><path d="M 260.4 254.7 A 5.5 5.5 0 0 1 251.6 261.3 L 191.6 181.3 A 5' +
    '.5 5.5 0 0 1 200.4 174.7 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-' +
    'linejoin="round"/><path d="M 260.4 261.3 A 5.5 5.5 0 0 1 251.6 254.7 L 311.6 174.7 A' +
    ' 5.5 5.5 0 0 1 320.4 181.3 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" strok' +
    'e-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303030" stroke="none"/><cir' +
    'cle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><circle cx="276" cy="1' +
    '42" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="277" cy="14' +
    '4" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy="137.8" r="3" fill="#FF' +
    'FFFF" stroke="none"/><path d="M 242 174 Q 256 185 270 174" fill="none" stroke="#3030' +
    '30" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="218' +
    '" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="294" ' +
    'cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="196" cy' +
    '="178" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="316" cy="' +
    '178" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><rect x="234" y="130" w' +
    'idth="44" height="36" rx="3" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path' +
    ' d="M 234 142 L 278 142 M 256 130 L 256 142" fill="none" stroke="#303030" stroke-wid' +
    'th="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 226 118 L 240 126 ' +
    'M 286 118 L 272 126" fill="none" stroke="#303030" stroke-width="3" stroke-linecap="r' +
    'ound" stroke-linejoin="round"/>',
  ),
  mk('stick-hammer', 'چکش‌زن', 'Hammerer', 2,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 252.361 253.876 A 5.5 5.5 0 0 1 259.639 262.124 L 191.639 322.124' +
    ' A 5.5 5.5 0 0 1 184.361 313.876 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    ' stroke-linejoin="round"/><path d="M 255.866 263.498 A 5.5 5.5 0 0 1 256.134 252.502' +
    ' L 338.134 254.502 A 5.5 5.5 0 0 1 337.866 265.498 Z" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303' +
    '030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"' +
    '/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/' +
    '><circle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy' +
    '="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 240 170 Q 256 190 272 170 Z"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><circle c' +
    'x="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx=' +
    '"294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><path d="M 20' +
    '4 114 C 206 88 240 78 270 82 C 300 86 308 102 306 114 Z" fill="#FFFFFF" stroke="#303' +
    '030" stroke-width="6" stroke-linejoin="round"/><path d="M 302 110 C 326 110 336 116 ' +
    '334 122 C 318 120 306 118 302 116 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5' +
    '" stroke-linejoin="round"/><circle cx="188" cy="318" r="8" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="5"/><path d="M 342.144 277.753 A 4.5 4.5 0 0 1 333.856 274.247 ' +
    'L 355.856 222.247 A 4.5 4.5 0 0 1 364.144 225.753 Z" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="6" stroke-linejoin="round"/><rect x="346" y="204" width="34" height="' +
    '18" rx="4" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 380 208 L 38' +
    '0 218" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-l' +
    'inejoin="round"/>',
  ),
  mk('stick-sawyer', 'اره‌کش', 'Sawyer', 2,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 252.361 253.876 A 5.5 5.5 0 0 1 259.639 262.124 L 191.639 322.124' +
    ' A 5.5 5.5 0 0 1 184.361 313.876 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    ' stroke-linejoin="round"/><path d="M 255.866 263.498 A 5.5 5.5 0 0 1 256.134 252.502' +
    ' L 338.134 254.502 A 5.5 5.5 0 0 1 337.866 265.498 Z" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303' +
    '030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"' +
    '/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/' +
    '><circle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy' +
    '="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 270 174" f' +
    'ill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin=' +
    '"round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"4"/><circle cx="188" cy="318" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5' +
    '"/><path d="M 308 276 L 372 226 L 376 232 L 368 234 L 372 240 L 364 242 L 368 248 L ' +
    '360 250 L 308 268 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoi' +
    'n="round"/>',
  ),
  mk('stick-roller', 'غلتک‌زن', 'Roller Painter', 2,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 252.361 253.876 A 5.5 5.5 0 0 1 259.639 262.124 L 191.639 322.124' +
    ' A 5.5 5.5 0 0 1 184.361 313.876 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    ' stroke-linejoin="round"/><path d="M 255.866 263.498 A 5.5 5.5 0 0 1 256.134 252.502' +
    ' L 338.134 254.502 A 5.5 5.5 0 0 1 337.866 265.498 Z" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303' +
    '030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"' +
    '/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/' +
    '><circle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy' +
    '="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 270 174" f' +
    'ill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin=' +
    '"round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"4"/><circle cx="188" cy="318" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5' +
    '"/><path d="M 340.733 262.186 A 3.5 3.5 0 0 1 335.267 257.814 L 359.267 227.814 A 3.' +
    '5 3.5 0 0 1 364.733 232.186 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="366" cy="220" rx="10" ry="15" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 396 424 C 396 412 428 412 428 424 Z" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><rect x="394" y=' +
    '"412" width="36" height="8" rx="2" fill="#FFFFFF" stroke="#303030" stroke-width="4"/' +
    '>',
  ),
  mk('stick-waterer', 'آب‌پاش', 'Watering Helper', 2,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 253.443 253.13 A 5.5 5.5 0 0 1 258.557 262.87 L 178.557 304.87 A ' +
    '5.5 5.5 0 0 1 173.443 295.13 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 256.591 263.468 A 5.5 5.5 0 0 1 255.409 252.532 L 3' +
    '29.409 244.532 A 5.5 5.5 0 0 1 330.591 255.468 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303030"' +
    ' stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><c' +
    'ircle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ci' +
    'rcle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy="13' +
    '7.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 270 174" fill=' +
    '"none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="rou' +
    'nd"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4' +
    '"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/' +
    '><circle cx="208" cy="100" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><' +
    'circle cx="219.413" cy="108.292" r="8" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"4"/><circle cx="215.053" cy="121.708" r="8" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="4"/><circle cx="200.947" cy="121.708" r="8" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="4"/><circle cx="196.587" cy="108.292" r="8" fill="#FFFFFF" stroke="#303' +
    '030" stroke-width="4"/><circle cx="208" cy="112" r="6" fill="#FFFFFF" stroke="#30303' +
    '0" stroke-width="4"/><circle cx="176" cy="300" r="8" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 314 244 C 312 266 344 266 342 244 Z" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="5" stroke-linejoin="round"/><path d="M 312 240 C 296 23' +
    '2 286 242 290 252" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin=' +
    '"round"/><path d="M 288 252 L 284 260 M 292 254 L 288 264 M 296 256 L 294 266" fill=' +
    '"none" stroke="#303030" stroke-width="3" stroke-linecap="round" stroke-linejoin="rou' +
    'nd"/><circle cx="338" cy="236" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="4' +
    '"/><polygon points="146,422 174,422 170,438 150,438" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5" stroke-linejoin="round"/><path d="M 156.491 419.792 A 2.5 2.5 0 0 ' +
    '1 151.509 420.208 L 149.509 396.208 A 2.5 2.5 0 0 1 154.491 395.792 Z" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 170.494 420.' +
    '178 A 2.5 2.5 0 0 1 165.506 419.822 L 167.506 391.822 A 2.5 2.5 0 0 1 172.494 392.17' +
    '8 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circ' +
    'le cx="152" cy="388" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle' +
    ' cx="170" cy="384" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle c' +
    'x="160" cy="400" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="4"/>',
  ),
  mk('stick-ladder', 'نردبان‌رو', 'Ladder Climber', 3,
    '<path d="M 251.326 376.238 A 6 6 0 0 1 260.674 383.762 L 194.674 465.762 A 6 6 0 0 1' +
    ' 185.326 458.238 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><ellipse cx="194" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 251.326 383.762 A 6 6 0 0 1 260.674 376.238 L 326.674 ' +
    '458.238 A 6 6 0 0 1 317.326 465.762 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"6" stroke-linejoin="round"/><ellipse cx="326" cy="468" rx="17" ry="10" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 3' +
    '80 A 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-li' +
    'nejoin="round"/><path d="M 252.421 253.824 A 5.5 5.5 0 0 1 259.579 262.176 L 189.579' +
    ' 322.176 A 5.5 5.5 0 0 1 182.421 313.824 Z" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="6" stroke-linejoin="round"/><path d="M 258.744 262.766 A 5.5 5.5 0 0 1 253.256' +
    ' 253.234 L 319.256 215.234 A 5.5 5.5 0 0 1 324.744 224.766 Z" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fi' +
    'll="#303030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" strok' +
    'e="none"/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="5"/><circle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="2' +
    '80.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 27' +
    '0 174" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-l' +
    'inejoin="round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="4"/><circle cx="186" cy="318" r="8" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="5"/><circle cx="322" cy="220" r="8" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="5"/><path d="M 322 344 L 328 422 M 366 344 L 360 422" fill="none" stroke="#3030' +
    '30" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M 324 ' +
    '360 L 364 360 M 325 380 L 363 380 M 326 400 L 362 400" fill="none" stroke="#303030" ' +
    'stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('stick-cart', 'چرخ‌دستی‌کش', 'Cart Pusher', 2,
    '<path d="M 251.437 376.104 A 6 6 0 0 1 260.563 383.896 L 190.563 465.896 A 6 6 0 0 1' +
    ' 181.437 458.104 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><ellipse cx="190" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 251.437 383.896 A 6 6 0 0 1 260.563 376.104 L 330.563 ' +
    '458.104 A 6 6 0 0 1 321.437 465.896 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"6" stroke-linejoin="round"/><ellipse cx="330" cy="468" rx="17" ry="10" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 3' +
    '80 A 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-li' +
    'nejoin="round"/><path d="M 252.3 253.93 A 5.5 5.5 0 0 1 259.7 262.07 L 215.7 302.07 ' +
    'A 5.5 5.5 0 0 1 208.3 293.93 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 206.961 295.795 A 5.5 5.5 0 0 1 217.039 300.205 L 2' +
    '03.039 332.205 A 5.5 5.5 0 0 1 192.961 327.795 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><path d="M 252.3 262.07 A 5.5 5.5 0 0 1 259.' +
    '7 253.93 L 303.7 293.93 A 5.5 5.5 0 0 1 296.3 302.07 Z" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="6" stroke-linejoin="round"/><path d="M 294.961 300.205 A 5.5 5.5 0' +
    ' 0 1 305.039 295.795 L 319.039 327.795 A 5.5 5.5 0 0 1 308.961 332.205 Z" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy=' +
    '"150" r="54" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="' +
    '142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="237" cy="1' +
    '44" r="6" fill="#303030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#F' +
    'FFFFF" stroke="none"/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#30303' +
    '0" stroke-width="5"/><circle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><' +
    'circle cx="280.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 ' +
    'Q 256 185 270 174" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="rou' +
    'nd" stroke-linejoin="round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="4"/><circle cx="198" cy="330" r="8" fill="#FFFFFF" stroke="#303' +
    '030" stroke-width="5"/><circle cx="314" cy="330" r="8" fill="#FFFFFF" stroke="#30303' +
    '0" stroke-width="5"/><path d="M 104 398 L 148 398 L 162 420 L 114 420 Z" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><circle cx="122" cy="' +
    '430" r="10" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="154" cy="4' +
    '30" r="10" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><line x1="100" y1="408"' +
    ' x2="104" y2="398" stroke="#303030" stroke-width="6" stroke-linecap="round"/><path d' +
    '="M 114 390 L 132 390 M 120 390 L 114 398 M 126 390 L 148 398" fill="none" stroke="#' +
    '303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('stick-rider', 'سوارکار', 'Horse Rider', 3,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 253.443 253.13 A 5.5 5.5 0 0 1 258.557 262.87 L 178.557 304.87 A ' +
    '5.5 5.5 0 0 1 173.443 295.13 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 256.591 263.468 A 5.5 5.5 0 0 1 255.409 252.532 L 3' +
    '29.409 244.532 A 5.5 5.5 0 0 1 330.591 255.468 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303030"' +
    ' stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><c' +
    'ircle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ci' +
    'rcle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy="13' +
    '7.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 270 174" fill=' +
    '"none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="rou' +
    'nd"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4' +
    '"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4"/' +
    '><path d="M 172.914 334.921 A 5 5 0 0 1 163.086 333.079 L 175.086 269.079 A 5 5 0 0 ' +
    '1 184.914 270.921 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoi' +
    'n="round"/><circle cx="178" cy="260" r="14" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="5"/><path d="M 184 250 L 198 258 M 184 252 L 196 268" fill="none" stroke="#303' +
    '030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="17' +
    '8" cy="256" r="4" fill="#FFFFFF" stroke="#303030" stroke-width="3"/><path d="M 172 3' +
    '34 C 164 340 172 344 180 340" fill="none" stroke="#303030" stroke-width="4" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><circle cx="330" cy="250" r="8" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/>',
  ),
  mk('stick-feeder', 'دان‌دهنده مرغ', 'Bird Feeder', 2,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 252.361 253.876 A 5.5 5.5 0 0 1 259.639 262.124 L 191.639 322.124' +
    ' A 5.5 5.5 0 0 1 184.361 313.876 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    ' stroke-linejoin="round"/><path d="M 255.866 263.498 A 5.5 5.5 0 0 1 256.134 252.502' +
    ' L 338.134 254.502 A 5.5 5.5 0 0 1 337.866 265.498 Z" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303' +
    '030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"' +
    '/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/' +
    '><circle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy' +
    '="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 270 174" f' +
    'ill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin=' +
    '"round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"4"/><circle cx="188" cy="318" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5' +
    '"/><circle cx="338" cy="230" r="16" fill="#FFFFFF" stroke="#303030" stroke-width="5"' +
    '/><circle cx="342" cy="224" r="6" fill="#FFFFFF" stroke="#303030" stroke-width="4"/>' +
    '<path d="M 352 230 C 362 232 364 240 356 244" fill="none" stroke="#303030" stroke-wi' +
    'dth="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 324 232 L 316 236' +
    ' M 324 228 L 316 224" fill="none" stroke="#303030" stroke-width="3" stroke-linecap="' +
    'round" stroke-linejoin="round"/><circle cx="338" cy="234" r="3" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="3"/><circle cx="318" cy="272" r="4" fill="#303030" stroke=' +
    '"none"/><circle cx="326" cy="276" r="4" fill="#303030" stroke="none"/><circle cx="31' +
    '0" cy="278" r="4" fill="#303030" stroke="none"/>',
  ),
  mk('stick-magician', 'شعبده‌باز', 'Magician', 2,
    '<path d="M 251.326 376.238 A 6 6 0 0 1 260.674 383.762 L 194.674 465.762 A 6 6 0 0 1' +
    ' 185.326 458.238 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><ellipse cx="194" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 251.326 383.762 A 6 6 0 0 1 260.674 376.238 L 326.674 ' +
    '458.238 A 6 6 0 0 1 317.326 465.762 Z" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"6" stroke-linejoin="round"/><ellipse cx="326" cy="468" rx="17" ry="10" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 3' +
    '80 A 6 6 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-li' +
    'nejoin="round"/><path d="M 252.421 253.824 A 5.5 5.5 0 0 1 259.579 262.176 L 189.579' +
    ' 322.176 A 5.5 5.5 0 0 1 182.421 313.824 Z" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="6" stroke-linejoin="round"/><path d="M 258.744 262.766 A 5.5 5.5 0 0 1 253.256' +
    ' 253.234 L 319.256 215.234 A 5.5 5.5 0 0 1 324.744 224.766 Z" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fi' +
    'll="#303030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" strok' +
    'e="none"/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="5"/><circle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="2' +
    '80.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 27' +
    '0 174" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-l' +
    'inejoin="round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="4"/><rect x="228" y="62" width="56" height="46" rx="4" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="6"/><rect x="214" y="104" width="84" height="12" rx="6" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6"/><path d="M 228 92 L 284 92" fill="no' +
    'ne" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"' +
    '/><path d="M 188.935 319.907 A 3.5 3.5 0 0 1 183.065 316.093 L 209.065 276.093 A 3.5' +
    ' 3.5 0 0 1 214.935 279.907 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" strok' +
    'e-linejoin="round"/><polygon points="220,262 226,274 214,274" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="4" stroke-linejoin="round"/><circle cx="230" cy="284" r="5" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="3"/><circle cx="216" cy="288" r="4" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="3"/><ellipse cx="322" cy="202" rx="26" r' +
    'y="14" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><rect x="296" y="202" width' +
    '="52" height="24" rx="4" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle c' +
    'x="314" cy="176" r="7" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx=' +
    '"328" cy="174" r="7" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><path d="M 31' +
    '4 182 C 312 190 316 194 320 198 M 328 180 C 330 188 326 192 322 198" fill="none" str' +
    'oke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('stick-referee', 'داور', 'Referee', 2,
    '<path d="M 251.546 375.98 A 6 6 0 0 1 260.454 384.02 L 186.454 466.02 A 6 6 0 0 1 17' +
    '7.546 457.98 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><ellipse cx="186" cy="468" rx="17" ry="10" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 251.546 384.02 A 6 6 0 0 1 260.454 375.98 L 334.454 457.98' +
    ' A 6 6 0 0 1 325.546 466.02 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stro' +
    'ke-linejoin="round"/><ellipse cx="334" cy="468" rx="17" ry="10" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 250 202 A 6 6 0 0 1 262 202 L 262 380 A 6 6' +
    ' 0 0 1 250 380 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="' +
    'round"/><path d="M 252.361 253.876 A 5.5 5.5 0 0 1 259.639 262.124 L 191.639 322.124' +
    ' A 5.5 5.5 0 0 1 184.361 313.876 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    ' stroke-linejoin="round"/><path d="M 255.866 263.498 A 5.5 5.5 0 0 1 256.134 252.502' +
    ' L 338.134 254.502 A 5.5 5.5 0 0 1 337.866 265.498 Z" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="150" r="54" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="236" cy="142" r="12" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="5"/><circle cx="237" cy="144" r="6" fill="#303' +
    '030" stroke="none"/><circle cx="240.8" cy="137.8" r="3" fill="#FFFFFF" stroke="none"' +
    '/><circle cx="276" cy="142" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/' +
    '><circle cx="277" cy="144" r="6" fill="#303030" stroke="none"/><circle cx="280.8" cy' +
    '="137.8" r="3" fill="#FFFFFF" stroke="none"/><path d="M 242 174 Q 256 185 270 174" f' +
    'ill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin=' +
    '"round"/><circle cx="218" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="4"/><circle cx="294" cy="160" r="9" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"4"/><path d="M 206 116 C 208 90 304 90 306 116 Z" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="6" stroke-linejoin="round"/><path d="M 302 112 C 328 114 334 120 330 12' +
    '4 C 316 122 306 120 302 118 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stro' +
    'ke-linejoin="round"/><circle cx="256" cy="102" r="9" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="4"/><circle cx="256" cy="102" r="4" fill="#303030" stroke="none"/><ci' +
    'rcle cx="188" cy="318" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><poly' +
    'gon points="332,242 346,242 346,264 332,264" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="5" stroke-linejoin="round"/><circle cx="360" cy="274" r="9" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="4"/><path d="M 369 274 L 382 270" fill="none" stroke="#' +
    '303030" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
]

export const STICKMAN_TEMPLATES: ColoringTemplate[] = [
  ...STICKMAN_FUN,
]
