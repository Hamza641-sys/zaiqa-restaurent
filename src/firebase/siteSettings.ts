import {
  doc,
  setDoc,
  onSnapshot,
  Timestamp,
} from 'firebase/firestore'
import { db } from './config'

// ─── Types ───────────────────────────────────────────────

export interface HeroSettings {
  slide1: string
  slide2: string
  slide3: string
  slide4: string
}

export interface ChefSettings {
  photo1: string
  photo1Caption: string
  photo2: string
  photo2Caption: string
  photo3: string
  photo3Caption: string
  chefName: string
  chefTitle: string
  storyPara1: string
  storyPara2: string
  quote: string
}

export interface DishImageSettings {
  [dishId: string]: string
}

export interface SiteSettings {
  hero: HeroSettings
  chef: ChefSettings
  dishImages: DishImageSettings
  updatedAt?: Timestamp
}

// ─── Defaults ────────────────────────────────────────────

export const defaultSettings: SiteSettings = {
  hero: {
    slide1: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=1600&q=85',
    slide2: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=1600&q=85',
    slide3: 'https://images.unsplash.com/photo-1625398407796-82650a8c135f?w=1600&q=85',
    slide4: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1600&q=85',
  },
  chef: {
    photo1: '/chef1.jpg',
    photo1Caption: 'Crafting the perfect Kabuli Pulao',
    photo2: '/chef2.jpg',
    photo2Caption: 'Every serving with care and passion',
    photo3: '/chef3.jpg',
    photo3Caption: 'The complete Zaiqa experience',
    chefName: 'ذوالفقیف حسون',
    chefTitle: 'Founder & Head Chef',
    storyPara1: "At ذائقہ, every dish tells a story. Our head chef has spent over 15 years perfecting the art of authentic Pakistani cuisine — from slow-cooked Kabuli Pulao to the bold, smoky Karahi that keeps our customers coming back day after day.",
    storyPara2: "Our specialty, the Kabuli Pulao, is lovingly prepared each morning with hand-selected long-grain rice, slow-braised meat, sweet carrots, and plump raisins. It's not just a dish — it's a tradition.",
    quote: 'گھر کا ذائقہ باہر لے آیا — بس یہی ہماری کہانی ہے۔',
  },
  dishImages: {
    'kabuli-pulao':    'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600&q=80',
    'biryani-special': 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80',
    'karahi-gosht':    'https://images.unsplash.com/photo-1625398407796-82650a8c135f?w=600&q=80',
    'karahi-chicken':  'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80',
    'falda-paye':      'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=600&q=80',
    'aloo-gosht':      'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80',
    'saag-gosht':      'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=80',
    'matar-gosht':     'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=600&q=80',
    'daal-mash':       'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&q=80',
    'channay':         'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&q=80',
    'seekh-kabab':     'https://images.unsplash.com/photo-1529042410759-befb1204b468?w=600&q=80',
    'chapli-kabab':    'https://images.unsplash.com/photo-1606755456206-b25206cde27e?w=600&q=80',
    'tikka-special':   'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600&q=80',
    'boti-kabab':      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80',
    'gao-zaban':       'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80',
    'maghaz-masala':   'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=600&q=80',
    'kaleji-masala':   'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=600&q=80',
    'mixed-tray':      'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=600&q=80',
  },
}

// ─── Deep merge helper ───────────────────────────────────
function deepMerge(base: SiteSettings, incoming: Partial<SiteSettings>): SiteSettings {
  return {
    hero:        { ...base.hero,        ...(incoming.hero        ?? {}) },
    chef:        { ...base.chef,        ...(incoming.chef        ?? {}) },
    dishImages:  { ...base.dishImages,  ...(incoming.dishImages  ?? {}) },
    updatedAt:   incoming.updatedAt,
  }
}

const REF = () => doc(db, 'siteSettings', 'main')

// ─── Seed defaults then subscribe real-time ──────────────
export const subscribeSiteSettings = (callback: (s: SiteSettings) => void) => {
  return onSnapshot(REF(), async (snap) => {
    if (!snap.exists()) {
      // First ever visit — seed defaults so admin fields are pre-filled
      try {
        await setDoc(REF(), {
          ...defaultSettings,
          updatedAt: Timestamp.now(),
        })
      } catch {
        // If seed fails (rules not yet propagated) just show defaults
        callback(defaultSettings)
      }
    } else {
      callback(deepMerge(defaultSettings, snap.data() as Partial<SiteSettings>))
    }
  })
}

// ─── Hero slides ─────────────────────────────────────────
export const updateHeroSettings = async (hero: HeroSettings) => {
  await setDoc(REF(), { hero, updatedAt: Timestamp.now() }, { merge: true })
}

// ─── Chef photos + text ──────────────────────────────────
export const updateChefSettings = async (chef: ChefSettings) => {
  await setDoc(REF(), { chef, updatedAt: Timestamp.now() }, { merge: true })
}

// ─── Single dish image ───────────────────────────────────
// setDoc with merge on the FULL dishImages map (read-current-then-write)
// avoids updateDoc failing when doc doesn't exist
export const updateDishImage = async (dishId: string, imageUrl: string) => {
  // We merge at the top level; dishImages is a flat map so
  // spreading the existing value and overriding one key is safe
  await setDoc(
    REF(),
    { dishImages: { [dishId]: imageUrl }, updatedAt: Timestamp.now() },
    { merge: true }  // merge: true keeps all OTHER dishImages keys intact
  )
}

export const updateSiteSettings = async (settings: Partial<SiteSettings>) => {
  await setDoc(REF(), { ...settings, updatedAt: Timestamp.now() }, { merge: true })
}
