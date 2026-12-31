import { ColoringTemplate } from './template-types'
import { CORE_TEMPLATES } from './templates-core'
import { EXTRA_TEMPLATES } from './templates-extra'
import { GEN_TEMPLATES, skeletonOf } from './templates-gen'
import { GEN2_TEMPLATES } from './templates-gen2'
import { MAGIC_TEMPLATES } from './templates-magic'
import { NATURE_TEMPLATES } from './templates-nature'
import { FOOD_TEMPLATES } from './templates-food'
import { SHAPES_TEMPLATES } from './templates-shapes'
import { BIRDS_TEMPLATES } from './templates-birds'
import { SEA_TEMPLATES } from './templates-sea'
import { INSECTS_TEMPLATES } from './templates-insects'
import { DINO_TEMPLATES } from './templates-dino'
import { WEATHER_TEMPLATES } from './templates-weather'
import { SPACE_TEMPLATES } from './templates-space'
import { SPORTS_TEMPLATES } from './templates-sports'
import { MUSIC_TEMPLATES } from './templates-music'
import { CLOTHES_TEMPLATES } from './templates-clothes'
import { SCHOOL_TEMPLATES } from './templates-school'
import { PARTY_TEMPLATES } from './templates-party'
import { FARM_TEMPLATES } from './templates-farm'
import { CASTLE_TEMPLATES } from './templates-castle'
import { VEHICLES_TEMPLATES } from './templates-vehicles'
import { STICKMAN_TEMPLATES } from './templates-stickman'
import { ANIMALS_TEMPLATES } from './templates-animals'

export type CategoryId =
  | 'animals'
  | 'vehicles'
  | 'magic'
  | 'nature'
  | 'food'
  | 'stickman'
  | 'shapes'
  | 'birds'
  | 'sea'
  | 'insects'
  | 'dino'
  | 'weather'
  | 'space'
  | 'space'
  | 'sports'
  | 'music'
  | 'clothes'
  | 'school'
  | 'party'
  | 'farm'
  | 'castle'

export interface Category {
  id: CategoryId
  fa: string
  en: string
  color: string
}

/** 20 categories for kids. */
export const CATEGORIES: Category[] = [
  { id: 'animals', fa: 'حیوانات بامزه', en: 'Cute Animals', color: '#FF91B8' },
  { id: 'vehicles', fa: 'ماشین‌های رنگی', en: 'Colorful Vehicles', color: '#FFAA62' },
  { id: 'magic', fa: 'دنیای پری‌ها', en: 'Magic World', color: '#B9A0F5' },
  { id: 'nature', fa: 'طبیعت زیبا', en: 'Beautiful Nature', color: '#8DDEB0' },
  { id: 'food', fa: 'خوراکی‌های خوشمزه', en: 'Yummy Food', color: '#FFD65A' },
  { id: 'stickman', fa: 'استیک‌من‌های بامزه', en: 'Funny Stickmen', color: '#78C8F8' },
  { id: 'shapes', fa: 'اشکال و نقاشی آزاد', en: 'Shapes & Free Draw', color: '#F7B7C8' },
  { id: 'birds', fa: 'پرنده‌های شاد', en: 'Happy Birds', color: '#FFB5A7' },
  { id: 'sea', fa: 'زیر دریا', en: 'Under the Sea', color: '#66D2CE' },
  { id: 'insects', fa: 'حشرات کوچولو', en: 'Little Bugs', color: '#B5D99C' },
  { id: 'dino', fa: 'دنیای دایناسورها', en: 'Dino World', color: '#95D5B2' },
  { id: 'weather', fa: 'آب‌وهوا و فصل‌ها', en: 'Weather & Seasons', color: '#A8D8EA' },
  { id: 'space', fa: 'فضا و ستاره‌ها', en: 'Space & Stars', color: '#D9B8F5' },
  { id: 'sports', fa: 'ورزش و بازی', en: 'Sports & Play', color: '#FFC15E' },
  { id: 'music', fa: 'آلات موسیقی', en: 'Music Time', color: '#E4AFC3' },
  { id: 'clothes', fa: 'لباس و اکسسوری', en: 'Dress Up', color: '#D4B483' },
  { id: 'school', fa: 'لوازم مدرسه', en: 'School Time', color: '#FF9B85' },
  { id: 'party', fa: 'جشن و تولد', en: 'Party Time', color: '#F49FBC' },
  { id: 'farm', fa: 'مزرعه و روستا', en: 'Farm Life', color: '#B8C77E' },
  { id: 'castle', fa: 'قلعه و سلطنتی', en: 'Royal Castle', color: '#E8B4BC' },
]

