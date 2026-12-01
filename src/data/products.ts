import type { Product } from '../types'
import { slugify } from './categories'
// DEMO CONCEPTS, not verified products. Shown only in `npm run dev`.
const concepts = [
 ['Fashion','the-old-money-edit','Structured tote,Fine-knit sweater,Leather belt,Printed scarf'],
 ['Beauty','the-beauty-ritual','Vanity tray,Brush set,Hair claw clip,Cosmetic pouch'],
 ['Home & Living','the-scandinavian-home','Linen cushion cover,Ceramic vase,Soft throw,Table lamp'],
 ['Wellness','the-pilates-girl','Exercise mat,Water bottle,Grip socks,Guided journal'],
 ['Tech & Study','the-study-edit','Desk organiser,Laptop stand,Task light,Weekly planner'],
 ['Travel','weekend-away','Weekender bag,Packing cubes,Toiletry case,Passport holder'],
]
export const products: Product[] = concepts.flatMap(([category, col, names]) => names.split(',').map((title, i) => ({
  id: slugify(title), slug: slugify(title), title, category: slugify(category), collectionIds: [col],
  description: 'Demonstration concept. Replace with an accurate description.',
  whyWePickedIt: 'Add your genuine selection reason.',
  image: '', imageAlt: title, imageSource: '', imageRights: '', affiliateUrl: '', amazonMarketplace: '', asin: '',
  featured: i < 2, published: false, createdAt: '2026-11-30', tags: [],
})))
export const visibleProducts = products.filter(p => p.published || import.meta.env?.DEV)
