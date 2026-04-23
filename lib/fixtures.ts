export type Product = {
  id: string
  title: string
  maker: string
  makerCountry: string
  category: string
  priceUSD: number
  images: string[]
  shortStory: string
  materials: string
  coPurchaseIds: string[]
}

export type Country = {
  code: string
  name: string
  currency: string
  flag: string
  dutyRate: number
  vatRate: number
  fxToUSD: number
  locale: string
}

export type PaymentMethod = {
  id: string
  name: string
  description: string
  logo: string
  countries: string[] | 'all'
  type: 'card' | 'wallet' | 'bank' | 'bnpl' | 'qr'
}

export type Bundle = {
  id: string
  name: string
  caption: string
  productIds: string[]
  discountPct: number
}

export const products: Product[] = [
  {
    id: 'p1',
    title: 'Hand-dyed indigo throw',
    maker: 'Ayaba Studios',
    makerCountry: 'Ghana',
    category: 'Home',
    priceUSD: 78,
    images: [
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80',
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
    ],
    shortStory: 'Each throw is hand-dyed by a collective of women artisans in the Volta Region of Ghana, using centuries-old adire resist-dyeing techniques passed down through generations.',
    materials: '100% organic cotton, natural indigo dye',
    coPurchaseIds: ['p7', 'p6'],
  },
  {
    id: 'p2',
    title: 'Single-origin coffee, 340g',
    maker: 'Kilombe Roasters',
    makerCountry: 'Kenya',
    category: 'Pantry',
    priceUSD: 28,
    images: [
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80',
      'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&q=80',
    ],
    shortStory: 'Grown at 1,800m in the Kilombe hills, these AA-grade beans are slow-roasted in small batches by founder James Kamau, who left a Nairobi tech job to revive his family\'s farm.',
    materials: 'Single-origin Arabica, light roast',
    coPurchaseIds: ['p4', 'p5'],
  },
  {
    id: 'p3',
    title: 'Leather market tote',
    maker: 'Maison Niangi',
    makerCountry: 'Senegal',
    category: 'Accessories',
    priceUSD: 145,
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80',
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&q=80',
    ],
    shortStory: 'Stitched by hand in the workshops of Saint-Louis, each tote takes two days to complete. Designer Aminata Diallo combines traditional Wolof leather craft with a minimalist Parisian silhouette.',
    materials: 'Full-grain vegetable-tanned leather, brass hardware',
    coPurchaseIds: ['p1', 'p6'],
  },
  {
    id: 'p4',
    title: 'Clay tagine, medium',
    maker: 'Taibah Ceramics',
    makerCountry: 'Morocco',
    category: 'Kitchen',
    priceUSD: 62,
    images: [
      'https://images.unsplash.com/photo-1565299715199-866c917206bb?w=800&q=80',
      'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=80',
    ],
    shortStory: 'Fired in a traditional kiln in Safi, Morocco\'s ceramic capital, Taibah\'s tagines are unglazed inside to let the clay breathe — the way slow-cooked stews were always meant to work.',
    materials: 'Safi red clay, food-safe natural glaze exterior',
    coPurchaseIds: ['p8', 'p2'],
  },
  {
    id: 'p5',
    title: 'Sorghum honey, gift set',
    maker: 'Umqombothi & Co.',
    makerCountry: 'South Africa',
    category: 'Pantry',
    priceUSD: 35,
    images: [
      'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=800&q=80',
      'https://images.unsplash.com/photo-1558642891-54be180ea339?w=800&q=80',
    ],
    shortStory: 'Three single-varietal honeys from the Eastern Cape grasslands — sorghum blossom, aloe vera, and fynbos — packaged in hand-blown glass jars with hand-printed cotton wraps.',
    materials: 'Raw honey, hand-blown glass, printed cotton wrap',
    coPurchaseIds: ['p2', 'p6'],
  },
  {
    id: 'p6',
    title: 'Shea + coffee body bar',
    maker: 'Baobab Body',
    makerCountry: 'Ethiopia',
    category: 'Body',
    priceUSD: 18,
    images: [
      'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=800&q=80',
      'https://images.unsplash.com/photo-1591130222377-57a0d2b47a2e?w=800&q=80',
    ],
    shortStory: 'Made in Addis Ababa by a women\'s cooperative, each bar blends unrefined Ethiopian shea with spent Sidama coffee grounds. The grind exfoliates, the shea repairs — every bar takes 48 hours to cure.',
    materials: 'Unrefined shea butter, Sidama coffee grounds, coconut oil',
    coPurchaseIds: ['p1', 'p3'],
  },
  {
    id: 'p7',
    title: 'Bark-cloth cushion cover',
    maker: 'Kintu Weavers',
    makerCountry: 'Uganda',
    category: 'Home',
    priceUSD: 48,
    images: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
      'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=800&q=80',
    ],
    shortStory: 'Bark cloth — Uganda\'s UNESCO-protected textile — is harvested from fig trees without felling them. Kintu Weavers in Masaka stitch it into modern home objects, keeping the craft alive for a new generation.',
    materials: 'Mutuba fig bark cloth, organic cotton backing',
    coPurchaseIds: ['p1', 'p4'],
  },
  {
    id: 'p8',
    title: 'Cold-pressed argan oil 100ml',
    maker: 'Noor Argan',
    makerCountry: 'Morocco',
    category: 'Body',
    priceUSD: 32,
    images: [
      'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80',
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
    ],
    shortStory: 'Pressed by a women\'s argan cooperative in Essaouira using cold-press stone mills. Unrefined, undeodorised — the nutty aroma means it\'s real. Noor gives 30% of revenue to the cooperative directly.',
    materials: 'Cold-pressed Moroccan argan oil, dark glass bottle',
    coPurchaseIds: ['p4', 'p6'],
  },
]

