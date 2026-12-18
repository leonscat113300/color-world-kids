// Color names for the voice pack + nearest-color resolution.
import { MAIN_COLORS } from './palettes'

export const COLOR_NAMES: Record<string, { fa: string; en: string }> = {
  '#E63946': { fa: 'قرمز', en: 'Red' },
  '#F77F00': { fa: 'نارنجی', en: 'Orange' },
  '#FFD65A': { fa: 'زرد', en: 'Yellow' },
  '#8BC34A': { fa: 'سبز روشن', en: 'Light green' },
  '#4CC178': { fa: 'سبز', en: 'Green' },
  '#78C8F8': { fa: 'آبی روشن', en: 'Light blue' },
  '#B9A0F5': { fa: 'بنفش', en: 'Purple' },
  '#FF91B8': { fa: 'صورتی', en: 'Pink' },
  '#8B5E3C': { fa: 'قهوه‌ای', en: 'Brown' },
  '#35445B': { fa: 'آبی تیره', en: 'Dark blue' },
  '#FFFFFF': { fa: 'سفید', en: 'White' },
  '#303030': { fa: 'سیاه', en: 'Black' },
}

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '')
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]
}

/** Closest main-palette color for any arbitrary hex. */
export function nearestMainColor(hex: string): string {
  const [r, g, b] = hexToRgb(hex)
  let best = MAIN_COLORS[0]
  let bestD = Infinity
  for (const c of MAIN_COLORS) {
    const [r2, g2, b2] = hexToRgb(c)
    // weighted euclidean (perceptual-ish)
    const d = 2 * (r - r2) ** 2 + 4 * (g - g2) ** 2 + 3 * (b - b2) ** 2
    if (d < bestD) {
      bestD = d
      best = c
    }
  }
  return best
}

/** Voice key for a color, e.g. "color-e63946". Every palette color resolves
 *  to one of the 12 named main colors so the voice pack stays small. */
export function colorVoiceKey(hex: string): string {
  return `color-${nearestMainColor(hex).slice(1).toLowerCase()}`
}

export function colorName(hex: string, lang: 'fa' | 'en'): string {
  return COLOR_NAMES[nearestMainColor(hex)]?.[lang] ?? ''
}
