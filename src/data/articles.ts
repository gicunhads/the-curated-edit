import type { Article } from '../types'
import { slugify } from './categories'

// Real articles live as Markdown files in src/content/articles/ (see README).
const files = import.meta.glob('../content/articles/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

function parse(path: string, raw: string): Article {
  const m = raw.replace(/\r/g, '').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  const meta: Record<string, string> = {}
  ;(m?.[1] ?? '').split('\n').forEach(l => { const i = l.indexOf(':'); if (i > 0) meta[l.slice(0, i).trim()] = l.slice(i + 1).trim() })
  const body: Article['body'] = []
  for (const block of (m?.[2] ?? '').trim().split(/\n(?=## )/)) {
    const isHeading = block.startsWith('## ')
    const [first, ...rest] = block.split('\n')
    body.push({ heading: isHeading ? first.slice(3).trim() : '', text: (isHeading ? rest.join('\n') : block).trim() })
  }
  const slug = path.split('/').pop()!.replace(/\.md$/, '')
  return { slug, title: meta.title ?? slug, category: meta.category ?? '', summary: meta.summary ?? '', body, published: meta.published === 'true', productSlugs: (meta.products ?? '').split(',').map(s => s.trim()).filter(Boolean), publishedAt: meta.date ?? '', updatedAt: meta.updated ?? '' }
}

const written = Object.entries(files).map(([p, r]) => parse(p, r)).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))

// Planned titles, hidden in production until written.
const planned = ['How to Look Expensive on a Budget','How to Build an Old Money Capsule Wardrobe','Affordable Accessories That Elevate an Outfit','How to Create a Minimalist Makeup Vanity','Scandinavian Home Decor Essentials','How to Make Your Apartment Feel Luxurious','A Beginner’s Guide to Tennis Essentials','How to Create an Aesthetic Study Desk','Everything You Need for a Weekend Getaway','Thoughtful Gifts for the Woman Who Has Everything']
  .map((title): Article => ({ title, slug: slugify(title), category: '', summary: 'Planned article, not yet written.', body: [], published: false, publishedAt: '', updatedAt: '' }))

export const articles: Article[] = [...written, ...planned]
export const visibleArticles = articles.filter(a => a.published || import.meta.env.DEV)
