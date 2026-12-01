import type { Product } from '../types'
import { slugify } from './categories'
import { site } from '../config/site'

// Links are built from site.amazonTag so the tracking ID is always included.
const link = (asin: string) => `https://www.amazon.com/dp/${asin}?tag=${site.amazonTag}`
const make = (o: Pick<Product, 'title' | 'asin' | 'category' | 'description'> & Partial<Product>): Product => {
  const slug = slugify(o.title)
  return {
    id: slug, slug, collectionIds: [], whyWePickedIt: '', image: '', imageAlt: o.title, imageSource: '', imageRights: '',
    affiliateUrl: link(o.asin), amazonMarketplace: 'amazon.com', featured: false, published: true, createdAt: '2026-12-01', tags: [], ...o,
  }
}
// Images: none yet (labeled placeholders). Add `image`, `imageSource` and `imageRights` only for images you may use.
export const products: Product[] = [
  make({ title: 'The Vintage Mirror', brand: 'PERFNIQUE', asin: 'B0DM94W4TY', category: 'home-living', collectionIds: ['vintage-is-the-new-new'], featured: true, tags: ['mirror', 'vintage'],
    description: 'A little old-world charm without having to spend your entire Sunday searching through antique shops. A vintage-inspired mirror that adds character to an otherwise simple space.' }),
  make({ title: 'The Mushroom Lamp', brand: 'Lotus Atelier', asin: 'B09VQS13YP', category: 'home-living', collectionIds: ['the-scandinavian-home'], featured: true, tags: ['lighting', 'lamp'],
    description: 'Because sometimes the ceiling light needs to be turned off and never spoken of again. A playful mushroom silhouette for a softer, more interesting interior.' }),
  make({ title: 'Unverified product (B0G3XTTQDT)', asin: 'B0G3XTTQDT', category: 'home-living', published: false,
    description: 'Awaiting confirmation of product name, description and imagery.' }),
  make({ title: 'The Vintage Butterfly Artwork', asin: 'B0GSBG67HB', category: 'home-living', collectionIds: ['vintage-is-the-new-new'], featured: true, tags: ['art', 'vintage'],
    description: 'A small piece of vintage-inspired artwork for a wall that could use a little personality. Because not every picture frame needs to contain an abstract beige semicircle.' }),
]
export const visibleProducts = products.filter(p => p.published || import.meta.env?.DEV)
