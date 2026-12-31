// ============================================================ HAPPY BIRDS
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

const HAPPY_BIRDS: ColoringTemplate[] = [
  mk('birds-sparrow', 'گنجشک', 'Sparrow', 1,
    '<path d="M 291.323 365.987 C 316.779 335.918 322.607 339.017 331.24 319.031 C 330.01' +
    '4 307.279 321.855 302.941 317.97 300.876 C 314.085 298.81 305.927 294.472 295.499 30' +
    '0.027 C 283.757 318.36 289.584 321.459 278.891 359.377 Z" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="6" stroke-linejoin="round"/><path d="M 263.04 358 C 271.4 319.5 ' +
    '278 319.5 276.24 297.8 C 269.64 288 260.4 288 256 288 C 251.6 288 242.36 288 235.76 ' +
    '297.8 C 234 319.5 240.6 319.5 248.96 358 Z" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="6" stroke-linejoin="round"/><path d="M 233.109 359.377 C 222.416 321.459 228.2' +
    '43 318.36 216.501 300.027 C 206.073 294.472 197.915 298.81 194.03 300.876 C 190.145 ' +
    '302.941 181.986 307.279 180.76 319.031 C 189.393 339.017 195.221 335.918 220.677 365' +
    '.987 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><p' +
    'ath d="M 217.5 414 A 4.5 4.5 0 0 1 226.5 414 L 226.5 462 A 4.5 4.5 0 0 1 217.5 462 Z' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d=' +
    '"M 226 462 L 210 472 M 226 462 L 226 474 M 226 462 L 242 472" fill="none" stroke="#3' +
    '03030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 2' +
    '85.5 414 A 4.5 4.5 0 0 1 294.5 414 L 294.5 462 A 4.5 4.5 0 0 1 285.5 462 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 286 462' +
    ' L 270 472 M 286 462 L 286 474 M 286 462 L 302 472" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="' +
    '330" rx="98" ry="90" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="' +
    '195.24" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><' +
    'ellipse cx="190.24" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="5"/><path d="M 183.24 340 Q 195.24 352 207.24 338" fill="none" stroke="#30303' +
    '0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="316' +
    '.76" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ell' +
    'ipse cx="321.76" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" stroke-wid' +
    'th="5"/><path d="M 304.76 340 Q 316.76 352 328.76 338" fill="none" stroke="#303030" ' +
    'stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><polygon points="23' +
    '0,320 282,320 274,364 238,364" fill="#FFFFFF" stroke="#303030" stroke-width="5" stro' +
    'ke-linejoin="round"/><circle cx="256" cy="176" r="82" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="7"/><circle cx="222" cy="164" r="16" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="6"/><circle cx="224" cy="167" r="9.92" fill="#303030" stroke="none"/>' +
    '<circle cx="228.72" cy="158.56" r="4.16" fill="#FFFFFF" stroke="none"/><circle cx="2' +
    '90" cy="164" r="16" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="29' +
    '2" cy="167" r="9.92" fill="#303030" stroke="none"/><circle cx="296.72" cy="158.56" r' +
    '="4.16" fill="#FFFFFF" stroke="none"/><polygon points="237,186 275,186 256,212" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 247' +
    ' 196 Q 256 205 265 196" fill="none" stroke="#303030" stroke-width="4" stroke-linecap' +
    '="round" stroke-linejoin="round"/><circle cx="198" cy="194" r="11" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="5"/><circle cx="314" cy="194" r="11" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="5"/><circle cx="236" cy="380" r="5" fill="#303030" strok' +
    'e="none"/><circle cx="276" cy="380" r="5" fill="#303030" stroke="none"/>',
  ),
  mk('birds-robin', 'سینه‌سرخ', 'Robin', 1,
    '<path d="M 291.323 365.987 C 316.779 335.918 322.607 339.017 331.24 319.031 C 330.01' +
    '4 307.279 321.855 302.941 317.97 300.876 C 314.085 298.81 305.927 294.472 295.499 30' +
    '0.027 C 283.757 318.36 289.584 321.459 278.891 359.377 Z" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="6" stroke-linejoin="round"/><path d="M 263.04 358 C 271.4 319.5 ' +
    '278 319.5 276.24 297.8 C 269.64 288 260.4 288 256 288 C 251.6 288 242.36 288 235.76 ' +
    '297.8 C 234 319.5 240.6 319.5 248.96 358 Z" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="6" stroke-linejoin="round"/><path d="M 233.109 359.377 C 222.416 321.459 228.2' +
    '43 318.36 216.501 300.027 C 206.073 294.472 197.915 298.81 194.03 300.876 C 190.145 ' +
    '302.941 181.986 307.279 180.76 319.031 C 189.393 339.017 195.221 335.918 220.677 365' +
    '.987 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><p' +
    'ath d="M 217.5 414 A 4.5 4.5 0 0 1 226.5 414 L 226.5 462 A 4.5 4.5 0 0 1 217.5 462 Z' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d=' +
    '"M 226 462 L 210 472 M 226 462 L 226 474 M 226 462 L 242 472" fill="none" stroke="#3' +
    '03030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 2' +
    '85.5 414 A 4.5 4.5 0 0 1 294.5 414 L 294.5 462 A 4.5 4.5 0 0 1 285.5 462 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 286 462' +
    ' L 270 472 M 286 462 L 286 474 M 286 462 L 302 472" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="' +
    '330" rx="98" ry="90" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="' +
    '195.24" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><' +
    'ellipse cx="190.24" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="5"/><path d="M 183.24 340 Q 195.24 352 207.24 338" fill="none" stroke="#30303' +
    '0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="316' +
    '.76" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ell' +
    'ipse cx="321.76" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" stroke-wid' +
    'th="5"/><path d="M 304.76 340 Q 316.76 352 328.76 338" fill="none" stroke="#303030" ' +
    'stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 202.1 30' +
    '0 C 177.6 340 207 388 256 392 C 305 388 334.4 340 309.9 300 Z" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="5" stroke-linejoin="round"/><circle cx="256" cy="176" r="82' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><path d="M 211 164 Q 222 154 233' +
    ' 164" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-li' +
    'nejoin="round"/><path d="M 279 164 Q 290 154 301 164" fill="none" stroke="#303030" s' +
    'troke-width="5" stroke-linecap="round" stroke-linejoin="round"/><polygon points="237' +
    ',186 275,186 256,212" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejo' +
    'in="round"/><path d="M 247 196 Q 256 205 265 196" fill="none" stroke="#303030" strok' +
    'e-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="198" cy="194' +
    '" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="314" cy="194"' +
    ' r="11" fill="#FFFFFF" stroke="#303030" stroke-width="5"/>',
  ),
  mk('birds-bluejay', 'جی آبی', 'Blue Jay', 2,
    '<path d="M 309.585 379.425 C 380.211 335.82 384.643 341.494 420.104 311.352 C 432.21' +
    '9 292.75 426.013 284.807 423.058 281.024 C 420.103 277.242 413.897 269.299 392.916 2' +
    '76.554 C 355.092 303.669 359.524 309.343 300.128 367.322 Z" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="6" stroke-linejoin="round"/><path d="M 293.651 367.199 C 342.7' +
    '99 300.312 349.035 303.912 370.622 262.682 C 374.886 240.895 366.157 235.855 362 233' +
    '.455 C 357.843 231.055 349.114 226.015 332.378 240.602 C 307.465 279.912 313.701 283' +
    '.512 280.349 359.519 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-line' +
    'join="round"/><path d="M 231.651 359.519 C 198.299 283.512 204.535 279.912 179.622 2' +
    '40.602 C 162.886 226.015 154.157 231.055 150 233.455 C 145.843 235.855 137.114 240.8' +
    '95 141.378 262.682 C 162.965 303.912 169.201 300.312 218.349 367.199 Z" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 211.872 367' +
    '.322 C 152.476 309.343 156.908 303.669 119.084 276.554 C 98.1028 269.299 91.8969 277' +
    '.242 88.9417 281.024 C 85.9865 284.807 79.7807 292.75 91.8961 311.352 C 127.357 341.' +
    '494 131.789 335.82 202.415 379.425 Z" fill="#FFFFFF" stroke="#303030" stroke-width="' +
    '6" stroke-linejoin="round"/><path d="M 217.5 414 A 4.5 4.5 0 0 1 226.5 414 L 226.5 4' +
    '62 A 4.5 4.5 0 0 1 217.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 226 462 L 210 472 M 226 462 L 226 474 M 226 462 L 2' +
    '42 472" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-' +
    'linejoin="round"/><path d="M 285.5 414 A 4.5 4.5 0 0 1 294.5 414 L 294.5 462 A 4.5 4' +
    '.5 0 0 1 285.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejo' +
    'in="round"/><path d="M 286 462 L 270 472 M 286 462 L 286 474 M 286 462 L 302 472" fi' +
    'll="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="' +
    'round"/><ellipse cx="256" cy="330" rx="98" ry="90" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="7"/><ellipse cx="195.24" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="6"/><ellipse cx="190.24" cy="334" rx="19" ry="32" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="5"/><path d="M 183.24 340 Q 195.24 352 207.24 3' +
    '38" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-line' +
    'join="round"/><ellipse cx="316.76" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="6"/><ellipse cx="321.76" cy="334" rx="19" ry="32" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><path d="M 304.76 340 Q 316.76 352 328.76 338"' +
    ' fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoi' +
    'n="round"/><path d="M 226 286 C 232 316 230 346 236 374" fill="none" stroke="#303030' +
    '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 286 28' +
    '6 C 280 316 282 346 276 374" fill="none" stroke="#303030" stroke-width="4" stroke-li' +
    'necap="round" stroke-linejoin="round"/><circle cx="256" cy="176" r="82" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="7"/><circle cx="222" cy="164" r="16" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="6"/><circle cx="224" cy="167" r="9.92" fill="#30303' +
    '0" stroke="none"/><circle cx="228.72" cy="158.56" r="4.16" fill="#FFFFFF" stroke="no' +
    'ne"/><circle cx="290" cy="164" r="16" fill="#FFFFFF" stroke="#303030" stroke-width="' +
    '6"/><circle cx="292" cy="167" r="9.92" fill="#303030" stroke="none"/><circle cx="296' +
    '.72" cy="158.56" r="4.16" fill="#FFFFFF" stroke="none"/><polygon points="237,186 275' +
    ',186 256,212" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="roun' +
    'd"/><path d="M 247 196 Q 256 205 265 196" fill="none" stroke="#303030" stroke-width=' +
    '"4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="198" cy="194" r="11"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="314" cy="194" r="11" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="5"/><polygon points="220,108 232,78 24' +
    '4,108 256,78 268,108 280,78 292,108 304,78 316,108" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="5" stroke-linejoin="round"/>',
  ),
  mk('birds-cardinal', 'کاردینال', 'Red Cardinal', 1,
    '<path d="M 309.585 379.425 C 380.211 335.82 384.643 341.494 420.104 311.352 C 432.21' +
    '9 292.75 426.013 284.807 423.058 281.024 C 420.103 277.242 413.897 269.299 392.916 2' +
    '76.554 C 355.092 303.669 359.524 309.343 300.128 367.322 Z" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="6" stroke-linejoin="round"/><path d="M 293.651 367.199 C 342.7' +
    '99 300.312 349.035 303.912 370.622 262.682 C 374.886 240.895 366.157 235.855 362 233' +
    '.455 C 357.843 231.055 349.114 226.015 332.378 240.602 C 307.465 279.912 313.701 283' +
    '.512 280.349 359.519 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-line' +
    'join="round"/><path d="M 231.651 359.519 C 198.299 283.512 204.535 279.912 179.622 2' +
    '40.602 C 162.886 226.015 154.157 231.055 150 233.455 C 145.843 235.855 137.114 240.8' +
    '95 141.378 262.682 C 162.965 303.912 169.201 300.312 218.349 367.199 Z" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 211.872 367' +
    '.322 C 152.476 309.343 156.908 303.669 119.084 276.554 C 98.1028 269.299 91.8969 277' +
    '.242 88.9417 281.024 C 85.9865 284.807 79.7807 292.75 91.8961 311.352 C 127.357 341.' +
    '494 131.789 335.82 202.415 379.425 Z" fill="#FFFFFF" stroke="#303030" stroke-width="' +
    '6" stroke-linejoin="round"/><path d="M 217.5 414 A 4.5 4.5 0 0 1 226.5 414 L 226.5 4' +
    '62 A 4.5 4.5 0 0 1 217.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 226 462 L 210 472 M 226 462 L 226 474 M 226 462 L 2' +
    '42 472" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-' +
    'linejoin="round"/><path d="M 285.5 414 A 4.5 4.5 0 0 1 294.5 414 L 294.5 462 A 4.5 4' +
    '.5 0 0 1 285.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejo' +
    'in="round"/><path d="M 286 462 L 270 472 M 286 462 L 286 474 M 286 462 L 302 472" fi' +
    'll="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="' +
    'round"/><ellipse cx="256" cy="330" rx="98" ry="90" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="7"/><ellipse cx="195.24" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="6"/><ellipse cx="190.24" cy="334" rx="19" ry="32" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="5"/><path d="M 183.24 340 Q 195.24 352 207.24 3' +
    '38" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-line' +
    'join="round"/><ellipse cx="316.76" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="6"/><ellipse cx="321.76" cy="334" rx="19" ry="32" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><path d="M 304.76 340 Q 316.76 352 328.76 338"' +
    ' fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoi' +
    'n="round"/><circle cx="256" cy="176" r="82" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="7"/><circle cx="222" cy="164" r="16" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="6"/><circle cx="224" cy="167" r="9.92" fill="#303030" stroke="none"/><circle cx' +
    '="228.72" cy="158.56" r="4.16" fill="#FFFFFF" stroke="none"/><circle cx="290" cy="16' +
    '4" r="16" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="292" cy="167' +
    '" r="9.92" fill="#303030" stroke="none"/><circle cx="296.72" cy="158.56" r="4.16" fi' +
    'll="#FFFFFF" stroke="none"/><polygon points="240,184 272,184 270,220 242,220" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 242 2' +
    '00 L 270 200" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" s' +
    'troke-linejoin="round"/><circle cx="198" cy="194" r="11" fill="#FFFFFF" stroke="#303' +
    '030" stroke-width="5"/><circle cx="314" cy="194" r="11" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="5"/><polygon points="220,108 238,70 256,108 274,70 292,108 310,70 ' +
    '328,108" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/>',
  ),
  mk('birds-goldfinch', 'باقرقی', 'Goldfinch', 2,
    '<path d="M 248 400 C 222 440 212 464 210 488" fill="none" stroke="#303030" stroke-wi' +
    'dth="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M 264 400 C 290 440' +
    ' 300 464 302 488" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="roun' +
    'd" stroke-linejoin="round"/><path d="M 256 400 C 256 430 256 450 256 470" fill="none' +
    '" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M 217.5 414 A 4.5 4.5 0 0 1 226.5 414 L 226.5 462 A 4.5 4.5 0 0 1 217.5 462' +
    ' Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path ' +
    'd="M 226 462 L 210 472 M 226 462 L 226 474 M 226 462 L 242 472" fill="none" stroke="' +
    '#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M' +
    ' 285.5 414 A 4.5 4.5 0 0 1 294.5 414 L 294.5 462 A 4.5 4.5 0 0 1 285.5 462 Z" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 286 4' +
    '62 L 270 472 M 286 462 L 286 474 M 286 462 L 302 472" fill="none" stroke="#303030" s' +
    'troke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy' +
    '="330" rx="98" ry="90" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx' +
    '="195.24" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/' +
    '><ellipse cx="190.24" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="5"/><path d="M 183.24 340 Q 195.24 352 207.24 338" fill="none" stroke="#303' +
    '030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="3' +
    '16.76" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><e' +
    'llipse cx="321.76" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="5"/><path d="M 304.76 340 Q 316.76 352 328.76 338" fill="none" stroke="#303030' +
    '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 256 28' +
    '4 C 262 320 260 350 266 378" fill="none" stroke="#303030" stroke-width="4" stroke-li' +
    'necap="round" stroke-linejoin="round"/><circle cx="256" cy="176" r="82" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="7"/><circle cx="222" cy="164" r="16" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="6"/><circle cx="224" cy="167" r="9.92" fill="#30303' +
    '0" stroke="none"/><circle cx="228.72" cy="158.56" r="4.16" fill="#FFFFFF" stroke="no' +
    'ne"/><circle cx="290" cy="164" r="16" fill="#FFFFFF" stroke="#303030" stroke-width="' +
    '6"/><circle cx="292" cy="167" r="9.92" fill="#303030" stroke="none"/><circle cx="296' +
    '.72" cy="158.56" r="4.16" fill="#FFFFFF" stroke="none"/><polygon points="246,186 266' +
    ',186 256,206" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="roun' +
    'd"/><circle cx="198" cy="194" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="5' +
    '"/><circle cx="314" cy="194" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="5"' +
    '/><ellipse cx="256" cy="214" rx="26" ry="14" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="4"/>',
  ),
  mk('birds-canary', 'قناری', 'Canary', 1,
    '<path d="M 291.323 365.987 C 316.779 335.918 322.607 339.017 331.24 319.031 C 330.01' +
    '4 307.279 321.855 302.941 317.97 300.876 C 314.085 298.81 305.927 294.472 295.499 30' +
    '0.027 C 283.757 318.36 289.584 321.459 278.891 359.377 Z" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="6" stroke-linejoin="round"/><path d="M 263.04 358 C 271.4 319.5 ' +
    '278 319.5 276.24 297.8 C 269.64 288 260.4 288 256 288 C 251.6 288 242.36 288 235.76 ' +
    '297.8 C 234 319.5 240.6 319.5 248.96 358 Z" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="6" stroke-linejoin="round"/><path d="M 233.109 359.377 C 222.416 321.459 228.2' +
    '43 318.36 216.501 300.027 C 206.073 294.472 197.915 298.81 194.03 300.876 C 190.145 ' +
    '302.941 181.986 307.279 180.76 319.031 C 189.393 339.017 195.221 335.918 220.677 365' +
    '.987 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><p' +
    'ath d="M 217.5 414 A 4.5 4.5 0 0 1 226.5 414 L 226.5 462 A 4.5 4.5 0 0 1 217.5 462 Z' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d=' +
    '"M 226 462 L 210 472 M 226 462 L 226 474 M 226 462 L 242 472" fill="none" stroke="#3' +
    '03030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 2' +
    '85.5 414 A 4.5 4.5 0 0 1 294.5 414 L 294.5 462 A 4.5 4.5 0 0 1 285.5 462 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 286 462' +
    ' L 270 472 M 286 462 L 286 474 M 286 462 L 302 472" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="' +
    '330" rx="98" ry="90" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="' +
    '195.24" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><' +
    'ellipse cx="190.24" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="5"/><path d="M 183.24 340 Q 195.24 352 207.24 338" fill="none" stroke="#30303' +
    '0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="316' +
    '.76" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ell' +
    'ipse cx="321.76" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" stroke-wid' +
    'th="5"/><path d="M 304.76 340 Q 316.76 352 328.76 338" fill="none" stroke="#303030" ' +
    'stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="256" cy' +
    '="176" r="82" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><path d="M 211 164 Q' +
    ' 222 154 233 164" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="roun' +
    'd" stroke-linejoin="round"/><path d="M 279 164 Q 290 154 301 164" fill="none" stroke' +
    '="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><polygon' +
    ' points="237,186 275,186 256,212" fill="#FFFFFF" stroke="#303030" stroke-width="6" s' +
    'troke-linejoin="round"/><path d="M 247 196 Q 256 205 265 196" fill="none" stroke="#3' +
    '03030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="' +
    '198" cy="194" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="3' +
    '14" cy="194" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="23' +
    '8" cy="102" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="256' +
    '" cy="102" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="274"' +
    ' cy="102" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/>',
  ),
  mk('birds-swallow', 'پرستو', 'Swallow', 2,
    '<path d="M 248 400 C 222 440 212 464 210 488" fill="none" stroke="#303030" stroke-wi' +
    'dth="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M 264 400 C 290 440' +
    ' 300 464 302 488" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="roun' +
    'd" stroke-linejoin="round"/><path d="M 256 400 C 256 430 256 450 256 470" fill="none' +
    '" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M 217.5 414 A 4.5 4.5 0 0 1 226.5 414 L 226.5 462 A 4.5 4.5 0 0 1 217.5 462' +
    ' Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path ' +
    'd="M 226 462 L 210 472 M 226 462 L 226 474 M 226 462 L 242 472" fill="none" stroke="' +
    '#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M' +
    ' 285.5 414 A 4.5 4.5 0 0 1 294.5 414 L 294.5 462 A 4.5 4.5 0 0 1 285.5 462 Z" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 286 4' +
    '62 L 270 472 M 286 462 L 286 474 M 286 462 L 302 472" fill="none" stroke="#303030" s' +
    'troke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy' +
    '="330" rx="98" ry="90" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx' +
    '="191.32" cy="322" rx="23.4" ry="37.44" fill="#FFFFFF" stroke="#303030" stroke-width' +
    '="6"/><ellipse cx="187.42" cy="328.24" rx="14.82" ry="24.96" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="5"/><path d="M 181.96 332.92 Q 191.32 342.28 200.68 331.36" f' +
    'ill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin=' +
    '"round"/><ellipse cx="320.68" cy="322" rx="23.4" ry="37.44" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="6"/><ellipse cx="324.58" cy="328.24" rx="14.82" ry="24.96" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 311.32 332.92 Q 320.68 342' +
    '.28 330.04 331.36" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="rou' +
    'nd" stroke-linejoin="round"/><circle cx="256" cy="176" r="82" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="7"/><path d="M 211 164 Q 222 154 233 164" fill="none" stroke' +
    '="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d=' +
    '"M 279 164 Q 290 154 301 164" fill="none" stroke="#303030" stroke-width="5" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><polygon points="237,186 275,186 256,212" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 2' +
    '47 196 Q 256 205 265 196" fill="none" stroke="#303030" stroke-width="4" stroke-linec' +
    'ap="round" stroke-linejoin="round"/><circle cx="198" cy="194" r="11" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="5"/><circle cx="314" cy="194" r="11" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="5"/><path d="M 170 376 C 190 396 210 396 226 380" fill' +
    '="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="ro' +
    'und"/><path d="M 342 376 C 322 396 302 396 286 380" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('birds-swift', 'چلچله', 'Swift', 2,
    '<path d="M 248 400 C 222 440 212 464 210 488" fill="none" stroke="#303030" stroke-wi' +
    'dth="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M 264 400 C 290 440' +
    ' 300 464 302 488" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="roun' +
    'd" stroke-linejoin="round"/><path d="M 256 400 C 256 430 256 450 256 470" fill="none' +
    '" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M 217.5 414 A 4.5 4.5 0 0 1 226.5 414 L 226.5 462 A 4.5 4.5 0 0 1 217.5 462' +
    ' Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path ' +
    'd="M 226 462 L 210 472 M 226 462 L 226 474 M 226 462 L 242 472" fill="none" stroke="' +
    '#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M' +
    ' 285.5 414 A 4.5 4.5 0 0 1 294.5 414 L 294.5 462 A 4.5 4.5 0 0 1 285.5 462 Z" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 286 4' +
    '62 L 270 472 M 286 462 L 286 474 M 286 462 L 302 472" fill="none" stroke="#303030" s' +
    'troke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy' +
    '="330" rx="98" ry="90" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx=' +
    '"256" cy="176" r="82" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><path d="M 2' +
    '11 160 Q 222 170 233 160" fill="none" stroke="#303030" stroke-width="5" stroke-linec' +
    'ap="round" stroke-linejoin="round"/><path d="M 279 160 Q 290 170 301 160" fill="none' +
    '" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<polygon points="237,186 275,186 256,212" fill="#FFFFFF" stroke="#303030" stroke-wid' +
    'th="6" stroke-linejoin="round"/><path d="M 247 196 Q 256 205 265 196" fill="none" st' +
    'roke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><cir' +
    'cle cx="198" cy="194" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circ' +
    'le cx="314" cy="194" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path ' +
    'd="M 191.419 295.506 C 160.454 245.07 165.535 240.857 143.1 216.56 C 128.499 209.293' +
    ' 121.387 215.191 118 218 C 114.613 220.809 107.501 226.707 111.94 242.4 C 131.665 26' +
    '8.943 136.746 264.73 180.581 304.494 Z" fill="#FFFFFF" stroke="#303030" stroke-width' +
    '="6" stroke-linejoin="round"/><path d="M 331.419 304.494 C 375.254 264.73 380.335 26' +
    '8.943 400.06 242.4 C 404.499 226.707 397.387 220.809 394 218 C 390.613 215.191 383.5' +
    '01 209.293 368.9 216.56 C 346.465 240.857 351.546 245.07 320.581 295.506 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/>',
  ),
  mk('birds-bulbul', 'بلبل', 'Bulbul', 1,
    '<path d="M 291.323 365.987 C 316.779 335.918 322.607 339.017 331.24 319.031 C 330.01' +
    '4 307.279 321.855 302.941 317.97 300.876 C 314.085 298.81 305.927 294.472 295.499 30' +
    '0.027 C 283.757 318.36 289.584 321.459 278.891 359.377 Z" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="6" stroke-linejoin="round"/><path d="M 263.04 358 C 271.4 319.5 ' +
    '278 319.5 276.24 297.8 C 269.64 288 260.4 288 256 288 C 251.6 288 242.36 288 235.76 ' +
    '297.8 C 234 319.5 240.6 319.5 248.96 358 Z" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="6" stroke-linejoin="round"/><path d="M 233.109 359.377 C 222.416 321.459 228.2' +
    '43 318.36 216.501 300.027 C 206.073 294.472 197.915 298.81 194.03 300.876 C 190.145 ' +
    '302.941 181.986 307.279 180.76 319.031 C 189.393 339.017 195.221 335.918 220.677 365' +
    '.987 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><p' +
    'ath d="M 217.5 414 A 4.5 4.5 0 0 1 226.5 414 L 226.5 462 A 4.5 4.5 0 0 1 217.5 462 Z' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d=' +
    '"M 226 462 L 210 472 M 226 462 L 226 474 M 226 462 L 242 472" fill="none" stroke="#3' +
    '03030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 2' +
    '85.5 414 A 4.5 4.5 0 0 1 294.5 414 L 294.5 462 A 4.5 4.5 0 0 1 285.5 462 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 286 462' +
    ' L 270 472 M 286 462 L 286 474 M 286 462 L 302 472" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="' +
    '330" rx="98" ry="90" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="' +
    '195.24" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><' +
    'ellipse cx="190.24" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="5"/><path d="M 183.24 340 Q 195.24 352 207.24 338" fill="none" stroke="#30303' +
    '0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="316' +
    '.76" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ell' +
    'ipse cx="321.76" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" stroke-wid' +
    'th="5"/><path d="M 304.76 340 Q 316.76 352 328.76 338" fill="none" stroke="#303030" ' +
    'stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="256" cy' +
    '="176" r="82" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="222" cy=' +
    '"164" r="16" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="224" cy="' +
    '167" r="9.92" fill="#303030" stroke="none"/><circle cx="228.72" cy="158.56" r="4.16"' +
    ' fill="#FFFFFF" stroke="none"/><circle cx="290" cy="164" r="16" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="6"/><circle cx="292" cy="167" r="9.92" fill="#303030" stro' +
    'ke="none"/><circle cx="296.72" cy="158.56" r="4.16" fill="#FFFFFF" stroke="none"/><p' +
    'olygon points="237,186 275,186 256,212" fill="#FFFFFF" stroke="#303030" stroke-width' +
    '="6" stroke-linejoin="round"/><path d="M 247 196 Q 256 205 265 196" fill="none" stro' +
    'ke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circl' +
    'e cx="198" cy="194" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle' +
    ' cx="314" cy="194" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d=' +
    '"M 256 110 C 256 76 264 62 274 52" fill="none" stroke="#303030" stroke-width="5" str' +
    'oke-linecap="round" stroke-linejoin="round"/><path d="M 275.643 69.2143 C 287.669 47' +
    '.5563 291.084 48.6947 294.513 35.3712 C 293.058 28.3527 288.277 26.7589 286 26 C 283' +
    '.723 25.2411 278.942 23.6473 273.567 28.3888 C 268.316 41.1053 271.731 42.2437 268.3' +
    '57 66.7857 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="roun' +
    'd"/>',
  ),
  mk('birds-starling', 'ساره', 'Starling', 1,
    '<path d="M 291.323 365.987 C 316.779 335.918 322.607 339.017 331.24 319.031 C 330.01' +
    '4 307.279 321.855 302.941 317.97 300.876 C 314.085 298.81 305.927 294.472 295.499 30' +
    '0.027 C 283.757 318.36 289.584 321.459 278.891 359.377 Z" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="6" stroke-linejoin="round"/><path d="M 263.04 358 C 271.4 319.5 ' +
    '278 319.5 276.24 297.8 C 269.64 288 260.4 288 256 288 C 251.6 288 242.36 288 235.76 ' +
    '297.8 C 234 319.5 240.6 319.5 248.96 358 Z" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="6" stroke-linejoin="round"/><path d="M 233.109 359.377 C 222.416 321.459 228.2' +
    '43 318.36 216.501 300.027 C 206.073 294.472 197.915 298.81 194.03 300.876 C 190.145 ' +
    '302.941 181.986 307.279 180.76 319.031 C 189.393 339.017 195.221 335.918 220.677 365' +
    '.987 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><p' +
    'ath d="M 217.5 414 A 4.5 4.5 0 0 1 226.5 414 L 226.5 462 A 4.5 4.5 0 0 1 217.5 462 Z' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d=' +
    '"M 226 462 L 210 472 M 226 462 L 226 474 M 226 462 L 242 472" fill="none" stroke="#3' +
    '03030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 2' +
    '85.5 414 A 4.5 4.5 0 0 1 294.5 414 L 294.5 462 A 4.5 4.5 0 0 1 285.5 462 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 286 462' +
    ' L 270 472 M 286 462 L 286 474 M 286 462 L 302 472" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="' +
    '330" rx="98" ry="90" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="' +
    '195.24" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><' +
    'ellipse cx="190.24" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="5"/><path d="M 183.24 340 Q 195.24 352 207.24 338" fill="none" stroke="#30303' +
    '0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="316' +
    '.76" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ell' +
    'ipse cx="321.76" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" stroke-wid' +
    'th="5"/><path d="M 304.76 340 Q 316.76 352 328.76 338" fill="none" stroke="#303030" ' +
    'stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="216" cy' +
    '="300" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="296" cy=' +
    '"304" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="234" cy="' +
    '360" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="278" cy="3' +
    '64" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="256" cy="17' +
    '6" r="82" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="222" cy="164' +
    '" r="16" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="224" cy="167"' +
    ' r="9.92" fill="#303030" stroke="none"/><circle cx="228.72" cy="158.56" r="4.16" fil' +
    'l="#FFFFFF" stroke="none"/><circle cx="290" cy="164" r="16" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="6"/><circle cx="292" cy="167" r="9.92" fill="#303030" stroke="' +
    'none"/><circle cx="296.72" cy="158.56" r="4.16" fill="#FFFFFF" stroke="none"/><polyg' +
    'on points="247,184 265,184 259,254 253,254" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="5" stroke-linejoin="round"/><circle cx="198" cy="194" r="11" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="5"/><circle cx="314" cy="194" r="11" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="5"/>',
  ),
  mk('birds-myna', 'مینا', 'Myna', 2,
    '<path d="M 291.323 365.987 C 316.779 335.918 322.607 339.017 331.24 319.031 C 330.01' +
    '4 307.279 321.855 302.941 317.97 300.876 C 314.085 298.81 305.927 294.472 295.499 30' +
    '0.027 C 283.757 318.36 289.584 321.459 278.891 359.377 Z" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="6" stroke-linejoin="round"/><path d="M 263.04 358 C 271.4 319.5 ' +
    '278 319.5 276.24 297.8 C 269.64 288 260.4 288 256 288 C 251.6 288 242.36 288 235.76 ' +
    '297.8 C 234 319.5 240.6 319.5 248.96 358 Z" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="6" stroke-linejoin="round"/><path d="M 233.109 359.377 C 222.416 321.459 228.2' +
    '43 318.36 216.501 300.027 C 206.073 294.472 197.915 298.81 194.03 300.876 C 190.145 ' +
    '302.941 181.986 307.279 180.76 319.031 C 189.393 339.017 195.221 335.918 220.677 365' +
    '.987 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><p' +
    'ath d="M 217.5 414 A 4.5 4.5 0 0 1 226.5 414 L 226.5 462 A 4.5 4.5 0 0 1 217.5 462 Z' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d=' +
    '"M 226 462 L 210 472 M 226 462 L 226 474 M 226 462 L 242 472" fill="none" stroke="#3' +
    '03030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 2' +
    '85.5 414 A 4.5 4.5 0 0 1 294.5 414 L 294.5 462 A 4.5 4.5 0 0 1 285.5 462 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 286 462' +
    ' L 270 472 M 286 462 L 286 474 M 286 462 L 302 472" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="' +
    '330" rx="98" ry="90" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="' +
    '195.24" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><' +
    'ellipse cx="190.24" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="5"/><path d="M 183.24 340 Q 195.24 352 207.24 338" fill="none" stroke="#30303' +
    '0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="316' +
    '.76" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ell' +
    'ipse cx="321.76" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" stroke-wid' +
    'th="5"/><path d="M 304.76 340 Q 316.76 352 328.76 338" fill="none" stroke="#303030" ' +
    'stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><polygon points="23' +
    '0,320 282,320 274,364 238,364" fill="#FFFFFF" stroke="#303030" stroke-width="5" stro' +
    'ke-linejoin="round"/><circle cx="256" cy="176" r="82" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="7"/><circle cx="222" cy="164" r="16" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="6"/><circle cx="224" cy="167" r="9.92" fill="#303030" stroke="none"/>' +
    '<circle cx="228.72" cy="158.56" r="4.16" fill="#FFFFFF" stroke="none"/><circle cx="2' +
    '90" cy="164" r="16" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="29' +
    '2" cy="167" r="9.92" fill="#303030" stroke="none"/><circle cx="296.72" cy="158.56" r' +
    '="4.16" fill="#FFFFFF" stroke="none"/><polygon points="247,184 265,184 259,254 253,2' +
    '54" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><circl' +
    'e cx="198" cy="194" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle' +
    ' cx="314" cy="194" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d=' +
    '"M 256 110 C 256 76 264 62 274 52" fill="none" stroke="#303030" stroke-width="5" str' +
    'oke-linecap="round" stroke-linejoin="round"/><path d="M 275.643 69.2143 C 287.669 47' +
    '.5563 291.084 48.6947 294.513 35.3712 C 293.058 28.3527 288.277 26.7589 286 26 C 283' +
    '.723 25.2411 278.942 23.6473 273.567 28.3888 C 268.316 41.1053 271.731 42.2437 268.3' +
    '57 66.7857 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="roun' +
    'd"/>',
  ),
  mk('birds-magpie', 'زاغ', 'Magpie', 2,
    '<path d="M 309.585 379.425 C 380.211 335.82 384.643 341.494 420.104 311.352 C 432.21' +
    '9 292.75 426.013 284.807 423.058 281.024 C 420.103 277.242 413.897 269.299 392.916 2' +
    '76.554 C 355.092 303.669 359.524 309.343 300.128 367.322 Z" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="6" stroke-linejoin="round"/><path d="M 293.651 367.199 C 342.7' +
    '99 300.312 349.035 303.912 370.622 262.682 C 374.886 240.895 366.157 235.855 362 233' +
    '.455 C 357.843 231.055 349.114 226.015 332.378 240.602 C 307.465 279.912 313.701 283' +
    '.512 280.349 359.519 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-line' +
    'join="round"/><path d="M 231.651 359.519 C 198.299 283.512 204.535 279.912 179.622 2' +
    '40.602 C 162.886 226.015 154.157 231.055 150 233.455 C 145.843 235.855 137.114 240.8' +
    '95 141.378 262.682 C 162.965 303.912 169.201 300.312 218.349 367.199 Z" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 211.872 367' +
    '.322 C 152.476 309.343 156.908 303.669 119.084 276.554 C 98.1028 269.299 91.8969 277' +
    '.242 88.9417 281.024 C 85.9865 284.807 79.7807 292.75 91.8961 311.352 C 127.357 341.' +
    '494 131.789 335.82 202.415 379.425 Z" fill="#FFFFFF" stroke="#303030" stroke-width="' +
    '6" stroke-linejoin="round"/><path d="M 217.5 414 A 4.5 4.5 0 0 1 226.5 414 L 226.5 4' +
    '62 A 4.5 4.5 0 0 1 217.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 226 462 L 210 472 M 226 462 L 226 474 M 226 462 L 2' +
    '42 472" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-' +
    'linejoin="round"/><path d="M 285.5 414 A 4.5 4.5 0 0 1 294.5 414 L 294.5 462 A 4.5 4' +
    '.5 0 0 1 285.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejo' +
    'in="round"/><path d="M 286 462 L 270 472 M 286 462 L 286 474 M 286 462 L 302 472" fi' +
    'll="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="' +
    'round"/><ellipse cx="256" cy="330" rx="98" ry="90" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="7"/><ellipse cx="195.24" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="6"/><ellipse cx="190.24" cy="334" rx="19" ry="32" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="5"/><path d="M 183.24 340 Q 195.24 352 207.24 3' +
    '38" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-line' +
    'join="round"/><ellipse cx="316.76" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="6"/><ellipse cx="321.76" cy="334" rx="19" ry="32" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><path d="M 304.76 340 Q 316.76 352 328.76 338"' +
    ' fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoi' +
    'n="round"/><path d="M 202.1 300 C 177.6 340 207 388 256 392 C 305 388 334.4 340 309.' +
    '9 300 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><' +
    'circle cx="256" cy="176" r="82" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><c' +
    'ircle cx="222" cy="164" r="16" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ci' +
    'rcle cx="224" cy="167" r="9.92" fill="#303030" stroke="none"/><circle cx="228.72" cy' +
    '="158.56" r="4.16" fill="#FFFFFF" stroke="none"/><circle cx="290" cy="164" r="16" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="292" cy="167" r="9.92" f' +
    'ill="#303030" stroke="none"/><circle cx="296.72" cy="158.56" r="4.16" fill="#FFFFFF"' +
    ' stroke="none"/><polygon points="247,184 265,184 259,254 253,254" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="5" stroke-linejoin="round"/><circle cx="198" cy="194" r=' +
    '"11" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="314" cy="194" r="' +
    '11" fill="#FFFFFF" stroke="#303030" stroke-width="5"/>',
  ),
  mk('birds-crow', 'کلاغ', 'Crow', 1,
    '<path d="M 306.379 376.199 C 356.762 341.279 362.18 346.89 385.265 321.706 C 390.924' +
    ' 305.397 383.339 297.542 379.726 293.801 C 376.114 290.061 368.529 282.205 352.032 2' +
    '87.292 C 326.058 309.484 331.476 315.095 294.82 364.229 Z" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="6" stroke-linejoin="round"/><path d="M 288.818 364.842 C 322.45' +
    '2 313.591 329.577 316.764 341.547 284.766 C 340.685 267.525 330.709 263.083 325.959 ' +
    '260.968 C 321.208 258.853 311.232 254.412 297.843 265.308 C 282.073 295.614 289.199 ' +
    '298.786 273.617 358.074 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-l' +
    'inejoin="round"/><path d="M 264.32 358 C 274.2 297.5 282 297.5 279.92 263.4 C 272.12' +
    ' 248 261.2 248 256 248 C 250.8 248 239.88 248 232.08 263.4 C 230 297.5 237.8 297.5 2' +
    '47.68 358 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round' +
    '"/><path d="M 238.383 358.074 C 222.801 298.786 229.927 295.614 214.157 265.308 C 20' +
    '0.768 254.412 190.792 258.853 186.041 260.968 C 181.291 263.083 171.315 267.525 170.' +
    '453 284.766 C 182.423 316.764 189.548 313.591 223.182 364.842 Z" fill="#FFFFFF" stro' +
    'ke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 217.18 364.229 C 1' +
    '80.524 315.095 185.942 309.484 159.968 287.292 C 143.471 282.205 135.886 290.061 132' +
    '.274 293.801 C 128.661 297.542 121.076 305.397 126.735 321.706 C 149.82 346.89 155.2' +
    '38 341.279 205.621 376.199 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" strok' +
    'e-linejoin="round"/><path d="M 217.5 414 A 4.5 4.5 0 0 1 226.5 414 L 226.5 462 A 4.5' +
    ' 4.5 0 0 1 217.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-line' +
    'join="round"/><path d="M 226 462 L 210 472 M 226 462 L 226 474 M 226 462 L 242 472" ' +
    'fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin' +
    '="round"/><path d="M 285.5 414 A 4.5 4.5 0 0 1 294.5 414 L 294.5 462 A 4.5 4.5 0 0 1' +
    ' 285.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="roun' +
    'd"/><path d="M 286 462 L 270 472 M 286 462 L 286 474 M 286 462 L 302 472" fill="none' +
    '" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<ellipse cx="256" cy="330" rx="98" ry="90" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="7"/><ellipse cx="195.24" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#30303' +
    '0" stroke-width="6"/><ellipse cx="190.24" cy="334" rx="19" ry="32" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="5"/><path d="M 183.24 340 Q 195.24 352 207.24 338" fill' +
    '="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="ro' +
    'und"/><ellipse cx="316.76" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="6"/><ellipse cx="321.76" cy="334" rx="19" ry="32" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 304.76 340 Q 316.76 352 328.76 338" fill="n' +
    'one" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round' +
    '"/><circle cx="256" cy="176" r="82" fill="#FFFFFF" stroke="#303030" stroke-width="7"' +
    '/><circle cx="222" cy="164" r="16" fill="#FFFFFF" stroke="#303030" stroke-width="6"/' +
    '><circle cx="224" cy="167" r="9.92" fill="#303030" stroke="none"/><circle cx="228.72' +
    '" cy="158.56" r="4.16" fill="#FFFFFF" stroke="none"/><circle cx="290" cy="164" r="16' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="292" cy="167" r="9.9' +
    '2" fill="#303030" stroke="none"/><circle cx="296.72" cy="158.56" r="4.16" fill="#FFF' +
    'FFF" stroke="none"/><polygon points="240,184 272,184 270,220 242,220" fill="#FFFFFF"' +
    ' stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 242 200 L 270' +
    ' 200" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-li' +
    'nejoin="round"/><circle cx="198" cy="194" r="11" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><circle cx="314" cy="194" r="11" fill="#FFFFFF" stroke="#303030" stro' +
    'ke-width="5"/><path d="M 236 236 Q 256 244 276 236" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('birds-dove', 'کبوتر', 'White Dove', 1,
    '<path d="M 291.323 365.987 C 316.779 335.918 322.607 339.017 331.24 319.031 C 330.01' +
    '4 307.279 321.855 302.941 317.97 300.876 C 314.085 298.81 305.927 294.472 295.499 30' +
    '0.027 C 283.757 318.36 289.584 321.459 278.891 359.377 Z" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="6" stroke-linejoin="round"/><path d="M 263.04 358 C 271.4 319.5 ' +
    '278 319.5 276.24 297.8 C 269.64 288 260.4 288 256 288 C 251.6 288 242.36 288 235.76 ' +
    '297.8 C 234 319.5 240.6 319.5 248.96 358 Z" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="6" stroke-linejoin="round"/><path d="M 233.109 359.377 C 222.416 321.459 228.2' +
    '43 318.36 216.501 300.027 C 206.073 294.472 197.915 298.81 194.03 300.876 C 190.145 ' +
    '302.941 181.986 307.279 180.76 319.031 C 189.393 339.017 195.221 335.918 220.677 365' +
    '.987 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><p' +
    'ath d="M 217.5 414 A 4.5 4.5 0 0 1 226.5 414 L 226.5 462 A 4.5 4.5 0 0 1 217.5 462 Z' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d=' +
    '"M 226 462 L 210 472 M 226 462 L 226 474 M 226 462 L 242 472" fill="none" stroke="#3' +
    '03030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 2' +
    '85.5 414 A 4.5 4.5 0 0 1 294.5 414 L 294.5 462 A 4.5 4.5 0 0 1 285.5 462 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 286 462' +
    ' L 270 472 M 286 462 L 286 474 M 286 462 L 302 472" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="' +
    '330" rx="98" ry="90" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="' +
    '191.32" cy="322" rx="23.4" ry="37.44" fill="#FFFFFF" stroke="#303030" stroke-width="' +
    '6"/><ellipse cx="187.42" cy="328.24" rx="14.82" ry="24.96" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="5"/><path d="M 181.96 332.92 Q 191.32 342.28 200.68 331.36" fil' +
    'l="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="r' +
    'ound"/><ellipse cx="320.68" cy="322" rx="23.4" ry="37.44" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="6"/><ellipse cx="324.58" cy="328.24" rx="14.82" ry="24.96" fill=' +
    '"#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 311.32 332.92 Q 320.68 342.2' +
    '8 330.04 331.36" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round' +
    '" stroke-linejoin="round"/><circle cx="256" cy="176" r="82" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="7"/><path d="M 211 164 Q 222 154 233 164" fill="none" stroke="' +
    '#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M' +
    ' 279 164 Q 290 154 301 164" fill="none" stroke="#303030" stroke-width="5" stroke-lin' +
    'ecap="round" stroke-linejoin="round"/><polygon points="237,186 275,186 256,212" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 247' +
    ' 196 Q 256 205 265 196" fill="none" stroke="#303030" stroke-width="4" stroke-linecap' +
    '="round" stroke-linejoin="round"/><circle cx="198" cy="194" r="11" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="5"/><circle cx="314" cy="194" r="11" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="5"/><ellipse cx="256" cy="352" rx="40" ry="46" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="5"/>',
  ),
  mk('birds-turtledove', 'قمری', 'Turtle Dove', 1,
    '<path d="M 291.323 365.987 C 316.779 335.918 322.607 339.017 331.24 319.031 C 330.01' +
    '4 307.279 321.855 302.941 317.97 300.876 C 314.085 298.81 305.927 294.472 295.499 30' +
    '0.027 C 283.757 318.36 289.584 321.459 278.891 359.377 Z" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="6" stroke-linejoin="round"/><path d="M 263.04 358 C 271.4 319.5 ' +
    '278 319.5 276.24 297.8 C 269.64 288 260.4 288 256 288 C 251.6 288 242.36 288 235.76 ' +
    '297.8 C 234 319.5 240.6 319.5 248.96 358 Z" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="6" stroke-linejoin="round"/><path d="M 233.109 359.377 C 222.416 321.459 228.2' +
    '43 318.36 216.501 300.027 C 206.073 294.472 197.915 298.81 194.03 300.876 C 190.145 ' +
    '302.941 181.986 307.279 180.76 319.031 C 189.393 339.017 195.221 335.918 220.677 365' +
    '.987 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><p' +
    'ath d="M 217.5 414 A 4.5 4.5 0 0 1 226.5 414 L 226.5 462 A 4.5 4.5 0 0 1 217.5 462 Z' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d=' +
    '"M 226 462 L 210 472 M 226 462 L 226 474 M 226 462 L 242 472" fill="none" stroke="#3' +
    '03030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 2' +
    '85.5 414 A 4.5 4.5 0 0 1 294.5 414 L 294.5 462 A 4.5 4.5 0 0 1 285.5 462 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 286 462' +
    ' L 270 472 M 286 462 L 286 474 M 286 462 L 302 472" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="' +
    '330" rx="98" ry="90" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="' +
    '195.24" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><' +
    'ellipse cx="190.24" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="5"/><path d="M 183.24 340 Q 195.24 352 207.24 338" fill="none" stroke="#30303' +
    '0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="316' +
    '.76" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ell' +
    'ipse cx="321.76" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" stroke-wid' +
    'th="5"/><path d="M 304.76 340 Q 316.76 352 328.76 338" fill="none" stroke="#303030" ' +
    'stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 210 322 ' +
    'Q 226 336 242 322 M 242 322 Q 256 336 270 322 M 270 322 Q 286 336 302 322" fill="non' +
    'e" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/' +
    '><circle cx="256" cy="176" r="82" fill="#FFFFFF" stroke="#303030" stroke-width="7"/>' +
    '<path d="M 211 160 Q 222 170 233 160" fill="none" stroke="#303030" stroke-width="5" ' +
    'stroke-linecap="round" stroke-linejoin="round"/><path d="M 279 160 Q 290 170 301 160' +
    '" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejo' +
    'in="round"/><polygon points="237,186 275,186 256,212" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="6" stroke-linejoin="round"/><path d="M 247 196 Q 256 205 265 196" fi' +
    'll="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="' +
    'round"/><circle cx="198" cy="194" r="11" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="5"/><circle cx="314" cy="194" r="11" fill="#FFFFFF" stroke="#303030" stroke-width' +
    '="5"/><path d="M 210 250 L 302 250" fill="none" stroke="#303030" stroke-width="4" st' +
    'roke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('birds-woodpecker', 'دارکوب', 'Woodpecker', 2,
    '<path d="M 291.323 365.987 C 316.779 335.918 322.607 339.017 331.24 319.031 C 330.01' +
    '4 307.279 321.855 302.941 317.97 300.876 C 314.085 298.81 305.927 294.472 295.499 30' +
    '0.027 C 283.757 318.36 289.584 321.459 278.891 359.377 Z" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="6" stroke-linejoin="round"/><path d="M 263.04 358 C 271.4 319.5 ' +
    '278 319.5 276.24 297.8 C 269.64 288 260.4 288 256 288 C 251.6 288 242.36 288 235.76 ' +
    '297.8 C 234 319.5 240.6 319.5 248.96 358 Z" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="6" stroke-linejoin="round"/><path d="M 233.109 359.377 C 222.416 321.459 228.2' +
    '43 318.36 216.501 300.027 C 206.073 294.472 197.915 298.81 194.03 300.876 C 190.145 ' +
    '302.941 181.986 307.279 180.76 319.031 C 189.393 339.017 195.221 335.918 220.677 365' +
    '.987 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><p' +
    'ath d="M 217.5 414 A 4.5 4.5 0 0 1 226.5 414 L 226.5 462 A 4.5 4.5 0 0 1 217.5 462 Z' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d=' +
    '"M 226 462 L 210 472 M 226 462 L 226 474 M 226 462 L 242 472" fill="none" stroke="#3' +
    '03030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 2' +
    '85.5 414 A 4.5 4.5 0 0 1 294.5 414 L 294.5 462 A 4.5 4.5 0 0 1 285.5 462 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 286 462' +
    ' L 270 472 M 286 462 L 286 474 M 286 462 L 302 472" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="' +
    '330" rx="98" ry="90" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="' +
    '195.24" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><' +
    'ellipse cx="190.24" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="5"/><path d="M 183.24 340 Q 195.24 352 207.24 338" fill="none" stroke="#30303' +
    '0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="316' +
    '.76" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ell' +
    'ipse cx="321.76" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" stroke-wid' +
    'th="5"/><path d="M 304.76 340 Q 316.76 352 328.76 338" fill="none" stroke="#303030" ' +
    'stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="216" cy' +
    '="300" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="296" cy=' +
    '"304" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="234" cy="' +
    '360" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="278" cy="3' +
    '64" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="256" cy="17' +
    '6" r="82" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="222" cy="164' +
    '" r="16" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="224" cy="167"' +
    ' r="9.92" fill="#303030" stroke="none"/><circle cx="228.72" cy="158.56" r="4.16" fil' +
    'l="#FFFFFF" stroke="none"/><circle cx="290" cy="164" r="16" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="6"/><circle cx="292" cy="167" r="9.92" fill="#303030" stroke="' +
    'none"/><circle cx="296.72" cy="158.56" r="4.16" fill="#FFFFFF" stroke="none"/><polyg' +
    'on points="247,184 265,184 259,254 253,254" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="5" stroke-linejoin="round"/><circle cx="198" cy="194" r="11" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="5"/><circle cx="314" cy="194" r="11" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="5"/><path d="M 242 112 C 240 88 276 80 290 100 C 282 112' +
    ' 258 116 242 112 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin' +
    '="round"/>',
  ),
  mk('birds-hoopoe', 'هدهد', 'Hoopoe', 2,
    '<path d="M 291.323 365.987 C 316.779 335.918 322.607 339.017 331.24 319.031 C 330.01' +
    '4 307.279 321.855 302.941 317.97 300.876 C 314.085 298.81 305.927 294.472 295.499 30' +
    '0.027 C 283.757 318.36 289.584 321.459 278.891 359.377 Z" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="6" stroke-linejoin="round"/><path d="M 263.04 358 C 271.4 319.5 ' +
    '278 319.5 276.24 297.8 C 269.64 288 260.4 288 256 288 C 251.6 288 242.36 288 235.76 ' +
    '297.8 C 234 319.5 240.6 319.5 248.96 358 Z" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="6" stroke-linejoin="round"/><path d="M 233.109 359.377 C 222.416 321.459 228.2' +
    '43 318.36 216.501 300.027 C 206.073 294.472 197.915 298.81 194.03 300.876 C 190.145 ' +
    '302.941 181.986 307.279 180.76 319.031 C 189.393 339.017 195.221 335.918 220.677 365' +
    '.987 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><p' +
    'ath d="M 217.5 414 A 4.5 4.5 0 0 1 226.5 414 L 226.5 462 A 4.5 4.5 0 0 1 217.5 462 Z' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d=' +
    '"M 226 462 L 210 472 M 226 462 L 226 474 M 226 462 L 242 472" fill="none" stroke="#3' +
    '03030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 2' +
    '85.5 414 A 4.5 4.5 0 0 1 294.5 414 L 294.5 462 A 4.5 4.5 0 0 1 285.5 462 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 286 462' +
    ' L 270 472 M 286 462 L 286 474 M 286 462 L 302 472" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="' +
    '330" rx="98" ry="90" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="' +
    '195.24" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><' +
    'ellipse cx="190.24" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="5"/><path d="M 183.24 340 Q 195.24 352 207.24 338" fill="none" stroke="#30303' +
    '0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="316' +
    '.76" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ell' +
    'ipse cx="321.76" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" stroke-wid' +
    'th="5"/><path d="M 304.76 340 Q 316.76 352 328.76 338" fill="none" stroke="#303030" ' +
    'stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 226 286 ' +
    'C 232 316 230 346 236 374" fill="none" stroke="#303030" stroke-width="4" stroke-line' +
    'cap="round" stroke-linejoin="round"/><path d="M 286 286 C 280 316 282 346 276 374" f' +
    'ill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin=' +
    '"round"/><circle cx="256" cy="176" r="82" fill="#FFFFFF" stroke="#303030" stroke-wid' +
    'th="7"/><circle cx="222" cy="164" r="16" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="6"/><circle cx="224" cy="167" r="9.92" fill="#303030" stroke="none"/><circle cx="' +
    '228.72" cy="158.56" r="4.16" fill="#FFFFFF" stroke="none"/><circle cx="290" cy="164"' +
    ' r="16" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="292" cy="167" ' +
    'r="9.92" fill="#303030" stroke="none"/><circle cx="296.72" cy="158.56" r="4.16" fill' +
    '="#FFFFFF" stroke="none"/><polygon points="244,184 268,184 261,250 251,250" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><path d="M 252 192' +
    ' L 252 238" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" str' +
    'oke-linejoin="round"/><circle cx="198" cy="194" r="11" fill="#FFFFFF" stroke="#30303' +
    '0" stroke-width="5"/><circle cx="314" cy="194" r="11" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="5"/><polygon points="220,108 227.2,78 234.4,108 241.6,78 248.8,108 2' +
    '56,78 263.2,108 270.4,78 277.6,108 284.8,78 292,108 299.2,78 306.4,108" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5" stroke-linejoin="round"/>',
  ),
  mk('birds-kingfisher', 'ماهی‌خوار', 'Kingfisher', 2,
    '<path d="M 291.323 365.987 C 316.779 335.918 322.607 339.017 331.24 319.031 C 330.01' +
    '4 307.279 321.855 302.941 317.97 300.876 C 314.085 298.81 305.927 294.472 295.499 30' +
    '0.027 C 283.757 318.36 289.584 321.459 278.891 359.377 Z" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="6" stroke-linejoin="round"/><path d="M 263.04 358 C 271.4 319.5 ' +
    '278 319.5 276.24 297.8 C 269.64 288 260.4 288 256 288 C 251.6 288 242.36 288 235.76 ' +
    '297.8 C 234 319.5 240.6 319.5 248.96 358 Z" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="6" stroke-linejoin="round"/><path d="M 233.109 359.377 C 222.416 321.459 228.2' +
    '43 318.36 216.501 300.027 C 206.073 294.472 197.915 298.81 194.03 300.876 C 190.145 ' +
    '302.941 181.986 307.279 180.76 319.031 C 189.393 339.017 195.221 335.918 220.677 365' +
    '.987 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><p' +
    'ath d="M 217.5 414 A 4.5 4.5 0 0 1 226.5 414 L 226.5 462 A 4.5 4.5 0 0 1 217.5 462 Z' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d=' +
    '"M 226 462 L 210 472 M 226 462 L 226 474 M 226 462 L 242 472" fill="none" stroke="#3' +
    '03030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 2' +
    '85.5 414 A 4.5 4.5 0 0 1 294.5 414 L 294.5 462 A 4.5 4.5 0 0 1 285.5 462 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 286 462' +
    ' L 270 472 M 286 462 L 286 474 M 286 462 L 302 472" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="' +
    '330" rx="98" ry="90" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="' +
    '195.24" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><' +
    'ellipse cx="190.24" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="5"/><path d="M 183.24 340 Q 195.24 352 207.24 338" fill="none" stroke="#30303' +
    '0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="316' +
    '.76" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ell' +
    'ipse cx="321.76" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" stroke-wid' +
    'th="5"/><path d="M 304.76 340 Q 316.76 352 328.76 338" fill="none" stroke="#303030" ' +
    'stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="256" cy' +
    '="176" r="82" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="222" cy=' +
    '"164" r="16" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="224" cy="' +
    '167" r="9.92" fill="#303030" stroke="none"/><circle cx="228.72" cy="158.56" r="4.16"' +
    ' fill="#FFFFFF" stroke="none"/><circle cx="290" cy="164" r="16" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="6"/><circle cx="292" cy="167" r="9.92" fill="#303030" stro' +
    'ke="none"/><circle cx="296.72" cy="158.56" r="4.16" fill="#FFFFFF" stroke="none"/><p' +
    'olygon points="247,184 265,184 259,254 253,254" fill="#FFFFFF" stroke="#303030" stro' +
    'ke-width="5" stroke-linejoin="round"/><circle cx="198" cy="194" r="11" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="5"/><circle cx="314" cy="194" r="11" fill="#FFFFFF"' +
    ' stroke="#303030" stroke-width="5"/><circle cx="238" cy="102" r="12" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="5"/><circle cx="256" cy="102" r="12" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="5"/><circle cx="274" cy="102" r="12" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="5"/><path d="M 208 200 L 304 200" fill="none" stroke="#' +
    '303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('birds-bee-eater', 'زنبورخوار', 'Bee-Eater', 2,
    '<path d="M 248 400 C 222 440 212 464 210 488" fill="none" stroke="#303030" stroke-wi' +
    'dth="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M 264 400 C 290 440' +
    ' 300 464 302 488" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="roun' +
    'd" stroke-linejoin="round"/><path d="M 256 400 C 256 430 256 450 256 470" fill="none' +
    '" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M 217.5 414 A 4.5 4.5 0 0 1 226.5 414 L 226.5 462 A 4.5 4.5 0 0 1 217.5 462' +
    ' Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path ' +
    'd="M 226 462 L 210 472 M 226 462 L 226 474 M 226 462 L 242 472" fill="none" stroke="' +
    '#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M' +
    ' 285.5 414 A 4.5 4.5 0 0 1 294.5 414 L 294.5 462 A 4.5 4.5 0 0 1 285.5 462 Z" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 286 4' +
    '62 L 270 472 M 286 462 L 286 474 M 286 462 L 302 472" fill="none" stroke="#303030" s' +
    'troke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy' +
    '="330" rx="98" ry="90" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx' +
    '="195.24" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/' +
    '><ellipse cx="190.24" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="5"/><path d="M 183.24 340 Q 195.24 352 207.24 338" fill="none" stroke="#303' +
    '030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="3' +
    '16.76" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><e' +
    'llipse cx="321.76" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="5"/><path d="M 304.76 340 Q 316.76 352 328.76 338" fill="none" stroke="#303030' +
    '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 256 28' +
    '4 C 262 320 260 350 266 378" fill="none" stroke="#303030" stroke-width="4" stroke-li' +
    'necap="round" stroke-linejoin="round"/><circle cx="256" cy="176" r="82" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="7"/><circle cx="222" cy="164" r="16" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="6"/><circle cx="224" cy="167" r="9.92" fill="#30303' +
    '0" stroke="none"/><circle cx="228.72" cy="158.56" r="4.16" fill="#FFFFFF" stroke="no' +
    'ne"/><circle cx="290" cy="164" r="16" fill="#FFFFFF" stroke="#303030" stroke-width="' +
    '6"/><circle cx="292" cy="167" r="9.92" fill="#303030" stroke="none"/><circle cx="296' +
    '.72" cy="158.56" r="4.16" fill="#FFFFFF" stroke="none"/><polygon points="244,184 268' +
    ',184 261,250 251,250" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejo' +
    'in="round"/><path d="M 252 192 L 252 238" fill="none" stroke="#303030" stroke-width=' +
    '"4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="198" cy="194" r="11"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="314" cy="194" r="11" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="5"/>',
  ),
  mk('birds-roller', 'سبزقبا', 'Roller', 2,
    '<path d="M 248 400 C 222 440 212 464 210 488" fill="none" stroke="#303030" stroke-wi' +
    'dth="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M 264 400 C 290 440' +
    ' 300 464 302 488" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="roun' +
    'd" stroke-linejoin="round"/><path d="M 256 400 C 256 430 256 450 256 470" fill="none' +
    '" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M 217.5 414 A 4.5 4.5 0 0 1 226.5 414 L 226.5 462 A 4.5 4.5 0 0 1 217.5 462' +
    ' Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path ' +
    'd="M 226 462 L 210 472 M 226 462 L 226 474 M 226 462 L 242 472" fill="none" stroke="' +
    '#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M' +
    ' 285.5 414 A 4.5 4.5 0 0 1 294.5 414 L 294.5 462 A 4.5 4.5 0 0 1 285.5 462 Z" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 286 4' +
    '62 L 270 472 M 286 462 L 286 474 M 286 462 L 302 472" fill="none" stroke="#303030" s' +
    'troke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy' +
    '="330" rx="98" ry="90" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx' +
    '="195.24" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/' +
    '><ellipse cx="190.24" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="5"/><path d="M 183.24 340 Q 195.24 352 207.24 338" fill="none" stroke="#303' +
    '030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="3' +
    '16.76" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><e' +
    'llipse cx="321.76" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="5"/><path d="M 304.76 340 Q 316.76 352 328.76 338" fill="none" stroke="#303030' +
    '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="216" ' +
    'cy="300" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="296" c' +
    'y="304" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="234" cy' +
    '="360" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="278" cy=' +
    '"364" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="256" cy="' +
    '176" r="82" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="222" cy="1' +
    '64" r="16" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="224" cy="16' +
    '7" r="9.92" fill="#303030" stroke="none"/><circle cx="228.72" cy="158.56" r="4.16" f' +
    'ill="#FFFFFF" stroke="none"/><circle cx="290" cy="164" r="16" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="6"/><circle cx="292" cy="167" r="9.92" fill="#303030" stroke' +
    '="none"/><circle cx="296.72" cy="158.56" r="4.16" fill="#FFFFFF" stroke="none"/><pol' +
    'ygon points="246,186 266,186 256,206" fill="#FFFFFF" stroke="#303030" stroke-width="' +
    '5" stroke-linejoin="round"/><circle cx="198" cy="194" r="11" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="5"/><circle cx="314" cy="194" r="11" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="5"/>',
  ),
  mk('birds-cuckoo', 'کوکو', 'Cuckoo', 2,
    '<path d="M 309.585 379.425 C 380.211 335.82 384.643 341.494 420.104 311.352 C 432.21' +
    '9 292.75 426.013 284.807 423.058 281.024 C 420.103 277.242 413.897 269.299 392.916 2' +
    '76.554 C 355.092 303.669 359.524 309.343 300.128 367.322 Z" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="6" stroke-linejoin="round"/><path d="M 293.651 367.199 C 342.7' +
    '99 300.312 349.035 303.912 370.622 262.682 C 374.886 240.895 366.157 235.855 362 233' +
    '.455 C 357.843 231.055 349.114 226.015 332.378 240.602 C 307.465 279.912 313.701 283' +
    '.512 280.349 359.519 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-line' +
    'join="round"/><path d="M 231.651 359.519 C 198.299 283.512 204.535 279.912 179.622 2' +
    '40.602 C 162.886 226.015 154.157 231.055 150 233.455 C 145.843 235.855 137.114 240.8' +
    '95 141.378 262.682 C 162.965 303.912 169.201 300.312 218.349 367.199 Z" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 211.872 367' +
    '.322 C 152.476 309.343 156.908 303.669 119.084 276.554 C 98.1028 269.299 91.8969 277' +
    '.242 88.9417 281.024 C 85.9865 284.807 79.7807 292.75 91.8961 311.352 C 127.357 341.' +
    '494 131.789 335.82 202.415 379.425 Z" fill="#FFFFFF" stroke="#303030" stroke-width="' +
    '6" stroke-linejoin="round"/><path d="M 217.5 414 A 4.5 4.5 0 0 1 226.5 414 L 226.5 4' +
    '62 A 4.5 4.5 0 0 1 217.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 226 462 L 210 472 M 226 462 L 226 474 M 226 462 L 2' +
    '42 472" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-' +
    'linejoin="round"/><path d="M 285.5 414 A 4.5 4.5 0 0 1 294.5 414 L 294.5 462 A 4.5 4' +
    '.5 0 0 1 285.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejo' +
    'in="round"/><path d="M 286 462 L 270 472 M 286 462 L 286 474 M 286 462 L 302 472" fi' +
    'll="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="' +
    'round"/><ellipse cx="256" cy="330" rx="98" ry="90" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="7"/><ellipse cx="195.24" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="6"/><ellipse cx="190.24" cy="334" rx="19" ry="32" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="5"/><path d="M 183.24 340 Q 195.24 352 207.24 3' +
    '38" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-line' +
    'join="round"/><ellipse cx="316.76" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="6"/><ellipse cx="321.76" cy="334" rx="19" ry="32" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><path d="M 304.76 340 Q 316.76 352 328.76 338"' +
    ' fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoi' +
    'n="round"/><path d="M 210 322 Q 226 336 242 322 M 242 322 Q 256 336 270 322 M 270 32' +
    '2 Q 286 336 302 322" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="r' +
    'ound" stroke-linejoin="round"/><circle cx="256" cy="176" r="82" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="7"/><path d="M 211 160 Q 222 170 233 160" fill="none" stro' +
    'ke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path ' +
    'd="M 279 160 Q 290 170 301 160" fill="none" stroke="#303030" stroke-width="5" stroke' +
    '-linecap="round" stroke-linejoin="round"/><polygon points="237,186 275,186 256,212" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M' +
    ' 247 196 Q 256 205 265 196" fill="none" stroke="#303030" stroke-width="4" stroke-lin' +
    'ecap="round" stroke-linejoin="round"/><circle cx="198" cy="194" r="11" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="5"/><circle cx="314" cy="194" r="11" fill="#FFFFFF"' +
    ' stroke="#303030" stroke-width="5"/>',
  ),
  mk('birds-nightjar', 'شب‌گرد', 'Nightjar', 2,
    '<path d="M 306.379 376.199 C 356.762 341.279 362.18 346.89 385.265 321.706 C 390.924' +
    ' 305.397 383.339 297.542 379.726 293.801 C 376.114 290.061 368.529 282.205 352.032 2' +
    '87.292 C 326.058 309.484 331.476 315.095 294.82 364.229 Z" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="6" stroke-linejoin="round"/><path d="M 288.818 364.842 C 322.45' +
    '2 313.591 329.577 316.764 341.547 284.766 C 340.685 267.525 330.709 263.083 325.959 ' +
    '260.968 C 321.208 258.853 311.232 254.412 297.843 265.308 C 282.073 295.614 289.199 ' +
    '298.786 273.617 358.074 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-l' +
    'inejoin="round"/><path d="M 264.32 358 C 274.2 297.5 282 297.5 279.92 263.4 C 272.12' +
    ' 248 261.2 248 256 248 C 250.8 248 239.88 248 232.08 263.4 C 230 297.5 237.8 297.5 2' +
    '47.68 358 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round' +
    '"/><path d="M 238.383 358.074 C 222.801 298.786 229.927 295.614 214.157 265.308 C 20' +
    '0.768 254.412 190.792 258.853 186.041 260.968 C 181.291 263.083 171.315 267.525 170.' +
    '453 284.766 C 182.423 316.764 189.548 313.591 223.182 364.842 Z" fill="#FFFFFF" stro' +
    'ke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 217.18 364.229 C 1' +
    '80.524 315.095 185.942 309.484 159.968 287.292 C 143.471 282.205 135.886 290.061 132' +
    '.274 293.801 C 128.661 297.542 121.076 305.397 126.735 321.706 C 149.82 346.89 155.2' +
    '38 341.279 205.621 376.199 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" strok' +
    'e-linejoin="round"/><path d="M 217.5 414 A 4.5 4.5 0 0 1 226.5 414 L 226.5 462 A 4.5' +
    ' 4.5 0 0 1 217.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-line' +
    'join="round"/><path d="M 226 462 L 210 472 M 226 462 L 226 474 M 226 462 L 242 472" ' +
    'fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin' +
    '="round"/><path d="M 285.5 414 A 4.5 4.5 0 0 1 294.5 414 L 294.5 462 A 4.5 4.5 0 0 1' +
    ' 285.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="roun' +
    'd"/><path d="M 286 462 L 270 472 M 286 462 L 286 474 M 286 462 L 302 472" fill="none' +
    '" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<ellipse cx="256" cy="330" rx="98" ry="90" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="7"/><ellipse cx="195.24" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#30303' +
    '0" stroke-width="6"/><ellipse cx="190.24" cy="334" rx="19" ry="32" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="5"/><path d="M 183.24 340 Q 195.24 352 207.24 338" fill' +
    '="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="ro' +
    'und"/><ellipse cx="316.76" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="6"/><ellipse cx="321.76" cy="334" rx="19" ry="32" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 304.76 340 Q 316.76 352 328.76 338" fill="n' +
    'one" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round' +
    '"/><circle cx="216" cy="300" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="4"' +
    '/><circle cx="296" cy="304" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="4"/' +
    '><circle cx="234" cy="360" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="4"/>' +
    '<circle cx="278" cy="364" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><' +
    'circle cx="256" cy="176" r="82" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><p' +
    'ath d="M 211 160 Q 222 170 233 160" fill="none" stroke="#303030" stroke-width="5" st' +
    'roke-linecap="round" stroke-linejoin="round"/><path d="M 279 160 Q 290 170 301 160" ' +
    'fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin' +
    '="round"/><polygon points="246,186 266,186 256,206" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="5" stroke-linejoin="round"/><circle cx="198" cy="194" r="11" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="5"/><circle cx="314" cy="194" r="11" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="5"/>',
  ),
  mk('birds-skylark', 'چکاوک', 'Skylark', 1,
    '<path d="M 291.323 365.987 C 316.779 335.918 322.607 339.017 331.24 319.031 C 330.01' +
    '4 307.279 321.855 302.941 317.97 300.876 C 314.085 298.81 305.927 294.472 295.499 30' +
    '0.027 C 283.757 318.36 289.584 321.459 278.891 359.377 Z" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="6" stroke-linejoin="round"/><path d="M 263.04 358 C 271.4 319.5 ' +
    '278 319.5 276.24 297.8 C 269.64 288 260.4 288 256 288 C 251.6 288 242.36 288 235.76 ' +
    '297.8 C 234 319.5 240.6 319.5 248.96 358 Z" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="6" stroke-linejoin="round"/><path d="M 233.109 359.377 C 222.416 321.459 228.2' +
    '43 318.36 216.501 300.027 C 206.073 294.472 197.915 298.81 194.03 300.876 C 190.145 ' +
    '302.941 181.986 307.279 180.76 319.031 C 189.393 339.017 195.221 335.918 220.677 365' +
    '.987 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><p' +
    'ath d="M 217.5 414 A 4.5 4.5 0 0 1 226.5 414 L 226.5 462 A 4.5 4.5 0 0 1 217.5 462 Z' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d=' +
    '"M 226 462 L 210 472 M 226 462 L 226 474 M 226 462 L 242 472" fill="none" stroke="#3' +
    '03030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 2' +
    '85.5 414 A 4.5 4.5 0 0 1 294.5 414 L 294.5 462 A 4.5 4.5 0 0 1 285.5 462 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 286 462' +
    ' L 270 472 M 286 462 L 286 474 M 286 462 L 302 472" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="' +
    '330" rx="98" ry="90" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="' +
    '195.24" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><' +
    'ellipse cx="190.24" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="5"/><path d="M 183.24 340 Q 195.24 352 207.24 338" fill="none" stroke="#30303' +
    '0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="316' +
    '.76" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ell' +
    'ipse cx="321.76" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" stroke-wid' +
    'th="5"/><path d="M 304.76 340 Q 316.76 352 328.76 338" fill="none" stroke="#303030" ' +
    'stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="256" cy' +
    '="176" r="82" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><path d="M 211 164 Q' +
    ' 222 154 233 164" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="roun' +
    'd" stroke-linejoin="round"/><path d="M 279 164 Q 290 154 301 164" fill="none" stroke' +
    '="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><polygon' +
    ' points="237,186 275,186 256,212" fill="#FFFFFF" stroke="#303030" stroke-width="6" s' +
    'troke-linejoin="round"/><path d="M 247 196 Q 256 205 265 196" fill="none" stroke="#3' +
    '03030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="' +
    '198" cy="194" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="3' +
    '14" cy="194" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 256' +
    ' 110 C 256 76 264 62 274 52" fill="none" stroke="#303030" stroke-width="5" stroke-li' +
    'necap="round" stroke-linejoin="round"/><path d="M 275.643 69.2143 C 287.669 47.5563 ' +
    '291.084 48.6947 294.513 35.3712 C 293.058 28.3527 288.277 26.7589 286 26 C 283.723 2' +
    '5.2411 278.942 23.6473 273.567 28.3888 C 268.316 41.1053 271.731 42.2437 268.357 66.' +
    '7857 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/>',
  ),
  mk('birds-quail', 'بلدرچین', 'Quail', 2,
    '<path d="M 296.454 368.826 C 331.708 332.486 338.831 336.937 351.716 312.09 C 351.27' +
    ' 296.953 341.297 290.721 336.548 287.754 C 331.799 284.786 321.826 278.554 308.025 2' +
    '84.788 C 291.341 307.262 298.464 311.713 281.256 359.33 Z" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="6" stroke-linejoin="round"/><path d="M 264.96 358 C 275.6 308.5' +
    ' 284 308.5 281.76 280.6 C 273.36 268 261.6 268 256 268 C 250.4 268 238.64 268 230.24' +
    ' 280.6 C 228 308.5 236.4 308.5 247.04 358 Z" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="6" stroke-linejoin="round"/><path d="M 230.744 359.33 C 213.536 311.713 220.6' +
    '59 307.262 203.975 284.788 C 190.174 278.554 180.201 284.786 175.452 287.754 C 170.7' +
    '03 290.721 160.73 296.953 160.284 312.09 C 173.169 336.937 180.292 332.486 215.546 3' +
    '68.826 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/>' +
    '<path d="M 221.5 414 A 4.5 4.5 0 0 1 230.5 414 L 230.5 462 A 4.5 4.5 0 0 1 221.5 462' +
    ' Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path ' +
    'd="M 230 462 L 214 472 M 230 462 L 230 474 M 230 462 L 246 472" fill="none" stroke="' +
    '#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M' +
    ' 281.5 414 A 4.5 4.5 0 0 1 290.5 414 L 290.5 462 A 4.5 4.5 0 0 1 281.5 462 Z" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 282 4' +
    '62 L 266 472 M 282 462 L 282 474 M 282 462 L 298 472" fill="none" stroke="#303030" s' +
    'troke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy' +
    '="332" rx="92" ry="86" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx' +
    '="176" cy="326" rx="27" ry="43.2" fill="#FFFFFF" stroke="#303030" stroke-width="6"/>' +
    '<ellipse cx="171.5" cy="333.2" rx="17.1" ry="28.8" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="5"/><path d="M 165.2 338.6 Q 176 349.4 186.8 336.8" fill="none" stroke=' +
    '"#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse ' +
    'cx="336" cy="326" rx="27" ry="43.2" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    '/><ellipse cx="340.5" cy="333.2" rx="17.1" ry="28.8" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 325.2 338.6 Q 336 349.4 346.8 336.8" fill="none" strok' +
    'e="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle' +
    ' cx="256" cy="190" r="76" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle ' +
    'cx="224.488" cy="164.878" r="14.8293" fill="#FFFFFF" stroke="#303030" stroke-width="' +
    '6"/><circle cx="226.488" cy="167.878" r="9.19415" fill="#303030" stroke="none"/><cir' +
    'cle cx="230.716" cy="159.836" r="3.85561" fill="#FFFFFF" stroke="none"/><circle cx="' +
    '287.512" cy="164.878" r="14.8293" fill="#FFFFFF" stroke="#303030" stroke-width="6"/>' +
    '<circle cx="289.512" cy="167.878" r="9.19415" fill="#303030" stroke="none"/><circle ' +
    'cx="293.74" cy="159.836" r="3.85561" fill="#FFFFFF" stroke="none"/><polygon points="' +
    '238.39,185.268 273.61,185.268 256,209.366" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="6" stroke-linejoin="round"/><path d="M 247.659 194.537 Q 256 202.878 264.341 19' +
    '4.537" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-l' +
    'inejoin="round"/><circle cx="202.244" cy="192.683" r="10.1951" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="5"/><circle cx="309.756" cy="192.683" r="10.1951" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="5"/><path d="M 256 116 C 256 82 264 68 274 58" ' +
    'fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin' +
    '="round"/><path d="M 275.643 75.2143 C 287.669 53.5563 291.084 54.6947 294.513 41.37' +
    '12 C 293.058 34.3527 288.277 32.7589 286 32 C 283.723 31.2411 278.942 29.6473 273.56' +
    '7 34.3888 C 268.316 47.1053 271.731 48.2437 268.357 72.7857 Z" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="5" stroke-linejoin="round"/><polygon points="236,268 276,26' +
    '8 266,296 246,296" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin=' +
    '"round"/>',
  ),
  mk('birds-pheasant', 'قرقاول', 'Pheasant', 3,
    '<path d="M 311.695 381.999 C 385.19 343.427 389.217 349.396 426.693 321.802 C 440.07' +
    '7 304.089 434.44 295.733 431.756 291.753 C 429.072 287.774 423.435 279.417 401.999 2' +
    '85.191 C 362.375 309.602 366.401 315.571 303.106 369.265 Z" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="6" stroke-linejoin="round"/><path d="M 293.651 367.199 C 342.7' +
    '99 300.312 349.035 303.912 370.622 262.682 C 374.886 240.895 366.157 235.855 362 233' +
    '.455 C 357.843 231.055 349.114 226.015 332.378 240.602 C 307.465 279.912 313.701 283' +
    '.512 280.349 359.519 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-line' +
    'join="round"/><path d="M 231.651 359.519 C 198.299 283.512 204.535 279.912 179.622 2' +
    '40.602 C 162.886 226.015 154.157 231.055 150 233.455 C 145.843 235.855 137.114 240.8' +
    '95 141.378 262.682 C 162.965 303.912 169.201 300.312 218.349 367.199 Z" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 208.894 369' +
    '.265 C 145.599 315.571 149.625 309.602 110.001 285.191 C 88.5648 279.417 82.9282 287' +
    '.774 80.244 291.753 C 77.5599 295.733 71.9232 304.089 85.3068 321.802 C 122.783 349.' +
    '396 126.81 343.427 200.305 381.999 Z" fill="#FFFFFF" stroke="#303030" stroke-width="' +
    '6" stroke-linejoin="round"/><path d="M 221.5 414 A 4.5 4.5 0 0 1 230.5 414 L 230.5 4' +
    '62 A 4.5 4.5 0 0 1 221.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 230 462 L 214 472 M 230 462 L 230 474 M 230 462 L 2' +
    '46 472" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-' +
    'linejoin="round"/><path d="M 281.5 414 A 4.5 4.5 0 0 1 290.5 414 L 290.5 462 A 4.5 4' +
    '.5 0 0 1 281.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejo' +
    'in="round"/><path d="M 282 462 L 266 472 M 282 462 L 282 474 M 282 462 L 298 472" fi' +
    'll="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="' +
    'round"/><ellipse cx="256" cy="332" rx="92" ry="86" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="7"/><ellipse cx="176" cy="326" rx="27" ry="43.2" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="6"/><ellipse cx="171.5" cy="333.2" rx="17.1" ry="28.8" fill=' +
    '"#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 165.2 338.6 Q 176 349.4 186.' +
    '8 336.8" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke' +
    '-linejoin="round"/><ellipse cx="336" cy="326" rx="27" ry="43.2" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="6"/><ellipse cx="340.5" cy="333.2" rx="17.1" ry="28.8" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 325.2 338.6 Q 336 349.4 34' +
    '6.8 336.8" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stro' +
    'ke-linejoin="round"/><circle cx="256" cy="190" r="76" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="7"/><circle cx="224.488" cy="164.878" r="14.8293" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="6"/><circle cx="226.488" cy="167.878" r="9.19415" fill="' +
    '#303030" stroke="none"/><circle cx="230.716" cy="159.836" r="3.85561" fill="#FFFFFF"' +
    ' stroke="none"/><circle cx="287.512" cy="164.878" r="14.8293" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="6"/><circle cx="289.512" cy="167.878" r="9.19415" fill="#303' +
    '030" stroke="none"/><circle cx="293.74" cy="159.836" r="3.85561" fill="#FFFFFF" stro' +
    'ke="none"/><polygon points="238.39,185.268 273.61,185.268 256,209.366" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 247.659 194.' +
    '537 Q 256 202.878 264.341 194.537" fill="none" stroke="#303030" stroke-width="4" str' +
    'oke-linecap="round" stroke-linejoin="round"/><circle cx="202.244" cy="192.683" r="10' +
    '.1951" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="309.756" cy="19' +
    '2.683" r="10.1951" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><polygon points' +
    '="226,246 246,246 238,274" fill="#FFFFFF" stroke="#303030" stroke-width="4" stroke-l' +
    'inejoin="round"/><polygon points="266,246 286,246 274,274" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="4" stroke-linejoin="round"/>',
  ),
  mk('birds-partridge', 'تیهو', 'Partridge', 1,
    '<path d="M 296.454 368.826 C 331.708 332.486 338.831 336.937 351.716 312.09 C 351.27' +
    ' 296.953 341.297 290.721 336.548 287.754 C 331.799 284.786 321.826 278.554 308.025 2' +
    '84.788 C 291.341 307.262 298.464 311.713 281.256 359.33 Z" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="6" stroke-linejoin="round"/><path d="M 264.96 358 C 275.6 308.5' +
    ' 284 308.5 281.76 280.6 C 273.36 268 261.6 268 256 268 C 250.4 268 238.64 268 230.24' +
    ' 280.6 C 228 308.5 236.4 308.5 247.04 358 Z" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="6" stroke-linejoin="round"/><path d="M 230.744 359.33 C 213.536 311.713 220.6' +
    '59 307.262 203.975 284.788 C 190.174 278.554 180.201 284.786 175.452 287.754 C 170.7' +
    '03 290.721 160.73 296.953 160.284 312.09 C 173.169 336.937 180.292 332.486 215.546 3' +
    '68.826 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/>' +
    '<path d="M 221.5 414 A 4.5 4.5 0 0 1 230.5 414 L 230.5 462 A 4.5 4.5 0 0 1 221.5 462' +
    ' Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path ' +
    'd="M 230 462 L 214 472 M 230 462 L 230 474 M 230 462 L 246 472" fill="none" stroke="' +
    '#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M' +
    ' 281.5 414 A 4.5 4.5 0 0 1 290.5 414 L 290.5 462 A 4.5 4.5 0 0 1 281.5 462 Z" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 282 4' +
    '62 L 266 472 M 282 462 L 282 474 M 282 462 L 298 472" fill="none" stroke="#303030" s' +
    'troke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy' +
    '="332" rx="92" ry="86" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx' +
    '="176" cy="326" rx="27" ry="43.2" fill="#FFFFFF" stroke="#303030" stroke-width="6"/>' +
    '<ellipse cx="171.5" cy="333.2" rx="17.1" ry="28.8" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="5"/><path d="M 165.2 338.6 Q 176 349.4 186.8 336.8" fill="none" stroke=' +
    '"#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse ' +
    'cx="336" cy="326" rx="27" ry="43.2" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    '/><ellipse cx="340.5" cy="333.2" rx="17.1" ry="28.8" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 325.2 338.6 Q 336 349.4 346.8 336.8" fill="none" strok' +
    'e="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle' +
    ' cx="256" cy="190" r="76" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle ' +
    'cx="224.488" cy="164.878" r="14.8293" fill="#FFFFFF" stroke="#303030" stroke-width="' +
    '6"/><circle cx="226.488" cy="167.878" r="9.19415" fill="#303030" stroke="none"/><cir' +
    'cle cx="230.716" cy="159.836" r="3.85561" fill="#FFFFFF" stroke="none"/><circle cx="' +
    '287.512" cy="164.878" r="14.8293" fill="#FFFFFF" stroke="#303030" stroke-width="6"/>' +
    '<circle cx="289.512" cy="167.878" r="9.19415" fill="#303030" stroke="none"/><circle ' +
    'cx="293.74" cy="159.836" r="3.85561" fill="#FFFFFF" stroke="none"/><polygon points="' +
    '238.39,185.268 273.61,185.268 256,209.366" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="6" stroke-linejoin="round"/><path d="M 247.659 194.537 Q 256 202.878 264.341 19' +
    '4.537" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-l' +
    'inejoin="round"/><circle cx="202.244" cy="192.683" r="10.1951" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="5"/><circle cx="309.756" cy="192.683" r="10.1951" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="5"/><path d="M 196 300 C 220 288 292 288 316 30' +
    '0" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linej' +
    'oin="round"/>',
  ),
  mk('birds-chukar', 'کبک', 'Chukar', 1,
    '<path d="M 296.454 368.826 C 331.708 332.486 338.831 336.937 351.716 312.09 C 351.27' +
    ' 296.953 341.297 290.721 336.548 287.754 C 331.799 284.786 321.826 278.554 308.025 2' +
    '84.788 C 291.341 307.262 298.464 311.713 281.256 359.33 Z" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="6" stroke-linejoin="round"/><path d="M 264.96 358 C 275.6 308.5' +
    ' 284 308.5 281.76 280.6 C 273.36 268 261.6 268 256 268 C 250.4 268 238.64 268 230.24' +
    ' 280.6 C 228 308.5 236.4 308.5 247.04 358 Z" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="6" stroke-linejoin="round"/><path d="M 230.744 359.33 C 213.536 311.713 220.6' +
    '59 307.262 203.975 284.788 C 190.174 278.554 180.201 284.786 175.452 287.754 C 170.7' +
    '03 290.721 160.73 296.953 160.284 312.09 C 173.169 336.937 180.292 332.486 215.546 3' +
    '68.826 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/>' +
    '<path d="M 221.5 414 A 4.5 4.5 0 0 1 230.5 414 L 230.5 462 A 4.5 4.5 0 0 1 221.5 462' +
    ' Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path ' +
    'd="M 230 462 L 214 472 M 230 462 L 230 474 M 230 462 L 246 472" fill="none" stroke="' +
    '#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M' +
    ' 281.5 414 A 4.5 4.5 0 0 1 290.5 414 L 290.5 462 A 4.5 4.5 0 0 1 281.5 462 Z" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 282 4' +
    '62 L 266 472 M 282 462 L 282 474 M 282 462 L 298 472" fill="none" stroke="#303030" s' +
    'troke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy' +
    '="332" rx="92" ry="86" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx' +
    '="176" cy="326" rx="27" ry="43.2" fill="#FFFFFF" stroke="#303030" stroke-width="6"/>' +
    '<ellipse cx="171.5" cy="333.2" rx="17.1" ry="28.8" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="5"/><path d="M 165.2 338.6 Q 176 349.4 186.8 336.8" fill="none" stroke=' +
    '"#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse ' +
    'cx="336" cy="326" rx="27" ry="43.2" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    '/><ellipse cx="340.5" cy="333.2" rx="17.1" ry="28.8" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 325.2 338.6 Q 336 349.4 346.8 336.8" fill="none" strok' +
    'e="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle' +
    ' cx="256" cy="190" r="76" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle ' +
    'cx="224.488" cy="164.878" r="14.8293" fill="#FFFFFF" stroke="#303030" stroke-width="' +
    '6"/><circle cx="226.488" cy="167.878" r="9.19415" fill="#303030" stroke="none"/><cir' +
    'cle cx="230.716" cy="159.836" r="3.85561" fill="#FFFFFF" stroke="none"/><circle cx="' +
    '287.512" cy="164.878" r="14.8293" fill="#FFFFFF" stroke="#303030" stroke-width="6"/>' +
    '<circle cx="289.512" cy="167.878" r="9.19415" fill="#303030" stroke="none"/><circle ' +
    'cx="293.74" cy="159.836" r="3.85561" fill="#FFFFFF" stroke="none"/><polygon points="' +
    '238.39,185.268 273.61,185.268 256,209.366" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="6" stroke-linejoin="round"/><path d="M 247.659 194.537 Q 256 202.878 264.341 19' +
    '4.537" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-l' +
    'inejoin="round"/><circle cx="202.244" cy="192.683" r="10.1951" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="5"/><circle cx="309.756" cy="192.683" r="10.1951" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="5"/><path d="M 200 258 L 312 258" fill="none" s' +
    'troke="#303030" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><pa' +
    'th d="M 212 282 L 300 282" fill="none" stroke="#303030" stroke-width="4" stroke-line' +
    'cap="round" stroke-linejoin="round"/>',
  ),
  mk('birds-lapwing', 'خروس‌کلی', 'Lapwing', 2,
    '<path d="M 248 400 C 222 440 212 464 210 488" fill="none" stroke="#303030" stroke-wi' +
    'dth="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M 264 400 C 290 440' +
    ' 300 464 302 488" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="roun' +
    'd" stroke-linejoin="round"/><path d="M 256 400 C 256 430 256 450 256 470" fill="none' +
    '" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M 217.5 414 A 4.5 4.5 0 0 1 226.5 414 L 226.5 462 A 4.5 4.5 0 0 1 217.5 462' +
    ' Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path ' +
    'd="M 226 462 L 210 472 M 226 462 L 226 474 M 226 462 L 242 472" fill="none" stroke="' +
    '#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M' +
    ' 285.5 414 A 4.5 4.5 0 0 1 294.5 414 L 294.5 462 A 4.5 4.5 0 0 1 285.5 462 Z" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 286 4' +
    '62 L 270 472 M 286 462 L 286 474 M 286 462 L 302 472" fill="none" stroke="#303030" s' +
    'troke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy' +
    '="330" rx="98" ry="90" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx' +
    '="195.24" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/' +
    '><ellipse cx="190.24" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="5"/><path d="M 183.24 340 Q 195.24 352 207.24 338" fill="none" stroke="#303' +
    '030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="3' +
    '16.76" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><e' +
    'llipse cx="321.76" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="5"/><path d="M 304.76 340 Q 316.76 352 328.76 338" fill="none" stroke="#303030' +
    '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="256" ' +
    'cy="176" r="82" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="222" c' +
    'y="164" r="16" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="224" cy' +
    '="167" r="9.92" fill="#303030" stroke="none"/><circle cx="228.72" cy="158.56" r="4.1' +
    '6" fill="#FFFFFF" stroke="none"/><circle cx="290" cy="164" r="16" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="6"/><circle cx="292" cy="167" r="9.92" fill="#303030" st' +
    'roke="none"/><circle cx="296.72" cy="158.56" r="4.16" fill="#FFFFFF" stroke="none"/>' +
    '<polygon points="244,184 268,184 261,250 251,250" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="5" stroke-linejoin="round"/><path d="M 252 192 L 252 238" fill="none" st' +
    'roke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><cir' +
    'cle cx="198" cy="194" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circ' +
    'le cx="314" cy="194" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path ' +
    'd="M 256 110 C 256 76 264 62 274 52" fill="none" stroke="#303030" stroke-width="5" s' +
    'troke-linecap="round" stroke-linejoin="round"/><path d="M 275.643 69.2143 C 287.669 ' +
    '47.5563 291.084 48.6947 294.513 35.3712 C 293.058 28.3527 288.277 26.7589 286 26 C 2' +
    '83.723 25.2411 278.942 23.6473 273.567 28.3888 C 268.316 41.1053 271.731 42.2437 268' +
    '.357 66.7857 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="ro' +
    'und"/>',
  ),
  mk('birds-peacock', 'طاووس', 'Peacock', 3,
    '<path d="M 296.498 393.023 C 384.522 406.488 385.012 419.679 434.145 414.332 C 455.9' +
    '04 400.316 455.219 381.848 454.892 373.055 C 454.566 364.261 453.88 345.793 431.142 ' +
    '333.428 C 381.748 331.739 382.237 344.93 295.453 364.883 Z" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="7" stroke-linejoin="round"/><path d="M 298.62 382.889 C 405.03' +
    '3 360.068 409.751 372.396 465.103 347.444 C 485.951 325.332 479.346 308.072 476.2 29' +
    '9.854 C 473.055 291.635 466.45 274.376 436.166 271.832 C 378.298 290.209 383.016 302' +
    '.537 288.555 356.589 Z" fill="#FFFFFF" stroke="#303030" stroke-width="7" stroke-line' +
    'join="round"/><path d="M 296.421 372.44 C 404.855 305.549 413.2 315.777 466.134 268.' +
    '046 C 482.7 237.494 471.017 223.175 465.454 216.357 C 459.891 209.538 448.208 195.21' +
    '9 414.953 205.316 C 357.568 247.592 365.913 257.82 278.619 350.621 Z" fill="#FFFFFF"' +
    ' stroke="#303030" stroke-width="7" stroke-linejoin="round"/><path d="M 286.28 359.02' +
    '1 C 363.706 233.466 375.655 239.077 407.578 162.808 C 411.486 123.43 394.759 115.575' +
    ' 386.793 111.835 C 378.827 108.094 362.1 100.24 334.295 128.397 C 295.999 201.674 30' +
    '7.947 207.284 260.79 347.052 Z" fill="#FFFFFF" stroke="#303030" stroke-width="7" str' +
    'oke-linejoin="round"/><path d="M 251.21 347.052 C 204.053 207.284 216.001 201.674 17' +
    '7.705 128.397 C 149.9 100.24 133.173 108.094 125.207 111.835 C 117.241 115.575 100.5' +
    '14 123.43 104.422 162.808 C 136.345 239.077 148.294 233.466 225.72 359.021 Z" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="7" stroke-linejoin="round"/><path d="M 233.3' +
    '81 350.621 C 146.087 257.82 154.432 247.592 97.0469 205.316 C 63.7915 195.219 52.109' +
    ' 209.538 46.5459 216.357 C 40.9828 223.175 29.3003 237.494 45.8663 268.046 C 98.8005' +
    ' 315.777 107.145 305.549 215.579 372.44 Z" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="7" stroke-linejoin="round"/><path d="M 223.445 356.589 C 128.984 302.537 133.70' +
    '2 290.209 75.8338 271.832 C 45.5501 274.376 38.9449 291.635 35.7997 299.854 C 32.654' +
    '4 308.072 26.0492 325.332 46.8971 347.444 C 102.249 372.396 106.967 360.068 213.38 3' +
    '82.889 Z" fill="#FFFFFF" stroke="#303030" stroke-width="7" stroke-linejoin="round"/>' +
    '<path d="M 216.547 364.883 C 129.763 344.93 130.252 331.739 80.8576 333.428 C 58.119' +
    '6 345.793 57.4342 364.261 57.1078 373.055 C 56.7814 381.848 56.0959 400.316 77.8547 ' +
    '414.332 C 126.988 419.679 127.478 406.488 215.502 393.023 Z" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="7" stroke-linejoin="round"/><ellipse cx="412.918" cy="374.52"' +
    ' rx="18.72" ry="24.48" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ellipse cx' +
    '="412.918" cy="375.96" rx="11.52" ry="15.84" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="4"/><circle cx="412.918" cy="378.12" r="7.2" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="4"/><circle cx="412.918" cy="379.56" r="3.96" fill="#303030" stroke="n' +
    'one"/><circle cx="415.798" cy="372.36" r="1.872" fill="#FFFFFF" stroke="none"/><elli' +
    'pse cx="436.733" cy="314.218" rx="18.72" ry="24.48" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="5"/><ellipse cx="436.733" cy="315.658" rx="11.52" ry="15.84" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="4"/><circle cx="436.733" cy="317.818" r="7.2" f' +
    'ill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="436.733" cy="319.258" r' +
    '="3.96" fill="#303030" stroke="none"/><circle cx="439.613" cy="312.058" r="1.872" fi' +
    'll="#FFFFFF" stroke="none"/><ellipse cx="432.358" cy="242.214" rx="18.72" ry="24.48"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ellipse cx="432.358" cy="243.654' +
    '" rx="11.52" ry="15.84" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx' +
    '="432.358" cy="245.814" r="7.2" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><c' +
    'ircle cx="432.358" cy="247.254" r="3.96" fill="#303030" stroke="none"/><circle cx="4' +
    '35.238" cy="240.054" r="1.872" fill="#FFFFFF" stroke="none"/><ellipse cx="368.381" c' +
    'y="149.584" rx="18.72" ry="24.48" fill="#FFFFFF" stroke="#303030" stroke-width="5"/>' +
    '<ellipse cx="368.381" cy="151.024" rx="11.52" ry="15.84" fill="#FFFFFF" stroke="#303' +
    '030" stroke-width="4"/><circle cx="368.381" cy="153.184" r="7.2" fill="#FFFFFF" stro' +
    'ke="#303030" stroke-width="4"/><circle cx="368.381" cy="154.624" r="3.96" fill="#303' +
    '030" stroke="none"/><circle cx="371.261" cy="147.424" r="1.872" fill="#FFFFFF" strok' +
    'e="none"/><ellipse cx="143.619" cy="149.584" rx="18.72" ry="24.48" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="5"/><ellipse cx="143.619" cy="151.024" rx="11.52" ry="1' +
    '5.84" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="143.619" cy="153' +
    '.184" r="7.2" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="143.619"' +
    ' cy="154.624" r="3.96" fill="#303030" stroke="none"/><circle cx="146.499" cy="147.42' +
    '4" r="1.872" fill="#FFFFFF" stroke="none"/><ellipse cx="79.6424" cy="242.214" rx="18' +
    '.72" ry="24.48" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ellipse cx="79.64' +
    '24" cy="243.654" rx="11.52" ry="15.84" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"4"/><circle cx="79.6424" cy="245.814" r="7.2" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="4"/><circle cx="79.6424" cy="247.254" r="3.96" fill="#303030" stroke="none"' +
    '/><circle cx="82.5224" cy="240.054" r="1.872" fill="#FFFFFF" stroke="none"/><ellipse' +
    ' cx="75.2667" cy="314.218" rx="18.72" ry="24.48" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><ellipse cx="75.2667" cy="315.658" rx="11.52" ry="15.84" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="4"/><circle cx="75.2667" cy="317.818" r="7.2" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="75.2667" cy="319.258" r="3' +
    '.96" fill="#303030" stroke="none"/><circle cx="78.1467" cy="312.058" r="1.872" fill=' +
    '"#FFFFFF" stroke="none"/><ellipse cx="99.0822" cy="374.52" rx="18.72" ry="24.48" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="5"/><ellipse cx="99.0822" cy="375.96" rx=' +
    '"11.52" ry="15.84" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="99.' +
    '0822" cy="378.12" r="7.2" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle ' +
    'cx="99.0822" cy="379.56" r="3.96" fill="#303030" stroke="none"/><circle cx="101.962"' +
    ' cy="372.36" r="1.872" fill="#FFFFFF" stroke="none"/><path d="M 233.5 408 A 4.5 4.5 ' +
    '0 0 1 242.5 408 L 242.5 462 A 4.5 4.5 0 0 1 233.5 462 Z" fill="#FFFFFF" stroke="#303' +
    '030" stroke-width="6" stroke-linejoin="round"/><path d="M 242 462 L 226 472 M 242 46' +
    '2 L 242 474 M 242 462 L 258 472" fill="none" stroke="#303030" stroke-width="4" strok' +
    'e-linecap="round" stroke-linejoin="round"/><path d="M 269.5 408 A 4.5 4.5 0 0 1 278.' +
    '5 408 L 278.5 462 A 4.5 4.5 0 0 1 269.5 462 Z" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="6" stroke-linejoin="round"/><path d="M 270 462 L 254 472 M 270 462 L 270 47' +
    '4 M 270 462 L 286 472" fill="none" stroke="#303030" stroke-width="4" stroke-linecap=' +
    '"round" stroke-linejoin="round"/><ellipse cx="256" cy="330" rx="70" ry="90" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="206" cy="318" rx="18" ry="32"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ellipse cx="306" cy="318" rx="18' +
    '" ry="32" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="256" cy="168' +
    '" r="44" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="237.756" cy="' +
    '161.561" r="8.58537" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="2' +
    '39.756" cy="164.561" r="5.32293" fill="#303030" stroke="none"/><circle cx="241.362" ' +
    'cy="158.642" r="2.2322" fill="#FFFFFF" stroke="none"/><circle cx="274.244" cy="161.5' +
    '61" r="8.58537" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="276.24' +
    '4" cy="164.561" r="5.32293" fill="#303030" stroke="none"/><circle cx="277.85" cy="15' +
    '8.642" r="2.2322" fill="#FFFFFF" stroke="none"/><polygon points="245.805,173.366 266' +
    '.195,173.366 256,187.317" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-li' +
    'nejoin="round"/><path d="M 251.171 178.732 Q 256 183.561 260.829 178.732" fill="none' +
    '" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<circle cx="224.878" cy="177.659" r="5.90244" fill="#FFFFFF" stroke="#303030" stroke' +
    '-width="5"/><circle cx="287.122" cy="177.659" r="5.90244" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="5"/><path d="M 242.4 142 Q 224.4 112 222 84" fill="none" stroke=' +
    '"#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle c' +
    'x="222" cy="78" r="13" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M ' +
    '256 142 Q 256 112 256 72" fill="none" stroke="#303030" stroke-width="5" stroke-linec' +
    'ap="round" stroke-linejoin="round"/><circle cx="256" cy="66" r="13" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="5"/><path d="M 269.6 142 Q 287.6 112 290 84" fill="non' +
    'e" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/' +
    '><circle cx="290" cy="78" r="13" fill="#FFFFFF" stroke="#303030" stroke-width="5"/>',
  ),
  mk('birds-parrot', 'طوطی', 'Parrot', 2,
    '<path d="M 309.585 379.425 C 380.211 335.82 384.643 341.494 420.104 311.352 C 432.21' +
    '9 292.75 426.013 284.807 423.058 281.024 C 420.103 277.242 413.897 269.299 392.916 2' +
    '76.554 C 355.092 303.669 359.524 309.343 300.128 367.322 Z" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="6" stroke-linejoin="round"/><path d="M 293.651 367.199 C 342.7' +
    '99 300.312 349.035 303.912 370.622 262.682 C 374.886 240.895 366.157 235.855 362 233' +
    '.455 C 357.843 231.055 349.114 226.015 332.378 240.602 C 307.465 279.912 313.701 283' +
    '.512 280.349 359.519 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-line' +
    'join="round"/><path d="M 231.651 359.519 C 198.299 283.512 204.535 279.912 179.622 2' +
    '40.602 C 162.886 226.015 154.157 231.055 150 233.455 C 145.843 235.855 137.114 240.8' +
    '95 141.378 262.682 C 162.965 303.912 169.201 300.312 218.349 367.199 Z" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 211.872 367' +
    '.322 C 152.476 309.343 156.908 303.669 119.084 276.554 C 98.1028 269.299 91.8969 277' +
    '.242 88.9417 281.024 C 85.9865 284.807 79.7807 292.75 91.8961 311.352 C 127.357 341.' +
    '494 131.789 335.82 202.415 379.425 Z" fill="#FFFFFF" stroke="#303030" stroke-width="' +
    '6" stroke-linejoin="round"/><path d="M 217.5 414 A 4.5 4.5 0 0 1 226.5 414 L 226.5 4' +
    '62 A 4.5 4.5 0 0 1 217.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 226 462 L 210 472 M 226 462 L 226 474 M 226 462 L 2' +
    '42 472" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-' +
    'linejoin="round"/><path d="M 285.5 414 A 4.5 4.5 0 0 1 294.5 414 L 294.5 462 A 4.5 4' +
    '.5 0 0 1 285.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejo' +
    'in="round"/><path d="M 286 462 L 270 472 M 286 462 L 286 474 M 286 462 L 302 472" fi' +
    'll="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="' +
    'round"/><ellipse cx="256" cy="330" rx="98" ry="90" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="7"/><ellipse cx="195.24" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="6"/><ellipse cx="190.24" cy="334" rx="19" ry="32" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="5"/><path d="M 183.24 340 Q 195.24 352 207.24 3' +
    '38" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-line' +
    'join="round"/><ellipse cx="316.76" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="6"/><ellipse cx="321.76" cy="334" rx="19" ry="32" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><path d="M 304.76 340 Q 316.76 352 328.76 338"' +
    ' fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoi' +
    'n="round"/><path d="M 202.1 300 C 177.6 340 207 388 256 392 C 305 388 334.4 340 309.' +
    '9 300 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><' +
    'circle cx="256" cy="176" r="82" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><c' +
    'ircle cx="222" cy="164" r="16" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ci' +
    'rcle cx="224" cy="167" r="9.92" fill="#303030" stroke="none"/><circle cx="228.72" cy' +
    '="158.56" r="4.16" fill="#FFFFFF" stroke="none"/><circle cx="290" cy="164" r="16" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="292" cy="167" r="9.92" f' +
    'ill="#303030" stroke="none"/><circle cx="296.72" cy="158.56" r="4.16" fill="#FFFFFF"' +
    ' stroke="none"/><path d="M 240 184 C 270 184 282 192 280 206 C 278 218 264 222 254 2' +
    '16 C 264 210 268 200 262 194 C 254 190 244 192 240 184 Z" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="6" stroke-linejoin="round"/><circle cx="198" cy="194" r="11" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="314" cy="194" r="11" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 256 110 C 256 76 264 62 274' +
    ' 52" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-lin' +
    'ejoin="round"/><path d="M 275.643 69.2143 C 287.669 47.5563 291.084 48.6947 294.513 ' +
    '35.3712 C 293.058 28.3527 288.277 26.7589 286 26 C 283.723 25.2411 278.942 23.6473 2' +
    '73.567 28.3888 C 268.316 41.1053 271.731 42.2437 268.357 66.7857 Z" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="5" stroke-linejoin="round"/>',
  ),
  mk('birds-grey-parrot', 'طوطی خاکستری', 'Grey Parrot', 2,
    '<path d="M 291.323 365.987 C 316.779 335.918 322.607 339.017 331.24 319.031 C 330.01' +
    '4 307.279 321.855 302.941 317.97 300.876 C 314.085 298.81 305.927 294.472 295.499 30' +
    '0.027 C 283.757 318.36 289.584 321.459 278.891 359.377 Z" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="6" stroke-linejoin="round"/><path d="M 263.04 358 C 271.4 319.5 ' +
    '278 319.5 276.24 297.8 C 269.64 288 260.4 288 256 288 C 251.6 288 242.36 288 235.76 ' +
    '297.8 C 234 319.5 240.6 319.5 248.96 358 Z" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="6" stroke-linejoin="round"/><path d="M 233.109 359.377 C 222.416 321.459 228.2' +
    '43 318.36 216.501 300.027 C 206.073 294.472 197.915 298.81 194.03 300.876 C 190.145 ' +
    '302.941 181.986 307.279 180.76 319.031 C 189.393 339.017 195.221 335.918 220.677 365' +
    '.987 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><p' +
    'ath d="M 217.5 414 A 4.5 4.5 0 0 1 226.5 414 L 226.5 462 A 4.5 4.5 0 0 1 217.5 462 Z' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d=' +
    '"M 226 462 L 210 472 M 226 462 L 226 474 M 226 462 L 242 472" fill="none" stroke="#3' +
    '03030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 2' +
    '85.5 414 A 4.5 4.5 0 0 1 294.5 414 L 294.5 462 A 4.5 4.5 0 0 1 285.5 462 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 286 462' +
    ' L 270 472 M 286 462 L 286 474 M 286 462 L 302 472" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="' +
    '330" rx="98" ry="90" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="' +
    '195.24" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><' +
    'ellipse cx="190.24" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="5"/><path d="M 183.24 340 Q 195.24 352 207.24 338" fill="none" stroke="#30303' +
    '0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="316' +
    '.76" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ell' +
    'ipse cx="321.76" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" stroke-wid' +
    'th="5"/><path d="M 304.76 340 Q 316.76 352 328.76 338" fill="none" stroke="#303030" ' +
    'stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="256" cy' +
    '="176" r="82" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="222" cy=' +
    '"164" r="16" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="224" cy="' +
    '167" r="9.92" fill="#303030" stroke="none"/><circle cx="228.72" cy="158.56" r="4.16"' +
    ' fill="#FFFFFF" stroke="none"/><circle cx="290" cy="164" r="16" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="6"/><circle cx="292" cy="167" r="9.92" fill="#303030" stro' +
    'ke="none"/><circle cx="296.72" cy="158.56" r="4.16" fill="#FFFFFF" stroke="none"/><p' +
    'ath d="M 240 184 C 270 184 282 192 280 206 C 278 218 264 222 254 216 C 264 210 268 2' +
    '00 262 194 C 254 190 244 192 240 184 Z" fill="#FFFFFF" stroke="#303030" stroke-width' +
    '="6" stroke-linejoin="round"/><circle cx="198" cy="194" r="11" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="5"/><circle cx="314" cy="194" r="11" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="5"/><circle cx="256" cy="214" r="30" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="5"/>',
  ),
  mk('birds-cockatoo', 'کاکادو', 'Cockatoo', 2,
    '<path d="M 291.323 365.987 C 316.779 335.918 322.607 339.017 331.24 319.031 C 330.01' +
    '4 307.279 321.855 302.941 317.97 300.876 C 314.085 298.81 305.927 294.472 295.499 30' +
    '0.027 C 283.757 318.36 289.584 321.459 278.891 359.377 Z" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="6" stroke-linejoin="round"/><path d="M 263.04 358 C 271.4 319.5 ' +
    '278 319.5 276.24 297.8 C 269.64 288 260.4 288 256 288 C 251.6 288 242.36 288 235.76 ' +
    '297.8 C 234 319.5 240.6 319.5 248.96 358 Z" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="6" stroke-linejoin="round"/><path d="M 233.109 359.377 C 222.416 321.459 228.2' +
    '43 318.36 216.501 300.027 C 206.073 294.472 197.915 298.81 194.03 300.876 C 190.145 ' +
    '302.941 181.986 307.279 180.76 319.031 C 189.393 339.017 195.221 335.918 220.677 365' +
    '.987 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><p' +
    'ath d="M 217.5 414 A 4.5 4.5 0 0 1 226.5 414 L 226.5 462 A 4.5 4.5 0 0 1 217.5 462 Z' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d=' +
    '"M 226 462 L 210 472 M 226 462 L 226 474 M 226 462 L 242 472" fill="none" stroke="#3' +
    '03030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 2' +
    '85.5 414 A 4.5 4.5 0 0 1 294.5 414 L 294.5 462 A 4.5 4.5 0 0 1 285.5 462 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 286 462' +
    ' L 270 472 M 286 462 L 286 474 M 286 462 L 302 472" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="' +
    '330" rx="98" ry="90" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="' +
    '195.24" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><' +
    'ellipse cx="190.24" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="5"/><path d="M 183.24 340 Q 195.24 352 207.24 338" fill="none" stroke="#30303' +
    '0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="316' +
    '.76" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ell' +
    'ipse cx="321.76" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" stroke-wid' +
    'th="5"/><path d="M 304.76 340 Q 316.76 352 328.76 338" fill="none" stroke="#303030" ' +
    'stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="256" cy' +
    '="176" r="82" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="222" cy=' +
    '"164" r="16" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="224" cy="' +
    '167" r="9.92" fill="#303030" stroke="none"/><circle cx="228.72" cy="158.56" r="4.16"' +
    ' fill="#FFFFFF" stroke="none"/><circle cx="290" cy="164" r="16" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="6"/><circle cx="292" cy="167" r="9.92" fill="#303030" stro' +
    'ke="none"/><circle cx="296.72" cy="158.56" r="4.16" fill="#FFFFFF" stroke="none"/><p' +
    'ath d="M 240 184 C 270 184 282 192 280 206 C 278 218 264 222 254 216 C 264 210 268 2' +
    '00 262 194 C 254 190 244 192 240 184 Z" fill="#FFFFFF" stroke="#303030" stroke-width' +
    '="6" stroke-linejoin="round"/><circle cx="198" cy="194" r="11" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="5"/><circle cx="314" cy="194" r="11" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="5"/><polygon points="220,108 238,66 256,108 274,66 292,108 3' +
    '10,66 328,108" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="rou' +
    'nd"/>',
  ),
  mk('birds-lovebird', 'مرغ عشق', 'Lovebird', 1,
    '<path d="M 291.323 365.987 C 316.779 335.918 322.607 339.017 331.24 319.031 C 330.01' +
    '4 307.279 321.855 302.941 317.97 300.876 C 314.085 298.81 305.927 294.472 295.499 30' +
    '0.027 C 283.757 318.36 289.584 321.459 278.891 359.377 Z" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="6" stroke-linejoin="round"/><path d="M 263.04 358 C 271.4 319.5 ' +
    '278 319.5 276.24 297.8 C 269.64 288 260.4 288 256 288 C 251.6 288 242.36 288 235.76 ' +
    '297.8 C 234 319.5 240.6 319.5 248.96 358 Z" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="6" stroke-linejoin="round"/><path d="M 233.109 359.377 C 222.416 321.459 228.2' +
    '43 318.36 216.501 300.027 C 206.073 294.472 197.915 298.81 194.03 300.876 C 190.145 ' +
    '302.941 181.986 307.279 180.76 319.031 C 189.393 339.017 195.221 335.918 220.677 365' +
    '.987 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><p' +
    'ath d="M 217.5 414 A 4.5 4.5 0 0 1 226.5 414 L 226.5 462 A 4.5 4.5 0 0 1 217.5 462 Z' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d=' +
    '"M 226 462 L 210 472 M 226 462 L 226 474 M 226 462 L 242 472" fill="none" stroke="#3' +
    '03030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 2' +
    '85.5 414 A 4.5 4.5 0 0 1 294.5 414 L 294.5 462 A 4.5 4.5 0 0 1 285.5 462 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 286 462' +
    ' L 270 472 M 286 462 L 286 474 M 286 462 L 302 472" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="' +
    '330" rx="98" ry="90" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="' +
    '195.24" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><' +
    'ellipse cx="190.24" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="5"/><path d="M 183.24 340 Q 195.24 352 207.24 338" fill="none" stroke="#30303' +
    '0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="316' +
    '.76" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ell' +
    'ipse cx="321.76" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" stroke-wid' +
    'th="5"/><path d="M 304.76 340 Q 316.76 352 328.76 338" fill="none" stroke="#303030" ' +
    'stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 256 364 ' +
    'C 226 336 240 304 256 324 C 272 304 286 336 256 364 Z" fill="#FFFFFF" stroke="#30303' +
    '0" stroke-width="4" stroke-linejoin="round"/><circle cx="256" cy="176" r="82" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="7"/><path d="M 211 164 Q 222 154 233 164" fi' +
    'll="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="' +
    'round"/><path d="M 279 164 Q 290 154 301 164" fill="none" stroke="#303030" stroke-wi' +
    'dth="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M 240 184 C 270 184' +
    ' 282 192 280 206 C 278 218 264 222 254 216 C 264 210 268 200 262 194 C 254 190 244 1' +
    '92 240 184 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="roun' +
    'd"/><circle cx="198" cy="194" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="5' +
    '"/><circle cx="314" cy="194" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="5"' +
    '/>',
  ),
  mk('birds-macaw', 'ماکاو', 'Macaw', 3,
    '<path d="M 309.585 379.425 C 380.211 335.82 384.643 341.494 420.104 311.352 C 432.21' +
    '9 292.75 426.013 284.807 423.058 281.024 C 420.103 277.242 413.897 269.299 392.916 2' +
    '76.554 C 355.092 303.669 359.524 309.343 300.128 367.322 Z" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="6" stroke-linejoin="round"/><path d="M 293.651 367.199 C 342.7' +
    '99 300.312 349.035 303.912 370.622 262.682 C 374.886 240.895 366.157 235.855 362 233' +
    '.455 C 357.843 231.055 349.114 226.015 332.378 240.602 C 307.465 279.912 313.701 283' +
    '.512 280.349 359.519 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-line' +
    'join="round"/><path d="M 231.651 359.519 C 198.299 283.512 204.535 279.912 179.622 2' +
    '40.602 C 162.886 226.015 154.157 231.055 150 233.455 C 145.843 235.855 137.114 240.8' +
    '95 141.378 262.682 C 162.965 303.912 169.201 300.312 218.349 367.199 Z" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 211.872 367' +
    '.322 C 152.476 309.343 156.908 303.669 119.084 276.554 C 98.1028 269.299 91.8969 277' +
    '.242 88.9417 281.024 C 85.9865 284.807 79.7807 292.75 91.8961 311.352 C 127.357 341.' +
    '494 131.789 335.82 202.415 379.425 Z" fill="#FFFFFF" stroke="#303030" stroke-width="' +
    '6" stroke-linejoin="round"/><path d="M 217.5 414 A 4.5 4.5 0 0 1 226.5 414 L 226.5 4' +
    '62 A 4.5 4.5 0 0 1 217.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 226 462 L 210 472 M 226 462 L 226 474 M 226 462 L 2' +
    '42 472" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-' +
    'linejoin="round"/><path d="M 285.5 414 A 4.5 4.5 0 0 1 294.5 414 L 294.5 462 A 4.5 4' +
    '.5 0 0 1 285.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejo' +
    'in="round"/><path d="M 286 462 L 270 472 M 286 462 L 286 474 M 286 462 L 302 472" fi' +
    'll="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="' +
    'round"/><ellipse cx="256" cy="330" rx="98" ry="90" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="7"/><ellipse cx="195.24" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="6"/><ellipse cx="190.24" cy="334" rx="19" ry="32" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="5"/><path d="M 183.24 340 Q 195.24 352 207.24 3' +
    '38" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-line' +
    'join="round"/><ellipse cx="316.76" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="6"/><ellipse cx="321.76" cy="334" rx="19" ry="32" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><path d="M 304.76 340 Q 316.76 352 328.76 338"' +
    ' fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoi' +
    'n="round"/><path d="M 226 286 C 232 316 230 346 236 374" fill="none" stroke="#303030' +
    '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 286 28' +
    '6 C 280 316 282 346 276 374" fill="none" stroke="#303030" stroke-width="4" stroke-li' +
    'necap="round" stroke-linejoin="round"/><circle cx="256" cy="176" r="82" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="7"/><circle cx="222" cy="164" r="16" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="6"/><circle cx="224" cy="167" r="9.92" fill="#30303' +
    '0" stroke="none"/><circle cx="228.72" cy="158.56" r="4.16" fill="#FFFFFF" stroke="no' +
    'ne"/><circle cx="290" cy="164" r="16" fill="#FFFFFF" stroke="#303030" stroke-width="' +
    '6"/><circle cx="292" cy="167" r="9.92" fill="#303030" stroke="none"/><circle cx="296' +
    '.72" cy="158.56" r="4.16" fill="#FFFFFF" stroke="none"/><path d="M 240 184 C 270 184' +
    ' 282 192 280 206 C 278 218 264 222 254 216 C 264 210 268 200 262 194 C 254 190 244 1' +
    '92 240 184 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="roun' +
    'd"/><circle cx="198" cy="194" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="5' +
    '"/><circle cx="314" cy="194" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="5"' +
    '/><circle cx="238" cy="102" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/' +
    '><circle cx="256" cy="102" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/>' +
    '<circle cx="274" cy="102" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/>',
  ),
  mk('birds-owl', 'جغد', 'Owl', 1,
    '<path d="M 221.5 420 A 4.5 4.5 0 0 1 230.5 420 L 230.5 462 A 4.5 4.5 0 0 1 221.5 462' +
    ' Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path ' +
    'd="M 230 462 L 214 472 M 230 462 L 230 474 M 230 462 L 246 472" fill="none" stroke="' +
    '#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M' +
    ' 281.5 420 A 4.5 4.5 0 0 1 290.5 420 L 290.5 462 A 4.5 4.5 0 0 1 281.5 462 Z" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 282 4' +
    '62 L 266 472 M 282 462 L 282 474 M 282 462 L 298 472" fill="none" stroke="#303030" s' +
    'troke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy' +
    '="330" rx="100" ry="96" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse c' +
    'x="170" cy="330" rx="25.5" ry="40.8" fill="#FFFFFF" stroke="#303030" stroke-width="6' +
    '"/><ellipse cx="165.75" cy="336.8" rx="16.15" ry="27.2" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="5"/><path d="M 159.8 341.9 Q 170 352.1 180.2 340.2" fill="none" st' +
    'roke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ell' +
    'ipse cx="342" cy="330" rx="25.5" ry="40.8" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="6"/><ellipse cx="346.25" cy="336.8" rx="16.15" ry="27.2" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="5"/><path d="M 331.8 341.9 Q 342 352.1 352.2 340.2" fill="no' +
    'ne" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"' +
    '/><circle cx="256" cy="186" r="88" fill="#FFFFFF" stroke="#303030" stroke-width="7"/' +
    '><path d="M 207.883 104.507 C 201.493 74.1333 205.133 72.7333 197.963 56.9866 C 191.' +
    '523 51.1066 186.427 53.0667 184 54 C 181.573 54.9333 176.477 56.8934 175.637 65.5734' +
    ' C 180.867 82.0667 184.507 80.6667 200.117 107.493 Z" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="5" stroke-linejoin="round"/><path d="M 311.883 107.493 C 327.493 80.' +
    '6667 331.133 82.0667 336.363 65.5734 C 335.523 56.8934 330.427 54.9333 328 54 C 325.' +
    '573 53.0667 320.477 51.1066 314.037 56.9866 C 306.867 72.7333 310.507 74.1333 304.11' +
    '7 104.507 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round' +
    '"/><circle cx="219.512" cy="163.122" r="23.1805" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="6"/><circle cx="221.512" cy="166.122" r="14.3719" fill="#303030" stroke="' +
    'none"/><circle cx="229.248" cy="155.241" r="6.02693" fill="#FFFFFF" stroke="none"/><' +
    'circle cx="292.488" cy="163.122" r="23.1805" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="6"/><circle cx="294.488" cy="166.122" r="14.3719" fill="#303030" stroke="none' +
    '"/><circle cx="302.224" cy="155.241" r="6.02693" fill="#FFFFFF" stroke="none"/><poly' +
    'gon points="245.268,186.732 266.732,186.732 256,208.195" fill="#FFFFFF" stroke="#303' +
    '030" stroke-width="5" stroke-linejoin="round"/><circle cx="193.756" cy="195.317" r="' +
    '11.8049" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="318.244" cy="' +
    '195.317" r="11.8049" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 21' +
    '6 306 L 256 340 L 296 306" fill="none" stroke="#303030" stroke-width="5" stroke-line' +
    'cap="round" stroke-linejoin="round"/><path d="M 228 350 L 256 378 L 284 350" fill="n' +
    'one" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round' +
    '"/>',
  ),
  mk('birds-snowy-owl', 'جغد برفی', 'Snowy Owl', 2,
    '<path d="M 221.5 420 A 4.5 4.5 0 0 1 230.5 420 L 230.5 462 A 4.5 4.5 0 0 1 221.5 462' +
    ' Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path ' +
    'd="M 230 462 L 214 472 M 230 462 L 230 474 M 230 462 L 246 472" fill="none" stroke="' +
    '#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M' +
    ' 281.5 420 A 4.5 4.5 0 0 1 290.5 420 L 290.5 462 A 4.5 4.5 0 0 1 281.5 462 Z" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 282 4' +
    '62 L 266 472 M 282 462 L 282 474 M 282 462 L 298 472" fill="none" stroke="#303030" s' +
    'troke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy' +
    '="330" rx="100" ry="96" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse c' +
    'x="170" cy="330" rx="25.5" ry="40.8" fill="#FFFFFF" stroke="#303030" stroke-width="6' +
    '"/><ellipse cx="165.75" cy="336.8" rx="16.15" ry="27.2" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="5"/><path d="M 159.8 341.9 Q 170 352.1 180.2 340.2" fill="none" st' +
    'roke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ell' +
    'ipse cx="342" cy="330" rx="25.5" ry="40.8" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="6"/><ellipse cx="346.25" cy="336.8" rx="16.15" ry="27.2" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="5"/><path d="M 331.8 341.9 Q 342 352.1 352.2 340.2" fill="no' +
    'ne" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"' +
    '/><circle cx="256" cy="186" r="88" fill="#FFFFFF" stroke="#303030" stroke-width="7"/' +
    '><circle cx="219.512" cy="163.122" r="23.1805" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="6"/><circle cx="221.512" cy="166.122" r="14.3719" fill="#303030" stroke="no' +
    'ne"/><circle cx="229.248" cy="155.241" r="6.02693" fill="#FFFFFF" stroke="none"/><ci' +
    'rcle cx="292.488" cy="163.122" r="23.1805" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="6"/><circle cx="294.488" cy="166.122" r="14.3719" fill="#303030" stroke="none"/' +
    '><circle cx="302.224" cy="155.241" r="6.02693" fill="#FFFFFF" stroke="none"/><polygo' +
    'n points="245.268,186.732 266.732,186.732 256,208.195" fill="#FFFFFF" stroke="#30303' +
    '0" stroke-width="5" stroke-linejoin="round"/><circle cx="193.756" cy="195.317" r="11' +
    '.8049" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="318.244" cy="19' +
    '5.317" r="11.8049" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 216 ' +
    '306 L 256 340 L 296 306" fill="none" stroke="#303030" stroke-width="5" stroke-lineca' +
    'p="round" stroke-linejoin="round"/><path d="M 228 350 L 256 378 L 284 350" fill="non' +
    'e" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/' +
    '><circle cx="200" cy="250" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="4"/>' +
    '<circle cx="312" cy="250" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><' +
    'circle cx="256" cy="300" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="4"/>',
  ),
  mk('birds-eagle', 'عقاب', 'Eagle', 2,
    '<path d="M 303.207 373.529 C 347.293 338.724 354.187 344.509 372.275 319.219 C 374.3' +
    '8 302.71 364.728 294.611 360.132 290.754 C 355.535 286.897 345.883 278.798 329.99 28' +
    '3.737 C 308.225 305.942 315.119 311.727 288.499 361.187 Z" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="6" stroke-linejoin="round"/><path d="M 280.314 361.511 C 304.68' +
    '1 310.902 313.414 313.08 318.585 282.42 C 313.239 266.658 301.013 263.61 295.191 262' +
    '.159 C 289.37 260.707 277.144 257.659 265.024 269.066 C 255.196 298.564 263.929 300.' +
    '742 261.684 356.866 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linej' +
    'oin="round"/><path d="M 250.316 356.866 C 248.071 300.742 256.804 298.564 246.976 26' +
    '9.066 C 234.856 257.659 222.63 260.707 216.809 262.159 C 210.987 263.61 198.761 266.' +
    '658 193.415 282.42 C 198.586 313.08 207.319 310.902 231.686 361.511 Z" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 223.501 361.' +
    '187 C 196.881 311.727 203.775 305.942 182.01 283.737 C 166.117 278.798 156.465 286.8' +
    '97 151.868 290.754 C 147.272 294.611 137.62 302.71 139.725 319.219 C 157.813 344.509' +
    ' 164.707 338.724 208.793 373.529 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    ' stroke-linejoin="round"/><path d="M 221.5 414 A 4.5 4.5 0 0 1 230.5 414 L 230.5 462' +
    ' A 4.5 4.5 0 0 1 221.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" strok' +
    'e-linejoin="round"/><path d="M 230 462 L 214 472 M 230 462 L 230 474 M 230 462 L 246' +
    ' 472" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-li' +
    'nejoin="round"/><path d="M 281.5 414 A 4.5 4.5 0 0 1 290.5 414 L 290.5 462 A 4.5 4.5' +
    ' 0 0 1 281.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><path d="M 282 462 L 266 472 M 282 462 L 282 474 M 282 462 L 298 472" fill' +
    '="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="ro' +
    'und"/><ellipse cx="256" cy="330" rx="94" ry="88" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="7"/><ellipse cx="174" cy="324" rx="28.5" ry="45.6" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="6"/><ellipse cx="169.25" cy="331.6" rx="18.05" ry="30.4" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 162.6 337.3 Q 174 348.7 18' +
    '5.4 335.4" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stro' +
    'ke-linejoin="round"/><ellipse cx="338" cy="324" rx="28.5" ry="45.6" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="6"/><ellipse cx="342.75" cy="331.6" rx="18.05" ry="30.' +
    '4" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 326.6 337.3 Q 338 34' +
    '8.7 349.4 335.4" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round' +
    '" stroke-linejoin="round"/><circle cx="256" cy="178" r="80" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="7"/><circle cx="222.829" cy="164.293" r="15.6098" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="6"/><circle cx="224.829" cy="167.293" r="9.67805" ' +
    'fill="#303030" stroke="none"/><circle cx="229.385" cy="158.985" r="4.05854" fill="#F' +
    'FFFFF" stroke="none"/><circle cx="289.171" cy="164.293" r="15.6098" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="6"/><circle cx="291.171" cy="167.293" r="9.67805" fill' +
    '="#303030" stroke="none"/><circle cx="295.727" cy="158.985" r="4.05854" fill="#FFFFF' +
    'F" stroke="none"/><path d="M 240.39 183.805 C 269.659 183.805 281.366 191.61 279.415' +
    ' 205.268 C 277.463 216.976 263.805 220.878 254.049 215.024 C 263.805 209.171 267.707' +
    ' 199.415 261.854 193.561 C 254.049 189.659 244.293 191.61 240.39 183.805 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="199.41' +
    '5" cy="193.561" r="10.7317" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circl' +
    'e cx="312.585" cy="193.561" r="10.7317" fill="#FFFFFF" stroke="#303030" stroke-width' +
    '="5"/><path d="M 204 146 L 242 156" fill="none" stroke="#303030" stroke-width="7" st' +
    'roke-linecap="round" stroke-linejoin="round"/><path d="M 308 146 L 270 156" fill="no' +
    'ne" stroke="#303030" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"' +
    '/>',
  ),
  mk('birds-bald-eagle', 'عقاب سرسفید', 'Bald Eagle', 2,
    '<path d="M 303.207 373.529 C 347.293 338.724 354.187 344.509 372.275 319.219 C 374.3' +
    '8 302.71 364.728 294.611 360.132 290.754 C 355.535 286.897 345.883 278.798 329.99 28' +
    '3.737 C 308.225 305.942 315.119 311.727 288.499 361.187 Z" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="6" stroke-linejoin="round"/><path d="M 280.314 361.511 C 304.68' +
    '1 310.902 313.414 313.08 318.585 282.42 C 313.239 266.658 301.013 263.61 295.191 262' +
    '.159 C 289.37 260.707 277.144 257.659 265.024 269.066 C 255.196 298.564 263.929 300.' +
    '742 261.684 356.866 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linej' +
    'oin="round"/><path d="M 250.316 356.866 C 248.071 300.742 256.804 298.564 246.976 26' +
    '9.066 C 234.856 257.659 222.63 260.707 216.809 262.159 C 210.987 263.61 198.761 266.' +
    '658 193.415 282.42 C 198.586 313.08 207.319 310.902 231.686 361.511 Z" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 223.501 361.' +
    '187 C 196.881 311.727 203.775 305.942 182.01 283.737 C 166.117 278.798 156.465 286.8' +
    '97 151.868 290.754 C 147.272 294.611 137.62 302.71 139.725 319.219 C 157.813 344.509' +
    ' 164.707 338.724 208.793 373.529 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    ' stroke-linejoin="round"/><path d="M 221.5 414 A 4.5 4.5 0 0 1 230.5 414 L 230.5 462' +
    ' A 4.5 4.5 0 0 1 221.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" strok' +
    'e-linejoin="round"/><path d="M 230 462 L 214 472 M 230 462 L 230 474 M 230 462 L 246' +
    ' 472" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-li' +
    'nejoin="round"/><path d="M 281.5 414 A 4.5 4.5 0 0 1 290.5 414 L 290.5 462 A 4.5 4.5' +
    ' 0 0 1 281.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><path d="M 282 462 L 266 472 M 282 462 L 282 474 M 282 462 L 298 472" fill' +
    '="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="ro' +
    'und"/><ellipse cx="256" cy="330" rx="94" ry="88" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="7"/><ellipse cx="174" cy="324" rx="28.5" ry="45.6" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="6"/><ellipse cx="169.25" cy="331.6" rx="18.05" ry="30.4" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 162.6 337.3 Q 174 348.7 18' +
    '5.4 335.4" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stro' +
    'ke-linejoin="round"/><ellipse cx="338" cy="324" rx="28.5" ry="45.6" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="6"/><ellipse cx="342.75" cy="331.6" rx="18.05" ry="30.' +
    '4" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 326.6 337.3 Q 338 34' +
    '8.7 349.4 335.4" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round' +
    '" stroke-linejoin="round"/><circle cx="256" cy="178" r="80" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="7"/><circle cx="222.829" cy="164.293" r="15.6098" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="6"/><circle cx="224.829" cy="167.293" r="9.67805" ' +
    'fill="#303030" stroke="none"/><circle cx="229.385" cy="158.985" r="4.05854" fill="#F' +
    'FFFFF" stroke="none"/><circle cx="289.171" cy="164.293" r="15.6098" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="6"/><circle cx="291.171" cy="167.293" r="9.67805" fill' +
    '="#303030" stroke="none"/><circle cx="295.727" cy="158.985" r="4.05854" fill="#FFFFF' +
    'F" stroke="none"/><path d="M 240.39 183.805 C 269.659 183.805 281.366 191.61 279.415' +
    ' 205.268 C 277.463 216.976 263.805 220.878 254.049 215.024 C 263.805 209.171 267.707' +
    ' 199.415 261.854 193.561 C 254.049 189.659 244.293 191.61 240.39 183.805 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="199.41' +
    '5" cy="193.561" r="10.7317" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circl' +
    'e cx="312.585" cy="193.561" r="10.7317" fill="#FFFFFF" stroke="#303030" stroke-width' +
    '="5"/><path d="M 204 146 L 242 156" fill="none" stroke="#303030" stroke-width="7" st' +
    'roke-linecap="round" stroke-linejoin="round"/><path d="M 308 146 L 270 156" fill="no' +
    'ne" stroke="#303030" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"' +
    '/><circle cx="256" cy="178" r="62" fill="#FFFFFF" stroke="#303030" stroke-width="5"/' +
    '>',
  ),
  mk('birds-osprey', 'عقاب ماهی‌گیر', 'Osprey', 2,
    '<path d="M 295.314 368.159 C 330.487 330.038 338.281 334.538 350.462 308.639 C 349.1' +
    '08 292.985 338.196 286.685 333 283.685 C 327.804 280.685 316.892 274.385 302.658 281' +
    '.039 C 286.319 304.538 294.113 309.038 278.686 358.559 Z" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="6" stroke-linejoin="round"/><path d="M 265.6 358 C 277 307.4 286' +
    ' 307.4 283.6 278.88 C 274.6 266 262 266 256 266 C 250 266 237.4 266 228.4 278.88 C 2' +
    '26 307.4 235 307.4 246.4 358 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 233.314 358.559 C 217.887 309.038 225.681 304.538 2' +
    '09.342 281.039 C 195.108 274.385 184.196 280.685 179 283.685 C 173.804 286.685 162.8' +
    '92 292.985 161.538 308.639 C 173.719 334.538 181.513 330.038 216.686 368.159 Z" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 221' +
    '.5 414 A 4.5 4.5 0 0 1 230.5 414 L 230.5 462 A 4.5 4.5 0 0 1 221.5 462 Z" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 230 462 L' +
    ' 214 472 M 230 462 L 230 474 M 230 462 L 246 472" fill="none" stroke="#303030" strok' +
    'e-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 281.5 414 A 4' +
    '.5 4.5 0 0 1 290.5 414 L 290.5 462 A 4.5 4.5 0 0 1 281.5 462 Z" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 282 462 L 266 472 M' +
    ' 282 462 L 282 474 M 282 462 L 298 472" fill="none" stroke="#303030" stroke-width="4' +
    '" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="330" rx="94"' +
    ' ry="88" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="174" cy="324' +
    '" rx="28.5" ry="45.6" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ellipse cx=' +
    '"169.25" cy="331.6" rx="18.05" ry="30.4" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="5"/><path d="M 162.6 337.3 Q 174 348.7 185.4 335.4" fill="none" stroke="#303030" ' +
    'stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="338" c' +
    'y="324" rx="28.5" ry="45.6" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ellip' +
    'se cx="342.75" cy="331.6" rx="18.05" ry="30.4" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="5"/><path d="M 326.6 337.3 Q 338 348.7 349.4 335.4" fill="none" stroke="#30' +
    '3030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="2' +
    '56" cy="178" r="80" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="22' +
    '2.829" cy="164.293" r="15.6098" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><c' +
    'ircle cx="224.829" cy="167.293" r="9.67805" fill="#303030" stroke="none"/><circle cx' +
    '="229.385" cy="158.985" r="4.05854" fill="#FFFFFF" stroke="none"/><circle cx="289.17' +
    '1" cy="164.293" r="15.6098" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circl' +
    'e cx="291.171" cy="167.293" r="9.67805" fill="#303030" stroke="none"/><circle cx="29' +
    '5.727" cy="158.985" r="4.05854" fill="#FFFFFF" stroke="none"/><path d="M 240.39 183.' +
    '805 C 269.659 183.805 281.366 191.61 279.415 205.268 C 277.463 216.976 263.805 220.8' +
    '78 254.049 215.024 C 263.805 209.171 267.707 199.415 261.854 193.561 C 254.049 189.6' +
    '59 244.293 191.61 240.39 183.805 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    ' stroke-linejoin="round"/><circle cx="199.415" cy="193.561" r="10.7317" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><circle cx="312.585" cy="193.561" r="10.7317" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 204 146 L 242 156" fill' +
    '="none" stroke="#303030" stroke-width="7" stroke-linecap="round" stroke-linejoin="ro' +
    'und"/><path d="M 308 146 L 270 156" fill="none" stroke="#303030" stroke-width="7" st' +
    'roke-linecap="round" stroke-linejoin="round"/><path d="M 216 156 C 232 142 280 142 2' +
    '96 156" fill="none" stroke="#303030" stroke-width="6" stroke-linecap="round" stroke-' +
    'linejoin="round"/>',
  ),
  mk('birds-falcon', 'شاهین', 'Falcon', 2,
    '<path d="M 295.314 368.159 C 330.487 330.038 338.281 334.538 350.462 308.639 C 349.1' +
    '08 292.985 338.196 286.685 333 283.685 C 327.804 280.685 316.892 274.385 302.658 281' +
    '.039 C 286.319 304.538 294.113 309.038 278.686 358.559 Z" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="6" stroke-linejoin="round"/><path d="M 265.6 358 C 277 307.4 286' +
    ' 307.4 283.6 278.88 C 274.6 266 262 266 256 266 C 250 266 237.4 266 228.4 278.88 C 2' +
    '26 307.4 235 307.4 246.4 358 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 233.314 358.559 C 217.887 309.038 225.681 304.538 2' +
    '09.342 281.039 C 195.108 274.385 184.196 280.685 179 283.685 C 173.804 286.685 162.8' +
    '92 292.985 161.538 308.639 C 173.719 334.538 181.513 330.038 216.686 368.159 Z" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 221' +
    '.5 414 A 4.5 4.5 0 0 1 230.5 414 L 230.5 462 A 4.5 4.5 0 0 1 221.5 462 Z" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 230 462 L' +
    ' 214 472 M 230 462 L 230 474 M 230 462 L 246 472" fill="none" stroke="#303030" strok' +
    'e-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 281.5 414 A 4' +
    '.5 4.5 0 0 1 290.5 414 L 290.5 462 A 4.5 4.5 0 0 1 281.5 462 Z" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 282 462 L 266 472 M' +
    ' 282 462 L 282 474 M 282 462 L 298 472" fill="none" stroke="#303030" stroke-width="4' +
    '" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="330" rx="94"' +
    ' ry="88" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="174" cy="324' +
    '" rx="28.5" ry="45.6" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ellipse cx=' +
    '"169.25" cy="331.6" rx="18.05" ry="30.4" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="5"/><path d="M 162.6 337.3 Q 174 348.7 185.4 335.4" fill="none" stroke="#303030" ' +
    'stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="338" c' +
    'y="324" rx="28.5" ry="45.6" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ellip' +
    'se cx="342.75" cy="331.6" rx="18.05" ry="30.4" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="5"/><path d="M 326.6 337.3 Q 338 348.7 349.4 335.4" fill="none" stroke="#30' +
    '3030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="2' +
    '56" cy="178" r="80" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="22' +
    '2.829" cy="164.293" r="15.6098" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><c' +
    'ircle cx="224.829" cy="167.293" r="9.67805" fill="#303030" stroke="none"/><circle cx' +
    '="229.385" cy="158.985" r="4.05854" fill="#FFFFFF" stroke="none"/><circle cx="289.17' +
    '1" cy="164.293" r="15.6098" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circl' +
    'e cx="291.171" cy="167.293" r="9.67805" fill="#303030" stroke="none"/><circle cx="29' +
    '5.727" cy="158.985" r="4.05854" fill="#FFFFFF" stroke="none"/><path d="M 240.39 183.' +
    '805 C 269.659 183.805 281.366 191.61 279.415 205.268 C 277.463 216.976 263.805 220.8' +
    '78 254.049 215.024 C 263.805 209.171 267.707 199.415 261.854 193.561 C 254.049 189.6' +
    '59 244.293 191.61 240.39 183.805 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    ' stroke-linejoin="round"/><circle cx="199.415" cy="193.561" r="10.7317" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><circle cx="312.585" cy="193.561" r="10.7317" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 204 146 L 242 156" fill' +
    '="none" stroke="#303030" stroke-width="7" stroke-linecap="round" stroke-linejoin="ro' +
    'und"/><path d="M 308 146 L 270 156" fill="none" stroke="#303030" stroke-width="7" st' +
    'roke-linecap="round" stroke-linejoin="round"/><path d="M 226 246 L 240 274 L 226 296' +
    '" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejo' +
    'in="round"/><path d="M 286 246 L 272 274 L 286 296" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('birds-sparrowhawk', 'قرقی', 'Sparrowhawk', 2,
    '<path d="M 303.207 373.529 C 347.293 338.724 354.187 344.509 372.275 319.219 C 374.3' +
    '8 302.71 364.728 294.611 360.132 290.754 C 355.535 286.897 345.883 278.798 329.99 28' +
    '3.737 C 308.225 305.942 315.119 311.727 288.499 361.187 Z" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="6" stroke-linejoin="round"/><path d="M 280.314 361.511 C 304.68' +
    '1 310.902 313.414 313.08 318.585 282.42 C 313.239 266.658 301.013 263.61 295.191 262' +
    '.159 C 289.37 260.707 277.144 257.659 265.024 269.066 C 255.196 298.564 263.929 300.' +
    '742 261.684 356.866 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linej' +
    'oin="round"/><path d="M 250.316 356.866 C 248.071 300.742 256.804 298.564 246.976 26' +
    '9.066 C 234.856 257.659 222.63 260.707 216.809 262.159 C 210.987 263.61 198.761 266.' +
    '658 193.415 282.42 C 198.586 313.08 207.319 310.902 231.686 361.511 Z" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 223.501 361.' +
    '187 C 196.881 311.727 203.775 305.942 182.01 283.737 C 166.117 278.798 156.465 286.8' +
    '97 151.868 290.754 C 147.272 294.611 137.62 302.71 139.725 319.219 C 157.813 344.509' +
    ' 164.707 338.724 208.793 373.529 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    ' stroke-linejoin="round"/><path d="M 221.5 414 A 4.5 4.5 0 0 1 230.5 414 L 230.5 462' +
    ' A 4.5 4.5 0 0 1 221.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" strok' +
    'e-linejoin="round"/><path d="M 230 462 L 214 472 M 230 462 L 230 474 M 230 462 L 246' +
    ' 472" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-li' +
    'nejoin="round"/><path d="M 281.5 414 A 4.5 4.5 0 0 1 290.5 414 L 290.5 462 A 4.5 4.5' +
    ' 0 0 1 281.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><path d="M 282 462 L 266 472 M 282 462 L 282 474 M 282 462 L 298 472" fill' +
    '="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="ro' +
    'und"/><ellipse cx="256" cy="330" rx="94" ry="88" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="7"/><ellipse cx="174" cy="324" rx="24" ry="38.4" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="6"/><ellipse cx="170" cy="330.4" rx="15.2" ry="25.6" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="5"/><path d="M 164.4 335.2 Q 174 344.8 183.6 33' +
    '3.6" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-lin' +
    'ejoin="round"/><ellipse cx="338" cy="324" rx="24" ry="38.4" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="6"/><ellipse cx="342" cy="330.4" rx="15.2" ry="25.6" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="5"/><path d="M 328.4 335.2 Q 338 344.8 347.6 33' +
    '3.6" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-lin' +
    'ejoin="round"/><circle cx="256" cy="178" r="80" fill="#FFFFFF" stroke="#303030" stro' +
    'ke-width="7"/><circle cx="222.829" cy="164.293" r="15.6098" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="6"/><circle cx="224.829" cy="167.293" r="9.67805" fill="#30303' +
    '0" stroke="none"/><circle cx="229.385" cy="158.985" r="4.05854" fill="#FFFFFF" strok' +
    'e="none"/><circle cx="289.171" cy="164.293" r="15.6098" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="6"/><circle cx="291.171" cy="167.293" r="9.67805" fill="#303030" s' +
    'troke="none"/><circle cx="295.727" cy="158.985" r="4.05854" fill="#FFFFFF" stroke="n' +
    'one"/><path d="M 240.39 183.805 C 269.659 183.805 281.366 191.61 279.415 205.268 C 2' +
    '77.463 216.976 263.805 220.878 254.049 215.024 C 263.805 209.171 267.707 199.415 261' +
    '.854 193.561 C 254.049 189.659 244.293 191.61 240.39 183.805 Z" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="199.415" cy="193.5' +
    '61" r="10.7317" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="312.58' +
    '5" cy="193.561" r="10.7317" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path ' +
    'd="M 204 146 L 242 156" fill="none" stroke="#303030" stroke-width="7" stroke-linecap' +
    '="round" stroke-linejoin="round"/><path d="M 308 146 L 270 156" fill="none" stroke="' +
    '#303030" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx' +
    '="226" cy="350" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx=' +
    '"286" cy="350" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="4"/>',
  ),
  mk('birds-goshawk', 'باز', 'Goshawk', 2,
    '<path d="M 303.207 373.529 C 347.293 338.724 354.187 344.509 372.275 319.219 C 374.3' +
    '8 302.71 364.728 294.611 360.132 290.754 C 355.535 286.897 345.883 278.798 329.99 28' +
    '3.737 C 308.225 305.942 315.119 311.727 288.499 361.187 Z" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="6" stroke-linejoin="round"/><path d="M 280.314 361.511 C 304.68' +
    '1 310.902 313.414 313.08 318.585 282.42 C 313.239 266.658 301.013 263.61 295.191 262' +
    '.159 C 289.37 260.707 277.144 257.659 265.024 269.066 C 255.196 298.564 263.929 300.' +
    '742 261.684 356.866 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linej' +
    'oin="round"/><path d="M 250.316 356.866 C 248.071 300.742 256.804 298.564 246.976 26' +
    '9.066 C 234.856 257.659 222.63 260.707 216.809 262.159 C 210.987 263.61 198.761 266.' +
    '658 193.415 282.42 C 198.586 313.08 207.319 310.902 231.686 361.511 Z" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 223.501 361.' +
    '187 C 196.881 311.727 203.775 305.942 182.01 283.737 C 166.117 278.798 156.465 286.8' +
    '97 151.868 290.754 C 147.272 294.611 137.62 302.71 139.725 319.219 C 157.813 344.509' +
    ' 164.707 338.724 208.793 373.529 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    ' stroke-linejoin="round"/><path d="M 221.5 414 A 4.5 4.5 0 0 1 230.5 414 L 230.5 462' +
    ' A 4.5 4.5 0 0 1 221.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" strok' +
    'e-linejoin="round"/><path d="M 230 462 L 214 472 M 230 462 L 230 474 M 230 462 L 246' +
    ' 472" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-li' +
    'nejoin="round"/><path d="M 281.5 414 A 4.5 4.5 0 0 1 290.5 414 L 290.5 462 A 4.5 4.5' +
    ' 0 0 1 281.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><path d="M 282 462 L 266 472 M 282 462 L 282 474 M 282 462 L 298 472" fill' +
    '="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="ro' +
    'und"/><ellipse cx="256" cy="330" rx="94" ry="88" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="7"/><ellipse cx="174" cy="324" rx="28.5" ry="45.6" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="6"/><ellipse cx="169.25" cy="331.6" rx="18.05" ry="30.4" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 162.6 337.3 Q 174 348.7 18' +
    '5.4 335.4" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stro' +
    'ke-linejoin="round"/><ellipse cx="338" cy="324" rx="28.5" ry="45.6" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="6"/><ellipse cx="342.75" cy="331.6" rx="18.05" ry="30.' +
    '4" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 326.6 337.3 Q 338 34' +
    '8.7 349.4 335.4" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round' +
    '" stroke-linejoin="round"/><circle cx="256" cy="178" r="80" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="7"/><circle cx="222.829" cy="164.293" r="15.6098" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="6"/><circle cx="224.829" cy="167.293" r="9.67805" ' +
    'fill="#303030" stroke="none"/><circle cx="229.385" cy="158.985" r="4.05854" fill="#F' +
    'FFFFF" stroke="none"/><circle cx="289.171" cy="164.293" r="15.6098" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="6"/><circle cx="291.171" cy="167.293" r="9.67805" fill' +
    '="#303030" stroke="none"/><circle cx="295.727" cy="158.985" r="4.05854" fill="#FFFFF' +
    'F" stroke="none"/><path d="M 240.39 183.805 C 269.659 183.805 281.366 191.61 279.415' +
    ' 205.268 C 277.463 216.976 263.805 220.878 254.049 215.024 C 263.805 209.171 267.707' +
    ' 199.415 261.854 193.561 C 254.049 189.659 244.293 191.61 240.39 183.805 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="199.41' +
    '5" cy="193.561" r="10.7317" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circl' +
    'e cx="312.585" cy="193.561" r="10.7317" fill="#FFFFFF" stroke="#303030" stroke-width' +
    '="5"/><path d="M 204 146 L 242 156" fill="none" stroke="#303030" stroke-width="7" st' +
    'roke-linecap="round" stroke-linejoin="round"/><path d="M 308 146 L 270 156" fill="no' +
    'ne" stroke="#303030" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"' +
    '/><path d="M 190 296 C 220 282 292 282 322 296" fill="none" stroke="#303030" stroke-' +
    'width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M 190 342 C 220 3' +
    '30 292 330 322 342" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="ro' +
    'und" stroke-linejoin="round"/>',
  ),
  mk('birds-kite', 'کورکور', 'Kite', 2,
    '<path d="M 221.5 414 A 4.5 4.5 0 0 1 230.5 414 L 230.5 462 A 4.5 4.5 0 0 1 221.5 462' +
    ' Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path ' +
    'd="M 230 462 L 214 472 M 230 462 L 230 474 M 230 462 L 246 472" fill="none" stroke="' +
    '#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M' +
    ' 281.5 414 A 4.5 4.5 0 0 1 290.5 414 L 290.5 462 A 4.5 4.5 0 0 1 281.5 462 Z" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 282 4' +
    '62 L 266 472 M 282 462 L 282 474 M 282 462 L 298 472" fill="none" stroke="#303030" s' +
    'troke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy' +
    '="330" rx="94" ry="88" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx' +
    '="174" cy="324" rx="28.5" ry="45.6" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    '/><ellipse cx="169.25" cy="331.6" rx="18.05" ry="30.4" fill="#FFFFFF" stroke="#30303' +
    '0" stroke-width="5"/><path d="M 162.6 337.3 Q 174 348.7 185.4 335.4" fill="none" str' +
    'oke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><elli' +
    'pse cx="338" cy="324" rx="28.5" ry="45.6" fill="#FFFFFF" stroke="#303030" stroke-wid' +
    'th="6"/><ellipse cx="342.75" cy="331.6" rx="18.05" ry="30.4" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="5"/><path d="M 326.6 337.3 Q 338 348.7 349.4 335.4" fill="non' +
    'e" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/' +
    '><circle cx="256" cy="178" r="80" fill="#FFFFFF" stroke="#303030" stroke-width="7"/>' +
    '<circle cx="222.829" cy="164.293" r="15.6098" fill="#FFFFFF" stroke="#303030" stroke' +
    '-width="6"/><circle cx="224.829" cy="167.293" r="9.67805" fill="#303030" stroke="non' +
    'e"/><circle cx="229.385" cy="158.985" r="4.05854" fill="#FFFFFF" stroke="none"/><cir' +
    'cle cx="289.171" cy="164.293" r="15.6098" fill="#FFFFFF" stroke="#303030" stroke-wid' +
    'th="6"/><circle cx="291.171" cy="167.293" r="9.67805" fill="#303030" stroke="none"/>' +
    '<circle cx="295.727" cy="158.985" r="4.05854" fill="#FFFFFF" stroke="none"/><path d=' +
    '"M 240.39 183.805 C 269.659 183.805 281.366 191.61 279.415 205.268 C 277.463 216.976' +
    ' 263.805 220.878 254.049 215.024 C 263.805 209.171 267.707 199.415 261.854 193.561 C' +
    ' 254.049 189.659 244.293 191.61 240.39 183.805 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><circle cx="199.415" cy="193.561" r="10.7317' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="312.585" cy="193.561' +
    '" r="10.7317" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 204 146 L' +
    ' 242 156" fill="none" stroke="#303030" stroke-width="7" stroke-linecap="round" strok' +
    'e-linejoin="round"/><path d="M 308 146 L 270 156" fill="none" stroke="#303030" strok' +
    'e-width="7" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('birds-vulture', 'کرکس', 'Vulture', 2,
    '<path d="M 295.314 368.159 C 330.487 330.038 338.281 334.538 350.462 308.639 C 349.1' +
    '08 292.985 338.196 286.685 333 283.685 C 327.804 280.685 316.892 274.385 302.658 281' +
    '.039 C 286.319 304.538 294.113 309.038 278.686 358.559 Z" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="6" stroke-linejoin="round"/><path d="M 265.6 358 C 277 307.4 286' +
    ' 307.4 283.6 278.88 C 274.6 266 262 266 256 266 C 250 266 237.4 266 228.4 278.88 C 2' +
    '26 307.4 235 307.4 246.4 358 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 233.314 358.559 C 217.887 309.038 225.681 304.538 2' +
    '09.342 281.039 C 195.108 274.385 184.196 280.685 179 283.685 C 173.804 286.685 162.8' +
    '92 292.985 161.538 308.639 C 173.719 334.538 181.513 330.038 216.686 368.159 Z" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 221' +
    '.5 414 A 4.5 4.5 0 0 1 230.5 414 L 230.5 462 A 4.5 4.5 0 0 1 221.5 462 Z" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 230 462 L' +
    ' 214 472 M 230 462 L 230 474 M 230 462 L 246 472" fill="none" stroke="#303030" strok' +
    'e-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 281.5 414 A 4' +
    '.5 4.5 0 0 1 290.5 414 L 290.5 462 A 4.5 4.5 0 0 1 281.5 462 Z" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 282 462 L 266 472 M' +
    ' 282 462 L 282 474 M 282 462 L 298 472" fill="none" stroke="#303030" stroke-width="4' +
    '" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="330" rx="94"' +
    ' ry="88" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="174" cy="324' +
    '" rx="28.5" ry="45.6" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ellipse cx=' +
    '"169.25" cy="331.6" rx="18.05" ry="30.4" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="5"/><path d="M 162.6 337.3 Q 174 348.7 185.4 335.4" fill="none" stroke="#303030" ' +
    'stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="338" c' +
    'y="324" rx="28.5" ry="45.6" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ellip' +
    'se cx="342.75" cy="331.6" rx="18.05" ry="30.4" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="5"/><path d="M 326.6 337.3 Q 338 348.7 349.4 335.4" fill="none" stroke="#30' +
    '3030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="2' +
    '56" cy="178" r="80" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="22' +
    '2.829" cy="164.293" r="15.6098" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><c' +
    'ircle cx="224.829" cy="167.293" r="9.67805" fill="#303030" stroke="none"/><circle cx' +
    '="229.385" cy="158.985" r="4.05854" fill="#FFFFFF" stroke="none"/><circle cx="289.17' +
    '1" cy="164.293" r="15.6098" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circl' +
    'e cx="291.171" cy="167.293" r="9.67805" fill="#303030" stroke="none"/><circle cx="29' +
    '5.727" cy="158.985" r="4.05854" fill="#FFFFFF" stroke="none"/><path d="M 240.39 183.' +
    '805 C 269.659 183.805 281.366 191.61 279.415 205.268 C 277.463 216.976 263.805 220.8' +
    '78 254.049 215.024 C 263.805 209.171 267.707 199.415 261.854 193.561 C 254.049 189.6' +
    '59 244.293 191.61 240.39 183.805 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    ' stroke-linejoin="round"/><circle cx="199.415" cy="193.561" r="10.7317" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><circle cx="312.585" cy="193.561" r="10.7317" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 204 146 L 242 156" fill' +
    '="none" stroke="#303030" stroke-width="7" stroke-linecap="round" stroke-linejoin="ro' +
    'und"/><path d="M 308 146 L 270 156" fill="none" stroke="#303030" stroke-width="7" st' +
    'roke-linecap="round" stroke-linejoin="round"/><circle cx="238" cy="104" r="12" fill=' +
    '"#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="256" cy="104" r="12" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="274" cy="104" r="12" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 232 240 C 236 262 276 262 280 ' +
    '240" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-lin' +
    'ejoin="round"/><circle cx="238" cy="254" r="4" fill="#303030" stroke="none"/><circle' +
    ' cx="274" cy="254" r="4" fill="#303030" stroke="none"/>',
  ),
  mk('birds-egyptian-vulture', 'کرکس مصری', 'Egyptian Vulture', 2,
    '<path d="M 295.314 368.159 C 330.487 330.038 338.281 334.538 350.462 308.639 C 349.1' +
    '08 292.985 338.196 286.685 333 283.685 C 327.804 280.685 316.892 274.385 302.658 281' +
    '.039 C 286.319 304.538 294.113 309.038 278.686 358.559 Z" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="6" stroke-linejoin="round"/><path d="M 265.6 358 C 277 307.4 286' +
    ' 307.4 283.6 278.88 C 274.6 266 262 266 256 266 C 250 266 237.4 266 228.4 278.88 C 2' +
    '26 307.4 235 307.4 246.4 358 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 233.314 358.559 C 217.887 309.038 225.681 304.538 2' +
    '09.342 281.039 C 195.108 274.385 184.196 280.685 179 283.685 C 173.804 286.685 162.8' +
    '92 292.985 161.538 308.639 C 173.719 334.538 181.513 330.038 216.686 368.159 Z" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 221' +
    '.5 414 A 4.5 4.5 0 0 1 230.5 414 L 230.5 462 A 4.5 4.5 0 0 1 221.5 462 Z" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 230 462 L' +
    ' 214 472 M 230 462 L 230 474 M 230 462 L 246 472" fill="none" stroke="#303030" strok' +
    'e-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 281.5 414 A 4' +
    '.5 4.5 0 0 1 290.5 414 L 290.5 462 A 4.5 4.5 0 0 1 281.5 462 Z" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 282 462 L 266 472 M' +
    ' 282 462 L 282 474 M 282 462 L 298 472" fill="none" stroke="#303030" stroke-width="4' +
    '" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="330" rx="94"' +
    ' ry="88" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="174" cy="324' +
    '" rx="28.5" ry="45.6" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ellipse cx=' +
    '"169.25" cy="331.6" rx="18.05" ry="30.4" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="5"/><path d="M 162.6 337.3 Q 174 348.7 185.4 335.4" fill="none" stroke="#303030" ' +
    'stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="338" c' +
    'y="324" rx="28.5" ry="45.6" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ellip' +
    'se cx="342.75" cy="331.6" rx="18.05" ry="30.4" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="5"/><path d="M 326.6 337.3 Q 338 348.7 349.4 335.4" fill="none" stroke="#30' +
    '3030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="2' +
    '56" cy="178" r="80" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="22' +
    '2.829" cy="164.293" r="15.6098" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><c' +
    'ircle cx="224.829" cy="167.293" r="9.67805" fill="#303030" stroke="none"/><circle cx' +
    '="229.385" cy="158.985" r="4.05854" fill="#FFFFFF" stroke="none"/><circle cx="289.17' +
    '1" cy="164.293" r="15.6098" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circl' +
    'e cx="291.171" cy="167.293" r="9.67805" fill="#303030" stroke="none"/><circle cx="29' +
    '5.727" cy="158.985" r="4.05854" fill="#FFFFFF" stroke="none"/><path d="M 240.39 183.' +
    '805 C 269.659 183.805 281.366 191.61 279.415 205.268 C 277.463 216.976 263.805 220.8' +
    '78 254.049 215.024 C 263.805 209.171 267.707 199.415 261.854 193.561 C 254.049 189.6' +
    '59 244.293 191.61 240.39 183.805 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    ' stroke-linejoin="round"/><circle cx="199.415" cy="193.561" r="10.7317" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><circle cx="312.585" cy="193.561" r="10.7317" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 204 146 L 242 156" fill' +
    '="none" stroke="#303030" stroke-width="7" stroke-linecap="round" stroke-linejoin="ro' +
    'und"/><path d="M 308 146 L 270 156" fill="none" stroke="#303030" stroke-width="7" st' +
    'roke-linecap="round" stroke-linejoin="round"/><circle cx="238" cy="104" r="12" fill=' +
    '"#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="256" cy="104" r="12" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="274" cy="104" r="12" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 226 232 C 250 220 262 220 286 ' +
    '232" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-lin' +
    'ejoin="round"/><polygon points="214,272 232,260 228,286" fill="#FFFFFF" stroke="#303' +
    '030" stroke-width="4" stroke-linejoin="round"/><polygon points="298,272 280,260 284,' +
    '286" fill="#FFFFFF" stroke="#303030" stroke-width="4" stroke-linejoin="round"/>',
  ),
  mk('birds-ostrich', 'شترمرغ', 'Ostrich', 2,
    '<path d="M 240.003 394.233 C 205.381 415.985 199.758 410.579 185.758 428.141 C 184.3' +
    '8 440.827 192.252 448.396 196 452 C 199.748 455.604 207.62 463.173 220.242 461.299 C' +
    ' 237.242 446.621 231.619 441.215 251.997 405.767 Z" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="6" stroke-linejoin="round"/><path d="M 260.003 405.767 C 280.381 441.2' +
    '15 274.758 446.621 291.758 461.299 C 304.38 463.173 312.252 455.604 316 452 C 319.74' +
    '8 448.396 327.62 440.827 326.242 428.141 C 312.242 410.579 306.619 415.985 271.997 3' +
    '94.233 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/>' +
    '<path d="M 225.5 418 A 4.5 4.5 0 0 1 234.5 418 L 234.5 468 A 4.5 4.5 0 0 1 225.5 468' +
    ' Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path ' +
    'd="M 234 468 L 218 478 M 234 468 L 234 480 M 234 468 L 250 478" fill="none" stroke="' +
    '#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M' +
    ' 277.5 418 A 4.5 4.5 0 0 1 286.5 418 L 286.5 468 A 4.5 4.5 0 0 1 277.5 468 Z" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 278 4' +
    '68 L 262 478 M 278 468 L 278 480 M 278 468 L 294 478" fill="none" stroke="#303030" s' +
    'troke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy' +
    '="330" rx="96" ry="104" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><path d="M' +
    ' 186 310 Q 206 286 236 284" fill="none" stroke="#303030" stroke-width="4" stroke-lin' +
    'ecap="round" stroke-linejoin="round"/><path d="M 326 314 Q 306 288 274 284" fill="no' +
    'ne" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"' +
    '/><path d="M 196 380 Q 256 402 316 380" fill="none" stroke="#303030" stroke-width="4' +
    '" stroke-linecap="round" stroke-linejoin="round"/><path d="M 263.5 258 A 7.5 7.5 0 0' +
    ' 1 248.5 258 L 248.5 182 A 7.5 7.5 0 0 1 263.5 182 Z" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="132" r="38" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="240.244" cy="126.439" r="7.41' +
    '463" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="242.244" cy="129.' +
    '439" r="4.59707" fill="#303030" stroke="none"/><circle cx="243.358" cy="123.918" r="' +
    '1.9278" fill="#FFFFFF" stroke="none"/><circle cx="271.756" cy="126.439" r="7.41463" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="273.756" cy="129.439" ' +
    'r="4.59707" fill="#303030" stroke="none"/><circle cx="274.87" cy="123.918" r="1.9278' +
    '" fill="#FFFFFF" stroke="none"/><polygon points="247.195,136.634 264.805,136.634 256' +
    ',148.683" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/>' +
    '<path d="M 251.829 141.268 Q 256 145.439 260.171 141.268" fill="none" stroke="#30303' +
    '0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="229.' +
    '122" cy="140.341" r="5.09756" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><cir' +
    'cle cx="282.878" cy="140.341" r="5.09756" fill="#FFFFFF" stroke="#303030" stroke-wid' +
    'th="5"/>',
  ),
  mk('birds-cassowary', 'کاسواری', 'Cassowary', 2,
    '<path d="M 240.003 394.233 C 205.381 415.985 199.758 410.579 185.758 428.141 C 184.3' +
    '8 440.827 192.252 448.396 196 452 C 199.748 455.604 207.62 463.173 220.242 461.299 C' +
    ' 237.242 446.621 231.619 441.215 251.997 405.767 Z" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="6" stroke-linejoin="round"/><path d="M 260.003 405.767 C 280.381 441.2' +
    '15 274.758 446.621 291.758 461.299 C 304.38 463.173 312.252 455.604 316 452 C 319.74' +
    '8 448.396 327.62 440.827 326.242 428.141 C 312.242 410.579 306.619 415.985 271.997 3' +
    '94.233 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/>' +
    '<path d="M 225.5 418 A 4.5 4.5 0 0 1 234.5 418 L 234.5 468 A 4.5 4.5 0 0 1 225.5 468' +
    ' Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path ' +
    'd="M 234 468 L 218 478 M 234 468 L 234 480 M 234 468 L 250 478" fill="none" stroke="' +
    '#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M' +
    ' 277.5 418 A 4.5 4.5 0 0 1 286.5 418 L 286.5 468 A 4.5 4.5 0 0 1 277.5 468 Z" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 278 4' +
    '68 L 262 478 M 278 468 L 278 480 M 278 468 L 294 478" fill="none" stroke="#303030" s' +
    'troke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy' +
    '="330" rx="96" ry="104" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><path d="M' +
    ' 186 310 Q 206 286 236 284" fill="none" stroke="#303030" stroke-width="4" stroke-lin' +
    'ecap="round" stroke-linejoin="round"/><path d="M 326 314 Q 306 288 274 284" fill="no' +
    'ne" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"' +
    '/><path d="M 196 380 Q 256 402 316 380" fill="none" stroke="#303030" stroke-width="4' +
    '" stroke-linecap="round" stroke-linejoin="round"/><path d="M 263.5 258 A 7.5 7.5 0 0' +
    ' 1 248.5 258 L 248.5 182 A 7.5 7.5 0 0 1 263.5 182 Z" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="132" r="38" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="240.244" cy="126.439" r="7.41' +
    '463" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="242.244" cy="129.' +
    '439" r="4.59707" fill="#303030" stroke="none"/><circle cx="243.358" cy="123.918" r="' +
    '1.9278" fill="#FFFFFF" stroke="none"/><circle cx="271.756" cy="126.439" r="7.41463" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="273.756" cy="129.439" ' +
    'r="4.59707" fill="#303030" stroke="none"/><circle cx="274.87" cy="123.918" r="1.9278' +
    '" fill="#FFFFFF" stroke="none"/><polygon points="248.585,135.707 263.415,135.707 262' +
    '.488,152.39 249.512,152.39" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-' +
    'linejoin="round"/><path d="M 249.512 143.122 L 262.488 143.122" fill="none" stroke="' +
    '#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx' +
    '="229.122" cy="140.341" r="5.09756" fill="#FFFFFF" stroke="#303030" stroke-width="5"' +
    '/><circle cx="282.878" cy="140.341" r="5.09756" fill="#FFFFFF" stroke="#303030" stro' +
    'ke-width="5"/><path d="M 242 112 C 240 88 276 80 290 100 C 282 112 258 116 242 112 Z' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><path d=' +
    '"M 238 147.756 C 234 169.756 250 175.756 254 159.756 Z" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="5" stroke-linejoin="round"/><path d="M 276 147.756 C 280 171.756 2' +
    '64 175.756 260 159.756 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-li' +
    'nejoin="round"/>',
  ),
  mk('birds-kiwi', 'پرنده‌ی کیوی', 'Kiwi Bird', 2,
    '<path d="M 240.003 394.233 C 205.381 415.985 199.758 410.579 185.758 428.141 C 184.3' +
    '8 440.827 192.252 448.396 196 452 C 199.748 455.604 207.62 463.173 220.242 461.299 C' +
    ' 237.242 446.621 231.619 441.215 251.997 405.767 Z" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="6" stroke-linejoin="round"/><path d="M 260.003 405.767 C 280.381 441.2' +
    '15 274.758 446.621 291.758 461.299 C 304.38 463.173 312.252 455.604 316 452 C 319.74' +
    '8 448.396 327.62 440.827 326.242 428.141 C 312.242 410.579 306.619 415.985 271.997 3' +
    '94.233 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/>' +
    '<path d="M 225.5 418 A 4.5 4.5 0 0 1 234.5 418 L 234.5 468 A 4.5 4.5 0 0 1 225.5 468' +
    ' Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path ' +
    'd="M 234 468 L 218 478 M 234 468 L 234 480 M 234 468 L 250 478" fill="none" stroke="' +
    '#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M' +
    ' 277.5 418 A 4.5 4.5 0 0 1 286.5 418 L 286.5 468 A 4.5 4.5 0 0 1 277.5 468 Z" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 278 4' +
    '68 L 262 478 M 278 468 L 278 480 M 278 468 L 294 478" fill="none" stroke="#303030" s' +
    'troke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy' +
    '="340" rx="88" ry="96" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><path d="M ' +
    '186 320 Q 206 296 236 294" fill="none" stroke="#303030" stroke-width="4" stroke-line' +
    'cap="round" stroke-linejoin="round"/><path d="M 326 324 Q 306 298 274 294" fill="non' +
    'e" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/' +
    '><path d="M 196 390 Q 256 412 316 390" fill="none" stroke="#303030" stroke-width="4"' +
    ' stroke-linecap="round" stroke-linejoin="round"/><path d="M 263.5 258 A 7.5 7.5 0 0 ' +
    '1 248.5 258 L 248.5 182 A 7.5 7.5 0 0 1 263.5 182 Z" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="132" r="34" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="7"/><circle cx="241.902" cy="127.024" r="6.634' +
    '15" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="243.902" cy="130.0' +
    '24" r="4.11317" fill="#303030" stroke="none"/><circle cx="244.689" cy="124.769" r="1' +
    '.72488" fill="#FFFFFF" stroke="none"/><circle cx="270.098" cy="127.024" r="6.63415" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="272.098" cy="130.024" ' +
    'r="4.11317" fill="#303030" stroke="none"/><circle cx="272.884" cy="124.769" r="1.724' +
    '88" fill="#FFFFFF" stroke="none"/><polygon points="252.268,135.317 259.732,135.317 2' +
    '57.244,164.341 254.756,164.341" fill="#FFFFFF" stroke="#303030" stroke-width="5" str' +
    'oke-linejoin="round"/><circle cx="231.951" cy="139.463" r="4.56098" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="5"/><circle cx="280.049" cy="139.463" r="4.56098" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="5"/>',
  ),
  mk('birds-dodo', 'دودو', 'Dodo', 2,
    '<path d="M 240.003 394.233 C 205.381 415.985 199.758 410.579 185.758 428.141 C 184.3' +
    '8 440.827 192.252 448.396 196 452 C 199.748 455.604 207.62 463.173 220.242 461.299 C' +
    ' 237.242 446.621 231.619 441.215 251.997 405.767 Z" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="6" stroke-linejoin="round"/><path d="M 260.003 405.767 C 280.381 441.2' +
    '15 274.758 446.621 291.758 461.299 C 304.38 463.173 312.252 455.604 316 452 C 319.74' +
    '8 448.396 327.62 440.827 326.242 428.141 C 312.242 410.579 306.619 415.985 271.997 3' +
    '94.233 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/>' +
    '<path d="M 225.5 418 A 4.5 4.5 0 0 1 234.5 418 L 234.5 468 A 4.5 4.5 0 0 1 225.5 468' +
    ' Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path ' +
    'd="M 234 468 L 218 478 M 234 468 L 234 480 M 234 468 L 250 478" fill="none" stroke="' +
    '#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M' +
    ' 277.5 418 A 4.5 4.5 0 0 1 286.5 418 L 286.5 468 A 4.5 4.5 0 0 1 277.5 468 Z" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 278 4' +
    '68 L 262 478 M 278 468 L 278 480 M 278 468 L 294 478" fill="none" stroke="#303030" s' +
    'troke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy' +
    '="334" rx="100" ry="100" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><path d="' +
    'M 186 314 Q 206 290 236 288" fill="none" stroke="#303030" stroke-width="4" stroke-li' +
    'necap="round" stroke-linejoin="round"/><path d="M 326 318 Q 306 292 274 288" fill="n' +
    'one" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round' +
    '"/><path d="M 196 384 Q 256 406 316 384" fill="none" stroke="#303030" stroke-width="' +
    '4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 263.5 258 A 7.5 7.5 0 ' +
    '0 1 248.5 258 L 248.5 182 A 7.5 7.5 0 0 1 263.5 182 Z" fill="#FFFFFF" stroke="#30303' +
    '0" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="132" r="44" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="237.756" cy="125.561" r="8.5' +
    '8537" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="239.756" cy="128' +
    '.561" r="5.32293" fill="#303030" stroke="none"/><circle cx="241.362" cy="122.642" r=' +
    '"2.2322" fill="#FFFFFF" stroke="none"/><circle cx="274.244" cy="125.561" r="8.58537"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="276.244" cy="128.561"' +
    ' r="5.32293" fill="#303030" stroke="none"/><circle cx="277.85" cy="122.642" r="2.232' +
    '2" fill="#FFFFFF" stroke="none"/><polygon points="247.415,136.293 264.585,136.293 26' +
    '3.512,155.61 248.488,155.61" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke' +
    '-linejoin="round"/><path d="M 248.488 144.878 L 263.512 144.878" fill="none" stroke=' +
    '"#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle c' +
    'x="224.878" cy="141.659" r="5.90244" fill="#FFFFFF" stroke="#303030" stroke-width="5' +
    '"/><circle cx="287.122" cy="141.659" r="5.90244" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 256 104 C 256 70 264 56 274 46" fill="none" stroke="#30303' +
    '0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M 275.6' +
    '43 63.2143 C 287.669 41.5563 291.084 42.6947 294.513 29.3712 C 293.058 22.3527 288.2' +
    '77 20.7589 286 20 C 283.723 19.2411 278.942 17.6473 273.567 22.3888 C 268.316 35.105' +
    '3 271.731 36.2437 268.357 60.7857 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5' +
    '" stroke-linejoin="round"/><polygon points="216,246 296,246 286,226 226,226" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/>',
  ),
  mk('birds-flamingo', 'فلامینگو', 'Flamingo', 1,
    '<path d="M 240.643 382.498 C 215.582 406.939 210.561 403.655 201.36 420.651 C 201.62' +
    '2 431.214 208.652 435.811 212 438 C 215.348 440.189 222.378 444.786 232.16 440.789 C' +
    ' 244.039 425.545 239.018 422.261 251.357 389.502 Z" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="6" stroke-linejoin="round"/><path d="M 260.643 389.502 C 272.982 422.2' +
    '61 267.961 425.545 279.84 440.789 C 289.622 444.786 296.652 440.189 300 438 C 303.34' +
    '8 435.811 310.378 431.214 310.64 420.651 C 301.439 403.655 296.418 406.939 271.357 3' +
    '82.498 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/>' +
    '<path d="M 248.96 390 C 240.6 424.1 234 424.1 235.76 443.32 C 242.36 452 251.6 452 2' +
    '56 452 C 260.4 452 269.64 452 276.24 443.32 C 278 424.1 271.4 424.1 263.04 390 Z" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 2' +
    '39.5 392 A 4.5 4.5 0 0 1 248.5 392 L 248.5 462 A 4.5 4.5 0 0 1 239.5 462 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 240 462' +
    ' L 226 472 M 240 462 L 240 474 M 240 462 L 254 472" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 263.731 393' +
    '.423 A 4.5 4.5 0 0 1 272.269 390.577 L 284.269 426.577 A 4.5 4.5 0 0 1 275.731 429.4' +
    '23 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><pat' +
    'h d="M 275.928 426.084 A 4.5 4.5 0 0 1 284.072 429.916 L 268.072 463.916 A 4.5 4.5 0' +
    ' 0 1 259.928 460.084 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-line' +
    'join="round"/><path d="M 260 462 L 246 472 M 260 462 L 260 474 M 260 462 L 274 472" ' +
    'fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin' +
    '="round"/><ellipse cx="256" cy="330" rx="84" ry="72" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="7"/><ellipse cx="207.28" cy="324" rx="27" ry="43.2" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="6"/><ellipse cx="202.78" cy="331.2" rx="17.1" ry="28.8"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 196.48 336.6 Q 207.28 ' +
    '347.4 218.08 334.8" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="ro' +
    'und" stroke-linejoin="round"/><ellipse cx="304.72" cy="324" rx="27" ry="43.2" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="6"/><ellipse cx="309.22" cy="331.2" rx="17.1' +
    '" ry="28.8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 293.92 336.' +
    '6 Q 304.72 347.4 315.52 334.8" fill="none" stroke="#303030" stroke-width="4" stroke-' +
    'linecap="round" stroke-linejoin="round"/><path d="M 299.276 289.819 A 7.5 7.5 0 0 1 ' +
    '284.724 286.181 L 296.724 238.181 A 7.5 7.5 0 0 1 311.276 241.819 Z" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 310.431 236.14' +
    '1 A 7.5 7.5 0 0 1 297.569 243.859 L 273.569 203.859 A 7.5 7.5 0 0 1 286.431 196.141 ' +
    'Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle' +
    ' cx="256" cy="176" r="62" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle ' +
    'cx="230.293" cy="166.927" r="12.0976" fill="#FFFFFF" stroke="#303030" stroke-width="' +
    '6"/><circle cx="232.293" cy="169.927" r="7.50049" fill="#303030" stroke="none"/><cir' +
    'cle cx="235.374" cy="162.814" r="3.14537" fill="#FFFFFF" stroke="none"/><circle cx="' +
    '281.707" cy="166.927" r="12.0976" fill="#FFFFFF" stroke="#303030" stroke-width="6"/>' +
    '<circle cx="283.707" cy="169.927" r="7.50049" fill="#303030" stroke="none"/><circle ' +
    'cx="286.788" cy="162.814" r="3.14537" fill="#FFFFFF" stroke="none"/><path d="M 246.1' +
    '71 182.049 C 265.829 182.049 265.829 215.317 254.488 228.927 C 251.463 230.439 248.4' +
    '39 227.415 249.951 221.366 C 243.902 206.244 243.146 189.61 246.171 182.049 Z" fill=' +
    '"#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><circle cx="212' +
    '.146" cy="189.61" r="8.31707" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><cir' +
    'cle cx="299.854" cy="189.61" r="8.31707" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="5"/>',
  ),
  mk('birds-crowned-crane', 'درنای تاج‌دار', 'Crowned Crane', 2,
    '<path d="M 240.643 382.498 C 215.582 406.939 210.561 403.655 201.36 420.651 C 201.62' +
    '2 431.214 208.652 435.811 212 438 C 215.348 440.189 222.378 444.786 232.16 440.789 C' +
    ' 244.039 425.545 239.018 422.261 251.357 389.502 Z" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="6" stroke-linejoin="round"/><path d="M 260.643 389.502 C 272.982 422.2' +
    '61 267.961 425.545 279.84 440.789 C 289.622 444.786 296.652 440.189 300 438 C 303.34' +
    '8 435.811 310.378 431.214 310.64 420.651 C 301.439 403.655 296.418 406.939 271.357 3' +
    '82.498 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/>' +
    '<path d="M 248.96 390 C 240.6 424.1 234 424.1 235.76 443.32 C 242.36 452 251.6 452 2' +
    '56 452 C 260.4 452 269.64 452 276.24 443.32 C 278 424.1 271.4 424.1 263.04 390 Z" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 2' +
    '23.5 388 A 4.5 4.5 0 0 1 232.5 388 L 232.5 462 A 4.5 4.5 0 0 1 223.5 462 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 232 462' +
    ' L 216 472 M 232 462 L 232 474 M 232 462 L 248 472" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 279.5 388 A' +
    ' 4.5 4.5 0 0 1 288.5 388 L 288.5 462 A 4.5 4.5 0 0 1 279.5 462 Z" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 280 462 L 264 472' +
    ' M 280 462 L 280 474 M 280 462 L 296 472" fill="none" stroke="#303030" stroke-width=' +
    '"4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="330" rx="8' +
    '4" ry="72" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="207.28" cy' +
    '="324" rx="27" ry="43.2" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ellipse ' +
    'cx="202.78" cy="331.2" rx="17.1" ry="28.8" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="5"/><path d="M 196.48 336.6 Q 207.28 347.4 218.08 334.8" fill="none" stroke="#3' +
    '03030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx=' +
    '"304.72" cy="324" rx="27" ry="43.2" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    '/><ellipse cx="309.22" cy="331.2" rx="17.1" ry="28.8" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="5"/><path d="M 293.92 336.6 Q 304.72 347.4 315.52 334.8" fill="none"' +
    ' stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><' +
    'path d="M 299.276 289.819 A 7.5 7.5 0 0 1 284.724 286.181 L 296.724 238.181 A 7.5 7.' +
    '5 0 0 1 311.276 241.819 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-l' +
    'inejoin="round"/><path d="M 310.431 236.141 A 7.5 7.5 0 0 1 297.569 243.859 L 273.56' +
    '9 203.859 A 7.5 7.5 0 0 1 286.431 196.141 Z" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="6" stroke-linejoin="round"/><circle cx="256" cy="176" r="62" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="7"/><circle cx="230.293" cy="166.927" r="12.0976" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="232.293" cy="169.927" r="7' +
    '.50049" fill="#303030" stroke="none"/><circle cx="235.374" cy="162.814" r="3.14537" ' +
    'fill="#FFFFFF" stroke="none"/><circle cx="281.707" cy="166.927" r="12.0976" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6"/><circle cx="283.707" cy="169.927" r="7.500' +
    '49" fill="#303030" stroke="none"/><circle cx="286.788" cy="162.814" r="3.14537" fill' +
    '="#FFFFFF" stroke="none"/><polygon points="246.927,182.049 265.073,182.049 259.78,23' +
    '1.951 252.22,231.951" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejo' +
    'in="round"/><path d="M 252.976 188.098 L 252.976 222.878" fill="none" stroke="#30303' +
    '0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="212.' +
    '146" cy="189.61" r="8.31707" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circ' +
    'le cx="299.854" cy="189.61" r="8.31707" fill="#FFFFFF" stroke="#303030" stroke-width' +
    '="5"/><path d="M 248.2 128 C 243 104 230 88" fill="none" stroke="#303030" stroke-wid' +
    'th="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="230" cy="84" r="4' +
    '" fill="#303030" stroke="none"/><path d="M 256 128 C 256 104 256 88" fill="none" str' +
    'oke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circ' +
    'le cx="256" cy="84" r="4" fill="#303030" stroke="none"/><path d="M 263.8 128 C 269 1' +
    '04 282 88" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stro' +
    'ke-linejoin="round"/><circle cx="282" cy="84" r="4" fill="#303030" stroke="none"/>',
  ),
  mk('birds-heron', 'حواصیل', 'Heron', 2,
    '<path d="M 240.643 382.498 C 215.582 406.939 210.561 403.655 201.36 420.651 C 201.62' +
    '2 431.214 208.652 435.811 212 438 C 215.348 440.189 222.378 444.786 232.16 440.789 C' +
    ' 244.039 425.545 239.018 422.261 251.357 389.502 Z" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="6" stroke-linejoin="round"/><path d="M 260.643 389.502 C 272.982 422.2' +
    '61 267.961 425.545 279.84 440.789 C 289.622 444.786 296.652 440.189 300 438 C 303.34' +
    '8 435.811 310.378 431.214 310.64 420.651 C 301.439 403.655 296.418 406.939 271.357 3' +
    '82.498 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/>' +
    '<path d="M 248.96 390 C 240.6 424.1 234 424.1 235.76 443.32 C 242.36 452 251.6 452 2' +
    '56 452 C 260.4 452 269.64 452 276.24 443.32 C 278 424.1 271.4 424.1 263.04 390 Z" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 2' +
    '23.5 388 A 4.5 4.5 0 0 1 232.5 388 L 232.5 462 A 4.5 4.5 0 0 1 223.5 462 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 232 462' +
    ' L 216 472 M 232 462 L 232 474 M 232 462 L 248 472" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 279.5 388 A' +
    ' 4.5 4.5 0 0 1 288.5 388 L 288.5 462 A 4.5 4.5 0 0 1 279.5 462 Z" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 280 462 L 264 472' +
    ' M 280 462 L 280 474 M 280 462 L 296 472" fill="none" stroke="#303030" stroke-width=' +
    '"4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="330" rx="8' +
    '4" ry="72" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="207.28" cy' +
    '="324" rx="27" ry="43.2" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ellipse ' +
    'cx="202.78" cy="331.2" rx="17.1" ry="28.8" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="5"/><path d="M 196.48 336.6 Q 207.28 347.4 218.08 334.8" fill="none" stroke="#3' +
    '03030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx=' +
    '"304.72" cy="324" rx="27" ry="43.2" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    '/><ellipse cx="309.22" cy="331.2" rx="17.1" ry="28.8" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="5"/><path d="M 293.92 336.6 Q 304.72 347.4 315.52 334.8" fill="none"' +
    ' stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><' +
    'path d="M 299.276 289.819 A 7.5 7.5 0 0 1 284.724 286.181 L 296.724 238.181 A 7.5 7.' +
    '5 0 0 1 311.276 241.819 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-l' +
    'inejoin="round"/><path d="M 310.431 236.141 A 7.5 7.5 0 0 1 297.569 243.859 L 273.56' +
    '9 203.859 A 7.5 7.5 0 0 1 286.431 196.141 Z" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="6" stroke-linejoin="round"/><circle cx="256" cy="176" r="62" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="7"/><circle cx="230.293" cy="166.927" r="12.0976" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="232.293" cy="169.927" r="7' +
    '.50049" fill="#303030" stroke="none"/><circle cx="235.374" cy="162.814" r="3.14537" ' +
    'fill="#FFFFFF" stroke="none"/><circle cx="281.707" cy="166.927" r="12.0976" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6"/><circle cx="283.707" cy="169.927" r="7.500' +
    '49" fill="#303030" stroke="none"/><circle cx="286.788" cy="162.814" r="3.14537" fill' +
    '="#FFFFFF" stroke="none"/><polygon points="249.195,182.049 262.805,182.049 258.268,2' +
    '34.976 253.732,234.976" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-line' +
    'join="round"/><circle cx="212.146" cy="189.61" r="8.31707" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="5"/><circle cx="299.854" cy="189.61" r="8.31707" fill="#FFFFFF"' +
    ' stroke="#303030" stroke-width="5"/>',
  ),
  mk('birds-egret', 'اگرت', 'Egret', 2,
    '<path d="M 240.643 382.498 C 215.582 406.939 210.561 403.655 201.36 420.651 C 201.62' +
    '2 431.214 208.652 435.811 212 438 C 215.348 440.189 222.378 444.786 232.16 440.789 C' +
    ' 244.039 425.545 239.018 422.261 251.357 389.502 Z" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="6" stroke-linejoin="round"/><path d="M 260.643 389.502 C 272.982 422.2' +
    '61 267.961 425.545 279.84 440.789 C 289.622 444.786 296.652 440.189 300 438 C 303.34' +
    '8 435.811 310.378 431.214 310.64 420.651 C 301.439 403.655 296.418 406.939 271.357 3' +
    '82.498 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/>' +
    '<path d="M 248.96 390 C 240.6 424.1 234 424.1 235.76 443.32 C 242.36 452 251.6 452 2' +
    '56 452 C 260.4 452 269.64 452 276.24 443.32 C 278 424.1 271.4 424.1 263.04 390 Z" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 2' +
    '23.5 388 A 4.5 4.5 0 0 1 232.5 388 L 232.5 462 A 4.5 4.5 0 0 1 223.5 462 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 232 462' +
    ' L 216 472 M 232 462 L 232 474 M 232 462 L 248 472" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 279.5 388 A' +
    ' 4.5 4.5 0 0 1 288.5 388 L 288.5 462 A 4.5 4.5 0 0 1 279.5 462 Z" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 280 462 L 264 472' +
    ' M 280 462 L 280 474 M 280 462 L 296 472" fill="none" stroke="#303030" stroke-width=' +
    '"4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="330" rx="8' +
    '4" ry="72" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="207.28" cy' +
    '="324" rx="27" ry="43.2" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ellipse ' +
    'cx="202.78" cy="331.2" rx="17.1" ry="28.8" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="5"/><path d="M 196.48 336.6 Q 207.28 347.4 218.08 334.8" fill="none" stroke="#3' +
    '03030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx=' +
    '"304.72" cy="324" rx="27" ry="43.2" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    '/><ellipse cx="309.22" cy="331.2" rx="17.1" ry="28.8" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="5"/><path d="M 293.92 336.6 Q 304.72 347.4 315.52 334.8" fill="none"' +
    ' stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><' +
    'path d="M 299.276 289.819 A 7.5 7.5 0 0 1 284.724 286.181 L 296.724 238.181 A 7.5 7.' +
    '5 0 0 1 311.276 241.819 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-l' +
    'inejoin="round"/><path d="M 310.431 236.141 A 7.5 7.5 0 0 1 297.569 243.859 L 273.56' +
    '9 203.859 A 7.5 7.5 0 0 1 286.431 196.141 Z" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="6" stroke-linejoin="round"/><circle cx="256" cy="176" r="62" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="7"/><path d="M 221.976 166.927 Q 230.293 159.366 238.6' +
    '1 166.927" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stro' +
    'ke-linejoin="round"/><path d="M 273.39 166.927 Q 281.707 159.366 290.024 166.927" fi' +
    'll="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="' +
    'round"/><polygon points="249.195,182.049 262.805,182.049 258.268,234.976 253.732,234' +
    '.976" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><cir' +
    'cle cx="212.146" cy="189.61" r="8.31707" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="5"/><circle cx="299.854" cy="189.61" r="8.31707" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="5"/><path d="M 184.425 316.313 C 162.18 278.934 166.328 275.477 149.72' +
    '2 257.799 C 138.573 252.856 132.766 257.695 130 260 C 127.234 262.305 121.427 267.14' +
    '4 124.278 279.001 C 138.672 298.523 142.82 295.066 175.575 323.687 Z" fill="#FFFFFF"' +
    ' stroke="#303030" stroke-width="5" stroke-linejoin="round"/><path d="M 336.425 323.6' +
    '87 C 369.18 295.066 373.328 298.523 387.722 279.001 C 390.573 267.144 384.766 262.30' +
    '5 382 260 C 379.234 257.695 373.427 252.856 362.278 257.799 C 345.672 275.477 349.82' +
    ' 278.934 327.575 316.313 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-' +
    'linejoin="round"/>',
  ),
  mk('birds-stork', 'لک‌لک', 'Stork', 2,
    '<path d="M 240.643 382.498 C 215.582 406.939 210.561 403.655 201.36 420.651 C 201.62' +
    '2 431.214 208.652 435.811 212 438 C 215.348 440.189 222.378 444.786 232.16 440.789 C' +
    ' 244.039 425.545 239.018 422.261 251.357 389.502 Z" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="6" stroke-linejoin="round"/><path d="M 260.643 389.502 C 272.982 422.2' +
    '61 267.961 425.545 279.84 440.789 C 289.622 444.786 296.652 440.189 300 438 C 303.34' +
    '8 435.811 310.378 431.214 310.64 420.651 C 301.439 403.655 296.418 406.939 271.357 3' +
    '82.498 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/>' +
    '<path d="M 248.96 390 C 240.6 424.1 234 424.1 235.76 443.32 C 242.36 452 251.6 452 2' +
    '56 452 C 260.4 452 269.64 452 276.24 443.32 C 278 424.1 271.4 424.1 263.04 390 Z" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 2' +
    '39.5 392 A 4.5 4.5 0 0 1 248.5 392 L 248.5 462 A 4.5 4.5 0 0 1 239.5 462 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 240 462' +
    ' L 226 472 M 240 462 L 240 474 M 240 462 L 254 472" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 263.731 393' +
    '.423 A 4.5 4.5 0 0 1 272.269 390.577 L 284.269 426.577 A 4.5 4.5 0 0 1 275.731 429.4' +
    '23 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><pat' +
    'h d="M 275.928 426.084 A 4.5 4.5 0 0 1 284.072 429.916 L 268.072 463.916 A 4.5 4.5 0' +
    ' 0 1 259.928 460.084 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-line' +
    'join="round"/><path d="M 260 462 L 246 472 M 260 462 L 260 474 M 260 462 L 274 472" ' +
    'fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin' +
    '="round"/><ellipse cx="256" cy="330" rx="84" ry="72" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="7"/><ellipse cx="207.28" cy="324" rx="27" ry="43.2" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="6"/><ellipse cx="202.78" cy="331.2" rx="17.1" ry="28.8"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 196.48 336.6 Q 207.28 ' +
    '347.4 218.08 334.8" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="ro' +
    'und" stroke-linejoin="round"/><ellipse cx="304.72" cy="324" rx="27" ry="43.2" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="6"/><ellipse cx="309.22" cy="331.2" rx="17.1' +
    '" ry="28.8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 293.92 336.' +
    '6 Q 304.72 347.4 315.52 334.8" fill="none" stroke="#303030" stroke-width="4" stroke-' +
    'linecap="round" stroke-linejoin="round"/><path d="M 299.276 289.819 A 7.5 7.5 0 0 1 ' +
    '284.724 286.181 L 296.724 238.181 A 7.5 7.5 0 0 1 311.276 241.819 Z" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 310.431 236.14' +
    '1 A 7.5 7.5 0 0 1 297.569 243.859 L 273.569 203.859 A 7.5 7.5 0 0 1 286.431 196.141 ' +
    'Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle' +
    ' cx="256" cy="176" r="62" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle ' +
    'cx="230.293" cy="166.927" r="12.0976" fill="#FFFFFF" stroke="#303030" stroke-width="' +
    '6"/><circle cx="232.293" cy="169.927" r="7.50049" fill="#303030" stroke="none"/><cir' +
    'cle cx="235.374" cy="162.814" r="3.14537" fill="#FFFFFF" stroke="none"/><circle cx="' +
    '281.707" cy="166.927" r="12.0976" fill="#FFFFFF" stroke="#303030" stroke-width="6"/>' +
    '<circle cx="283.707" cy="169.927" r="7.50049" fill="#303030" stroke="none"/><circle ' +
    'cx="286.788" cy="162.814" r="3.14537" fill="#FFFFFF" stroke="none"/><polygon points=' +
    '"246.927,182.049 265.073,182.049 259.78,231.951 252.22,231.951" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5" stroke-linejoin="round"/><path d="M 252.976 188.098 L 2' +
    '52.976 222.878" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round"' +
    ' stroke-linejoin="round"/><circle cx="212.146" cy="189.61" r="8.31707" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="5"/><circle cx="299.854" cy="189.61" r="8.31707" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="5"/><ellipse cx="256" cy="330" rx="46" r' +
    'y="36" fill="#FFFFFF" stroke="#303030" stroke-width="5"/>',
  ),
  mk('birds-pelican', 'پلیکان', 'Pelican', 2,
    '<path d="M 240.643 382.498 C 215.582 406.939 210.561 403.655 201.36 420.651 C 201.62' +
    '2 431.214 208.652 435.811 212 438 C 215.348 440.189 222.378 444.786 232.16 440.789 C' +
    ' 244.039 425.545 239.018 422.261 251.357 389.502 Z" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="6" stroke-linejoin="round"/><path d="M 260.643 389.502 C 272.982 422.2' +
    '61 267.961 425.545 279.84 440.789 C 289.622 444.786 296.652 440.189 300 438 C 303.34' +
    '8 435.811 310.378 431.214 310.64 420.651 C 301.439 403.655 296.418 406.939 271.357 3' +
    '82.498 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/>' +
    '<path d="M 248.96 390 C 240.6 424.1 234 424.1 235.76 443.32 C 242.36 452 251.6 452 2' +
    '56 452 C 260.4 452 269.64 452 276.24 443.32 C 278 424.1 271.4 424.1 263.04 390 Z" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 2' +
    '23.5 388 A 4.5 4.5 0 0 1 232.5 388 L 232.5 462 A 4.5 4.5 0 0 1 223.5 462 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 232 462' +
    ' L 216 472 M 232 462 L 232 474 M 232 462 L 248 472" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 279.5 388 A' +
    ' 4.5 4.5 0 0 1 288.5 388 L 288.5 462 A 4.5 4.5 0 0 1 279.5 462 Z" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 280 462 L 264 472' +
    ' M 280 462 L 280 474 M 280 462 L 296 472" fill="none" stroke="#303030" stroke-width=' +
    '"4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="330" rx="8' +
    '4" ry="72" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="207.28" cy' +
    '="324" rx="27" ry="43.2" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ellipse ' +
    'cx="202.78" cy="331.2" rx="17.1" ry="28.8" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="5"/><path d="M 196.48 336.6 Q 207.28 347.4 218.08 334.8" fill="none" stroke="#3' +
    '03030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx=' +
    '"304.72" cy="324" rx="27" ry="43.2" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    '/><ellipse cx="309.22" cy="331.2" rx="17.1" ry="28.8" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="5"/><path d="M 293.92 336.6 Q 304.72 347.4 315.52 334.8" fill="none"' +
    ' stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><' +
    'path d="M 299.276 289.819 A 7.5 7.5 0 0 1 284.724 286.181 L 296.724 238.181 A 7.5 7.' +
    '5 0 0 1 311.276 241.819 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-l' +
    'inejoin="round"/><path d="M 310.431 236.141 A 7.5 7.5 0 0 1 297.569 243.859 L 273.56' +
    '9 203.859 A 7.5 7.5 0 0 1 286.431 196.141 Z" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="6" stroke-linejoin="round"/><circle cx="256" cy="176" r="62" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="7"/><circle cx="230.293" cy="166.927" r="12.0976" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="232.293" cy="169.927" r="7' +
    '.50049" fill="#303030" stroke="none"/><circle cx="235.374" cy="162.814" r="3.14537" ' +
    'fill="#FFFFFF" stroke="none"/><circle cx="281.707" cy="166.927" r="12.0976" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6"/><circle cx="283.707" cy="169.927" r="7.500' +
    '49" fill="#303030" stroke="none"/><circle cx="286.788" cy="162.814" r="3.14537" fill' +
    '="#FFFFFF" stroke="none"/><path d="M 239.366 180.537 C 272.634 180.537 272.634 191.1' +
    '22 266.585 212.293 C 262.049 221.366 249.951 221.366 245.415 212.293 C 239.366 191.1' +
    '22 239.366 180.537 239.366 180.537 Z" fill="#FFFFFF" stroke="#303030" stroke-width="' +
    '6" stroke-linejoin="round"/><path d="M 245.415 206.244 C 252.976 212.293 259.024 212' +
    '.293 265.073 206.244" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="' +
    'round" stroke-linejoin="round"/><circle cx="212.146" cy="189.61" r="8.31707" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="299.854" cy="189.61" r="8.317' +
    '07" fill="#FFFFFF" stroke="#303030" stroke-width="5"/>',
  ),
  mk('birds-shoebill', 'کفش‌منقار', 'Shoebill', 2,
    '<path d="M 240.643 382.498 C 215.582 406.939 210.561 403.655 201.36 420.651 C 201.62' +
    '2 431.214 208.652 435.811 212 438 C 215.348 440.189 222.378 444.786 232.16 440.789 C' +
    ' 244.039 425.545 239.018 422.261 251.357 389.502 Z" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="6" stroke-linejoin="round"/><path d="M 260.643 389.502 C 272.982 422.2' +
    '61 267.961 425.545 279.84 440.789 C 289.622 444.786 296.652 440.189 300 438 C 303.34' +
    '8 435.811 310.378 431.214 310.64 420.651 C 301.439 403.655 296.418 406.939 271.357 3' +
    '82.498 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/>' +
    '<path d="M 248.96 390 C 240.6 424.1 234 424.1 235.76 443.32 C 242.36 452 251.6 452 2' +
    '56 452 C 260.4 452 269.64 452 276.24 443.32 C 278 424.1 271.4 424.1 263.04 390 Z" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 2' +
    '23.5 388 A 4.5 4.5 0 0 1 232.5 388 L 232.5 462 A 4.5 4.5 0 0 1 223.5 462 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 232 462' +
    ' L 216 472 M 232 462 L 232 474 M 232 462 L 248 472" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 279.5 388 A' +
    ' 4.5 4.5 0 0 1 288.5 388 L 288.5 462 A 4.5 4.5 0 0 1 279.5 462 Z" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 280 462 L 264 472' +
    ' M 280 462 L 280 474 M 280 462 L 296 472" fill="none" stroke="#303030" stroke-width=' +
    '"4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="330" rx="8' +
    '4" ry="72" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="207.28" cy' +
    '="324" rx="27" ry="43.2" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ellipse ' +
    'cx="202.78" cy="331.2" rx="17.1" ry="28.8" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="5"/><path d="M 196.48 336.6 Q 207.28 347.4 218.08 334.8" fill="none" stroke="#3' +
    '03030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx=' +
    '"304.72" cy="324" rx="27" ry="43.2" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    '/><ellipse cx="309.22" cy="331.2" rx="17.1" ry="28.8" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="5"/><path d="M 293.92 336.6 Q 304.72 347.4 315.52 334.8" fill="none"' +
    ' stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><' +
    'path d="M 299.276 289.819 A 7.5 7.5 0 0 1 284.724 286.181 L 296.724 238.181 A 7.5 7.' +
    '5 0 0 1 311.276 241.819 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-l' +
    'inejoin="round"/><path d="M 310.431 236.141 A 7.5 7.5 0 0 1 297.569 243.859 L 273.56' +
    '9 203.859 A 7.5 7.5 0 0 1 286.431 196.141 Z" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="6" stroke-linejoin="round"/><circle cx="256" cy="176" r="62" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="7"/><circle cx="230.293" cy="166.927" r="12.0976" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="232.293" cy="169.927" r="7' +
    '.50049" fill="#303030" stroke="none"/><circle cx="235.374" cy="162.814" r="3.14537" ' +
    'fill="#FFFFFF" stroke="none"/><circle cx="281.707" cy="166.927" r="12.0976" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6"/><circle cx="283.707" cy="169.927" r="7.500' +
    '49" fill="#303030" stroke="none"/><circle cx="286.788" cy="162.814" r="3.14537" fill' +
    '="#FFFFFF" stroke="none"/><rect x="237.854" y="180.537" width="36.2927" height="33.2' +
    '683" rx="10.5854" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><path d="M 246.9' +
    '27 180.537 L 246.927 213.805 M 265.073 180.537 L 265.073 213.805" fill="none" stroke' +
    '="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle ' +
    'cx="212.146" cy="189.61" r="8.31707" fill="#FFFFFF" stroke="#303030" stroke-width="5' +
    '"/><circle cx="299.854" cy="189.61" r="8.31707" fill="#FFFFFF" stroke="#303030" stro' +
    'ke-width="5"/>',
  ),
  mk('birds-swan', 'قو', 'Swan', 1,
    '<path d="M 240.643 382.498 C 215.582 406.939 210.561 403.655 201.36 420.651 C 201.62' +
    '2 431.214 208.652 435.811 212 438 C 215.348 440.189 222.378 444.786 232.16 440.789 C' +
    ' 244.039 425.545 239.018 422.261 251.357 389.502 Z" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="6" stroke-linejoin="round"/><path d="M 260.643 389.502 C 272.982 422.2' +
    '61 267.961 425.545 279.84 440.789 C 289.622 444.786 296.652 440.189 300 438 C 303.34' +
    '8 435.811 310.378 431.214 310.64 420.651 C 301.439 403.655 296.418 406.939 271.357 3' +
    '82.498 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/>' +
    '<path d="M 248.96 390 C 240.6 424.1 234 424.1 235.76 443.32 C 242.36 452 251.6 452 2' +
    '56 452 C 260.4 452 269.64 452 276.24 443.32 C 278 424.1 271.4 424.1 263.04 390 Z" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 2' +
    '23.5 388 A 4.5 4.5 0 0 1 232.5 388 L 232.5 462 A 4.5 4.5 0 0 1 223.5 462 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 232 462' +
    ' L 216 472 M 232 462 L 232 474 M 232 462 L 248 472" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 279.5 388 A' +
    ' 4.5 4.5 0 0 1 288.5 388 L 288.5 462 A 4.5 4.5 0 0 1 279.5 462 Z" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 280 462 L 264 472' +
    ' M 280 462 L 280 474 M 280 462 L 296 472" fill="none" stroke="#303030" stroke-width=' +
    '"4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="332" rx="8' +
    '8" ry="72" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="204.96" cy' +
    '="326" rx="27" ry="43.2" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ellipse ' +
    'cx="200.46" cy="333.2" rx="17.1" ry="28.8" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="5"/><path d="M 194.16 338.6 Q 204.96 349.4 215.76 336.8" fill="none" stroke="#3' +
    '03030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx=' +
    '"307.04" cy="326" rx="27" ry="43.2" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    '/><ellipse cx="311.54" cy="333.2" rx="17.1" ry="28.8" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="5"/><path d="M 296.24 338.6 Q 307.04 349.4 317.84 336.8" fill="none"' +
    ' stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><' +
    'path d="M 299.276 289.819 A 7.5 7.5 0 0 1 284.724 286.181 L 296.724 238.181 A 7.5 7.' +
    '5 0 0 1 311.276 241.819 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-l' +
    'inejoin="round"/><path d="M 310.431 236.141 A 7.5 7.5 0 0 1 297.569 243.859 L 273.56' +
    '9 203.859 A 7.5 7.5 0 0 1 286.431 196.141 Z" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="6" stroke-linejoin="round"/><circle cx="256" cy="176" r="58" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="7"/><circle cx="231.951" cy="167.512" r="11.3171" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="233.951" cy="170.512" r="7' +
    '.01659" fill="#303030" stroke="none"/><circle cx="236.704" cy="163.664" r="2.94244" ' +
    'fill="#FFFFFF" stroke="none"/><circle cx="280.049" cy="167.512" r="11.3171" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6"/><circle cx="282.049" cy="170.512" r="7.016' +
    '59" fill="#303030" stroke="none"/><circle cx="284.802" cy="163.664" r="2.94244" fill' +
    '="#FFFFFF" stroke="none"/><polygon points="242.561,183.073 269.439,183.073 256,201.4' +
    '63" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path ' +
    'd="M 249.634 190.146 Q 256 196.512 262.366 190.146" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="214.976" c' +
    'y="188.732" r="7.78049" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx' +
    '="297.024" cy="188.732" r="7.78049" fill="#FFFFFF" stroke="#303030" stroke-width="5"' +
    '/><path d="M 182.679 317.633 C 157.435 279.448 161.821 275.354 143.291 257.845 C 131' +
    '.065 253.539 124.924 259.271 122 262 C 119.076 264.729 112.935 270.461 116.389 282.9' +
    '55 C 132.579 302.646 136.965 298.552 173.321 326.367 Z" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="5" stroke-linejoin="round"/><path d="M 338.679 326.367 C 375.035 2' +
    '98.552 379.421 302.646 395.611 282.955 C 399.065 270.461 392.924 264.729 390 262 C 3' +
    '87.076 259.271 380.935 253.539 368.709 257.845 C 350.179 275.354 354.565 279.448 329' +
    '.321 317.633 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="ro' +
    'und"/>',
  ),
  mk('birds-black-swan', 'قوی سیاه', 'Black Swan', 2,
    '<path d="M 240.643 382.498 C 215.582 406.939 210.561 403.655 201.36 420.651 C 201.62' +
    '2 431.214 208.652 435.811 212 438 C 215.348 440.189 222.378 444.786 232.16 440.789 C' +
    ' 244.039 425.545 239.018 422.261 251.357 389.502 Z" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="6" stroke-linejoin="round"/><path d="M 260.643 389.502 C 272.982 422.2' +
    '61 267.961 425.545 279.84 440.789 C 289.622 444.786 296.652 440.189 300 438 C 303.34' +
    '8 435.811 310.378 431.214 310.64 420.651 C 301.439 403.655 296.418 406.939 271.357 3' +
    '82.498 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/>' +
    '<path d="M 248.96 390 C 240.6 424.1 234 424.1 235.76 443.32 C 242.36 452 251.6 452 2' +
    '56 452 C 260.4 452 269.64 452 276.24 443.32 C 278 424.1 271.4 424.1 263.04 390 Z" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 2' +
    '39.5 392 A 4.5 4.5 0 0 1 248.5 392 L 248.5 462 A 4.5 4.5 0 0 1 239.5 462 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 240 462' +
    ' L 226 472 M 240 462 L 240 474 M 240 462 L 254 472" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 263.731 393' +
    '.423 A 4.5 4.5 0 0 1 272.269 390.577 L 284.269 426.577 A 4.5 4.5 0 0 1 275.731 429.4' +
    '23 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><pat' +
    'h d="M 275.928 426.084 A 4.5 4.5 0 0 1 284.072 429.916 L 268.072 463.916 A 4.5 4.5 0' +
    ' 0 1 259.928 460.084 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-line' +
    'join="round"/><path d="M 260 462 L 246 472 M 260 462 L 260 474 M 260 462 L 274 472" ' +
    'fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin' +
    '="round"/><ellipse cx="256" cy="332" rx="88" ry="72" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="7"/><ellipse cx="204.96" cy="326" rx="27" ry="43.2" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="6"/><ellipse cx="200.46" cy="333.2" rx="17.1" ry="28.8"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 194.16 338.6 Q 204.96 ' +
    '349.4 215.76 336.8" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="ro' +
    'und" stroke-linejoin="round"/><ellipse cx="307.04" cy="326" rx="27" ry="43.2" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="6"/><ellipse cx="311.54" cy="333.2" rx="17.1' +
    '" ry="28.8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 296.24 338.' +
    '6 Q 307.04 349.4 317.84 336.8" fill="none" stroke="#303030" stroke-width="4" stroke-' +
    'linecap="round" stroke-linejoin="round"/><path d="M 299.276 289.819 A 7.5 7.5 0 0 1 ' +
    '284.724 286.181 L 296.724 238.181 A 7.5 7.5 0 0 1 311.276 241.819 Z" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 310.431 236.14' +
    '1 A 7.5 7.5 0 0 1 297.569 243.859 L 273.569 203.859 A 7.5 7.5 0 0 1 286.431 196.141 ' +
    'Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle' +
    ' cx="256" cy="176" r="58" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle ' +
    'cx="231.951" cy="167.512" r="11.3171" fill="#FFFFFF" stroke="#303030" stroke-width="' +
    '6"/><circle cx="233.951" cy="170.512" r="7.01659" fill="#303030" stroke="none"/><cir' +
    'cle cx="236.704" cy="163.664" r="2.94244" fill="#FFFFFF" stroke="none"/><circle cx="' +
    '280.049" cy="167.512" r="11.3171" fill="#FFFFFF" stroke="#303030" stroke-width="6"/>' +
    '<circle cx="282.049" cy="170.512" r="7.01659" fill="#303030" stroke="none"/><circle ' +
    'cx="284.802" cy="163.664" r="2.94244" fill="#FFFFFF" stroke="none"/><polygon points=' +
    '"244.683,181.659 267.317,181.659 265.902,207.122 246.098,207.122" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 246.098 192.976 L' +
    ' 265.902 192.976" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="roun' +
    'd" stroke-linejoin="round"/><circle cx="214.976" cy="188.732" r="7.78049" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="5"/><circle cx="297.024" cy="188.732" r="7.78049' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 214 250 C 236 236 276' +
    ' 236 298 250" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" s' +
    'troke-linejoin="round"/><path d="M 184.61 315.561 C 161.484 280.589 165.806 276.427 ' +
    '148.534 260.797 C 136.932 257.399 130.881 263.225 128 266 C 125.119 268.775 119.068 ' +
    '274.601 122.026 286.323 C 136.994 304.173 141.316 300.011 175.39 324.439 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><path d="M 336.61 ' +
    '324.439 C 370.684 300.011 375.006 304.173 389.974 286.323 C 392.932 274.601 386.881 ' +
    '268.775 384 266 C 381.119 263.225 375.068 257.399 363.466 260.797 C 346.194 276.427 ' +
    '350.516 280.589 327.39 315.561 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" s' +
    'troke-linejoin="round"/>',
  ),
  mk('birds-seagull', 'مرغ دریایی', 'Seagull', 1,
    '<path d="M 240.643 382.498 C 215.582 406.939 210.561 403.655 201.36 420.651 C 201.62' +
    '2 431.214 208.652 435.811 212 438 C 215.348 440.189 222.378 444.786 232.16 440.789 C' +
    ' 244.039 425.545 239.018 422.261 251.357 389.502 Z" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="6" stroke-linejoin="round"/><path d="M 260.643 389.502 C 272.982 422.2' +
    '61 267.961 425.545 279.84 440.789 C 289.622 444.786 296.652 440.189 300 438 C 303.34' +
    '8 435.811 310.378 431.214 310.64 420.651 C 301.439 403.655 296.418 406.939 271.357 3' +
    '82.498 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/>' +
    '<path d="M 248.96 390 C 240.6 424.1 234 424.1 235.76 443.32 C 242.36 452 251.6 452 2' +
    '56 452 C 260.4 452 269.64 452 276.24 443.32 C 278 424.1 271.4 424.1 263.04 390 Z" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 2' +
    '23.5 388 A 4.5 4.5 0 0 1 232.5 388 L 232.5 462 A 4.5 4.5 0 0 1 223.5 462 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 232 462' +
    ' L 216 472 M 232 462 L 232 474 M 232 462 L 248 472" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 279.5 388 A' +
    ' 4.5 4.5 0 0 1 288.5 388 L 288.5 462 A 4.5 4.5 0 0 1 279.5 462 Z" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 280 462 L 264 472' +
    ' M 280 462 L 280 474 M 280 462 L 296 472" fill="none" stroke="#303030" stroke-width=' +
    '"4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="330" rx="8' +
    '4" ry="72" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="207.28" cy' +
    '="324" rx="27" ry="43.2" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ellipse ' +
    'cx="202.78" cy="331.2" rx="17.1" ry="28.8" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="5"/><path d="M 196.48 336.6 Q 207.28 347.4 218.08 334.8" fill="none" stroke="#3' +
    '03030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx=' +
    '"304.72" cy="324" rx="27" ry="43.2" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    '/><ellipse cx="309.22" cy="331.2" rx="17.1" ry="28.8" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="5"/><path d="M 293.92 336.6 Q 304.72 347.4 315.52 334.8" fill="none"' +
    ' stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><' +
    'path d="M 299.276 289.819 A 7.5 7.5 0 0 1 284.724 286.181 L 296.724 238.181 A 7.5 7.' +
    '5 0 0 1 311.276 241.819 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-l' +
    'inejoin="round"/><path d="M 310.431 236.141 A 7.5 7.5 0 0 1 297.569 243.859 L 273.56' +
    '9 203.859 A 7.5 7.5 0 0 1 286.431 196.141 Z" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="6" stroke-linejoin="round"/><circle cx="256" cy="176" r="62" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="7"/><circle cx="230.293" cy="166.927" r="12.0976" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="232.293" cy="169.927" r="7' +
    '.50049" fill="#303030" stroke="none"/><circle cx="235.374" cy="162.814" r="3.14537" ' +
    'fill="#FFFFFF" stroke="none"/><circle cx="281.707" cy="166.927" r="12.0976" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6"/><circle cx="283.707" cy="169.927" r="7.500' +
    '49" fill="#303030" stroke="none"/><circle cx="286.788" cy="162.814" r="3.14537" fill' +
    '="#FFFFFF" stroke="none"/><polygon points="243.902,182.049 268.098,182.049 266.585,2' +
    '09.268 245.415,209.268" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-line' +
    'join="round"/><path d="M 245.415 194.146 L 266.585 194.146" fill="none" stroke="#303' +
    '030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="21' +
    '2.146" cy="189.61" r="8.31707" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ci' +
    'rcle cx="299.854" cy="189.61" r="8.31707" fill="#FFFFFF" stroke="#303030" stroke-wid' +
    'th="5"/><path d="M 226 236 C 240 224 272 224 286 236" fill="none" stroke="#303030" s' +
    'troke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('birds-albatross', 'آلباتروس', 'Albatross', 2,
    '<path d="M 240.643 382.498 C 215.582 406.939 210.561 403.655 201.36 420.651 C 201.62' +
    '2 431.214 208.652 435.811 212 438 C 215.348 440.189 222.378 444.786 232.16 440.789 C' +
    ' 244.039 425.545 239.018 422.261 251.357 389.502 Z" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="6" stroke-linejoin="round"/><path d="M 260.643 389.502 C 272.982 422.2' +
    '61 267.961 425.545 279.84 440.789 C 289.622 444.786 296.652 440.189 300 438 C 303.34' +
    '8 435.811 310.378 431.214 310.64 420.651 C 301.439 403.655 296.418 406.939 271.357 3' +
    '82.498 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/>' +
    '<path d="M 248.96 390 C 240.6 424.1 234 424.1 235.76 443.32 C 242.36 452 251.6 452 2' +
    '56 452 C 260.4 452 269.64 452 276.24 443.32 C 278 424.1 271.4 424.1 263.04 390 Z" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 2' +
    '23.5 388 A 4.5 4.5 0 0 1 232.5 388 L 232.5 462 A 4.5 4.5 0 0 1 223.5 462 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 232 462' +
    ' L 216 472 M 232 462 L 232 474 M 232 462 L 248 472" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 279.5 388 A' +
    ' 4.5 4.5 0 0 1 288.5 388 L 288.5 462 A 4.5 4.5 0 0 1 279.5 462 Z" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 280 462 L 264 472' +
    ' M 280 462 L 280 474 M 280 462 L 296 472" fill="none" stroke="#303030" stroke-width=' +
    '"4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="330" rx="9' +
    '2" ry="74" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="202.64" cy' +
    '="324" rx="27" ry="43.2" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ellipse ' +
    'cx="198.14" cy="331.2" rx="17.1" ry="28.8" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="5"/><path d="M 191.84 336.6 Q 202.64 347.4 213.44 334.8" fill="none" stroke="#3' +
    '03030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx=' +
    '"309.36" cy="324" rx="27" ry="43.2" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    '/><ellipse cx="313.86" cy="331.2" rx="17.1" ry="28.8" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="5"/><path d="M 298.56 336.6 Q 309.36 347.4 320.16 334.8" fill="none"' +
    ' stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><' +
    'path d="M 299.276 289.819 A 7.5 7.5 0 0 1 284.724 286.181 L 296.724 238.181 A 7.5 7.' +
    '5 0 0 1 311.276 241.819 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-l' +
    'inejoin="round"/><path d="M 310.431 236.141 A 7.5 7.5 0 0 1 297.569 243.859 L 273.56' +
    '9 203.859 A 7.5 7.5 0 0 1 286.431 196.141 Z" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="6" stroke-linejoin="round"/><circle cx="256" cy="176" r="58" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="7"/><circle cx="231.951" cy="167.512" r="11.3171" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="233.951" cy="170.512" r="7' +
    '.01659" fill="#303030" stroke="none"/><circle cx="236.704" cy="163.664" r="2.94244" ' +
    'fill="#FFFFFF" stroke="none"/><circle cx="280.049" cy="167.512" r="11.3171" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6"/><circle cx="282.049" cy="170.512" r="7.016' +
    '59" fill="#303030" stroke="none"/><circle cx="284.802" cy="163.664" r="2.94244" fill' +
    '="#FFFFFF" stroke="none"/><path d="M 244.683 181.659 C 265.902 181.659 274.39 187.31' +
    '7 272.976 197.22 C 271.561 205.707 261.659 208.537 254.585 204.293 C 261.659 200.049' +
    ' 264.488 192.976 260.244 188.732 C 254.585 185.902 247.512 187.317 244.683 181.659 Z' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle ' +
    'cx="214.976" cy="188.732" r="7.78049" fill="#FFFFFF" stroke="#303030" stroke-width="' +
    '5"/><circle cx="297.024" cy="188.732" r="7.78049" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="5"/><path d="M 175.998 312.802 C 149.946 270.503 153.694 267.505 135.334' +
    ' 246.604 C 123.746 239.803 118.499 244.001 116 246 C 113.501 247.999 108.254 252.197' +
    ' 112.346 264.996 C 128.706 287.495 132.454 284.497 168.002 319.198 Z" fill="#FFFFFF"' +
    ' stroke="#303030" stroke-width="5" stroke-linejoin="round"/><path d="M 343.998 319.1' +
    '98 C 379.546 284.497 383.294 287.495 399.654 264.996 C 403.746 252.197 398.499 247.9' +
    '99 396 246 C 393.501 244.001 388.254 239.803 376.666 246.604 C 358.306 267.505 362.0' +
    '54 270.503 336.002 312.802 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" strok' +
    'e-linejoin="round"/>',
  ),
  mk('birds-puffin', 'طوطی دریایی', 'Puffin', 1,
    '<path d="M 240.643 382.498 C 215.582 406.939 210.561 403.655 201.36 420.651 C 201.62' +
    '2 431.214 208.652 435.811 212 438 C 215.348 440.189 222.378 444.786 232.16 440.789 C' +
    ' 244.039 425.545 239.018 422.261 251.357 389.502 Z" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="6" stroke-linejoin="round"/><path d="M 260.643 389.502 C 272.982 422.2' +
    '61 267.961 425.545 279.84 440.789 C 289.622 444.786 296.652 440.189 300 438 C 303.34' +
    '8 435.811 310.378 431.214 310.64 420.651 C 301.439 403.655 296.418 406.939 271.357 3' +
    '82.498 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/>' +
    '<path d="M 248.96 390 C 240.6 424.1 234 424.1 235.76 443.32 C 242.36 452 251.6 452 2' +
    '56 452 C 260.4 452 269.64 452 276.24 443.32 C 278 424.1 271.4 424.1 263.04 390 Z" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 2' +
    '23.5 388 A 4.5 4.5 0 0 1 232.5 388 L 232.5 462 A 4.5 4.5 0 0 1 223.5 462 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 232 462' +
    ' L 216 472 M 232 462 L 232 474 M 232 462 L 248 472" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 279.5 388 A' +
    ' 4.5 4.5 0 0 1 288.5 388 L 288.5 462 A 4.5 4.5 0 0 1 279.5 462 Z" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 280 462 L 264 472' +
    ' M 280 462 L 280 474 M 280 462 L 296 472" fill="none" stroke="#303030" stroke-width=' +
    '"4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="330" rx="8' +
    '4" ry="72" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="207.28" cy' +
    '="324" rx="27" ry="43.2" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ellipse ' +
    'cx="202.78" cy="331.2" rx="17.1" ry="28.8" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="5"/><path d="M 196.48 336.6 Q 207.28 347.4 218.08 334.8" fill="none" stroke="#3' +
    '03030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx=' +
    '"304.72" cy="324" rx="27" ry="43.2" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    '/><ellipse cx="309.22" cy="331.2" rx="17.1" ry="28.8" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="5"/><path d="M 293.92 336.6 Q 304.72 347.4 315.52 334.8" fill="none"' +
    ' stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><' +
    'path d="M 299.276 289.819 A 7.5 7.5 0 0 1 284.724 286.181 L 296.724 238.181 A 7.5 7.' +
    '5 0 0 1 311.276 241.819 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-l' +
    'inejoin="round"/><path d="M 310.431 236.141 A 7.5 7.5 0 0 1 297.569 243.859 L 273.56' +
    '9 203.859 A 7.5 7.5 0 0 1 286.431 196.141 Z" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="6" stroke-linejoin="round"/><circle cx="256" cy="176" r="60" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="7"/><circle cx="231.122" cy="167.22" r="11.7073" fill=' +
    '"#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="233.122" cy="170.22" r="7.2' +
    '5854" fill="#303030" stroke="none"/><circle cx="236.039" cy="163.239" r="3.0439" fil' +
    'l="#FFFFFF" stroke="none"/><circle cx="280.878" cy="167.22" r="11.7073" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="6"/><circle cx="282.878" cy="170.22" r="7.25854" f' +
    'ill="#303030" stroke="none"/><circle cx="285.795" cy="163.239" r="3.0439" fill="#FFF' +
    'FFF" stroke="none"/><polygon points="242.098,183.317 269.902,183.317 256,202.341" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 2' +
    '49.415 190.634 Q 256 197.22 262.585 190.634" fill="none" stroke="#303030" stroke-wid' +
    'th="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="213.561" cy="189.' +
    '171" r="8.04878" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="298.4' +
    '39" cy="189.171" r="8.04878" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><elli' +
    'pse cx="256" cy="206" rx="30" ry="24" fill="#FFFFFF" stroke="#303030" stroke-width="' +
    '5"/>',
  ),
  mk('birds-booby', 'سولا', 'Booby', 1,
    '<path d="M 240.643 382.498 C 215.582 406.939 210.561 403.655 201.36 420.651 C 201.62' +
    '2 431.214 208.652 435.811 212 438 C 215.348 440.189 222.378 444.786 232.16 440.789 C' +
    ' 244.039 425.545 239.018 422.261 251.357 389.502 Z" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="6" stroke-linejoin="round"/><path d="M 260.643 389.502 C 272.982 422.2' +
    '61 267.961 425.545 279.84 440.789 C 289.622 444.786 296.652 440.189 300 438 C 303.34' +
    '8 435.811 310.378 431.214 310.64 420.651 C 301.439 403.655 296.418 406.939 271.357 3' +
    '82.498 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/>' +
    '<path d="M 248.96 390 C 240.6 424.1 234 424.1 235.76 443.32 C 242.36 452 251.6 452 2' +
    '56 452 C 260.4 452 269.64 452 276.24 443.32 C 278 424.1 271.4 424.1 263.04 390 Z" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 2' +
    '23.5 388 A 4.5 4.5 0 0 1 232.5 388 L 232.5 462 A 4.5 4.5 0 0 1 223.5 462 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 232 462' +
    ' L 216 472 M 232 462 L 232 474 M 232 462 L 248 472" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 279.5 388 A' +
    ' 4.5 4.5 0 0 1 288.5 388 L 288.5 462 A 4.5 4.5 0 0 1 279.5 462 Z" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 280 462 L 264 472' +
    ' M 280 462 L 280 474 M 280 462 L 296 472" fill="none" stroke="#303030" stroke-width=' +
    '"4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="330" rx="8' +
    '4" ry="72" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="207.28" cy' +
    '="324" rx="27" ry="43.2" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ellipse ' +
    'cx="202.78" cy="331.2" rx="17.1" ry="28.8" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="5"/><path d="M 196.48 336.6 Q 207.28 347.4 218.08 334.8" fill="none" stroke="#3' +
    '03030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx=' +
    '"304.72" cy="324" rx="27" ry="43.2" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    '/><ellipse cx="309.22" cy="331.2" rx="17.1" ry="28.8" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="5"/><path d="M 293.92 336.6 Q 304.72 347.4 315.52 334.8" fill="none"' +
    ' stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><' +
    'path d="M 299.276 289.819 A 7.5 7.5 0 0 1 284.724 286.181 L 296.724 238.181 A 7.5 7.' +
    '5 0 0 1 311.276 241.819 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-l' +
    'inejoin="round"/><path d="M 310.431 236.141 A 7.5 7.5 0 0 1 297.569 243.859 L 273.56' +
    '9 203.859 A 7.5 7.5 0 0 1 286.431 196.141 Z" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="6" stroke-linejoin="round"/><circle cx="256" cy="176" r="62" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="7"/><path d="M 221.976 166.927 Q 230.293 159.366 238.6' +
    '1 166.927" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stro' +
    'ke-linejoin="round"/><path d="M 273.39 166.927 Q 281.707 159.366 290.024 166.927" fi' +
    'll="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="' +
    'round"/><polygon points="243.902,182.049 268.098,182.049 266.585,209.268 245.415,209' +
    '.268" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><pat' +
    'h d="M 245.415 194.146 L 266.585 194.146" fill="none" stroke="#303030" stroke-width=' +
    '"4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="212.146" cy="189.61"' +
    ' r="8.31707" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="299.854" ' +
    'cy="189.61" r="8.31707" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M' +
    ' 234 148 C 246 138 266 138 278 148" fill="none" stroke="#303030" stroke-width="4" st' +
    'roke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('birds-cormorant', 'باکلان', 'Cormorant', 2,
    '<path d="M 240.643 382.498 C 215.582 406.939 210.561 403.655 201.36 420.651 C 201.62' +
    '2 431.214 208.652 435.811 212 438 C 215.348 440.189 222.378 444.786 232.16 440.789 C' +
    ' 244.039 425.545 239.018 422.261 251.357 389.502 Z" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="6" stroke-linejoin="round"/><path d="M 260.643 389.502 C 272.982 422.2' +
    '61 267.961 425.545 279.84 440.789 C 289.622 444.786 296.652 440.189 300 438 C 303.34' +
    '8 435.811 310.378 431.214 310.64 420.651 C 301.439 403.655 296.418 406.939 271.357 3' +
    '82.498 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/>' +
    '<path d="M 248.96 390 C 240.6 424.1 234 424.1 235.76 443.32 C 242.36 452 251.6 452 2' +
    '56 452 C 260.4 452 269.64 452 276.24 443.32 C 278 424.1 271.4 424.1 263.04 390 Z" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 2' +
    '23.5 388 A 4.5 4.5 0 0 1 232.5 388 L 232.5 462 A 4.5 4.5 0 0 1 223.5 462 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 232 462' +
    ' L 216 472 M 232 462 L 232 474 M 232 462 L 248 472" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 279.5 388 A' +
    ' 4.5 4.5 0 0 1 288.5 388 L 288.5 462 A 4.5 4.5 0 0 1 279.5 462 Z" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 280 462 L 264 472' +
    ' M 280 462 L 280 474 M 280 462 L 296 472" fill="none" stroke="#303030" stroke-width=' +
    '"4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="330" rx="8' +
    '4" ry="72" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="207.28" cy' +
    '="324" rx="27" ry="43.2" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ellipse ' +
    'cx="202.78" cy="331.2" rx="17.1" ry="28.8" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="5"/><path d="M 196.48 336.6 Q 207.28 347.4 218.08 334.8" fill="none" stroke="#3' +
    '03030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx=' +
    '"304.72" cy="324" rx="27" ry="43.2" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    '/><ellipse cx="309.22" cy="331.2" rx="17.1" ry="28.8" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="5"/><path d="M 293.92 336.6 Q 304.72 347.4 315.52 334.8" fill="none"' +
    ' stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><' +
    'path d="M 299.276 289.819 A 7.5 7.5 0 0 1 284.724 286.181 L 296.724 238.181 A 7.5 7.' +
    '5 0 0 1 311.276 241.819 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-l' +
    'inejoin="round"/><path d="M 310.431 236.141 A 7.5 7.5 0 0 1 297.569 243.859 L 273.56' +
    '9 203.859 A 7.5 7.5 0 0 1 286.431 196.141 Z" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="6" stroke-linejoin="round"/><circle cx="256" cy="176" r="62" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="7"/><circle cx="230.293" cy="166.927" r="12.0976" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="232.293" cy="169.927" r="7' +
    '.50049" fill="#303030" stroke="none"/><circle cx="235.374" cy="162.814" r="3.14537" ' +
    'fill="#FFFFFF" stroke="none"/><circle cx="281.707" cy="166.927" r="12.0976" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6"/><circle cx="283.707" cy="169.927" r="7.500' +
    '49" fill="#303030" stroke="none"/><circle cx="286.788" cy="162.814" r="3.14537" fill' +
    '="#FFFFFF" stroke="none"/><path d="M 243.902 182.049 C 266.585 182.049 275.659 188.0' +
    '98 274.146 198.683 C 272.634 207.756 262.049 210.78 254.488 206.244 C 262.049 201.70' +
    '7 265.073 194.146 260.537 189.61 C 254.488 186.585 246.927 188.098 243.902 182.049 Z' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle ' +
    'cx="212.146" cy="189.61" r="8.31707" fill="#FFFFFF" stroke="#303030" stroke-width="5' +
    '"/><circle cx="299.854" cy="189.61" r="8.31707" fill="#FFFFFF" stroke="#303030" stro' +
    'ke-width="5"/>',
  ),
  mk('birds-penguin', 'پنگوئن', 'Penguin', 1,
    '<path d="M 223.5 434 A 4.5 4.5 0 0 1 232.5 434 L 232.5 466 A 4.5 4.5 0 0 1 223.5 466' +
    ' Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path ' +
    'd="M 232 466 L 216 476 M 232 466 L 232 478 M 232 466 L 248 476" fill="none" stroke="' +
    '#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M' +
    ' 279.5 434 A 4.5 4.5 0 0 1 288.5 434 L 288.5 466 A 4.5 4.5 0 0 1 279.5 466 Z" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 280 4' +
    '66 L 264 476 M 280 466 L 280 478 M 280 466 L 296 476" fill="none" stroke="#303030" s' +
    'troke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 256 246 C' +
    ' 350 246 370 344 360 400 C 348 452 302 470 256 470 C 210 470 164 452 152 400 C 142 3' +
    '44 162 246 256 246 Z" fill="#FFFFFF" stroke="#303030" stroke-width="7" stroke-linejo' +
    'in="round"/><ellipse cx="256" cy="384" rx="66" ry="64" fill="#FFFFFF" stroke="#30303' +
    '0" stroke-width="5"/><ellipse cx="176" cy="366" rx="28.5" ry="45.6" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="6"/><ellipse cx="171.25" cy="373.6" rx="18.05" ry="30.' +
    '4" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 164.6 379.3 Q 176 39' +
    '0.7 187.4 377.4" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round' +
    '" stroke-linejoin="round"/><ellipse cx="336" cy="366" rx="28.5" ry="45.6" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="6"/><ellipse cx="340.75" cy="373.6" rx="18.05" r' +
    'y="30.4" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 324.6 379.3 Q ' +
    '336 390.7 347.4 377.4" fill="none" stroke="#303030" stroke-width="4" stroke-linecap=' +
    '"round" stroke-linejoin="round"/><circle cx="256" cy="204" r="70" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="7"/><ellipse cx="256" cy="212" rx="48" ry="38" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="5"/><circle cx="236" cy="202" r="14" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="6"/><circle cx="238" cy="205" r="8.68" fill="#30' +
    '3030" stroke="none"/><circle cx="241.88" cy="197.24" r="3.64" fill="#FFFFFF" stroke=' +
    '"none"/><circle cx="276" cy="202" r="14" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="6"/><circle cx="278" cy="205" r="8.68" fill="#303030" stroke="none"/><circle cx="' +
    '281.88" cy="197.24" r="3.64" fill="#FFFFFF" stroke="none"/><polygon points="248,224 ' +
    '264,224 256,236" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="r' +
    'ound"/><circle cx="222" cy="224" r="9" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"4"/><circle cx="290" cy="224" r="9" fill="#FFFFFF" stroke="#303030" stroke-width="4' +
    '"/><path d="M 186 204 C 186 162 216 134 256 134 C 296 134 326 162 326 204 C 326 178 ' +
    '296 156 256 156 C 216 156 186 178 186 204 Z" fill="#303030" stroke="#303030" stroke-' +
    'width="5" stroke-linejoin="round"/>',
  ),
  mk('birds-hummingbird', 'مرغ مگس‌خوار', 'Hummingbird', 2,
    '<path d="M 210.719 284.697 C 185.522 236.774 189.946 233.678 171.406 209.703 C 159.1' +
    '43 201.6 152.949 205.936 150 208 C 147.051 210.064 140.857 214.4 144.274 228.697 C 1' +
    '60.454 254.322 164.878 251.226 201.281 291.303 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><path d="M 310.719 291.303 C 347.122 251.226' +
    ' 351.546 254.322 367.726 228.697 C 371.143 214.4 364.949 210.064 362 208 C 359.051 2' +
    '05.936 352.857 201.6 340.594 209.703 C 322.054 233.678 326.478 236.774 301.281 284.6' +
    '97 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><pat' +
    'h d="M 217.385 293.582 C 199.405 259.911 202.579 257.644 189.332 240.888 C 180.559 2' +
    '35.315 176.116 238.489 174 240 C 171.884 241.511 167.441 244.685 169.868 254.792 C 1' +
    '81.421 272.756 184.595 270.489 210.615 298.418 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="5" stroke-linejoin="round"/><path d="M 301.385 298.418 C 327.405 270.489' +
    ' 330.579 272.756 342.132 254.792 C 344.559 244.685 340.116 241.511 338 240 C 335.884' +
    ' 238.489 331.441 235.315 322.668 240.888 C 309.421 257.644 312.595 259.911 294.615 2' +
    '93.582 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/>' +
    '<path d="M 234 396 A 4 4 0 0 1 242 396 L 242 452 A 4 4 0 0 1 234 452 Z" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 234 452 L 2' +
    '22 462 M 238 452 L 238 464 M 238 452 L 250 462" fill="none" stroke="#303030" stroke-' +
    'width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 270 396 A 4 4 0' +
    ' 0 1 278 396 L 278 452 A 4 4 0 0 1 270 452 Z" fill="#FFFFFF" stroke="#303030" stroke' +
    '-width="6" stroke-linejoin="round"/><path d="M 270 452 L 258 462 M 274 452 L 274 464' +
    ' M 274 452 L 286 462" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="' +
    'round" stroke-linejoin="round"/><ellipse cx="256" cy="340" rx="72" ry="66" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="7"/><circle cx="256" cy="208" r="62" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="7"/><circle cx="230.293" cy="166.927" r="12.0976' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="232.293" cy="169.927' +
    '" r="7.50049" fill="#303030" stroke="none"/><circle cx="235.374" cy="162.814" r="3.1' +
    '4537" fill="#FFFFFF" stroke="none"/><circle cx="281.707" cy="166.927" r="12.0976" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="283.707" cy="169.927" r=' +
    '"7.50049" fill="#303030" stroke="none"/><circle cx="286.788" cy="162.814" r="3.14537' +
    '" fill="#FFFFFF" stroke="none"/><polygon points="249.195,182.049 262.805,182.049 258' +
    '.268,234.976 253.732,234.976" fill="#FFFFFF" stroke="#303030" stroke-width="5" strok' +
    'e-linejoin="round"/><circle cx="212.146" cy="189.61" r="8.31707" fill="#FFFFFF" stro' +
    'ke="#303030" stroke-width="5"/><circle cx="299.854" cy="189.61" r="8.31707" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="5"/>',
  ),
  mk('birds-honeyeater', 'عسل‌خوار', 'Honeyeater', 2,
    '<path d="M 210.719 284.697 C 185.522 236.774 189.946 233.678 171.406 209.703 C 159.1' +
    '43 201.6 152.949 205.936 150 208 C 147.051 210.064 140.857 214.4 144.274 228.697 C 1' +
    '60.454 254.322 164.878 251.226 201.281 291.303 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><path d="M 310.719 291.303 C 347.122 251.226' +
    ' 351.546 254.322 367.726 228.697 C 371.143 214.4 364.949 210.064 362 208 C 359.051 2' +
    '05.936 352.857 201.6 340.594 209.703 C 322.054 233.678 326.478 236.774 301.281 284.6' +
    '97 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><pat' +
    'h d="M 217.385 293.582 C 199.405 259.911 202.579 257.644 189.332 240.888 C 180.559 2' +
    '35.315 176.116 238.489 174 240 C 171.884 241.511 167.441 244.685 169.868 254.792 C 1' +
    '81.421 272.756 184.595 270.489 210.615 298.418 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="5" stroke-linejoin="round"/><path d="M 301.385 298.418 C 327.405 270.489' +
    ' 330.579 272.756 342.132 254.792 C 344.559 244.685 340.116 241.511 338 240 C 335.884' +
    ' 238.489 331.441 235.315 322.668 240.888 C 309.421 257.644 312.595 259.911 294.615 2' +
    '93.582 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/>' +
    '<path d="M 234 396 A 4 4 0 0 1 242 396 L 242 452 A 4 4 0 0 1 234 452 Z" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 234 452 L 2' +
    '22 462 M 238 452 L 238 464 M 238 452 L 250 462" fill="none" stroke="#303030" stroke-' +
    'width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 270 396 A 4 4 0' +
    ' 0 1 278 396 L 278 452 A 4 4 0 0 1 270 452 Z" fill="#FFFFFF" stroke="#303030" stroke' +
    '-width="6" stroke-linejoin="round"/><path d="M 270 452 L 258 462 M 274 452 L 274 464' +
    ' M 274 452 L 286 462" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="' +
    'round" stroke-linejoin="round"/><ellipse cx="256" cy="340" rx="72" ry="66" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="7"/><circle cx="256" cy="208" r="62" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="7"/><circle cx="230.293" cy="166.927" r="12.0976' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="232.293" cy="169.927' +
    '" r="7.50049" fill="#303030" stroke="none"/><circle cx="235.374" cy="162.814" r="3.1' +
    '4537" fill="#FFFFFF" stroke="none"/><circle cx="281.707" cy="166.927" r="12.0976" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="283.707" cy="169.927" r=' +
    '"7.50049" fill="#303030" stroke="none"/><circle cx="286.788" cy="162.814" r="3.14537' +
    '" fill="#FFFFFF" stroke="none"/><path d="M 246.171 182.049 C 265.829 182.049 265.829' +
    ' 215.317 254.488 228.927 C 251.463 230.439 248.439 227.415 249.951 221.366 C 243.902' +
    ' 206.244 243.146 189.61 246.171 182.049 Z" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="5" stroke-linejoin="round"/><circle cx="212.146" cy="189.61" r="8.31707" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="299.854" cy="189.61" r="8.31' +
    '707" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 256 130 C 256 96 2' +
    '64 82 274 72" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" s' +
    'troke-linejoin="round"/><path d="M 275.643 89.2143 C 287.669 67.5563 291.084 68.6947' +
    ' 294.513 55.3712 C 293.058 48.3527 288.277 46.7589 286 46 C 283.723 45.2411 278.942 ' +
    '43.6473 273.567 48.3888 C 268.316 61.1053 271.731 62.2437 268.357 86.7857 Z" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/>',
  ),
  mk('birds-sunbird', 'شهدخوار', 'Sunbird', 2,
    '<path d="M 210.719 284.697 C 185.522 236.774 189.946 233.678 171.406 209.703 C 159.1' +
    '43 201.6 152.949 205.936 150 208 C 147.051 210.064 140.857 214.4 144.274 228.697 C 1' +
    '60.454 254.322 164.878 251.226 201.281 291.303 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="6" stroke-linejoin="round"/><path d="M 310.719 291.303 C 347.122 251.226' +
    ' 351.546 254.322 367.726 228.697 C 371.143 214.4 364.949 210.064 362 208 C 359.051 2' +
    '05.936 352.857 201.6 340.594 209.703 C 322.054 233.678 326.478 236.774 301.281 284.6' +
    '97 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><pat' +
    'h d="M 217.385 293.582 C 199.405 259.911 202.579 257.644 189.332 240.888 C 180.559 2' +
    '35.315 176.116 238.489 174 240 C 171.884 241.511 167.441 244.685 169.868 254.792 C 1' +
    '81.421 272.756 184.595 270.489 210.615 298.418 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="5" stroke-linejoin="round"/><path d="M 301.385 298.418 C 327.405 270.489' +
    ' 330.579 272.756 342.132 254.792 C 344.559 244.685 340.116 241.511 338 240 C 335.884' +
    ' 238.489 331.441 235.315 322.668 240.888 C 309.421 257.644 312.595 259.911 294.615 2' +
    '93.582 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/>' +
    '<path d="M 234 396 A 4 4 0 0 1 242 396 L 242 452 A 4 4 0 0 1 234 452 Z" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 234 452 L 2' +
    '22 462 M 238 452 L 238 464 M 238 452 L 250 462" fill="none" stroke="#303030" stroke-' +
    'width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 270 396 A 4 4 0' +
    ' 0 1 278 396 L 278 452 A 4 4 0 0 1 270 452 Z" fill="#FFFFFF" stroke="#303030" stroke' +
    '-width="6" stroke-linejoin="round"/><path d="M 270 452 L 258 462 M 274 452 L 274 464' +
    ' M 274 452 L 286 462" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="' +
    'round" stroke-linejoin="round"/><ellipse cx="256" cy="340" rx="72" ry="66" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="7"/><circle cx="256" cy="208" r="62" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="7"/><circle cx="230.293" cy="166.927" r="12.0976' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="232.293" cy="169.927' +
    '" r="7.50049" fill="#303030" stroke="none"/><circle cx="235.374" cy="162.814" r="3.1' +
    '4537" fill="#FFFFFF" stroke="none"/><circle cx="281.707" cy="166.927" r="12.0976" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="283.707" cy="169.927" r=' +
    '"7.50049" fill="#303030" stroke="none"/><circle cx="286.788" cy="162.814" r="3.14537' +
    '" fill="#FFFFFF" stroke="none"/><path d="M 246.171 182.049 C 265.829 182.049 265.829' +
    ' 215.317 254.488 228.927 C 251.463 230.439 248.439 227.415 249.951 221.366 C 243.902' +
    ' 206.244 243.146 189.61 246.171 182.049 Z" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="5" stroke-linejoin="round"/><circle cx="212.146" cy="189.61" r="8.31707" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="299.854" cy="189.61" r="8.31' +
    '707" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><polygon points="238,296 274,' +
    '296 256,330" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round' +
    '"/>',
  ),
  mk('birds-toucan', 'توکان', 'Toucan', 2,
    '<path d="M 306.379 376.199 C 356.762 341.279 362.18 346.89 385.265 321.706 C 390.924' +
    ' 305.397 383.339 297.542 379.726 293.801 C 376.114 290.061 368.529 282.205 352.032 2' +
    '87.292 C 326.058 309.484 331.476 315.095 294.82 364.229 Z" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="6" stroke-linejoin="round"/><path d="M 288.818 364.842 C 322.45' +
    '2 313.591 329.577 316.764 341.547 284.766 C 340.685 267.525 330.709 263.083 325.959 ' +
    '260.968 C 321.208 258.853 311.232 254.412 297.843 265.308 C 282.073 295.614 289.199 ' +
    '298.786 273.617 358.074 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-l' +
    'inejoin="round"/><path d="M 264.32 358 C 274.2 297.5 282 297.5 279.92 263.4 C 272.12' +
    ' 248 261.2 248 256 248 C 250.8 248 239.88 248 232.08 263.4 C 230 297.5 237.8 297.5 2' +
    '47.68 358 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round' +
    '"/><path d="M 238.383 358.074 C 222.801 298.786 229.927 295.614 214.157 265.308 C 20' +
    '0.768 254.412 190.792 258.853 186.041 260.968 C 181.291 263.083 171.315 267.525 170.' +
    '453 284.766 C 182.423 316.764 189.548 313.591 223.182 364.842 Z" fill="#FFFFFF" stro' +
    'ke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 217.18 364.229 C 1' +
    '80.524 315.095 185.942 309.484 159.968 287.292 C 143.471 282.205 135.886 290.061 132' +
    '.274 293.801 C 128.661 297.542 121.076 305.397 126.735 321.706 C 149.82 346.89 155.2' +
    '38 341.279 205.621 376.199 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" strok' +
    'e-linejoin="round"/><path d="M 217.5 414 A 4.5 4.5 0 0 1 226.5 414 L 226.5 462 A 4.5' +
    ' 4.5 0 0 1 217.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-line' +
    'join="round"/><path d="M 226 462 L 210 472 M 226 462 L 226 474 M 226 462 L 242 472" ' +
    'fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin' +
    '="round"/><path d="M 285.5 414 A 4.5 4.5 0 0 1 294.5 414 L 294.5 462 A 4.5 4.5 0 0 1' +
    ' 285.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="roun' +
    'd"/><path d="M 286 462 L 270 472 M 286 462 L 286 474 M 286 462 L 302 472" fill="none' +
    '" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<ellipse cx="256" cy="330" rx="98" ry="90" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="7"/><ellipse cx="195.24" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#30303' +
    '0" stroke-width="6"/><ellipse cx="190.24" cy="334" rx="19" ry="32" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="5"/><path d="M 183.24 340 Q 195.24 352 207.24 338" fill' +
    '="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="ro' +
    'und"/><ellipse cx="316.76" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="6"/><ellipse cx="321.76" cy="334" rx="19" ry="32" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5"/><path d="M 304.76 340 Q 316.76 352 328.76 338" fill="n' +
    'one" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round' +
    '"/><path d="M 202.1 300 C 177.6 340 207 388 256 392 C 305 388 334.4 340 309.9 300 Z"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><circle c' +
    'x="256" cy="176" r="82" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx' +
    '="222" cy="164" r="16" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx=' +
    '"224" cy="167" r="9.92" fill="#303030" stroke="none"/><circle cx="228.72" cy="158.56' +
    '" r="4.16" fill="#FFFFFF" stroke="none"/><circle cx="290" cy="164" r="16" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="6"/><circle cx="292" cy="167" r="9.92" fill="#30' +
    '3030" stroke="none"/><circle cx="296.72" cy="158.56" r="4.16" fill="#FFFFFF" stroke=' +
    '"none"/><rect x="232" y="182" width="48" height="44" rx="14" fill="#FFFFFF" stroke="' +
    '#303030" stroke-width="6"/><path d="M 244 182 L 244 226 M 268 182 L 268 226" fill="n' +
    'one" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round' +
    '"/><circle cx="198" cy="194" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="5"' +
    '/><circle cx="314" cy="194" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="5"/' +
    '>',
  ),
  mk('birds-rooster', 'خروس', 'Rooster', 2,
    '<path d="M 311.695 381.999 C 385.19 343.427 389.217 349.396 426.693 321.802 C 440.07' +
    '7 304.089 434.44 295.733 431.756 291.753 C 429.072 287.774 423.435 279.417 401.999 2' +
    '85.191 C 362.375 309.602 366.401 315.571 303.106 369.265 Z" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="6" stroke-linejoin="round"/><path d="M 293.651 367.199 C 342.7' +
    '99 300.312 349.035 303.912 370.622 262.682 C 374.886 240.895 366.157 235.855 362 233' +
    '.455 C 357.843 231.055 349.114 226.015 332.378 240.602 C 307.465 279.912 313.701 283' +
    '.512 280.349 359.519 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-line' +
    'join="round"/><path d="M 231.651 359.519 C 198.299 283.512 204.535 279.912 179.622 2' +
    '40.602 C 162.886 226.015 154.157 231.055 150 233.455 C 145.843 235.855 137.114 240.8' +
    '95 141.378 262.682 C 162.965 303.912 169.201 300.312 218.349 367.199 Z" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 208.894 369' +
    '.265 C 145.599 315.571 149.625 309.602 110.001 285.191 C 88.5648 279.417 82.9282 287' +
    '.774 80.244 291.753 C 77.5599 295.733 71.9232 304.089 85.3068 321.802 C 122.783 349.' +
    '396 126.81 343.427 200.305 381.999 Z" fill="#FFFFFF" stroke="#303030" stroke-width="' +
    '6" stroke-linejoin="round"/><path d="M 221.5 414 A 4.5 4.5 0 0 1 230.5 414 L 230.5 4' +
    '62 A 4.5 4.5 0 0 1 221.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 230 462 L 214 472 M 230 462 L 230 474 M 230 462 L 2' +
    '46 472" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-' +
    'linejoin="round"/><path d="M 281.5 414 A 4.5 4.5 0 0 1 290.5 414 L 290.5 462 A 4.5 4' +
    '.5 0 0 1 281.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejo' +
    'in="round"/><path d="M 282 462 L 266 472 M 282 462 L 282 474 M 282 462 L 298 472" fi' +
    'll="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="' +
    'round"/><ellipse cx="256" cy="332" rx="92" ry="86" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="7"/><ellipse cx="176" cy="326" rx="27" ry="43.2" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="6"/><ellipse cx="171.5" cy="333.2" rx="17.1" ry="28.8" fill=' +
    '"#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 165.2 338.6 Q 176 349.4 186.' +
    '8 336.8" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke' +
    '-linejoin="round"/><ellipse cx="336" cy="326" rx="27" ry="43.2" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="6"/><ellipse cx="340.5" cy="333.2" rx="17.1" ry="28.8" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 325.2 338.6 Q 336 349.4 34' +
    '6.8 336.8" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stro' +
    'ke-linejoin="round"/><circle cx="256" cy="190" r="76" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="7"/><circle cx="224.488" cy="164.878" r="14.8293" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="6"/><circle cx="226.488" cy="167.878" r="9.19415" fill="' +
    '#303030" stroke="none"/><circle cx="230.716" cy="159.836" r="3.85561" fill="#FFFFFF"' +
    ' stroke="none"/><circle cx="287.512" cy="164.878" r="14.8293" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="6"/><circle cx="289.512" cy="167.878" r="9.19415" fill="#303' +
    '030" stroke="none"/><circle cx="293.74" cy="159.836" r="3.85561" fill="#FFFFFF" stro' +
    'ke="none"/><polygon points="238.39,185.268 273.61,185.268 256,209.366" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 247.659 194.' +
    '537 Q 256 202.878 264.341 194.537" fill="none" stroke="#303030" stroke-width="4" str' +
    'oke-linecap="round" stroke-linejoin="round"/><circle cx="202.244" cy="192.683" r="10' +
    '.1951" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="309.756" cy="19' +
    '2.683" r="10.1951" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><polygon points' +
    '="222,122 234,92 246,122 258,92 270,122 282,92 294,122" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="5" stroke-linejoin="round"/><path d="M 238 207.512 C 234 229.512 2' +
    '50 235.512 254 219.512 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-li' +
    'nejoin="round"/><path d="M 276 207.512 C 280 231.512 264 235.512 260 219.512 Z" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/>',
  ),
  mk('birds-chick', 'جوجه‌ی مرغ', 'Little Chick', 1,
    '<path d="M 240.643 398.498 C 215.582 422.939 210.561 419.655 201.36 436.651 C 201.62' +
    '2 447.214 208.652 451.811 212 454 C 215.348 456.189 222.378 460.786 232.16 456.789 C' +
    ' 244.039 441.545 239.018 438.261 251.357 405.502 Z" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="6" stroke-linejoin="round"/><path d="M 260.643 405.502 C 272.982 438.2' +
    '61 267.961 441.545 279.84 456.789 C 289.622 460.786 296.652 456.189 300 454 C 303.34' +
    '8 451.811 310.378 447.214 310.64 436.651 C 301.439 419.655 296.418 422.939 271.357 3' +
    '98.498 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/>' +
    '<path d="M 248.96 406 C 240.6 440.1 234 440.1 235.76 459.32 C 242.36 468 251.6 468 2' +
    '56 468 C 260.4 468 269.64 468 276.24 459.32 C 278 440.1 271.4 440.1 263.04 406 Z" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 2' +
    '17.5 414 A 4.5 4.5 0 0 1 226.5 414 L 226.5 462 A 4.5 4.5 0 0 1 217.5 462 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 226 462' +
    ' L 210 472 M 226 462 L 226 474 M 226 462 L 242 472" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 285.5 414 A' +
    ' 4.5 4.5 0 0 1 294.5 414 L 294.5 462 A 4.5 4.5 0 0 1 285.5 462 Z" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 286 462 L 270 472' +
    ' M 286 462 L 286 474 M 286 462 L 302 472" fill="none" stroke="#303030" stroke-width=' +
    '"4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="344" rx="8' +
    '4" ry="82" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="200.56" cy' +
    '="336" rx="23.4" ry="37.44" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ellip' +
    'se cx="196.66" cy="342.24" rx="14.82" ry="24.96" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 191.2 346.92 Q 200.56 356.28 209.92 345.36" fill="none" st' +
    'roke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ell' +
    'ipse cx="311.44" cy="336" rx="23.4" ry="37.44" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="6"/><ellipse cx="315.34" cy="342.24" rx="14.82" ry="24.96" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="5"/><path d="M 302.08 346.92 Q 311.44 356.28 320.8 345' +
    '.36" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-lin' +
    'ejoin="round"/><circle cx="256" cy="196" r="70" fill="#FFFFFF" stroke="#303030" stro' +
    'ke-width="7"/><path d="M 217.585 185.756 Q 226.976 177.22 236.366 185.756" fill="non' +
    'e" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/' +
    '><path d="M 275.634 185.756 Q 285.024 177.22 294.415 185.756" fill="none" stroke="#3' +
    '03030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><polygon poi' +
    'nts="247.463,204.537 264.537,204.537 256,221.61" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5" stroke-linejoin="round"/><circle cx="206.488" cy="211.366" r="9.39024"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="305.512" cy="211.366"' +
    ' r="9.39024" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 240 148 C ' +
    '250 140 266 142 274 152" fill="none" stroke="#303030" stroke-width="4" stroke-lineca' +
    'p="round" stroke-linejoin="round"/>',
  ),
  mk('birds-duck', 'اردک', 'Duck', 1,
    '<path d="M 233.867 402.378 C 202.384 422.102 196.634 416.831 184.527 433.117 C 184.1' +
    '17 445.107 192.167 452.486 196 456 C 199.833 459.514 207.883 466.893 219.793 465.443' +
    ' C 234.966 451.969 229.216 446.698 246.133 413.622 Z" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="6" stroke-linejoin="round"/><path d="M 265.993 413.757 C 284.16 446.' +
    '993 278.528 452.39 294.29 465.83 C 306.362 467.154 314.246 459.598 318 456 C 321.754' +
    ' 452.402 329.638 444.846 328.83 432.73 C 316.072 416.41 310.44 421.807 278.007 402.2' +
    '43 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><pat' +
    'h d="M 223.5 416 A 4.5 4.5 0 0 1 232.5 416 L 232.5 462 A 4.5 4.5 0 0 1 223.5 462 Z" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M' +
    ' 232 462 L 216 472 M 232 462 L 232 474 M 232 462 L 248 472" fill="none" stroke="#303' +
    '030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 279' +
    '.5 416 A 4.5 4.5 0 0 1 288.5 416 L 288.5 462 A 4.5 4.5 0 0 1 279.5 462 Z" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 280 462 L' +
    ' 264 472 M 280 462 L 280 474 M 280 462 L 296 472" fill="none" stroke="#303030" strok' +
    'e-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="33' +
    '4" rx="96" ry="86" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="19' +
    '8" cy="328" rx="27.6" ry="44.16" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><' +
    'ellipse cx="193.4" cy="335.36" rx="17.48" ry="29.44" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 186.96 340.88 Q 198 351.92 209.04 339.04" fill="none" ' +
    'stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><e' +
    'llipse cx="314" cy="328" rx="27.6" ry="44.16" fill="#FFFFFF" stroke="#303030" stroke' +
    '-width="6"/><ellipse cx="318.6" cy="335.36" rx="17.48" ry="29.44" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="5"/><path d="M 302.96 340.88 Q 314 351.92 325.04 339.04"' +
    ' fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoi' +
    'n="round"/><circle cx="256" cy="188" r="76" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="7"/><circle cx="224.488" cy="164.878" r="14.8293" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="6"/><circle cx="226.488" cy="167.878" r="9.19415" fill="#303030" s' +
    'troke="none"/><circle cx="230.716" cy="159.836" r="3.85561" fill="#FFFFFF" stroke="n' +
    'one"/><circle cx="287.512" cy="164.878" r="14.8293" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="6"/><circle cx="289.512" cy="167.878" r="9.19415" fill="#303030" strok' +
    'e="none"/><circle cx="293.74" cy="159.836" r="3.85561" fill="#FFFFFF" stroke="none"/' +
    '><polygon points="228.195,187.122 283.805,187.122 278.244,205.659 233.756,205.659" f' +
    'ill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M ' +
    '228.195 196.39 L 283.805 196.39" fill="none" stroke="#303030" stroke-width="4" strok' +
    'e-linecap="round" stroke-linejoin="round"/><circle cx="202.244" cy="192.683" r="10.1' +
    '951" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="309.756" cy="192.' +
    '683" r="10.1951" fill="#FFFFFF" stroke="#303030" stroke-width="5"/>',
  ),
  mk('birds-mandarin-duck', 'اردک ماندارین', 'Mandarin Duck', 2,
    '<path d="M 233.867 402.378 C 202.384 422.102 196.634 416.831 184.527 433.117 C 184.1' +
    '17 445.107 192.167 452.486 196 456 C 199.833 459.514 207.883 466.893 219.793 465.443' +
    ' C 234.966 451.969 229.216 446.698 246.133 413.622 Z" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="6" stroke-linejoin="round"/><path d="M 265.993 413.757 C 284.16 446.' +
    '993 278.528 452.39 294.29 465.83 C 306.362 467.154 314.246 459.598 318 456 C 321.754' +
    ' 452.402 329.638 444.846 328.83 432.73 C 316.072 416.41 310.44 421.807 278.007 402.2' +
    '43 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><pat' +
    'h d="M 223.5 416 A 4.5 4.5 0 0 1 232.5 416 L 232.5 462 A 4.5 4.5 0 0 1 223.5 462 Z" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M' +
    ' 232 462 L 216 472 M 232 462 L 232 474 M 232 462 L 248 472" fill="none" stroke="#303' +
    '030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 279' +
    '.5 416 A 4.5 4.5 0 0 1 288.5 416 L 288.5 462 A 4.5 4.5 0 0 1 279.5 462 Z" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 280 462 L' +
    ' 264 472 M 280 462 L 280 474 M 280 462 L 296 472" fill="none" stroke="#303030" strok' +
    'e-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="33' +
    '4" rx="96" ry="86" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="19' +
    '8" cy="328" rx="27.6" ry="44.16" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><' +
    'ellipse cx="193.4" cy="335.36" rx="17.48" ry="29.44" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 186.96 340.88 Q 198 351.92 209.04 339.04" fill="none" ' +
    'stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><e' +
    'llipse cx="314" cy="328" rx="27.6" ry="44.16" fill="#FFFFFF" stroke="#303030" stroke' +
    '-width="6"/><ellipse cx="318.6" cy="335.36" rx="17.48" ry="29.44" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="5"/><path d="M 302.96 340.88 Q 314 351.92 325.04 339.04"' +
    ' fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoi' +
    'n="round"/><circle cx="256" cy="188" r="76" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="7"/><circle cx="224.488" cy="164.878" r="14.8293" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="6"/><circle cx="226.488" cy="167.878" r="9.19415" fill="#303030" s' +
    'troke="none"/><circle cx="230.716" cy="159.836" r="3.85561" fill="#FFFFFF" stroke="n' +
    'one"/><circle cx="287.512" cy="164.878" r="14.8293" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="6"/><circle cx="289.512" cy="167.878" r="9.19415" fill="#303030" strok' +
    'e="none"/><circle cx="293.74" cy="159.836" r="3.85561" fill="#FFFFFF" stroke="none"/' +
    '><polygon points="228.195,187.122 283.805,187.122 278.244,205.659 233.756,205.659" f' +
    'ill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M ' +
    '228.195 196.39 L 283.805 196.39" fill="none" stroke="#303030" stroke-width="4" strok' +
    'e-linecap="round" stroke-linejoin="round"/><circle cx="202.244" cy="192.683" r="10.1' +
    '951" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="309.756" cy="192.' +
    '683" r="10.1951" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><polygon points="' +
    '220,114 232,80 244,114 256,80 268,114 280,80 292,114 304,80 316,114" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="5" stroke-linejoin="round"/><ellipse cx="256" cy="356' +
    '" rx="44" ry="40" fill="#FFFFFF" stroke="#303030" stroke-width="5"/>',
  ),
  mk('birds-duckling', 'جوجه‌ی اردک', 'Duckling', 1,
    '<path d="M 233.867 402.378 C 202.384 422.102 196.634 416.831 184.527 433.117 C 184.1' +
    '17 445.107 192.167 452.486 196 456 C 199.833 459.514 207.883 466.893 219.793 465.443' +
    ' C 234.966 451.969 229.216 446.698 246.133 413.622 Z" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="6" stroke-linejoin="round"/><path d="M 265.993 413.757 C 284.16 446.' +
    '993 278.528 452.39 294.29 465.83 C 306.362 467.154 314.246 459.598 318 456 C 321.754' +
    ' 452.402 329.638 444.846 328.83 432.73 C 316.072 416.41 310.44 421.807 278.007 402.2' +
    '43 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><pat' +
    'h d="M 223.5 416 A 4.5 4.5 0 0 1 232.5 416 L 232.5 462 A 4.5 4.5 0 0 1 223.5 462 Z" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M' +
    ' 232 462 L 216 472 M 232 462 L 232 474 M 232 462 L 248 472" fill="none" stroke="#303' +
    '030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 279' +
    '.5 416 A 4.5 4.5 0 0 1 288.5 416 L 288.5 462 A 4.5 4.5 0 0 1 279.5 462 Z" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 280 462 L' +
    ' 264 472 M 280 462 L 280 474 M 280 462 L 296 472" fill="none" stroke="#303030" strok' +
    'e-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="34' +
    '2" rx="82" ry="74" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="19' +
    '8" cy="336" rx="27.6" ry="44.16" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><' +
    'ellipse cx="193.4" cy="343.36" rx="17.48" ry="29.44" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 186.96 348.88 Q 198 359.92 209.04 347.04" fill="none" ' +
    'stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><e' +
    'llipse cx="314" cy="336" rx="27.6" ry="44.16" fill="#FFFFFF" stroke="#303030" stroke' +
    '-width="6"/><ellipse cx="318.6" cy="343.36" rx="17.48" ry="29.44" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="5"/><path d="M 302.96 348.88 Q 314 359.92 325.04 347.04"' +
    ' fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoi' +
    'n="round"/><circle cx="256" cy="188" r="64" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="7"/><path d="M 220.878 166.634 Q 229.463 158.829 238.049 166.634" fill="none" ' +
    'stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><p' +
    'ath d="M 273.951 166.634 Q 282.537 158.829 291.122 166.634" fill="none" stroke="#303' +
    '030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><polygon point' +
    's="232.585,185.366 279.415,185.366 274.732,200.976 237.268,200.976" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 232.585 193.171' +
    ' L 279.415 193.171" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="ro' +
    'und" stroke-linejoin="round"/><circle cx="210.732" cy="190.049" r="8.58537" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="5"/><circle cx="301.268" cy="190.049" r="8.585' +
    '37" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="238" cy="132" r="1' +
    '2" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="256" cy="132" r="12' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="274" cy="132" r="12"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="5"/>',
  ),
  mk('birds-goose', 'غاز', 'Goose', 1,
    '<path d="M 233.867 402.378 C 202.384 422.102 196.634 416.831 184.527 433.117 C 184.1' +
    '17 445.107 192.167 452.486 196 456 C 199.833 459.514 207.883 466.893 219.793 465.443' +
    ' C 234.966 451.969 229.216 446.698 246.133 413.622 Z" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="6" stroke-linejoin="round"/><path d="M 265.993 413.757 C 284.16 446.' +
    '993 278.528 452.39 294.29 465.83 C 306.362 467.154 314.246 459.598 318 456 C 321.754' +
    ' 452.402 329.638 444.846 328.83 432.73 C 316.072 416.41 310.44 421.807 278.007 402.2' +
    '43 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><pat' +
    'h d="M 223.5 416 A 4.5 4.5 0 0 1 232.5 416 L 232.5 462 A 4.5 4.5 0 0 1 223.5 462 Z" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M' +
    ' 232 462 L 216 472 M 232 462 L 232 474 M 232 462 L 248 472" fill="none" stroke="#303' +
    '030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 279' +
    '.5 416 A 4.5 4.5 0 0 1 288.5 416 L 288.5 462 A 4.5 4.5 0 0 1 279.5 462 Z" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 280 462 L' +
    ' 264 472 M 280 462 L 280 474 M 280 462 L 296 472" fill="none" stroke="#303030" strok' +
    'e-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="33' +
    '4" rx="96" ry="86" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="19' +
    '8" cy="328" rx="27.6" ry="44.16" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><' +
    'ellipse cx="193.4" cy="335.36" rx="17.48" ry="29.44" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 186.96 340.88 Q 198 351.92 209.04 339.04" fill="none" ' +
    'stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><e' +
    'llipse cx="314" cy="328" rx="27.6" ry="44.16" fill="#FFFFFF" stroke="#303030" stroke' +
    '-width="6"/><ellipse cx="318.6" cy="335.36" rx="17.48" ry="29.44" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="5"/><path d="M 302.96 340.88 Q 314 351.92 325.04 339.04"' +
    ' fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoi' +
    'n="round"/><circle cx="256" cy="188" r="70" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="7"/><circle cx="226.976" cy="165.756" r="13.6585" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="6"/><circle cx="228.976" cy="168.756" r="8.46829" fill="#303030" s' +
    'troke="none"/><circle cx="232.712" cy="161.112" r="3.55122" fill="#FFFFFF" stroke="n' +
    'one"/><circle cx="285.024" cy="165.756" r="13.6585" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="6"/><circle cx="287.024" cy="168.756" r="8.46829" fill="#303030" strok' +
    'e="none"/><circle cx="290.761" cy="161.112" r="3.55122" fill="#FFFFFF" stroke="none"' +
    '/><polygon points="230.39,186.244 281.61,186.244 276.488,203.317 235.512,203.317" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 2' +
    '30.39 194.78 L 281.61 194.78" fill="none" stroke="#303030" stroke-width="4" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><circle cx="206.488" cy="191.366" r="9.39024' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="305.512" cy="191.366' +
    '" r="9.39024" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 234 240 L' +
    ' 278 240" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" strok' +
    'e-linejoin="round"/>',
  ),
  mk('birds-turkey', 'بوقلمون', 'Turkey', 2,
    '<path d="M 309.666 379.643 C 360.811 351.608 366.596 358.502 389.751 335.94 C 395.11' +
    '9 319.687 387.02 310.035 383.163 305.439 C 379.307 300.842 371.208 291.19 354.269 29' +
    '3.655 C 328.029 312.54 333.814 319.434 297.324 364.934 Z" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="6" stroke-linejoin="round"/><path d="M 291.807 366.257 C 327.129' +
    ' 319.843 335.218 323.788 347.194 293.759 C 345.487 276.727 334.162 271.204 328.77 26' +
    '8.574 C 323.377 265.943 312.052 260.42 297.58 269.561 C 281.29 297.486 289.379 301.4' +
    '31 274.551 357.84 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoi' +
    'n="round"/><path d="M 237.449 357.84 C 222.621 301.431 230.71 297.486 214.42 269.561' +
    ' C 199.948 260.42 188.623 265.943 183.23 268.574 C 177.838 271.204 166.513 276.727 1' +
    '64.806 293.759 C 176.782 323.788 184.871 319.843 220.193 366.257 Z" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 214.676 364.934' +
    ' C 178.186 319.434 183.971 312.54 157.731 293.655 C 140.792 291.19 132.693 300.842 1' +
    '28.837 305.439 C 124.98 310.035 116.881 319.687 122.249 335.94 C 145.404 358.502 151' +
    '.189 351.608 202.334 379.643 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 221.5 414 A 4.5 4.5 0 0 1 230.5 414 L 230.5 462 A 4' +
    '.5 4.5 0 0 1 221.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-li' +
    'nejoin="round"/><path d="M 230 462 L 214 472 M 230 462 L 230 474 M 230 462 L 246 472' +
    '" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejo' +
    'in="round"/><path d="M 281.5 414 A 4.5 4.5 0 0 1 290.5 414 L 290.5 462 A 4.5 4.5 0 0' +
    ' 1 281.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="ro' +
    'und"/><path d="M 282 462 L 266 472 M 282 462 L 282 474 M 282 462 L 298 472" fill="no' +
    'ne" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"' +
    '/><ellipse cx="256" cy="332" rx="92" ry="86" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="7"/><ellipse cx="176" cy="326" rx="27" ry="43.2" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="6"/><ellipse cx="171.5" cy="333.2" rx="17.1" ry="28.8" fill="#FFFF' +
    'FF" stroke="#303030" stroke-width="5"/><path d="M 165.2 338.6 Q 176 349.4 186.8 336.' +
    '8" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linej' +
    'oin="round"/><ellipse cx="336" cy="326" rx="27" ry="43.2" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="6"/><ellipse cx="340.5" cy="333.2" rx="17.1" ry="28.8" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="5"/><path d="M 325.2 338.6 Q 336 349.4 346.8 33' +
    '6.8" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-lin' +
    'ejoin="round"/><circle cx="256" cy="190" r="76" fill="#FFFFFF" stroke="#303030" stro' +
    'ke-width="7"/><circle cx="224.488" cy="164.878" r="14.8293" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="6"/><circle cx="226.488" cy="167.878" r="9.19415" fill="#30303' +
    '0" stroke="none"/><circle cx="230.716" cy="159.836" r="3.85561" fill="#FFFFFF" strok' +
    'e="none"/><circle cx="287.512" cy="164.878" r="14.8293" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="6"/><circle cx="289.512" cy="167.878" r="9.19415" fill="#303030" s' +
    'troke="none"/><circle cx="293.74" cy="159.836" r="3.85561" fill="#FFFFFF" stroke="no' +
    'ne"/><polygon points="238.39,185.268 273.61,185.268 256,209.366" fill="#FFFFFF" stro' +
    'ke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 247.659 194.537 Q ' +
    '256 202.878 264.341 194.537" fill="none" stroke="#303030" stroke-width="4" stroke-li' +
    'necap="round" stroke-linejoin="round"/><circle cx="202.244" cy="192.683" r="10.1951"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="309.756" cy="192.683"' +
    ' r="10.1951" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 261.705 11' +
    '7.01 C 272.704 94.0102 276.177 94.9574 278.971 81.0648 C 277.178 73.9576 272.315 72.' +
    '6315 270 72 C 267.685 71.3685 262.822 70.0424 257.669 75.2552 C 253.023 88.6426 256.' +
    '496 89.5898 254.295 114.99 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" strok' +
    'e-linejoin="round"/><path d="M 238 207.512 C 234 229.512 250 235.512 254 219.512 Z" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><path d="M' +
    ' 276 207.512 C 280 231.512 264 235.512 260 219.512 Z" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="5" stroke-linejoin="round"/><path d="M 238 207.512 C 234 229.512 250' +
    ' 235.512 254 219.512 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-line' +
    'join="round"/><path d="M 276 207.512 C 280 231.512 264 235.512 260 219.512 Z" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><circle cx="216"' +
    ' cy="316" r="6" fill="#303030" stroke="none"/><circle cx="296" cy="316" r="6" fill="' +
    '#303030" stroke="none"/><circle cx="256" cy="344" r="6" fill="#303030" stroke="none"' +
    '/>',
  ),
  mk('birds-nest-eggs', 'لانه و تخم‌ها', 'Nest & Eggs', 2,
    '<path d="M 120 400 C 128 380 148 368 172 372 M 392 400 C 384 380 364 368 340 372" fi' +
    'll="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="' +
    'round"/><path d="M 128 380 C 132 330 168 306 256 306 C 344 306 380 330 384 380 C 378' +
    ' 428 336 452 256 452 C 176 452 134 428 128 380 Z" fill="#FFFFFF" stroke="#303030" st' +
    'roke-width="7" stroke-linejoin="round"/><path d="M 138 366 C 168 352 214 346 256 350' +
    ' C 300 346 346 354 374 368" fill="none" stroke="#303030" stroke-width="4" stroke-lin' +
    'ecap="round" stroke-linejoin="round"/><path d="M 150 400 C 186 388 226 384 256 386 C' +
    ' 288 384 328 388 362 400" fill="none" stroke="#303030" stroke-width="4" stroke-linec' +
    'ap="round" stroke-linejoin="round"/><ellipse cx="196" cy="350" rx="40" ry="48" fill=' +
    '"#FFFFFF" stroke="#303030" stroke-width="6"/><ellipse cx="316" cy="350" rx="40" ry="' +
    '48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ellipse cx="256" cy="338" rx=' +
    '"42" ry="50" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="182" cy="' +
    '338" r="4" fill="#303030" stroke="none"/><circle cx="210" cy="360" r="4" fill="#3030' +
    '30" stroke="none"/><circle cx="302" cy="336" r="4" fill="#303030" stroke="none"/><ci' +
    'rcle cx="330" cy="362" r="4" fill="#303030" stroke="none"/><circle cx="244" cy="324"' +
    ' r="4" fill="#303030" stroke="none"/><circle cx="268" cy="348" r="4" fill="#303030" ' +
    'stroke="none"/>',
  ),
  mk('birds-feather', 'پر شاد', 'Happy Feather', 1,
    '<path d="M 273.92 440 C 295.2 247.5 312 247.5 307.52 139 C 290.72 90 267.2 90 256 90' +
    ' C 244.8 90 221.28 90 204.48 139 C 200 247.5 216.8 247.5 238.08 440 Z" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="7" stroke-linejoin="round"/><path d="M 256 440 L 25' +
    '6 120" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-l' +
    'inejoin="round"/><path d="M 256 170 C 220 160 196 172 184 188" fill="none" stroke="#' +
    '303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M ' +
    '256 170 C 292 160 316 172 328 188" fill="none" stroke="#303030" stroke-width="4" str' +
    'oke-linecap="round" stroke-linejoin="round"/><path d="M 256 214 C 220 204 196 216 18' +
    '4 232" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-l' +
    'inejoin="round"/><path d="M 256 214 C 292 204 316 216 328 232" fill="none" stroke="#' +
    '303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M ' +
    '256 258 C 220 248 196 260 184 276" fill="none" stroke="#303030" stroke-width="4" str' +
    'oke-linecap="round" stroke-linejoin="round"/><path d="M 256 258 C 292 248 316 260 32' +
    '8 276" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-l' +
    'inejoin="round"/><path d="M 256 302 C 220 292 196 304 184 320" fill="none" stroke="#' +
    '303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M ' +
    '256 302 C 292 292 316 304 328 320" fill="none" stroke="#303030" stroke-width="4" str' +
    'oke-linecap="round" stroke-linejoin="round"/><path d="M 256 346 C 220 336 196 348 18' +
    '4 364" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-l' +
    'inejoin="round"/><path d="M 256 346 C 292 336 316 348 328 364" fill="none" stroke="#' +
    '303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M ' +
    '256 390 C 220 380 196 392 184 408" fill="none" stroke="#303030" stroke-width="4" str' +
    'oke-linecap="round" stroke-linejoin="round"/><path d="M 256 390 C 292 380 316 392 32' +
    '8 408" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-l' +
    'inejoin="round"/>',
  ),
  mk('birds-birdcage', 'قفس پرنده', 'Birdcage', 2,
    '<path d="M 256 60 L 256 96" fill="none" stroke="#303030" stroke-width="6" stroke-lin' +
    'ecap="round" stroke-linejoin="round"/><circle cx="256" cy="52" r="14" fill="#FFFFFF"' +
    ' stroke="#303030" stroke-width="5"/><path d="M 140 210 C 140 130 190 96 256 96 C 322' +
    ' 96 372 130 372 210 Z" fill="#FFFFFF" stroke="#303030" stroke-width="7" stroke-linej' +
    'oin="round"/><path d="M 136 210 C 128 260 128 330 140 380 L 372 380 C 384 330 384 26' +
    '0 376 210 Z" fill="#FFFFFF" stroke="#303030" stroke-width="7" stroke-linejoin="round' +
    '"/><rect x="128" y="380" width="256" height="26" rx="8" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="6"/><path d="M 176 208 C 172 264 172 324 176 378" fill="none" stro' +
    'ke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path ' +
    'd="M 216 208 C 212 264 212 324 216 378" fill="none" stroke="#303030" stroke-width="5' +
    '" stroke-linecap="round" stroke-linejoin="round"/><path d="M 256 208 C 252 264 252 3' +
    '24 256 378" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" str' +
    'oke-linejoin="round"/><path d="M 296 208 C 292 264 292 324 296 378" fill="none" stro' +
    'ke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path ' +
    'd="M 336 208 C 332 264 332 324 336 378" fill="none" stroke="#303030" stroke-width="5' +
    '" stroke-linecap="round" stroke-linejoin="round"/><path d="M 226 250 L 286 250 L 286' +
    ' 330 L 226 330 Z" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="roun' +
    'd" stroke-linejoin="round"/><path d="M 256 250 L 256 330" fill="none" stroke="#30303' +
    '0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256' +
    '" cy="356" rx="22" ry="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/>',
  ),
  mk('birds-flock', 'دسته‌ی پرندگان', 'Bird Flock', 1,
    '<ellipse cx="150" cy="180" rx="30" ry="20" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="6"/><path d="M 124 174 C 98 146 106 128 136 154" fill="none" stroke="#303030" s' +
    'troke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M 176 174 C' +
    ' 202 146 194 128 164 154" fill="none" stroke="#303030" stroke-width="5" stroke-linec' +
    'ap="round" stroke-linejoin="round"/><path d="M 130 198 C 110 220 114 236 138 214" fi' +
    'll="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="' +
    'round"/><path d="M 170 198 C 190 220 186 236 162 214" fill="none" stroke="#303030" s' +
    'troke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="142" cy=' +
    '"176" r="4" fill="#303030" stroke="none"/><circle cx="158" cy="176" r="4" fill="#303' +
    '030" stroke="none"/><polygon points="143,188 157,188 150,196" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="4" stroke-linejoin="round"/><ellipse cx="256" cy="120" rx="2' +
    '7" ry="18" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><path d="M 232.6 114.6 ' +
    'C 209.2 89.4 216.4 73.2 243.4 96.6" fill="none" stroke="#303030" stroke-width="5" st' +
    'roke-linecap="round" stroke-linejoin="round"/><path d="M 279.4 114.6 C 302.8 89.4 29' +
    '5.6 73.2 268.6 96.6" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="r' +
    'ound" stroke-linejoin="round"/><path d="M 238 136.2 C 220 156 223.6 170.4 245.2 150.' +
    '6" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linej' +
    'oin="round"/><path d="M 274 136.2 C 292 156 288.4 170.4 266.8 150.6" fill="none" str' +
    'oke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circ' +
    'le cx="248.8" cy="116.4" r="4" fill="#303030" stroke="none"/><circle cx="263.2" cy="' +
    '116.4" r="4" fill="#303030" stroke="none"/><polygon points="249.7,127.2 262.3,127.2 ' +
    '256,134.4" fill="#FFFFFF" stroke="#303030" stroke-width="4" stroke-linejoin="round"/' +
    '><ellipse cx="362" cy="190" rx="30" ry="20" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="6"/><path d="M 336 184 C 310 156 318 138 348 164" fill="none" stroke="#303030"' +
    ' stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M 388 184' +
    ' C 414 156 406 138 376 164" fill="none" stroke="#303030" stroke-width="5" stroke-lin' +
    'ecap="round" stroke-linejoin="round"/><path d="M 342 208 C 322 230 326 246 350 224" ' +
    'fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin' +
    '="round"/><path d="M 382 208 C 402 230 398 246 374 224" fill="none" stroke="#303030"' +
    ' stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="354" c' +
    'y="186" r="4" fill="#303030" stroke="none"/><circle cx="370" cy="186" r="4" fill="#3' +
    '03030" stroke="none"/><polygon points="355,198 369,198 362,206" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="4" stroke-linejoin="round"/><ellipse cx="210" cy="300" rx=' +
    '"24" ry="16" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><path d="M 189.2 295.' +
    '2 C 168.4 272.8 174.8 258.4 198.8 279.2" fill="none" stroke="#303030" stroke-width="' +
    '5" stroke-linecap="round" stroke-linejoin="round"/><path d="M 230.8 295.2 C 251.6 27' +
    '2.8 245.2 258.4 221.2 279.2" fill="none" stroke="#303030" stroke-width="5" stroke-li' +
    'necap="round" stroke-linejoin="round"/><path d="M 194 314.4 C 178 332 181.2 344.8 20' +
    '0.4 327.2" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stro' +
    'ke-linejoin="round"/><path d="M 226 314.4 C 242 332 238.8 344.8 219.6 327.2" fill="n' +
    'one" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round' +
    '"/><circle cx="203.6" cy="296.8" r="4" fill="#303030" stroke="none"/><circle cx="216' +
    '.4" cy="296.8" r="4" fill="#303030" stroke="none"/><polygon points="204.4,306.4 215.' +
    '6,306.4 210,312.8" fill="#FFFFFF" stroke="#303030" stroke-width="4" stroke-linejoin=' +
    '"round"/><ellipse cx="310" cy="310" rx="24" ry="16" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="6"/><path d="M 289.2 305.2 C 268.4 282.8 274.8 268.4 298.8 289.2" fill' +
    '="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="ro' +
    'und"/><path d="M 330.8 305.2 C 351.6 282.8 345.2 268.4 321.2 289.2" fill="none" stro' +
    'ke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path ' +
    'd="M 294 324.4 C 278 342 281.2 354.8 300.4 337.2" fill="none" stroke="#303030" strok' +
    'e-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 326 324.4 C 3' +
    '42 342 338.8 354.8 319.6 337.2" fill="none" stroke="#303030" stroke-width="4" stroke' +
    '-linecap="round" stroke-linejoin="round"/><circle cx="303.6" cy="306.8" r="4" fill="' +
    '#303030" stroke="none"/><circle cx="316.4" cy="306.8" r="4" fill="#303030" stroke="n' +
    'one"/><polygon points="304.4,316.4 315.6,316.4 310,322.8" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="4" stroke-linejoin="round"/>',
  ),
  mk('birds-feeder', 'دانه‌خوری پرنده‌ها', 'Bird Feeder', 2,
    '<path d="M 256 60 L 256 100" fill="none" stroke="#303030" stroke-width="6" stroke-li' +
    'necap="round" stroke-linejoin="round"/><polygon points="150,130 362,130 256,66" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><rect x="162" ' +
    'y="130" width="188" height="130" rx="8" fill="#FFFFFF" stroke="#303030" stroke-width' +
    '="7"/><rect x="210" y="180" width="92" height="80" rx="6" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="5"/><path d="M 210 200 L 302 200 M 210 220 L 302 220 M 210 240 L' +
    ' 302 240" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" strok' +
    'e-linejoin="round"/><circle cx="226" cy="192" r="4" fill="#303030" stroke="none"/><c' +
    'ircle cx="250" cy="192" r="4" fill="#303030" stroke="none"/><circle cx="274" cy="192' +
    '" r="4" fill="#303030" stroke="none"/><circle cx="226" cy="212" r="4" fill="#303030"' +
    ' stroke="none"/><circle cx="250" cy="212" r="4" fill="#303030" stroke="none"/><circl' +
    'e cx="274" cy="212" r="4" fill="#303030" stroke="none"/><rect x="196" y="260" width=' +
    '"56" height="20" rx="4" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><rect x="2' +
    '60" y="260" width="56" height="20" rx="4" fill="#FFFFFF" stroke="#303030" stroke-wid' +
    'th="5"/><path d="M 224 280 L 224 300 M 288 280 L 288 300" fill="none" stroke="#30303' +
    '0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="300' +
    '" cy="330" rx="40" ry="30" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle' +
    ' cx="300" cy="296" r="22" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle ' +
    'cx="294" cy="292" r="7" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx' +
    '="296" cy="295" r="4.34" fill="#303030" stroke="none"/><circle cx="296.94" cy="289.6' +
    '2" r="1.82" fill="#FFFFFF" stroke="none"/><circle cx="308" cy="292" r="7" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="6"/><circle cx="310" cy="295" r="4.34" fill="#30' +
    '3030" stroke="none"/><circle cx="310.94" cy="289.62" r="1.82" fill="#FFFFFF" stroke=' +
    '"none"/><polygon points="300,304 300,314 296,308 304,308" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="4" stroke-linejoin="round"/><path d="M 300 360 L 300 376 M 300 3' +
    '76 L 292 384 M 300 376 L 308 384" fill="none" stroke="#303030" stroke-width="4" stro' +
    'ke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('birds-emu', 'اِمو', 'Emu', 2,
    '<path d="M 240.003 394.233 C 205.381 415.985 199.758 410.579 185.758 428.141 C 184.3' +
    '8 440.827 192.252 448.396 196 452 C 199.748 455.604 207.62 463.173 220.242 461.299 C' +
    ' 237.242 446.621 231.619 441.215 251.997 405.767 Z" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="6" stroke-linejoin="round"/><path d="M 260.003 405.767 C 280.381 441.2' +
    '15 274.758 446.621 291.758 461.299 C 304.38 463.173 312.252 455.604 316 452 C 319.74' +
    '8 448.396 327.62 440.827 326.242 428.141 C 312.242 410.579 306.619 415.985 271.997 3' +
    '94.233 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/>' +
    '<path d="M 225.5 418 A 4.5 4.5 0 0 1 234.5 418 L 234.5 468 A 4.5 4.5 0 0 1 225.5 468' +
    ' Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path ' +
    'd="M 234 468 L 218 478 M 234 468 L 234 480 M 234 468 L 250 478" fill="none" stroke="' +
    '#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M' +
    ' 277.5 418 A 4.5 4.5 0 0 1 286.5 418 L 286.5 468 A 4.5 4.5 0 0 1 277.5 468 Z" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 278 4' +
    '68 L 262 478 M 278 468 L 278 480 M 278 468 L 294 478" fill="none" stroke="#303030" s' +
    'troke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy' +
    '="330" rx="96" ry="104" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><path d="M' +
    ' 186 310 Q 206 286 236 284" fill="none" stroke="#303030" stroke-width="4" stroke-lin' +
    'ecap="round" stroke-linejoin="round"/><path d="M 326 314 Q 306 288 274 284" fill="no' +
    'ne" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"' +
    '/><path d="M 196 380 Q 256 402 316 380" fill="none" stroke="#303030" stroke-width="4' +
    '" stroke-linecap="round" stroke-linejoin="round"/><path d="M 263.5 258 A 7.5 7.5 0 0' +
    ' 1 248.5 258 L 248.5 182 A 7.5 7.5 0 0 1 263.5 182 Z" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="132" r="38" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="240.244" cy="126.439" r="7.41' +
    '463" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="242.244" cy="129.' +
    '439" r="4.59707" fill="#303030" stroke="none"/><circle cx="243.358" cy="123.918" r="' +
    '1.9278" fill="#FFFFFF" stroke="none"/><circle cx="271.756" cy="126.439" r="7.41463" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="273.756" cy="129.439" ' +
    'r="4.59707" fill="#303030" stroke="none"/><circle cx="274.87" cy="123.918" r="1.9278' +
    '" fill="#FFFFFF" stroke="none"/><polygon points="247.195,136.634 264.805,136.634 256' +
    ',148.683" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/>' +
    '<path d="M 251.829 141.268 Q 256 145.439 260.171 141.268" fill="none" stroke="#30303' +
    '0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="229.' +
    '122" cy="140.341" r="5.09756" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><cir' +
    'cle cx="282.878" cy="140.341" r="5.09756" fill="#FFFFFF" stroke="#303030" stroke-wid' +
    'th="5"/><circle cx="238" cy="128" r="12" fill="#FFFFFF" stroke="#303030" stroke-widt' +
    'h="4"/><circle cx="274" cy="128" r="12" fill="#FFFFFF" stroke="#303030" stroke-width' +
    '="4"/>',
  ),
  mk('birds-rhea', 'ریا', 'Rhea', 2,
    '<path d="M 240.003 394.233 C 205.381 415.985 199.758 410.579 185.758 428.141 C 184.3' +
    '8 440.827 192.252 448.396 196 452 C 199.748 455.604 207.62 463.173 220.242 461.299 C' +
    ' 237.242 446.621 231.619 441.215 251.997 405.767 Z" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="6" stroke-linejoin="round"/><path d="M 260.003 405.767 C 280.381 441.2' +
    '15 274.758 446.621 291.758 461.299 C 304.38 463.173 312.252 455.604 316 452 C 319.74' +
    '8 448.396 327.62 440.827 326.242 428.141 C 312.242 410.579 306.619 415.985 271.997 3' +
    '94.233 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/>' +
    '<path d="M 225.5 418 A 4.5 4.5 0 0 1 234.5 418 L 234.5 468 A 4.5 4.5 0 0 1 225.5 468' +
    ' Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path ' +
    'd="M 234 468 L 218 478 M 234 468 L 234 480 M 234 468 L 250 478" fill="none" stroke="' +
    '#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M' +
    ' 277.5 418 A 4.5 4.5 0 0 1 286.5 418 L 286.5 468 A 4.5 4.5 0 0 1 277.5 468 Z" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 278 4' +
    '68 L 262 478 M 278 468 L 278 480 M 278 468 L 294 478" fill="none" stroke="#303030" s' +
    'troke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy' +
    '="330" rx="96" ry="104" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><path d="M' +
    ' 186 310 Q 206 286 236 284" fill="none" stroke="#303030" stroke-width="4" stroke-lin' +
    'ecap="round" stroke-linejoin="round"/><path d="M 326 314 Q 306 288 274 284" fill="no' +
    'ne" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"' +
    '/><path d="M 196 380 Q 256 402 316 380" fill="none" stroke="#303030" stroke-width="4' +
    '" stroke-linecap="round" stroke-linejoin="round"/><path d="M 263.5 258 A 7.5 7.5 0 0' +
    ' 1 248.5 258 L 248.5 182 A 7.5 7.5 0 0 1 263.5 182 Z" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="6" stroke-linejoin="round"/><circle cx="256" cy="132" r="38" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="240.244" cy="126.439" r="7.41' +
    '463" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="242.244" cy="129.' +
    '439" r="4.59707" fill="#303030" stroke="none"/><circle cx="243.358" cy="123.918" r="' +
    '1.9278" fill="#FFFFFF" stroke="none"/><circle cx="271.756" cy="126.439" r="7.41463" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="273.756" cy="129.439" ' +
    'r="4.59707" fill="#303030" stroke="none"/><circle cx="274.87" cy="123.918" r="1.9278' +
    '" fill="#FFFFFF" stroke="none"/><polygon points="251.366,136.634 260.634,136.634 256' +
    ',145.902" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/>' +
    '<circle cx="229.122" cy="140.341" r="5.09756" fill="#FFFFFF" stroke="#303030" stroke' +
    '-width="5"/><circle cx="282.878" cy="140.341" r="5.09756" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="5"/><path d="M 220 120 C 240 108 272 108 292 120" fill="none" st' +
    'roke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('birds-crowned-pigeon', 'کبوتر تاج‌دار', 'Crowned Pigeon', 2,
    '<path d="M 291.323 365.987 C 316.779 335.918 322.607 339.017 331.24 319.031 C 330.01' +
    '4 307.279 321.855 302.941 317.97 300.876 C 314.085 298.81 305.927 294.472 295.499 30' +
    '0.027 C 283.757 318.36 289.584 321.459 278.891 359.377 Z" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="6" stroke-linejoin="round"/><path d="M 263.04 358 C 271.4 319.5 ' +
    '278 319.5 276.24 297.8 C 269.64 288 260.4 288 256 288 C 251.6 288 242.36 288 235.76 ' +
    '297.8 C 234 319.5 240.6 319.5 248.96 358 Z" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="6" stroke-linejoin="round"/><path d="M 233.109 359.377 C 222.416 321.459 228.2' +
    '43 318.36 216.501 300.027 C 206.073 294.472 197.915 298.81 194.03 300.876 C 190.145 ' +
    '302.941 181.986 307.279 180.76 319.031 C 189.393 339.017 195.221 335.918 220.677 365' +
    '.987 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><p' +
    'ath d="M 217.5 414 A 4.5 4.5 0 0 1 226.5 414 L 226.5 462 A 4.5 4.5 0 0 1 217.5 462 Z' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d=' +
    '"M 226 462 L 210 472 M 226 462 L 226 474 M 226 462 L 242 472" fill="none" stroke="#3' +
    '03030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 2' +
    '85.5 414 A 4.5 4.5 0 0 1 294.5 414 L 294.5 462 A 4.5 4.5 0 0 1 285.5 462 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 286 462' +
    ' L 270 472 M 286 462 L 286 474 M 286 462 L 302 472" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="' +
    '330" rx="98" ry="90" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="' +
    '191.32" cy="322" rx="23.4" ry="37.44" fill="#FFFFFF" stroke="#303030" stroke-width="' +
    '6"/><ellipse cx="187.42" cy="328.24" rx="14.82" ry="24.96" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="5"/><path d="M 181.96 332.92 Q 191.32 342.28 200.68 331.36" fil' +
    'l="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="r' +
    'ound"/><ellipse cx="320.68" cy="322" rx="23.4" ry="37.44" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="6"/><ellipse cx="324.58" cy="328.24" rx="14.82" ry="24.96" fill=' +
    '"#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 311.32 332.92 Q 320.68 342.2' +
    '8 330.04 331.36" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round' +
    '" stroke-linejoin="round"/><circle cx="256" cy="176" r="82" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="7"/><path d="M 211 164 Q 222 154 233 164" fill="none" stroke="' +
    '#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M' +
    ' 279 164 Q 290 154 301 164" fill="none" stroke="#303030" stroke-width="5" stroke-lin' +
    'ecap="round" stroke-linejoin="round"/><polygon points="237,186 275,186 256,212" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 247' +
    ' 196 Q 256 205 265 196" fill="none" stroke="#303030" stroke-width="4" stroke-linecap' +
    '="round" stroke-linejoin="round"/><circle cx="198" cy="194" r="11" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="5"/><circle cx="314" cy="194" r="11" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="5"/><path d="M 212 112 C 212 92 300 92 300 112" fill="no' +
    'ne" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"' +
    '/><circle cx="224" cy="94" r="9" fill="none" stroke="#303030" stroke-width="5"/><cir' +
    'cle cx="240" cy="94" r="9" fill="none" stroke="#303030" stroke-width="5"/><circle cx' +
    '="256" cy="94" r="9" fill="none" stroke="#303030" stroke-width="5"/><circle cx="272"' +
    ' cy="94" r="9" fill="none" stroke="#303030" stroke-width="5"/><circle cx="288" cy="9' +
    '4" r="9" fill="none" stroke="#303030" stroke-width="5"/><ellipse cx="256" cy="352" r' +
    'x="40" ry="46" fill="#FFFFFF" stroke="#303030" stroke-width="5"/>',
  ),
  mk('birds-golden-pheasant', 'قرقاول طلایی', 'Golden Pheasant', 3,
    '<path d="M 311.695 381.999 C 385.19 343.427 389.217 349.396 426.693 321.802 C 440.07' +
    '7 304.089 434.44 295.733 431.756 291.753 C 429.072 287.774 423.435 279.417 401.999 2' +
    '85.191 C 362.375 309.602 366.401 315.571 303.106 369.265 Z" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="6" stroke-linejoin="round"/><path d="M 293.651 367.199 C 342.7' +
    '99 300.312 349.035 303.912 370.622 262.682 C 374.886 240.895 366.157 235.855 362 233' +
    '.455 C 357.843 231.055 349.114 226.015 332.378 240.602 C 307.465 279.912 313.701 283' +
    '.512 280.349 359.519 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-line' +
    'join="round"/><path d="M 231.651 359.519 C 198.299 283.512 204.535 279.912 179.622 2' +
    '40.602 C 162.886 226.015 154.157 231.055 150 233.455 C 145.843 235.855 137.114 240.8' +
    '95 141.378 262.682 C 162.965 303.912 169.201 300.312 218.349 367.199 Z" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 208.894 369' +
    '.265 C 145.599 315.571 149.625 309.602 110.001 285.191 C 88.5648 279.417 82.9282 287' +
    '.774 80.244 291.753 C 77.5599 295.733 71.9232 304.089 85.3068 321.802 C 122.783 349.' +
    '396 126.81 343.427 200.305 381.999 Z" fill="#FFFFFF" stroke="#303030" stroke-width="' +
    '6" stroke-linejoin="round"/><path d="M 221.5 414 A 4.5 4.5 0 0 1 230.5 414 L 230.5 4' +
    '62 A 4.5 4.5 0 0 1 221.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 230 462 L 214 472 M 230 462 L 230 474 M 230 462 L 2' +
    '46 472" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-' +
    'linejoin="round"/><path d="M 281.5 414 A 4.5 4.5 0 0 1 290.5 414 L 290.5 462 A 4.5 4' +
    '.5 0 0 1 281.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejo' +
    'in="round"/><path d="M 282 462 L 266 472 M 282 462 L 282 474 M 282 462 L 298 472" fi' +
    'll="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="' +
    'round"/><ellipse cx="256" cy="332" rx="92" ry="86" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="7"/><ellipse cx="176" cy="326" rx="27" ry="43.2" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="6"/><ellipse cx="171.5" cy="333.2" rx="17.1" ry="28.8" fill=' +
    '"#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 165.2 338.6 Q 176 349.4 186.' +
    '8 336.8" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke' +
    '-linejoin="round"/><ellipse cx="336" cy="326" rx="27" ry="43.2" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="6"/><ellipse cx="340.5" cy="333.2" rx="17.1" ry="28.8" fil' +
    'l="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 325.2 338.6 Q 336 349.4 34' +
    '6.8 336.8" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stro' +
    'ke-linejoin="round"/><circle cx="256" cy="190" r="76" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="7"/><circle cx="224.488" cy="164.878" r="14.8293" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="6"/><circle cx="226.488" cy="167.878" r="9.19415" fill="' +
    '#303030" stroke="none"/><circle cx="230.716" cy="159.836" r="3.85561" fill="#FFFFFF"' +
    ' stroke="none"/><circle cx="287.512" cy="164.878" r="14.8293" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="6"/><circle cx="289.512" cy="167.878" r="9.19415" fill="#303' +
    '030" stroke="none"/><circle cx="293.74" cy="159.836" r="3.85561" fill="#FFFFFF" stro' +
    'ke="none"/><polygon points="238.39,185.268 273.61,185.268 256,209.366" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 247.659 194.' +
    '537 Q 256 202.878 264.341 194.537" fill="none" stroke="#303030" stroke-width="4" str' +
    'oke-linecap="round" stroke-linejoin="round"/><circle cx="202.244" cy="192.683" r="10' +
    '.1951" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="309.756" cy="19' +
    '2.683" r="10.1951" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><polygon points' +
    '="222,122 234,92 246,122 258,92 270,122 282,92 294,122" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="5" stroke-linejoin="round"/><polygon points="206,280 306,280 296,3' +
    '30 216,330" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"' +
    '/>',
  ),
  mk('birds-barn-owl', 'جغد انبار', 'Barn Owl', 2,
    '<path d="M 221.5 420 A 4.5 4.5 0 0 1 230.5 420 L 230.5 462 A 4.5 4.5 0 0 1 221.5 462' +
    ' Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path ' +
    'd="M 230 462 L 214 472 M 230 462 L 230 474 M 230 462 L 246 472" fill="none" stroke="' +
    '#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M' +
    ' 281.5 420 A 4.5 4.5 0 0 1 290.5 420 L 290.5 462 A 4.5 4.5 0 0 1 281.5 462 Z" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 282 4' +
    '62 L 266 472 M 282 462 L 282 474 M 282 462 L 298 472" fill="none" stroke="#303030" s' +
    'troke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy' +
    '="330" rx="100" ry="96" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse c' +
    'x="170" cy="330" rx="25.5" ry="40.8" fill="#FFFFFF" stroke="#303030" stroke-width="6' +
    '"/><ellipse cx="165.75" cy="336.8" rx="16.15" ry="27.2" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="5"/><path d="M 159.8 341.9 Q 170 352.1 180.2 340.2" fill="none" st' +
    'roke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ell' +
    'ipse cx="342" cy="330" rx="25.5" ry="40.8" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="6"/><ellipse cx="346.25" cy="336.8" rx="16.15" ry="27.2" fill="#FFFFFF" stroke=' +
    '"#303030" stroke-width="5"/><path d="M 331.8 341.9 Q 342 352.1 352.2 340.2" fill="no' +
    'ne" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"' +
    '/><circle cx="256" cy="186" r="88" fill="#FFFFFF" stroke="#303030" stroke-width="7"/' +
    '><circle cx="219.512" cy="163.122" r="23.1805" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="6"/><circle cx="221.512" cy="166.122" r="14.3719" fill="#303030" stroke="no' +
    'ne"/><circle cx="229.248" cy="155.241" r="6.02693" fill="#FFFFFF" stroke="none"/><ci' +
    'rcle cx="292.488" cy="163.122" r="23.1805" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="6"/><circle cx="294.488" cy="166.122" r="14.3719" fill="#303030" stroke="none"/' +
    '><circle cx="302.224" cy="155.241" r="6.02693" fill="#FFFFFF" stroke="none"/><polygo' +
    'n points="245.268,186.732 266.732,186.732 256,208.195" fill="#FFFFFF" stroke="#30303' +
    '0" stroke-width="5" stroke-linejoin="round"/><circle cx="193.756" cy="195.317" r="11' +
    '.8049" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="318.244" cy="19' +
    '5.317" r="11.8049" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 216 ' +
    '306 L 256 340 L 296 306" fill="none" stroke="#303030" stroke-width="5" stroke-lineca' +
    'p="round" stroke-linejoin="round"/><path d="M 228 350 L 256 378 L 284 350" fill="non' +
    'e" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/' +
    '><polygon points="196,200 316,200 296,300 216,300" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="5" stroke-linejoin="round"/>',
  ),
  mk('birds-kestrel', 'دلیجه', 'Kestrel', 2,
    '<path d="M 303.207 373.529 C 347.293 338.724 354.187 344.509 372.275 319.219 C 374.3' +
    '8 302.71 364.728 294.611 360.132 290.754 C 355.535 286.897 345.883 278.798 329.99 28' +
    '3.737 C 308.225 305.942 315.119 311.727 288.499 361.187 Z" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="6" stroke-linejoin="round"/><path d="M 280.314 361.511 C 304.68' +
    '1 310.902 313.414 313.08 318.585 282.42 C 313.239 266.658 301.013 263.61 295.191 262' +
    '.159 C 289.37 260.707 277.144 257.659 265.024 269.066 C 255.196 298.564 263.929 300.' +
    '742 261.684 356.866 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linej' +
    'oin="round"/><path d="M 250.316 356.866 C 248.071 300.742 256.804 298.564 246.976 26' +
    '9.066 C 234.856 257.659 222.63 260.707 216.809 262.159 C 210.987 263.61 198.761 266.' +
    '658 193.415 282.42 C 198.586 313.08 207.319 310.902 231.686 361.511 Z" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 223.501 361.' +
    '187 C 196.881 311.727 203.775 305.942 182.01 283.737 C 166.117 278.798 156.465 286.8' +
    '97 151.868 290.754 C 147.272 294.611 137.62 302.71 139.725 319.219 C 157.813 344.509' +
    ' 164.707 338.724 208.793 373.529 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    ' stroke-linejoin="round"/><path d="M 221.5 414 A 4.5 4.5 0 0 1 230.5 414 L 230.5 462' +
    ' A 4.5 4.5 0 0 1 221.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" strok' +
    'e-linejoin="round"/><path d="M 230 462 L 214 472 M 230 462 L 230 474 M 230 462 L 246' +
    ' 472" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-li' +
    'nejoin="round"/><path d="M 281.5 414 A 4.5 4.5 0 0 1 290.5 414 L 290.5 462 A 4.5 4.5' +
    ' 0 0 1 281.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin' +
    '="round"/><path d="M 282 462 L 266 472 M 282 462 L 282 474 M 282 462 L 298 472" fill' +
    '="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="ro' +
    'und"/><ellipse cx="256" cy="330" rx="94" ry="88" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="7"/><ellipse cx="174" cy="324" rx="24" ry="38.4" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="6"/><ellipse cx="170" cy="330.4" rx="15.2" ry="25.6" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="5"/><path d="M 164.4 335.2 Q 174 344.8 183.6 33' +
    '3.6" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-lin' +
    'ejoin="round"/><ellipse cx="338" cy="324" rx="24" ry="38.4" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="6"/><ellipse cx="342" cy="330.4" rx="15.2" ry="25.6" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="5"/><path d="M 328.4 335.2 Q 338 344.8 347.6 33' +
    '3.6" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-lin' +
    'ejoin="round"/><circle cx="256" cy="178" r="80" fill="#FFFFFF" stroke="#303030" stro' +
    'ke-width="7"/><circle cx="222.829" cy="164.293" r="15.6098" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="6"/><circle cx="224.829" cy="167.293" r="9.67805" fill="#30303' +
    '0" stroke="none"/><circle cx="229.385" cy="158.985" r="4.05854" fill="#FFFFFF" strok' +
    'e="none"/><circle cx="289.171" cy="164.293" r="15.6098" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="6"/><circle cx="291.171" cy="167.293" r="9.67805" fill="#303030" s' +
    'troke="none"/><circle cx="295.727" cy="158.985" r="4.05854" fill="#FFFFFF" stroke="n' +
    'one"/><path d="M 240.39 183.805 C 269.659 183.805 281.366 191.61 279.415 205.268 C 2' +
    '77.463 216.976 263.805 220.878 254.049 215.024 C 263.805 209.171 267.707 199.415 261' +
    '.854 193.561 C 254.049 189.659 244.293 191.61 240.39 183.805 Z" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="6" stroke-linejoin="round"/><circle cx="199.415" cy="193.5' +
    '61" r="10.7317" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="312.58' +
    '5" cy="193.561" r="10.7317" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path ' +
    'd="M 204 146 L 242 156" fill="none" stroke="#303030" stroke-width="7" stroke-linecap' +
    '="round" stroke-linejoin="round"/><path d="M 308 146 L 270 156" fill="none" stroke="' +
    '#303030" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M' +
    ' 236 156 C 248 148 264 148 276 156" fill="none" stroke="#303030" stroke-width="5" st' +
    'roke-linecap="round" stroke-linejoin="round"/><circle cx="226" cy="340" r="6" fill="' +
    '#303030" stroke="none"/><circle cx="286" cy="340" r="6" fill="#303030" stroke="none"' +
    '/>',
  ),
  mk('birds-stonechat', 'چک‌چک', 'Stonechat', 1,
    '<path d="M 291.323 365.987 C 316.779 335.918 322.607 339.017 331.24 319.031 C 330.01' +
    '4 307.279 321.855 302.941 317.97 300.876 C 314.085 298.81 305.927 294.472 295.499 30' +
    '0.027 C 283.757 318.36 289.584 321.459 278.891 359.377 Z" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="6" stroke-linejoin="round"/><path d="M 263.04 358 C 271.4 319.5 ' +
    '278 319.5 276.24 297.8 C 269.64 288 260.4 288 256 288 C 251.6 288 242.36 288 235.76 ' +
    '297.8 C 234 319.5 240.6 319.5 248.96 358 Z" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="6" stroke-linejoin="round"/><path d="M 233.109 359.377 C 222.416 321.459 228.2' +
    '43 318.36 216.501 300.027 C 206.073 294.472 197.915 298.81 194.03 300.876 C 190.145 ' +
    '302.941 181.986 307.279 180.76 319.031 C 189.393 339.017 195.221 335.918 220.677 365' +
    '.987 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><p' +
    'ath d="M 217.5 414 A 4.5 4.5 0 0 1 226.5 414 L 226.5 462 A 4.5 4.5 0 0 1 217.5 462 Z' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d=' +
    '"M 226 462 L 210 472 M 226 462 L 226 474 M 226 462 L 242 472" fill="none" stroke="#3' +
    '03030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 2' +
    '85.5 414 A 4.5 4.5 0 0 1 294.5 414 L 294.5 462 A 4.5 4.5 0 0 1 285.5 462 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 286 462' +
    ' L 270 472 M 286 462 L 286 474 M 286 462 L 302 472" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="' +
    '330" rx="98" ry="90" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="' +
    '195.24" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><' +
    'ellipse cx="190.24" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="5"/><path d="M 183.24 340 Q 195.24 352 207.24 338" fill="none" stroke="#30303' +
    '0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="316' +
    '.76" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ell' +
    'ipse cx="321.76" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" stroke-wid' +
    'th="5"/><path d="M 304.76 340 Q 316.76 352 328.76 338" fill="none" stroke="#303030" ' +
    'stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><polygon points="23' +
    '0,320 282,320 274,364 238,364" fill="#FFFFFF" stroke="#303030" stroke-width="5" stro' +
    'ke-linejoin="round"/><circle cx="256" cy="176" r="82" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="7"/><circle cx="222" cy="164" r="16" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="6"/><circle cx="224" cy="167" r="9.92" fill="#303030" stroke="none"/>' +
    '<circle cx="228.72" cy="158.56" r="4.16" fill="#FFFFFF" stroke="none"/><circle cx="2' +
    '90" cy="164" r="16" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="29' +
    '2" cy="167" r="9.92" fill="#303030" stroke="none"/><circle cx="296.72" cy="158.56" r' +
    '="4.16" fill="#FFFFFF" stroke="none"/><polygon points="246,186 266,186 256,206" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><circle cx="19' +
    '8" cy="194" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="314' +
    '" cy="194" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 190 3' +
    '72 C 208 390 226 390 240 376" fill="none" stroke="#303030" stroke-width="4" stroke-l' +
    'inecap="round" stroke-linejoin="round"/><path d="M 322 372 C 304 390 286 390 272 376' +
    '" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejo' +
    'in="round"/>',
  ),
  mk('birds-tern', 'پرستوی دریایی', 'Arctic Tern', 2,
    '<path d="M 240.643 382.498 C 215.582 406.939 210.561 403.655 201.36 420.651 C 201.62' +
    '2 431.214 208.652 435.811 212 438 C 215.348 440.189 222.378 444.786 232.16 440.789 C' +
    ' 244.039 425.545 239.018 422.261 251.357 389.502 Z" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="6" stroke-linejoin="round"/><path d="M 260.643 389.502 C 272.982 422.2' +
    '61 267.961 425.545 279.84 440.789 C 289.622 444.786 296.652 440.189 300 438 C 303.34' +
    '8 435.811 310.378 431.214 310.64 420.651 C 301.439 403.655 296.418 406.939 271.357 3' +
    '82.498 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/>' +
    '<path d="M 248.96 390 C 240.6 424.1 234 424.1 235.76 443.32 C 242.36 452 251.6 452 2' +
    '56 452 C 260.4 452 269.64 452 276.24 443.32 C 278 424.1 271.4 424.1 263.04 390 Z" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 2' +
    '39.5 392 A 4.5 4.5 0 0 1 248.5 392 L 248.5 462 A 4.5 4.5 0 0 1 239.5 462 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 240 462' +
    ' L 226 472 M 240 462 L 240 474 M 240 462 L 254 472" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 263.731 393' +
    '.423 A 4.5 4.5 0 0 1 272.269 390.577 L 284.269 426.577 A 4.5 4.5 0 0 1 275.731 429.4' +
    '23 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><pat' +
    'h d="M 275.928 426.084 A 4.5 4.5 0 0 1 284.072 429.916 L 268.072 463.916 A 4.5 4.5 0' +
    ' 0 1 259.928 460.084 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-line' +
    'join="round"/><path d="M 260 462 L 246 472 M 260 462 L 260 474 M 260 462 L 274 472" ' +
    'fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin' +
    '="round"/><ellipse cx="256" cy="334" rx="78" ry="64" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="7"/><ellipse cx="210.76" cy="328" rx="27" ry="43.2" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="6"/><ellipse cx="206.26" cy="335.2" rx="17.1" ry="28.8"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 199.96 340.6 Q 210.76 ' +
    '351.4 221.56 338.8" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="ro' +
    'und" stroke-linejoin="round"/><ellipse cx="301.24" cy="328" rx="27" ry="43.2" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="6"/><ellipse cx="305.74" cy="335.2" rx="17.1' +
    '" ry="28.8" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 290.44 340.' +
    '6 Q 301.24 351.4 312.04 338.8" fill="none" stroke="#303030" stroke-width="4" stroke-' +
    'linecap="round" stroke-linejoin="round"/><path d="M 299.276 289.819 A 7.5 7.5 0 0 1 ' +
    '284.724 286.181 L 296.724 238.181 A 7.5 7.5 0 0 1 311.276 241.819 Z" fill="#FFFFFF" ' +
    'stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 310.431 236.14' +
    '1 A 7.5 7.5 0 0 1 297.569 243.859 L 273.569 203.859 A 7.5 7.5 0 0 1 286.431 196.141 ' +
    'Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><circle' +
    ' cx="256" cy="176" r="56" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle ' +
    'cx="232.78" cy="167.805" r="10.9268" fill="#FFFFFF" stroke="#303030" stroke-width="6' +
    '"/><circle cx="234.78" cy="170.805" r="6.77463" fill="#303030" stroke="none"/><circl' +
    'e cx="237.37" cy="164.09" r="2.84098" fill="#FFFFFF" stroke="none"/><circle cx="279.' +
    '22" cy="167.805" r="10.9268" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circ' +
    'le cx="281.22" cy="170.805" r="6.77463" fill="#303030" stroke="none"/><circle cx="28' +
    '3.809" cy="164.09" r="2.84098" fill="#FFFFFF" stroke="none"/><polygon points="249.85' +
    '4,181.463 262.146,181.463 258.049,229.268 253.951,229.268" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="5" stroke-linejoin="round"/><circle cx="216.39" cy="188.293" r=' +
    '"7.5122" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="295.61" cy="1' +
    '88.293" r="7.5122" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 210 ' +
    '388 L 256 448 L 302 388" fill="none" stroke="#303030" stroke-width="5" stroke-lineca' +
    'p="round" stroke-linejoin="round"/>',
  ),
  mk('birds-oystercatcher', 'صدف‌خوار', 'Oystercatcher', 2,
    '<path d="M 240.643 382.498 C 215.582 406.939 210.561 403.655 201.36 420.651 C 201.62' +
    '2 431.214 208.652 435.811 212 438 C 215.348 440.189 222.378 444.786 232.16 440.789 C' +
    ' 244.039 425.545 239.018 422.261 251.357 389.502 Z" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="6" stroke-linejoin="round"/><path d="M 260.643 389.502 C 272.982 422.2' +
    '61 267.961 425.545 279.84 440.789 C 289.622 444.786 296.652 440.189 300 438 C 303.34' +
    '8 435.811 310.378 431.214 310.64 420.651 C 301.439 403.655 296.418 406.939 271.357 3' +
    '82.498 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/>' +
    '<path d="M 248.96 390 C 240.6 424.1 234 424.1 235.76 443.32 C 242.36 452 251.6 452 2' +
    '56 452 C 260.4 452 269.64 452 276.24 443.32 C 278 424.1 271.4 424.1 263.04 390 Z" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 2' +
    '23.5 388 A 4.5 4.5 0 0 1 232.5 388 L 232.5 462 A 4.5 4.5 0 0 1 223.5 462 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 232 462' +
    ' L 216 472 M 232 462 L 232 474 M 232 462 L 248 472" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 279.5 388 A' +
    ' 4.5 4.5 0 0 1 288.5 388 L 288.5 462 A 4.5 4.5 0 0 1 279.5 462 Z" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 280 462 L 264 472' +
    ' M 280 462 L 280 474 M 280 462 L 296 472" fill="none" stroke="#303030" stroke-width=' +
    '"4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="330" rx="8' +
    '4" ry="72" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="207.28" cy' +
    '="324" rx="27" ry="43.2" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ellipse ' +
    'cx="202.78" cy="331.2" rx="17.1" ry="28.8" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="5"/><path d="M 196.48 336.6 Q 207.28 347.4 218.08 334.8" fill="none" stroke="#3' +
    '03030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx=' +
    '"304.72" cy="324" rx="27" ry="43.2" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    '/><ellipse cx="309.22" cy="331.2" rx="17.1" ry="28.8" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="5"/><path d="M 293.92 336.6 Q 304.72 347.4 315.52 334.8" fill="none"' +
    ' stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><' +
    'path d="M 299.276 289.819 A 7.5 7.5 0 0 1 284.724 286.181 L 296.724 238.181 A 7.5 7.' +
    '5 0 0 1 311.276 241.819 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-l' +
    'inejoin="round"/><path d="M 310.431 236.141 A 7.5 7.5 0 0 1 297.569 243.859 L 273.56' +
    '9 203.859 A 7.5 7.5 0 0 1 286.431 196.141 Z" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="6" stroke-linejoin="round"/><circle cx="256" cy="176" r="62" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="7"/><circle cx="230.293" cy="166.927" r="12.0976" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="232.293" cy="169.927" r="7' +
    '.50049" fill="#303030" stroke="none"/><circle cx="235.374" cy="162.814" r="3.14537" ' +
    'fill="#FFFFFF" stroke="none"/><circle cx="281.707" cy="166.927" r="12.0976" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6"/><circle cx="283.707" cy="169.927" r="7.500' +
    '49" fill="#303030" stroke="none"/><circle cx="286.788" cy="162.814" r="3.14537" fill' +
    '="#FFFFFF" stroke="none"/><polygon points="243.902,182.049 268.098,182.049 266.585,2' +
    '09.268 245.415,209.268" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-line' +
    'join="round"/><path d="M 245.415 194.146 L 266.585 194.146" fill="none" stroke="#303' +
    '030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="21' +
    '2.146" cy="189.61" r="8.31707" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><ci' +
    'rcle cx="299.854" cy="189.61" r="8.31707" fill="#FFFFFF" stroke="#303030" stroke-wid' +
    'th="5"/>',
  ),
  mk('birds-hatching-egg', 'جوجه‌ی تازه از تخم', 'Hatching Chick', 1,
    '<path d="M 223.5 434 A 4.5 4.5 0 0 1 232.5 434 L 232.5 466 A 4.5 4.5 0 0 1 223.5 466' +
    ' Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path ' +
    'd="M 232 466 L 216 476 M 232 466 L 232 478 M 232 466 L 248 476" fill="none" stroke="' +
    '#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M' +
    ' 279.5 434 A 4.5 4.5 0 0 1 288.5 434 L 288.5 466 A 4.5 4.5 0 0 1 279.5 466 Z" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 280 4' +
    '66 L 264 476 M 280 466 L 280 478 M 280 466 L 296 476" fill="none" stroke="#303030" s' +
    'troke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 256 262 C' +
    ' 330 262 348 340 340 396 C 332 442 300 462 256 462 C 212 462 180 442 172 396 C 164 3' +
    '40 182 262 256 262 Z" fill="#FFFFFF" stroke="#303030" stroke-width="7" stroke-linejo' +
    'in="round"/><ellipse cx="256" cy="390" rx="56" ry="52" fill="#FFFFFF" stroke="#30303' +
    '0" stroke-width="5"/><ellipse cx="190" cy="372" rx="21" ry="33.6" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="6"/><ellipse cx="186.5" cy="377.6" rx="13.3" ry="22.4" f' +
    'ill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 181.6 381.8 Q 190 390.2 ' +
    '198.4 380.4" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" st' +
    'roke-linejoin="round"/><ellipse cx="322" cy="372" rx="21" ry="33.6" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="6"/><ellipse cx="325.5" cy="377.6" rx="13.3" ry="22.4"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 313.6 381.8 Q 322 390.' +
    '2 330.4 380.4" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" ' +
    'stroke-linejoin="round"/><circle cx="256" cy="218" r="64" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="7"/><ellipse cx="256" cy="226" rx="44" ry="36" fill="#FFFFFF" st' +
    'roke="#303030" stroke-width="5"/><circle cx="238" cy="216" r="12" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="6"/><circle cx="240" cy="219" r="7.44" fill="#303030" st' +
    'roke="none"/><circle cx="243.04" cy="211.92" r="3.12" fill="#FFFFFF" stroke="none"/>' +
    '<circle cx="274" cy="216" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><' +
    'circle cx="276" cy="219" r="7.44" fill="#303030" stroke="none"/><circle cx="279.04" ' +
    'cy="211.92" r="3.12" fill="#FFFFFF" stroke="none"/><polygon points="250,234 262,234 ' +
    '256,244" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><' +
    'circle cx="226" cy="234" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><ci' +
    'rcle cx="286" cy="234" r="8" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circ' +
    'le cx="238" cy="162" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circl' +
    'e cx="256" cy="162" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle' +
    ' cx="274" cy="162" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><polygon' +
    ' points="180,250 332,250 320,210 192,210" fill="#FFFFFF" stroke="#303030" stroke-wid' +
    'th="5" stroke-linejoin="round"/><path d="M 204 236 L 232 222 L 258 240 L 284 220 L 3' +
    '12 234" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-' +
    'linejoin="round"/>',
  ),
  mk('birds-roadrunner', 'رودرانر', 'Roadrunner', 2,
    '<path d="M 309.585 379.425 C 380.211 335.82 384.643 341.494 420.104 311.352 C 432.21' +
    '9 292.75 426.013 284.807 423.058 281.024 C 420.103 277.242 413.897 269.299 392.916 2' +
    '76.554 C 355.092 303.669 359.524 309.343 300.128 367.322 Z" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="6" stroke-linejoin="round"/><path d="M 293.651 367.199 C 342.7' +
    '99 300.312 349.035 303.912 370.622 262.682 C 374.886 240.895 366.157 235.855 362 233' +
    '.455 C 357.843 231.055 349.114 226.015 332.378 240.602 C 307.465 279.912 313.701 283' +
    '.512 280.349 359.519 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-line' +
    'join="round"/><path d="M 231.651 359.519 C 198.299 283.512 204.535 279.912 179.622 2' +
    '40.602 C 162.886 226.015 154.157 231.055 150 233.455 C 145.843 235.855 137.114 240.8' +
    '95 141.378 262.682 C 162.965 303.912 169.201 300.312 218.349 367.199 Z" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 211.872 367' +
    '.322 C 152.476 309.343 156.908 303.669 119.084 276.554 C 98.1028 269.299 91.8969 277' +
    '.242 88.9417 281.024 C 85.9865 284.807 79.7807 292.75 91.8961 311.352 C 127.357 341.' +
    '494 131.789 335.82 202.415 379.425 Z" fill="#FFFFFF" stroke="#303030" stroke-width="' +
    '6" stroke-linejoin="round"/><path d="M 217.5 414 A 4.5 4.5 0 0 1 226.5 414 L 226.5 4' +
    '62 A 4.5 4.5 0 0 1 217.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 226 462 L 210 472 M 226 462 L 226 474 M 226 462 L 2' +
    '42 472" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-' +
    'linejoin="round"/><path d="M 285.5 414 A 4.5 4.5 0 0 1 294.5 414 L 294.5 462 A 4.5 4' +
    '.5 0 0 1 285.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejo' +
    'in="round"/><path d="M 286 462 L 270 472 M 286 462 L 286 474 M 286 462 L 302 472" fi' +
    'll="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="' +
    'round"/><ellipse cx="256" cy="330" rx="98" ry="90" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="7"/><ellipse cx="195.24" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="6"/><ellipse cx="190.24" cy="334" rx="19" ry="32" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="5"/><path d="M 183.24 340 Q 195.24 352 207.24 3' +
    '38" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-line' +
    'join="round"/><ellipse cx="316.76" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="6"/><ellipse cx="321.76" cy="334" rx="19" ry="32" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><path d="M 304.76 340 Q 316.76 352 328.76 338"' +
    ' fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoi' +
    'n="round"/><path d="M 226 286 C 232 316 230 346 236 374" fill="none" stroke="#303030' +
    '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 286 28' +
    '6 C 280 316 282 346 276 374" fill="none" stroke="#303030" stroke-width="4" stroke-li' +
    'necap="round" stroke-linejoin="round"/><circle cx="256" cy="176" r="82" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="7"/><circle cx="222" cy="164" r="16" fill="#FFFFFF' +
    '" stroke="#303030" stroke-width="6"/><circle cx="224" cy="167" r="9.92" fill="#30303' +
    '0" stroke="none"/><circle cx="228.72" cy="158.56" r="4.16" fill="#FFFFFF" stroke="no' +
    'ne"/><circle cx="290" cy="164" r="16" fill="#FFFFFF" stroke="#303030" stroke-width="' +
    '6"/><circle cx="292" cy="167" r="9.92" fill="#303030" stroke="none"/><circle cx="296' +
    '.72" cy="158.56" r="4.16" fill="#FFFFFF" stroke="none"/><polygon points="244,184 268' +
    ',184 261,250 251,250" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejo' +
    'in="round"/><path d="M 252 192 L 252 238" fill="none" stroke="#303030" stroke-width=' +
    '"4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="198" cy="194" r="11"' +
    ' fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="314" cy="194" r="11" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 256 110 C 256 76 264 62' +
    ' 274 52" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke' +
    '-linejoin="round"/><path d="M 275.643 69.2143 C 287.669 47.5563 291.084 48.6947 294.' +
    '513 35.3712 C 293.058 28.3527 288.277 26.7589 286 26 C 283.723 25.2411 278.942 23.64' +
    '73 273.567 28.3888 C 268.316 41.1053 271.731 42.2437 268.357 66.7857 Z" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5" stroke-linejoin="round"/>',
  ),
  mk('birds-gannet', 'گانت', 'Gannet', 2,
    '<path d="M 240.643 382.498 C 215.582 406.939 210.561 403.655 201.36 420.651 C 201.62' +
    '2 431.214 208.652 435.811 212 438 C 215.348 440.189 222.378 444.786 232.16 440.789 C' +
    ' 244.039 425.545 239.018 422.261 251.357 389.502 Z" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="6" stroke-linejoin="round"/><path d="M 260.643 389.502 C 272.982 422.2' +
    '61 267.961 425.545 279.84 440.789 C 289.622 444.786 296.652 440.189 300 438 C 303.34' +
    '8 435.811 310.378 431.214 310.64 420.651 C 301.439 403.655 296.418 406.939 271.357 3' +
    '82.498 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/>' +
    '<path d="M 248.96 390 C 240.6 424.1 234 424.1 235.76 443.32 C 242.36 452 251.6 452 2' +
    '56 452 C 260.4 452 269.64 452 276.24 443.32 C 278 424.1 271.4 424.1 263.04 390 Z" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 2' +
    '23.5 388 A 4.5 4.5 0 0 1 232.5 388 L 232.5 462 A 4.5 4.5 0 0 1 223.5 462 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 232 462' +
    ' L 216 472 M 232 462 L 232 474 M 232 462 L 248 472" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 279.5 388 A' +
    ' 4.5 4.5 0 0 1 288.5 388 L 288.5 462 A 4.5 4.5 0 0 1 279.5 462 Z" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 280 462 L 264 472' +
    ' M 280 462 L 280 474 M 280 462 L 296 472" fill="none" stroke="#303030" stroke-width=' +
    '"4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="330" rx="8' +
    '4" ry="72" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="207.28" cy' +
    '="324" rx="27" ry="43.2" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ellipse ' +
    'cx="202.78" cy="331.2" rx="17.1" ry="28.8" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="5"/><path d="M 196.48 336.6 Q 207.28 347.4 218.08 334.8" fill="none" stroke="#3' +
    '03030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx=' +
    '"304.72" cy="324" rx="27" ry="43.2" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    '/><ellipse cx="309.22" cy="331.2" rx="17.1" ry="28.8" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="5"/><path d="M 293.92 336.6 Q 304.72 347.4 315.52 334.8" fill="none"' +
    ' stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><' +
    'path d="M 299.276 289.819 A 7.5 7.5 0 0 1 284.724 286.181 L 296.724 238.181 A 7.5 7.' +
    '5 0 0 1 311.276 241.819 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-l' +
    'inejoin="round"/><path d="M 310.431 236.141 A 7.5 7.5 0 0 1 297.569 243.859 L 273.56' +
    '9 203.859 A 7.5 7.5 0 0 1 286.431 196.141 Z" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="6" stroke-linejoin="round"/><circle cx="256" cy="176" r="64" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="7"/><path d="M 220.878 163.512 Q 229.463 171.317 238.0' +
    '49 163.512" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" str' +
    'oke-linejoin="round"/><path d="M 273.951 163.512 Q 282.537 171.317 291.122 163.512" ' +
    'fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin' +
    '="round"/><polygon points="248.976,182.244 263.024,182.244 258.341,236.878 253.659,2' +
    '36.878" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><c' +
    'ircle cx="210.732" cy="190.049" r="8.58537" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="5"/><circle cx="301.268" cy="190.049" r="8.58537" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="5"/><path d="M 232 260 L 280 260" fill="none" stroke="#303030" str' +
    'oke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('birds-ibis', 'آی‌بیس', 'Ibis', 2,
    '<path d="M 240.643 382.498 C 215.582 406.939 210.561 403.655 201.36 420.651 C 201.62' +
    '2 431.214 208.652 435.811 212 438 C 215.348 440.189 222.378 444.786 232.16 440.789 C' +
    ' 244.039 425.545 239.018 422.261 251.357 389.502 Z" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="6" stroke-linejoin="round"/><path d="M 260.643 389.502 C 272.982 422.2' +
    '61 267.961 425.545 279.84 440.789 C 289.622 444.786 296.652 440.189 300 438 C 303.34' +
    '8 435.811 310.378 431.214 310.64 420.651 C 301.439 403.655 296.418 406.939 271.357 3' +
    '82.498 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/>' +
    '<path d="M 248.96 390 C 240.6 424.1 234 424.1 235.76 443.32 C 242.36 452 251.6 452 2' +
    '56 452 C 260.4 452 269.64 452 276.24 443.32 C 278 424.1 271.4 424.1 263.04 390 Z" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 2' +
    '23.5 388 A 4.5 4.5 0 0 1 232.5 388 L 232.5 462 A 4.5 4.5 0 0 1 223.5 462 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 232 462' +
    ' L 216 472 M 232 462 L 232 474 M 232 462 L 248 472" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 279.5 388 A' +
    ' 4.5 4.5 0 0 1 288.5 388 L 288.5 462 A 4.5 4.5 0 0 1 279.5 462 Z" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 280 462 L 264 472' +
    ' M 280 462 L 280 474 M 280 462 L 296 472" fill="none" stroke="#303030" stroke-width=' +
    '"4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="330" rx="8' +
    '4" ry="72" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="207.28" cy' +
    '="324" rx="27" ry="43.2" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ellipse ' +
    'cx="202.78" cy="331.2" rx="17.1" ry="28.8" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="5"/><path d="M 196.48 336.6 Q 207.28 347.4 218.08 334.8" fill="none" stroke="#3' +
    '03030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx=' +
    '"304.72" cy="324" rx="27" ry="43.2" fill="#FFFFFF" stroke="#303030" stroke-width="6"' +
    '/><ellipse cx="309.22" cy="331.2" rx="17.1" ry="28.8" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="5"/><path d="M 293.92 336.6 Q 304.72 347.4 315.52 334.8" fill="none"' +
    ' stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><' +
    'path d="M 299.276 289.819 A 7.5 7.5 0 0 1 284.724 286.181 L 296.724 238.181 A 7.5 7.' +
    '5 0 0 1 311.276 241.819 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-l' +
    'inejoin="round"/><path d="M 310.431 236.141 A 7.5 7.5 0 0 1 297.569 243.859 L 273.56' +
    '9 203.859 A 7.5 7.5 0 0 1 286.431 196.141 Z" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="6" stroke-linejoin="round"/><circle cx="256" cy="176" r="62" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="7"/><circle cx="230.293" cy="166.927" r="12.0976" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="232.293" cy="169.927" r="7' +
    '.50049" fill="#303030" stroke="none"/><circle cx="235.374" cy="162.814" r="3.14537" ' +
    'fill="#FFFFFF" stroke="none"/><circle cx="281.707" cy="166.927" r="12.0976" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6"/><circle cx="283.707" cy="169.927" r="7.500' +
    '49" fill="#303030" stroke="none"/><circle cx="286.788" cy="162.814" r="3.14537" fill' +
    '="#FFFFFF" stroke="none"/><path d="M 246.171 182.049 C 265.829 182.049 265.829 215.3' +
    '17 254.488 228.927 C 251.463 230.439 248.439 227.415 249.951 221.366 C 243.902 206.2' +
    '44 243.146 189.61 246.171 182.049 Z" fill="#FFFFFF" stroke="#303030" stroke-width="5' +
    '" stroke-linejoin="round"/><circle cx="212.146" cy="189.61" r="8.31707" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><circle cx="299.854" cy="189.61" r="8.31707" f' +
    'ill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 226 150 C 240 136 272 13' +
    '6 286 150" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stro' +
    'ke-linejoin="round"/>',
  ),
  mk('birds-kakapo', 'کاکاپو', 'Kakapo', 2,
    '<path d="M 291.323 365.987 C 316.779 335.918 322.607 339.017 331.24 319.031 C 330.01' +
    '4 307.279 321.855 302.941 317.97 300.876 C 314.085 298.81 305.927 294.472 295.499 30' +
    '0.027 C 283.757 318.36 289.584 321.459 278.891 359.377 Z" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="6" stroke-linejoin="round"/><path d="M 263.04 358 C 271.4 319.5 ' +
    '278 319.5 276.24 297.8 C 269.64 288 260.4 288 256 288 C 251.6 288 242.36 288 235.76 ' +
    '297.8 C 234 319.5 240.6 319.5 248.96 358 Z" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="6" stroke-linejoin="round"/><path d="M 233.109 359.377 C 222.416 321.459 228.2' +
    '43 318.36 216.501 300.027 C 206.073 294.472 197.915 298.81 194.03 300.876 C 190.145 ' +
    '302.941 181.986 307.279 180.76 319.031 C 189.393 339.017 195.221 335.918 220.677 365' +
    '.987 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><p' +
    'ath d="M 217.5 414 A 4.5 4.5 0 0 1 226.5 414 L 226.5 462 A 4.5 4.5 0 0 1 217.5 462 Z' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d=' +
    '"M 226 462 L 210 472 M 226 462 L 226 474 M 226 462 L 242 472" fill="none" stroke="#3' +
    '03030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 2' +
    '85.5 414 A 4.5 4.5 0 0 1 294.5 414 L 294.5 462 A 4.5 4.5 0 0 1 285.5 462 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 286 462' +
    ' L 270 472 M 286 462 L 286 474 M 286 462 L 302 472" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="' +
    '330" rx="98" ry="90" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="' +
    '195.24" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><' +
    'ellipse cx="190.24" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="5"/><path d="M 183.24 340 Q 195.24 352 207.24 338" fill="none" stroke="#30303' +
    '0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="316' +
    '.76" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ell' +
    'ipse cx="321.76" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" stroke-wid' +
    'th="5"/><path d="M 304.76 340 Q 316.76 352 328.76 338" fill="none" stroke="#303030" ' +
    'stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="216" cy' +
    '="300" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="296" cy=' +
    '"304" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="234" cy="' +
    '360" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="278" cy="3' +
    '64" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="4"/><circle cx="256" cy="17' +
    '6" r="82" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><circle cx="222" cy="164' +
    '" r="16" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="224" cy="167"' +
    ' r="9.92" fill="#303030" stroke="none"/><circle cx="228.72" cy="158.56" r="4.16" fil' +
    'l="#FFFFFF" stroke="none"/><circle cx="290" cy="164" r="16" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="6"/><circle cx="292" cy="167" r="9.92" fill="#303030" stroke="' +
    'none"/><circle cx="296.72" cy="158.56" r="4.16" fill="#FFFFFF" stroke="none"/><polyg' +
    'on points="246,186 266,186 256,206" fill="#FFFFFF" stroke="#303030" stroke-width="5"' +
    ' stroke-linejoin="round"/><circle cx="198" cy="194" r="11" fill="#FFFFFF" stroke="#3' +
    '03030" stroke-width="5"/><circle cx="314" cy="194" r="11" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="5"/><circle cx="238" cy="102" r="12" fill="#FFFFFF" stroke="#303' +
    '030" stroke-width="5"/><circle cx="256" cy="102" r="12" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="5"/><circle cx="274" cy="102" r="12" fill="#FFFFFF" stroke="#30303' +
    '0" stroke-width="5"/><path d="M 214 320 C 236 308 276 308 298 320" fill="none" strok' +
    'e="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('birds-singing-bird', 'پرنده‌ی آوازه‌خوان', 'Singing Bird', 2,
    '<path d="M 291.323 365.987 C 316.779 335.918 322.607 339.017 331.24 319.031 C 330.01' +
    '4 307.279 321.855 302.941 317.97 300.876 C 314.085 298.81 305.927 294.472 295.499 30' +
    '0.027 C 283.757 318.36 289.584 321.459 278.891 359.377 Z" fill="#FFFFFF" stroke="#30' +
    '3030" stroke-width="6" stroke-linejoin="round"/><path d="M 263.04 358 C 271.4 319.5 ' +
    '278 319.5 276.24 297.8 C 269.64 288 260.4 288 256 288 C 251.6 288 242.36 288 235.76 ' +
    '297.8 C 234 319.5 240.6 319.5 248.96 358 Z" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="6" stroke-linejoin="round"/><path d="M 233.109 359.377 C 222.416 321.459 228.2' +
    '43 318.36 216.501 300.027 C 206.073 294.472 197.915 298.81 194.03 300.876 C 190.145 ' +
    '302.941 181.986 307.279 180.76 319.031 C 189.393 339.017 195.221 335.918 220.677 365' +
    '.987 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><p' +
    'ath d="M 217.5 414 A 4.5 4.5 0 0 1 226.5 414 L 226.5 462 A 4.5 4.5 0 0 1 217.5 462 Z' +
    '" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d=' +
    '"M 226 462 L 210 472 M 226 462 L 226 474 M 226 462 L 242 472" fill="none" stroke="#3' +
    '03030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 2' +
    '85.5 414 A 4.5 4.5 0 0 1 294.5 414 L 294.5 462 A 4.5 4.5 0 0 1 285.5 462 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 286 462' +
    ' L 270 472 M 286 462 L 286 474 M 286 462 L 302 472" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="' +
    '330" rx="98" ry="90" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="' +
    '195.24" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><' +
    'ellipse cx="190.24" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" stroke-' +
    'width="5"/><path d="M 183.24 340 Q 195.24 352 207.24 338" fill="none" stroke="#30303' +
    '0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="316' +
    '.76" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ell' +
    'ipse cx="321.76" cy="334" rx="19" ry="32" fill="#FFFFFF" stroke="#303030" stroke-wid' +
    'th="5"/><path d="M 304.76 340 Q 316.76 352 328.76 338" fill="none" stroke="#303030" ' +
    'stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="256" cy' +
    '="176" r="82" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><path d="M 211 164 Q' +
    ' 222 154 233 164" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="roun' +
    'd" stroke-linejoin="round"/><path d="M 279 164 Q 290 154 301 164" fill="none" stroke' +
    '="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><polygon' +
    ' points="237,186 275,186 256,212" fill="#FFFFFF" stroke="#303030" stroke-width="6" s' +
    'troke-linejoin="round"/><path d="M 247 196 Q 256 205 265 196" fill="none" stroke="#3' +
    '03030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="' +
    '198" cy="194" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="3' +
    '14" cy="194" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="23' +
    '8" cy="102" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="256' +
    '" cy="102" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="274"' +
    ' cy="102" r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 336 16' +
    '0 L 336 134 C 344 130 348 134 348 140" fill="none" stroke="#303030" stroke-width="4"' +
    ' stroke-linecap="round" stroke-linejoin="round"/><circle cx="333" cy="163" r="5" fil' +
    'l="#303030" stroke="none"/><path d="M 372 180 L 372 160 C 380 156 384 160 384 166" f' +
    'ill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin=' +
    '"round"/><circle cx="369" cy="183" r="5" fill="#303030" stroke="none"/>',
  ),
  mk('birds-seeds', 'دانه‌های پرندگان', 'Bird Seeds', 1,
    '<ellipse cx="256" cy="360" rx="120" ry="56" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="7"/><path d="M 150 340 C 190 322 322 322 362 340" fill="none" stroke="#303030"' +
    ' stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><polygon points="1' +
    '68,306 184,306 182,332 170,332" fill="#FFFFFF" stroke="#303030" stroke-width="5" str' +
    'oke-linejoin="round"/><polygon points="208,292 224,292 222,318 210,318" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><polygon points="248,2' +
    '84 264,284 262,310 250,310" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-' +
    'linejoin="round"/><polygon points="288,292 304,292 302,318 290,318" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="5" stroke-linejoin="round"/><polygon points="328,306 3' +
    '44,306 342,332 330,332" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-line' +
    'join="round"/><polygon points="192,330 208,330 206,356 194,356" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="5" stroke-linejoin="round"/><polygon points="248,322 264,3' +
    '22 262,348 250,348" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin' +
    '="round"/><polygon points="304,330 320,330 318,356 306,356" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="5" stroke-linejoin="round"/><polygon points="148,338 164,338 1' +
    '62,364 150,364" fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="ro' +
    'und"/><polygon points="348,338 364,338 362,364 350,364" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="5" stroke-linejoin="round"/><path d="M 120 250 C 150 240 168 252 1' +
    '72 272 C 150 278 132 268 120 250 Z" fill="none" stroke="#303030" stroke-width="5" st' +
    'roke-linecap="round" stroke-linejoin="round"/><path d="M 392 250 C 362 240 344 252 3' +
    '40 272 C 362 278 380 268 392 250 Z" fill="none" stroke="#303030" stroke-width="5" st' +
    'roke-linecap="round" stroke-linejoin="round"/><circle cx="96" cy="210" r="16" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="416" cy="210" r="16" fill="#' +
    'FFFFFF" stroke="#303030" stroke-width="5"/>',
  ),
  mk('birds-cygnet', 'جوجه‌ی قو', 'Cygnet', 1,
    '<path d="M 240.643 398.498 C 215.582 422.939 210.561 419.655 201.36 436.651 C 201.62' +
    '2 447.214 208.652 451.811 212 454 C 215.348 456.189 222.378 460.786 232.16 456.789 C' +
    ' 244.039 441.545 239.018 438.261 251.357 405.502 Z" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="6" stroke-linejoin="round"/><path d="M 260.643 405.502 C 272.982 438.2' +
    '61 267.961 441.545 279.84 456.789 C 289.622 460.786 296.652 456.189 300 454 C 303.34' +
    '8 451.811 310.378 447.214 310.64 436.651 C 301.439 419.655 296.418 422.939 271.357 3' +
    '98.498 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/>' +
    '<path d="M 248.96 406 C 240.6 440.1 234 440.1 235.76 459.32 C 242.36 468 251.6 468 2' +
    '56 468 C 260.4 468 269.64 468 276.24 459.32 C 278 440.1 271.4 440.1 263.04 406 Z" fi' +
    'll="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 2' +
    '17.5 414 A 4.5 4.5 0 0 1 226.5 414 L 226.5 462 A 4.5 4.5 0 0 1 217.5 462 Z" fill="#F' +
    'FFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 226 462' +
    ' L 210 472 M 226 462 L 226 474 M 226 462 L 242 472" fill="none" stroke="#303030" str' +
    'oke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 285.5 414 A' +
    ' 4.5 4.5 0 0 1 294.5 414 L 294.5 462 A 4.5 4.5 0 0 1 285.5 462 Z" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 286 462 L 270 472' +
    ' M 286 462 L 286 474 M 286 462 L 302 472" fill="none" stroke="#303030" stroke-width=' +
    '"4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="342" rx="8' +
    '4" ry="76" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="200.56" cy' +
    '="334" rx="23.4" ry="37.44" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><ellip' +
    'se cx="196.66" cy="340.24" rx="14.82" ry="24.96" fill="#FFFFFF" stroke="#303030" str' +
    'oke-width="5"/><path d="M 191.2 344.92 Q 200.56 354.28 209.92 343.36" fill="none" st' +
    'roke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ell' +
    'ipse cx="311.44" cy="334" rx="23.4" ry="37.44" fill="#FFFFFF" stroke="#303030" strok' +
    'e-width="6"/><ellipse cx="315.34" cy="340.24" rx="14.82" ry="24.96" fill="#FFFFFF" s' +
    'troke="#303030" stroke-width="5"/><path d="M 302.08 344.92 Q 311.44 354.28 320.8 343' +
    '.36" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-lin' +
    'ejoin="round"/><circle cx="256" cy="198" r="68" fill="#FFFFFF" stroke="#303030" stro' +
    'ke-width="7"/><path d="M 218.683 188.049 Q 227.805 179.756 236.927 188.049" fill="no' +
    'ne" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"' +
    '/><path d="M 275.073 188.049 Q 284.195 179.756 293.317 188.049" fill="none" stroke="' +
    '#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><polygon p' +
    'oints="231.122,207.951 280.878,207.951 275.902,224.537 236.098,224.537" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 231.122 216' +
    '.244 L 280.878 216.244" fill="none" stroke="#303030" stroke-width="4" stroke-linecap' +
    '="round" stroke-linejoin="round"/><circle cx="207.902" cy="212.927" r="9.12195" fill' +
    '="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="304.098" cy="212.927" r="9' +
    '.12195" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="238" cy="138" ' +
    'r="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="256" cy="138" r' +
    '="12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="274" cy="138" r=' +
    '"12" fill="#FFFFFF" stroke="#303030" stroke-width="5"/>',
  ),
  mk('birds-wood-duck', 'اردک جنگلی', 'Wood Duck', 2,
    '<path d="M 233.867 402.378 C 202.384 422.102 196.634 416.831 184.527 433.117 C 184.1' +
    '17 445.107 192.167 452.486 196 456 C 199.833 459.514 207.883 466.893 219.793 465.443' +
    ' C 234.966 451.969 229.216 446.698 246.133 413.622 Z" fill="#FFFFFF" stroke="#303030' +
    '" stroke-width="6" stroke-linejoin="round"/><path d="M 265.993 413.757 C 284.16 446.' +
    '993 278.528 452.39 294.29 465.83 C 306.362 467.154 314.246 459.598 318 456 C 321.754' +
    ' 452.402 329.638 444.846 328.83 432.73 C 316.072 416.41 310.44 421.807 278.007 402.2' +
    '43 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><pat' +
    'h d="M 223.5 416 A 4.5 4.5 0 0 1 232.5 416 L 232.5 462 A 4.5 4.5 0 0 1 223.5 462 Z" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M' +
    ' 232 462 L 216 472 M 232 462 L 232 474 M 232 462 L 248 472" fill="none" stroke="#303' +
    '030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 279' +
    '.5 416 A 4.5 4.5 0 0 1 288.5 416 L 288.5 462 A 4.5 4.5 0 0 1 279.5 462 Z" fill="#FFF' +
    'FFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 280 462 L' +
    ' 264 472 M 280 462 L 280 474 M 280 462 L 296 472" fill="none" stroke="#303030" strok' +
    'e-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="256" cy="33' +
    '4" rx="96" ry="86" fill="#FFFFFF" stroke="#303030" stroke-width="7"/><ellipse cx="19' +
    '8" cy="328" rx="27.6" ry="44.16" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><' +
    'ellipse cx="193.4" cy="335.36" rx="17.48" ry="29.44" fill="#FFFFFF" stroke="#303030"' +
    ' stroke-width="5"/><path d="M 186.96 340.88 Q 198 351.92 209.04 339.04" fill="none" ' +
    'stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><e' +
    'llipse cx="314" cy="328" rx="27.6" ry="44.16" fill="#FFFFFF" stroke="#303030" stroke' +
    '-width="6"/><ellipse cx="318.6" cy="335.36" rx="17.48" ry="29.44" fill="#FFFFFF" str' +
    'oke="#303030" stroke-width="5"/><path d="M 302.96 340.88 Q 314 351.92 325.04 339.04"' +
    ' fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoi' +
    'n="round"/><circle cx="256" cy="188" r="76" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="7"/><circle cx="224.488" cy="164.878" r="14.8293" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="6"/><circle cx="226.488" cy="167.878" r="9.19415" fill="#303030" s' +
    'troke="none"/><circle cx="230.716" cy="159.836" r="3.85561" fill="#FFFFFF" stroke="n' +
    'one"/><circle cx="287.512" cy="164.878" r="14.8293" fill="#FFFFFF" stroke="#303030" ' +
    'stroke-width="6"/><circle cx="289.512" cy="167.878" r="9.19415" fill="#303030" strok' +
    'e="none"/><circle cx="293.74" cy="159.836" r="3.85561" fill="#FFFFFF" stroke="none"/' +
    '><polygon points="228.195,187.122 283.805,187.122 278.244,205.659 233.756,205.659" f' +
    'ill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M ' +
    '228.195 196.39 L 283.805 196.39" fill="none" stroke="#303030" stroke-width="4" strok' +
    'e-linecap="round" stroke-linejoin="round"/><circle cx="202.244" cy="192.683" r="10.1' +
    '951" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx="309.756" cy="192.' +
    '683" r="10.1951" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><path d="M 242 11' +
    '8 C 240 94 276 86 290 106 C 282 118 258 122 242 118 Z" fill="#FFFFFF" stroke="#30303' +
    '0" stroke-width="5" stroke-linejoin="round"/><path d="M 210 224 C 236 210 276 210 30' +
    '2 224" fill="none" stroke="#303030" stroke-width="5" stroke-linecap="round" stroke-l' +
    'inejoin="round"/><path d="M 200 244 L 312 244" fill="none" stroke="#303030" stroke-w' +
    'idth="4" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  mk('birds-nicobar-pigeon', 'نیکوبار', 'Nicobar Pigeon', 2,
    '<path d="M 309.585 379.425 C 380.211 335.82 384.643 341.494 420.104 311.352 C 432.21' +
    '9 292.75 426.013 284.807 423.058 281.024 C 420.103 277.242 413.897 269.299 392.916 2' +
    '76.554 C 355.092 303.669 359.524 309.343 300.128 367.322 Z" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="6" stroke-linejoin="round"/><path d="M 293.651 367.199 C 342.7' +
    '99 300.312 349.035 303.912 370.622 262.682 C 374.886 240.895 366.157 235.855 362 233' +
    '.455 C 357.843 231.055 349.114 226.015 332.378 240.602 C 307.465 279.912 313.701 283' +
    '.512 280.349 359.519 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-line' +
    'join="round"/><path d="M 231.651 359.519 C 198.299 283.512 204.535 279.912 179.622 2' +
    '40.602 C 162.886 226.015 154.157 231.055 150 233.455 C 145.843 235.855 137.114 240.8' +
    '95 141.378 262.682 C 162.965 303.912 169.201 300.312 218.349 367.199 Z" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 211.872 367' +
    '.322 C 152.476 309.343 156.908 303.669 119.084 276.554 C 98.1028 269.299 91.8969 277' +
    '.242 88.9417 281.024 C 85.9865 284.807 79.7807 292.75 91.8961 311.352 C 127.357 341.' +
    '494 131.789 335.82 202.415 379.425 Z" fill="#FFFFFF" stroke="#303030" stroke-width="' +
    '6" stroke-linejoin="round"/><path d="M 217.5 414 A 4.5 4.5 0 0 1 226.5 414 L 226.5 4' +
    '62 A 4.5 4.5 0 0 1 217.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 226 462 L 210 472 M 226 462 L 226 474 M 226 462 L 2' +
    '42 472" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-' +
    'linejoin="round"/><path d="M 285.5 414 A 4.5 4.5 0 0 1 294.5 414 L 294.5 462 A 4.5 4' +
    '.5 0 0 1 285.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejo' +
    'in="round"/><path d="M 286 462 L 270 472 M 286 462 L 286 474 M 286 462 L 302 472" fi' +
    'll="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="' +
    'round"/><ellipse cx="256" cy="330" rx="98" ry="90" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="7"/><ellipse cx="195.24" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="6"/><ellipse cx="190.24" cy="334" rx="19" ry="32" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="5"/><path d="M 183.24 340 Q 195.24 352 207.24 3' +
    '38" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-line' +
    'join="round"/><ellipse cx="316.76" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="6"/><ellipse cx="321.76" cy="334" rx="19" ry="32" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><path d="M 304.76 340 Q 316.76 352 328.76 338"' +
    ' fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoi' +
    'n="round"/><path d="M 210 322 Q 226 336 242 322 M 242 322 Q 256 336 270 322 M 270 32' +
    '2 Q 286 336 302 322" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="r' +
    'ound" stroke-linejoin="round"/><circle cx="256" cy="176" r="82" fill="#FFFFFF" strok' +
    'e="#303030" stroke-width="7"/><path d="M 211 164 Q 222 154 233 164" fill="none" stro' +
    'ke="#303030" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path ' +
    'd="M 279 164 Q 290 154 301 164" fill="none" stroke="#303030" stroke-width="5" stroke' +
    '-linecap="round" stroke-linejoin="round"/><polygon points="246,186 266,186 256,206" ' +
    'fill="#FFFFFF" stroke="#303030" stroke-width="5" stroke-linejoin="round"/><circle cx' +
    '="198" cy="194" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="5"/><circle cx=' +
    '"314" cy="194" r="11" fill="#FFFFFF" stroke="#303030" stroke-width="5"/>',
  ),
  mk('birds-hoatzin', 'هواتزین', 'Hoatzin', 2,
    '<path d="M 309.585 379.425 C 380.211 335.82 384.643 341.494 420.104 311.352 C 432.21' +
    '9 292.75 426.013 284.807 423.058 281.024 C 420.103 277.242 413.897 269.299 392.916 2' +
    '76.554 C 355.092 303.669 359.524 309.343 300.128 367.322 Z" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="6" stroke-linejoin="round"/><path d="M 293.651 367.199 C 342.7' +
    '99 300.312 349.035 303.912 370.622 262.682 C 374.886 240.895 366.157 235.855 362 233' +
    '.455 C 357.843 231.055 349.114 226.015 332.378 240.602 C 307.465 279.912 313.701 283' +
    '.512 280.349 359.519 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-line' +
    'join="round"/><path d="M 231.651 359.519 C 198.299 283.512 204.535 279.912 179.622 2' +
    '40.602 C 162.886 226.015 154.157 231.055 150 233.455 C 145.843 235.855 137.114 240.8' +
    '95 141.378 262.682 C 162.965 303.912 169.201 300.312 218.349 367.199 Z" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 211.872 367' +
    '.322 C 152.476 309.343 156.908 303.669 119.084 276.554 C 98.1028 269.299 91.8969 277' +
    '.242 88.9417 281.024 C 85.9865 284.807 79.7807 292.75 91.8961 311.352 C 127.357 341.' +
    '494 131.789 335.82 202.415 379.425 Z" fill="#FFFFFF" stroke="#303030" stroke-width="' +
    '6" stroke-linejoin="round"/><path d="M 217.5 414 A 4.5 4.5 0 0 1 226.5 414 L 226.5 4' +
    '62 A 4.5 4.5 0 0 1 217.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" str' +
    'oke-linejoin="round"/><path d="M 226 462 L 210 472 M 226 462 L 226 474 M 226 462 L 2' +
    '42 472" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-' +
    'linejoin="round"/><path d="M 285.5 414 A 4.5 4.5 0 0 1 294.5 414 L 294.5 462 A 4.5 4' +
    '.5 0 0 1 285.5 462 Z" fill="#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejo' +
    'in="round"/><path d="M 286 462 L 270 472 M 286 462 L 286 474 M 286 462 L 302 472" fi' +
    'll="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="' +
    'round"/><ellipse cx="256" cy="330" rx="98" ry="90" fill="#FFFFFF" stroke="#303030" s' +
    'troke-width="7"/><ellipse cx="195.24" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke' +
    '="#303030" stroke-width="6"/><ellipse cx="190.24" cy="334" rx="19" ry="32" fill="#FF' +
    'FFFF" stroke="#303030" stroke-width="5"/><path d="M 183.24 340 Q 195.24 352 207.24 3' +
    '38" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-line' +
    'join="round"/><ellipse cx="316.76" cy="326" rx="30" ry="48" fill="#FFFFFF" stroke="#' +
    '303030" stroke-width="6"/><ellipse cx="321.76" cy="334" rx="19" ry="32" fill="#FFFFF' +
    'F" stroke="#303030" stroke-width="5"/><path d="M 304.76 340 Q 316.76 352 328.76 338"' +
    ' fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoi' +
    'n="round"/><circle cx="256" cy="176" r="82" fill="#FFFFFF" stroke="#303030" stroke-w' +
    'idth="7"/><circle cx="222" cy="164" r="16" fill="#FFFFFF" stroke="#303030" stroke-wi' +
    'dth="6"/><circle cx="224" cy="167" r="9.92" fill="#303030" stroke="none"/><circle cx' +
    '="228.72" cy="158.56" r="4.16" fill="#FFFFFF" stroke="none"/><circle cx="290" cy="16' +
    '4" r="16" fill="#FFFFFF" stroke="#303030" stroke-width="6"/><circle cx="292" cy="167' +
    '" r="9.92" fill="#303030" stroke="none"/><circle cx="296.72" cy="158.56" r="4.16" fi' +
    'll="#FFFFFF" stroke="none"/><polygon points="240,184 272,184 270,220 242,220" fill="' +
    '#FFFFFF" stroke="#303030" stroke-width="6" stroke-linejoin="round"/><path d="M 242 2' +
    '00 L 270 200" fill="none" stroke="#303030" stroke-width="4" stroke-linecap="round" s' +
    'troke-linejoin="round"/><circle cx="198" cy="194" r="11" fill="#FFFFFF" stroke="#303' +
    '030" stroke-width="5"/><circle cx="314" cy="194" r="11" fill="#FFFFFF" stroke="#3030' +
    '30" stroke-width="5"/><polygon points="220,108 229,82 238,108 247,82 256,108 265,82 ' +
    '274,108 283,82 292,108 301,82 310,108" fill="#FFFFFF" stroke="#303030" stroke-width=' +
    '"5" stroke-linejoin="round"/><path d="M 196 262 C 220 250 292 250 316 262" fill="non' +
    'e" stroke="#303030" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/' +
    '>',
  ),
]

export const BIRDS_TEMPLATES: ColoringTemplate[] = [
  ...HAPPY_BIRDS,
]