/** Exactly 100 drawings per category (20 categories = 2000 drawings). */
const buildAll = (): ColoringTemplate[] => {
  // 0. Magic World (دسته ۳), Beautiful Nature (دسته ۴), Yummy Food (دسته ۵)
  //    and Shapes & Free Draw (دسته ۸) are fully hand-curated: 100 distinct
  //    single-shape drawings each — every drawing is a different thing,
  //    nothing is repeated. MAGIC_TEMPLATES / NATURE_TEMPLATES /
  //    FOOD_TEMPLATES / SHAPES_TEMPLATES are the ONLY sources for these four
  //    categories; any stray entries from these categories that might still
  //    exist in the older curated lists are skipped so each category always
  //    holds exactly these 100 drawings and the generator can't add more
  //    (fill target 0).
  const MAGIC_IDS = new Set(MAGIC_TEMPLATES.map((t) => t.id))
  const NATURE_IDS = new Set(NATURE_TEMPLATES.map((t) => t.id))
  const FOOD_IDS = new Set(FOOD_TEMPLATES.map((t) => t.id))
  const SHAPES_IDS = new Set(SHAPES_TEMPLATES.map((t) => t.id))
  const BIRDS_IDS = new Set(BIRDS_TEMPLATES.map((t) => t.id))
  const SEA_IDS = new Set(SEA_TEMPLATES.map((t) => t.id))
  const INSECTS_IDS = new Set(INSECTS_TEMPLATES.map((t) => t.id))
  const DINO_IDS = new Set(DINO_TEMPLATES.map((t) => t.id))
  const WEATHER_IDS = new Set(WEATHER_TEMPLATES.map((t) => t.id))
  const SPACE_IDS = new Set(SPACE_TEMPLATES.map((t) => t.id))
  const SPORTS_IDS = new Set(SPORTS_TEMPLATES.map((t) => t.id))
  const MUSIC_IDS = new Set(MUSIC_TEMPLATES.map((t) => t.id))
  const CLOTHES_IDS = new Set(CLOTHES_TEMPLATES.map((t) => t.id))
  const SCHOOL_IDS = new Set(SCHOOL_TEMPLATES.map((t) => t.id))
  const PARTY_IDS = new Set(PARTY_TEMPLATES.map((t) => t.id))
  const FARM_IDS = new Set(FARM_TEMPLATES.map((t) => t.id))
  const CASTLE_IDS = new Set(CASTLE_TEMPLATES.map((t) => t.id))
  const VEHICLES_IDS = new Set(VEHICLES_TEMPLATES.map((t) => t.id))
  const ANIMALS_IDS = new Set(ANIMALS_TEMPLATES.map((t) => t.id))
  const STICKMAN_IDS = new Set(STICKMAN_TEMPLATES.map((t) => t.id))
  const curated: ColoringTemplate[] = []
  const curatedSeen = new Map<string, Set<string>>()
  for (const t of [...MAGIC_TEMPLATES, ...NATURE_TEMPLATES, ...FOOD_TEMPLATES, ...SHAPES_TEMPLATES, ...BIRDS_TEMPLATES, ...SEA_TEMPLATES, ...INSECTS_TEMPLATES, ...DINO_TEMPLATES, ...WEATHER_TEMPLATES, ...SPACE_TEMPLATES, ...SPORTS_TEMPLATES, ...MUSIC_TEMPLATES, ...CLOTHES_TEMPLATES, ...SCHOOL_TEMPLATES, ...PARTY_TEMPLATES, ...FARM_TEMPLATES, ...CASTLE_TEMPLATES, ...VEHICLES_TEMPLATES, ...ANIMALS_TEMPLATES, ...STICKMAN_TEMPLATES, ...CORE_TEMPLATES, ...EXTRA_TEMPLATES]) {
    if (t.category === 'magic' && !MAGIC_IDS.has(t.id)) continue
    if (t.category === 'nature' && !NATURE_IDS.has(t.id)) continue
    if (t.category === 'food' && !FOOD_IDS.has(t.id)) continue
    if (t.category === 'shapes' && !SHAPES_IDS.has(t.id)) continue
    if (t.category === 'birds' && !BIRDS_IDS.has(t.id)) continue
    if (t.category === 'sea' && !SEA_IDS.has(t.id)) continue
    if (t.category === 'insects' && !INSECTS_IDS.has(t.id)) continue
    if (t.category === 'dino' && !DINO_IDS.has(t.id)) continue
    if (t.category === 'weather' && !WEATHER_IDS.has(t.id)) continue
    if (t.category === 'space' && !SPACE_IDS.has(t.id)) continue
    if (t.category === 'sports' && !SPORTS_IDS.has(t.id)) continue
    if (t.category === 'music' && !MUSIC_IDS.has(t.id)) continue
    if (t.category === 'clothes' && !CLOTHES_IDS.has(t.id)) continue
    if (t.category === 'school' && !SCHOOL_IDS.has(t.id)) continue
    if (t.category === 'party' && !PARTY_IDS.has(t.id)) continue
    if (t.category === 'farm' && !FARM_IDS.has(t.id)) continue
    if (t.category === 'castle' && !CASTLE_IDS.has(t.id)) continue
    if (t.category === 'vehicles' && !VEHICLES_IDS.has(t.id)) continue
    if (t.category === 'animals' && !ANIMALS_IDS.has(t.id)) continue
    if (t.category === 'stickman' && !STICKMAN_IDS.has(t.id)) continue
    const skel = skeletonOf(t.svg)
    const set = curatedSeen.get(t.category) ?? new Set<string>()
    if (set.has(skel)) continue
    set.add(skel)
    curatedSeen.set(t.category, set)
    curated.push(t)
  }
  // 2. Fill the rest of each category from the generated pool, skipping any
  //    generated drawing that structurally duplicates an already-emitted one.
  const perCat: Record<string, number> = {}
  for (const t of curated) perCat[t.category] = (perCat[t.category] ?? 0) + 1
  const usedSkeletons = new Map<string, Set<string>>()
  for (const [cat, set] of curatedSeen) usedSkeletons.set(cat, new Set(set))
  const genUsed: Record<string, number> = {}
  const gen: ColoringTemplate[] = []
  for (const t of GEN_TEMPLATES) {
    const target = 100 - (perCat[t.category] ?? 0)
    if ((genUsed[t.category] ?? 0) < target) {
      const set = usedSkeletons.get(t.category) ?? new Set<string>()
      const skel = skeletonOf(t.svg)
      if (!set.has(skel)) {
        set.add(skel)
        usedSkeletons.set(t.category, set)
        gen.push(t)
        genUsed[t.category] = (genUsed[t.category] ?? 0) + 1
      }
    }
  }
  // GEN2 categories (birds/sea/...) are appended as-is — except 'birds',
  // which is fully hand-curated (BIRDS_TEMPLATES) so no generated bird can
  // sneak back into the category.
  return [...curated, ...gen, ...GEN2_TEMPLATES.filter((t) => t.category !== 'birds' && t.category !== 'sea' && t.category !== 'insects' && t.category !== 'dino' && t.category !== 'weather' && t.category !== 'space' && t.category !== 'sports' && t.category !== 'music' && t.category !== 'clothes' && t.category !== 'school' && t.category !== 'party' && t.category !== 'farm' && t.category !== 'castle' && t.category !== 'vehicles' && t.category !== 'animals')]
}

