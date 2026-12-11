import { doc, setDoc, onSnapshot, Timestamp } from 'firebase/firestore'
import { db } from './config'

// ════════════════════════════════════════════════════════
// TYPES — every editable section of the website
// ════════════════════════════════════════════════════════

export interface RestaurantInfo {
  name: string
  nameUrdu: string
  tagline: string
  taglineUrdu: string
  phone1: string
  phone2: string
  email: string
  address: string
  addressUrdu: string
  mapEmbedUrl: string
  openingHours: string
  openingDays: string
  yearEstablished: string
  facebook: string
  instagram: string
  youtube: string
  whatsapp: string
}

export interface HeroSettings {
  slide1: string
  slide2: string
  slide3: string
  slide4: string
  badge: string
  mainTagline: string
  urduTagline: string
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
  yearsExp: string
}

export interface DishPrice {
  [dishId: string]: number
}

export interface DishImageSettings {
  [dishId: string]: string
}

export interface DishAvailability {
  [dishId: string]: boolean
}

export interface SiteSettings {
  restaurant: RestaurantInfo
  hero: HeroSettings
  chef: ChefSettings
  dishImages: DishImageSettings
  dishPrices: DishPrice
  dishAvailability: DishAvailability
  updatedAt?: Timestamp
}

// ════════════════════════════════════════════════════════
// DEFAULTS
// ════════════════════════════════════════════════════════

export const defaultSettings: SiteSettings = {
  restaurant: {
    name: 'Zaiqa Restaurant',
    nameUrdu: 'ذائقہ ریستوران',
    tagline: 'Authentic Pakistani Cuisine Since 2009',
    taglineUrdu: 'گھر جیسا ذائقہ — بازار جیسی رونق',
    phone1: '0333-5977007',
    phone2: '0336-9000480',
    email: 'info@zaiqarestaurant.pk',
    address: 'ذوالفقیف حسون، Pakistan',
    addressUrdu: 'ذوالفقیف حسون',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d212647.49885685783!2d73.00647!3d33.72148!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbfd07891722f%3A0x6789f3d5e35b1127!2sIslamabad!5e0!3m2!1sen!2s!4v1703001234567',
    openingHours: '11:00 AM – 11:00 PM',
    openingDays: 'Open Daily (Mon – Sun)',
    yearEstablished: '2009',
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
    whatsapp: '03335977007',
  },
  hero: {
    slide1: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=1600&q=85',
    slide2: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=1600&q=85',
    slide3: 'https://images.unsplash.com/photo-1625398407796-82650a8c135f?w=1600&q=85',
    slide4: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1600&q=85',
    badge: 'Authentic Pakistani Cuisine Since 2009',
    mainTagline: 'Where every bite tells a story of tradition, warmth, and authentic flavor.',
    urduTagline: 'گھر جیسا ذائقہ — بازار جیسی رونق',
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
    yearsExp: '15+',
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
  dishPrices: {
    'kabuli-pulao': 450, 'biryani-special': 380, 'karahi-gosht': 650,
    'karahi-chicken': 550, 'falda-paye': 350, 'aloo-gosht': 420,
    'saag-gosht': 480, 'matar-gosht': 420, 'daal-mash': 220,
    'channay': 250, 'seekh-kabab': 480, 'chapli-kabab': 420,
    'tikka-special': 520, 'boti-kabab': 580, 'gao-zaban': 720,
    'maghaz-masala': 480, 'kaleji-masala': 380, 'mixed-tray': 1400,
  },
  dishAvailability: {
    'kabuli-pulao': true, 'biryani-special': true, 'karahi-gosht': true,
    'karahi-chicken': true, 'falda-paye': true, 'aloo-gosht': true,
    'saag-gosht': true, 'matar-gosht': true, 'daal-mash': true,
    'channay': true, 'seekh-kabab': true, 'chapli-kabab': true,
    'tikka-special': true, 'boti-kabab': true, 'gao-zaban': true,
    'maghaz-masala': true, 'kaleji-masala': true, 'mixed-tray': true,
  },
}

// ════════════════════════════════════════════════════════
// HELPERS
// ════════════════════════════════════════════════════════

function deepMerge(base: SiteSettings, inc: Partial<SiteSettings>): SiteSettings {
  return {
    restaurant:       { ...base.restaurant,       ...(inc.restaurant       ?? {}) },
    hero:             { ...base.hero,             ...(inc.hero             ?? {}) },
    chef:             { ...base.chef,             ...(inc.chef             ?? {}) },
    dishImages:       { ...base.dishImages,       ...(inc.dishImages       ?? {}) },
    dishPrices:       { ...base.dishPrices,       ...(inc.dishPrices       ?? {}) },
    dishAvailability: { ...base.dishAvailability, ...(inc.dishAvailability ?? {}) },
    updatedAt:        inc.updatedAt,
  }
}

const REF = () => doc(db, 'siteSettings', 'main')

export const subscribeSiteSettings = (cb: (s: SiteSettings) => void) =>
  onSnapshot(REF(), async snap => {
    if (!snap.exists()) {
      try { await setDoc(REF(), { ...defaultSettings, updatedAt: Timestamp.now() }) }
      catch { cb(defaultSettings) }
    } else {
      cb(deepMerge(defaultSettings, snap.data() as Partial<SiteSettings>))
    }
  })

// Individual section saves
export const saveRestaurantInfo  = (d: RestaurantInfo)    => setDoc(REF(), { restaurant: d,       updatedAt: Timestamp.now() }, { merge: true })
export const saveHeroSettings    = (d: HeroSettings)      => setDoc(REF(), { hero: d,             updatedAt: Timestamp.now() }, { merge: true })
export const saveChefSettings    = (d: ChefSettings)      => setDoc(REF(), { chef: d,             updatedAt: Timestamp.now() }, { merge: true })
export const saveDishImage       = (id: string, url: string) => setDoc(REF(), { dishImages: { [id]: url }, updatedAt: Timestamp.now() }, { merge: true })
export const saveDishPrice       = (id: string, price: number) => setDoc(REF(), { dishPrices: { [id]: price }, updatedAt: Timestamp.now() }, { merge: true })
export const saveDishAvailability= (id: string, avail: boolean) => setDoc(REF(), { dishAvailability: { [id]: avail }, updatedAt: Timestamp.now() }, { merge: true })
export const saveAllDishPrices   = (prices: DishPrice)    => setDoc(REF(), { dishPrices: prices,  updatedAt: Timestamp.now() }, { merge: true })

// Legacy compat
export const updateHeroSettings  = saveHeroSettings
export const updateChefSettings  = saveChefSettings
export const updateDishImage     = saveDishImage
export const updateSiteSettings  = (s: Partial<SiteSettings>) => setDoc(REF(), { ...s, updatedAt: Timestamp.now() }, { merge: true })
