import type { Edit } from '../types'
import { products } from './products'

// "Shop This Pin" moodboards. Products are referenced by ASIN and taken from products.ts.
// To add one: copy an entry, give it a new id (the page is /edits/<id>), list ASINs in pin order.
export const edits: Edit[] = [
  {
    id: 'vintage-gallery-01',
    title: 'Vintage Gallery Wall Finds',
    intro: 'Everything from the Vintage Gallery Wall Finds pin, in one place and in the same order. Tap through to see each piece on Amazon.',
    category: 'home-living',
    collectionId: 'vintage-is-the-new-new',
    // The original pin used Amazon listing photos, so it is not shown. Add an image only when you hold the rights.
    image: '',
    imageSource: '',
    imageRights: '',
    imageAlt: 'Moodboard: a pair of oval gold-framed bird and flower pictures, a tulip print in a gingham mat and gold frame, and an arched gold mirror on a mantel.',
    asins: ['B0HCMVNWTW', 'B0GL1DKZXK', 'B0DM94W4TY'],
    published: true,
    createdAt: '2026-12-02',
  },
]
edits.forEach(e => e.asins.forEach(a => { if (!products.some(p => p.asin === a)) throw new Error(`Edit ${e.id}: unknown ASIN ${a}`) }))
edits.forEach(e => { if (e.image && (!e.imageSource || !e.imageRights)) throw new Error(`Edit ${e.id}: set imageSource and imageRights`) })
export const visibleEdits = edits.filter(e => e.published || import.meta.env?.DEV)