export const countries: Country[] = [
  { code: 'US', name: 'United States', currency: 'USD', flag: '🇺🇸', dutyRate: 0, vatRate: 0, fxToUSD: 1.0, locale: 'en-US' },
  { code: 'UK', name: 'United Kingdom', currency: 'GBP', flag: '🇬🇧', dutyRate: 0, vatRate: 0.20, fxToUSD: 0.79, locale: 'en-GB' },
  { code: 'DE', name: 'Germany', currency: 'EUR', flag: '🇩🇪', dutyRate: 0, vatRate: 0.19, fxToUSD: 0.93, locale: 'de-DE' },
  { code: 'NL', name: 'Netherlands', currency: 'EUR', flag: '🇳🇱', dutyRate: 0, vatRate: 0.21, fxToUSD: 0.93, locale: 'nl-NL' },
  { code: 'SG', name: 'Singapore', currency: 'SGD', flag: '🇸🇬', dutyRate: 0, vatRate: 0.09, fxToUSD: 1.35, locale: 'en-SG' },
  { code: 'AU', name: 'Australia', currency: 'AUD', flag: '🇦🇺', dutyRate: 0, vatRate: 0.10, fxToUSD: 1.52, locale: 'en-AU' },
]

export const paymentMethods: PaymentMethod[] = [
  { id: 'card', name: 'Visa / Mastercard', description: 'Debit or credit card', logo: '💳', countries: 'all', type: 'card' },
  { id: 'applepay', name: 'Apple Pay', description: 'Pay with Face ID or Touch ID', logo: '🍎', countries: 'all', type: 'wallet' },
  { id: 'googlepay', name: 'Google Pay', description: 'Pay with your Google account', logo: '🔵', countries: 'all', type: 'wallet' },
  { id: 'paynow', name: 'PayNow', description: 'Scan with your bank app', logo: '📱', countries: ['SG'], type: 'qr' },
  { id: 'ideal', name: 'iDEAL', description: 'Pay directly from your Dutch bank', logo: '🏦', countries: ['NL'], type: 'bank' },
  { id: 'klarna-uk', name: 'Klarna', description: 'Pay in 3 · interest free', logo: 'K', countries: ['UK'], type: 'bnpl' },
  { id: 'sofort', name: 'SOFORT', description: 'Pay directly via online banking', logo: 'S', countries: ['DE'], type: 'bank' },
  { id: 'klarna-de', name: 'Klarna', description: 'Pay in 3 · interest free', logo: 'K', countries: ['DE'], type: 'bnpl' },
  { id: 'afterpay', name: 'Afterpay', description: 'Pay in 4 · interest free', logo: 'A', countries: ['AU'], type: 'bnpl' },
]

export const idealBanks = ['ING', 'Rabobank', 'ABN AMRO', 'SNS', 'Bunq']

export const curatedBundles: Bundle[] = [
  {
    id: 'b1',
    name: 'A Moroccan morning',
    caption: 'A Moroccan morning — Taibah tagine + Noor argan',
    productIds: ['p4', 'p8', 'p2'],
    discountPct: 10,
  },
  {
    id: 'b2',
    name: 'Slow home',
    caption: 'Slow home — Kintu cushion cover + Ayaba throw',
    productIds: ['p7', 'p1'],
    discountPct: 8,
  },
  {
    id: 'b3',
    name: 'The maker\'s ritual',
    caption: 'The maker\'s ritual — Baobab body bar + Noor argan oil',
    productIds: ['p6', 'p8'],
    discountPct: 12,
  },
]

export const makerStories: Record<string, { photo: string; story: string }> = {
  'Ayaba Studios': {
    photo: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&q=80',
    story: 'A collective of 14 women artisans in the Volta Region, reviving adire indigo-dyeing traditions that date back five centuries.',
  },
  'Kilombe Roasters': {
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    story: 'James Kamau left a Nairobi tech career to resurrect his family\'s highland farm and bring Kenyan AA coffee to the world, direct.',
  },
  'Maison Niangi': {
    photo: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&q=80',
    story: 'Aminata Diallo trained in Paris, returned to Saint-Louis, and now leads a workshop that blends Wolof craft with contemporary design.',
  },
  'Taibah Ceramics': {
    photo: 'https://images.unsplash.com/photo-1556157382-97eda2f9e2bf?w=200&q=80',
    story: 'A third-generation ceramics family in Safi, Morocco, firing traditional tagines in hand-built kilns the way they always have.',
  },
  'Umqombothi & Co.': {
    photo: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&q=80',
    story: 'Started by Thandi Dlamini from a single hive on her Eastern Cape farm, now a cooperative of 22 beekeepers across the Karoo.',
  },
  'Baobab Body': {
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80',
    story: 'An Addis Ababa women\'s cooperative that pairs Sidama coffee grounds with Ethiopian shea — zero-waste beauty, every bar.',
  },
  'Kintu Weavers': {
    photo: 'https://images.unsplash.com/photo-1548544027-1e9a2f69c3c2?w=200&q=80',
    story: 'In Masaka, Uganda, Kintu\'s weavers harvest bark cloth from living fig trees using UNESCO-protected techniques, then stitch it into objects for modern homes.',
  },
  'Noor Argan': {
    photo: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=200&q=80',
    story: 'A women\'s argan cooperative in Essaouira — cold-pressing, stone-milling, and returning 30% of revenue directly to the growers.',
  },
}