export const ALL_TEMPLATES: ColoringTemplate[] = buildAll()

export const templateById = (id: string): ColoringTemplate | undefined =>
  ALL_TEMPLATES.find((t) => t.id === id)

export const templatesByCategory = (cat: string): ColoringTemplate[] =>
  ALL_TEMPLATES.filter((t) => t.category === cat)

/** Representative template used as a category card preview. */
export const categoryPreview = (cat: string): ColoringTemplate => {
  const preferred: Record<string, string> = {
    animals: 'cat',
    vehicles: 'race-car',
    magic: 'magic-unicorn',
    nature: 'nature-sun-smile',
    food: 'food-ice-cream-cone',
    stickman: 'stick-brush',
    shapes: 'shapes-circle-buddy',
    birds: 'birds-sparrow',
    sea: 'sea-clownfish',
    insects: 'insects-ladybug',
    dino: 'dino-t-rex',
    weather: 'weather-rainbow',
    space: 'space-saturn',
    sports: 'sports-soccer-player',
    music: 'music-guitar',
    clothes: 'clothes-hoodie',
    school: 'school-backpack',
    party: 'party-birthday-cake',
    farm: 'farm-cow',
    castle: 'castle-fortress',
    vehicles: 'vehicle-fire-truck',
    animals: 'animals-lion',
    stickman: 'stick-brush',
    dino: 'dino-g1',
    weather: 'weather-g1',
    space: 'space-g1',
    sports: 'sports-g1',
    music: 'music-g1',
    clothes: 'clothes-g1',
    school: 'school-g1',
    party: 'party-g1',
    farm: 'farm-g1',
    castle: 'castle-g1',
  }
  return templateById(preferred[cat]) ?? templatesByCategory(cat)[0]
}

/** Deterministic "drawing of the day". */
export const dailyTemplate = (): ColoringTemplate => {
  const day = Math.floor(Date.now() / 86400000)
  return ALL_TEMPLATES[day % ALL_TEMPLATES.length]
}

export const randomTemplate = (): ColoringTemplate =>
  ALL_TEMPLATES[Math.floor(Math.random() * ALL_TEMPLATES.length)]

export type { ColoringTemplate, Difficulty } from './template-types'
