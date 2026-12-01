import type { Product } from '../types'
import { slugify } from './categories'
import { site } from '../config/site'

// Affiliate URLs are stored exactly as supplied from SiteStripe, not rebuilt. The check below only validates them.
const make = (o: Pick<Product, 'title' | 'asin' | 'category' | 'description' | 'affiliateUrl'> & Partial<Product>): Product => {
  const slug = o.slug ?? slugify(o.title)
  return {
    id: slug, slug, collectionIds: [], whyWePickedIt: '', image: '', imageAlt: o.title, imageSource: '', imageRights: '',
    amazonMarketplace: 'amazon.com', featured: false, published: true, createdAt: '2026-12-01', tags: [], ...o,
  }
}
// Images: none yet (labeled placeholders). Add `image`, `imageSource` and `imageRights` only for images you may use.
export const products: Product[] = [
  make({ title: 'The Vintage Mirror', brand: 'PERFNIQUE', asin: 'B0DM94W4TY', affiliateUrl: 'https://www.amazon.com/dp/B0DM94W4TY?tag=thecurate0e9d-20', linkVerified: false, category: 'home-living', collectionIds: ['vintage-is-the-new-new'], featured: true, tags: ['mirror', 'vintage'],
    description: 'A little old-world charm without having to spend your entire Sunday searching through antique shops. A vintage-inspired mirror that adds character to an otherwise simple space.' }),
  make({ title: 'The Mushroom Lamp', brand: 'Lotus Atelier', asin: 'B09VQS13YP', affiliateUrl: 'https://www.amazon.com/dp/B09VQS13YP?tag=thecurate0e9d-20', linkVerified: false, category: 'home-living', collectionIds: ['the-scandinavian-home'], featured: true, tags: ['lighting', 'lamp'],
    description: 'Because sometimes the ceiling light needs to be turned off and never spoken of again. A playful mushroom silhouette for a softer, more interesting interior.' }),
  make({ title: 'Unverified product (B0G3XTTQDT)', asin: 'B0G3XTTQDT', affiliateUrl: 'https://www.amazon.com/dp/B0G3XTTQDT?tag=thecurate0e9d-20', linkVerified: false, category: 'home-living', published: false,
    description: 'Awaiting confirmation of product name, description and imagery.' }),
  make({ title: 'The Vintage Butterfly Artwork', asin: 'B0GSBG67HB', affiliateUrl: 'https://www.amazon.com/Vintage-Moody-Butterfly-Small-Framed/dp/B0GSBG67HB?th=1&linkCode=ll2&tag=thecurate0e9d-20&linkId=e79f39f8ba0559ab8508e1a1cefd0bf1', linkVerified: false, category: 'home-living', collectionIds: ['vintage-is-the-new-new', 'gallery-wall-edit'], featured: true, tags: ['art', 'vintage'],
    description: 'A small piece of vintage-inspired artwork for a wall that could use a little personality. Because not every picture frame needs to contain an abstract beige semicircle.' }),
  make({ title: 'The Botanical Print', slug: 'botanical-print', brand: 'RLZIEWPT', asin: 'B0GL1DKZXK', affiliateUrl: 'https://www.amazon.com/dp/B0GL1DKZXK?tag=thecurate0e9d-20', linkVerified: false, category: 'home-living', subcategory: 'Wall Art', collectionIds: ['vintage-is-the-new-new', 'gallery-wall-edit'], featured: true, published: true, tags: ['botanical', 'vintage', 'cottagecore', 'wall art', 'floral'],
    description: 'A little botanical charm for the walls. Perfect for introducing some nature into your home without the responsibility of keeping another plant alive.',
    whyWePickedIt: 'A lovely way to introduce vintage-inspired details and natural elements into a contemporary interior.' }),
  make({ title: 'The Victorian Garden', slug: 'victorian-garden', brand: 'Wepagview', asin: 'B0HCMVNWTW', affiliateUrl: 'https://www.amazon.com/Wepagview-Hydrangea-Chickadee-Embroidery-Victorian/dp/B0HCMVNWTW?th=1&linkCode=ll2&tag=thecurate0e9d-20&linkId=dad0dab7b984ddc5cd08f9708ed20222', linkVerified: false, category: 'home-living', subcategory: 'Wall Art', collectionIds: ['vintage-is-the-new-new', 'gallery-wall-edit'], featured: true, published: true, tags: ['Victorian', 'botanical', 'hydrangea', 'birds', 'vintage'],
    description: 'Hydrangeas, delicate birds and a touch of Victorian nostalgia. The sort of decoration that makes a room feel collected over time rather than purchased in one afternoon.',
    whyWePickedIt: 'Romantic botanical details that can introduce softness and personality into a simple interior.' }),
  make({ title: 'The Antique Dragonfly', slug: 'antique-dragonfly', asin: 'B0GTYJYJYX', affiliateUrl: 'https://www.amazon.com/dp/B0GTYJYJYX?tag=thecurate0e9d-20', linkVerified: false, category: 'home-living', subcategory: 'Wall Art', collectionIds: ['vintage-is-the-new-new', 'gallery-wall-edit'], featured: true, published: false, tags: ['dragonfly', 'antique-inspired', 'framed art', 'nature', 'vintage'],
    description: 'A vintage-inspired dragonfly illustration that brings a little curiosity to an otherwise ordinary wall. An interesting addition to a gallery wall, especially alongside botanical artwork and antique-style frames.',
    whyWePickedIt: 'An unexpected decorative detail that makes an interior feel a little less predictable.' }),
  make({ title: 'The Antique Dragonfly, Alternative Edition', slug: 'antique-dragonfly-alternative', asin: 'B0GTYMS4PJ', affiliateUrl: 'https://www.amazon.com/dp/B0GTYMS4PJ?tag=thecurate0e9d-20', linkVerified: false, category: 'home-living', subcategory: 'Wall Art', collectionIds: ['vintage-is-the-new-new', 'gallery-wall-edit'], featured: false, published: false, tags: ['dragonfly', 'vintage', 'gallery wall', 'framed art', 'nature'],
    description: 'Another interpretation of nature-inspired vintage artwork. Lovely for creating a gallery wall that feels cohesive without looking excessively coordinated.',
    whyWePickedIt: 'A complementary piece for combining different illustrations, textures and frames.' }),
]
// Guard: each ASIN may appear only once.
const seen = new Set<string>()
products.forEach(p => { if (seen.has(p.asin)) throw new Error(`Duplicate ASIN ${p.asin}`); seen.add(p.asin) })
products.forEach(p => {
  const u = new URL(p.affiliateUrl)
  if (u.hostname !== 'www.amazon.com' || !u.pathname.includes(`/dp/${p.asin}`) || u.searchParams.get('tag') !== site.amazonTag) throw new Error(`${p.slug}: affiliate URL must be an amazon.com /dp/ link for ${p.asin} with tag ${site.amazonTag}`)
})
// Image rules: Amazon-hosted image URLs are never allowed, and any image needs a recorded source and rights.
const AMAZON_IMG = /(^https?:)?\/\/[^/]*(amazon\.|media-amazon|ssl-images-amazon|amzn\.)/i
products.forEach(p => {
  if (p.image && AMAZON_IMG.test(p.image)) throw new Error(`${p.slug}: Amazon image URLs are not allowed`)
  if (p.image && (!p.imageSource || !p.imageRights)) throw new Error(`${p.slug}: set imageSource and imageRights for its image`)
})
export const visibleProducts = products.filter(p => p.published || import.meta.env?.DEV)
