import type { Category } from '../types'
export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
export const categories: Category[] = ['Fashion','Beauty','Home & Living','Wellness','Tech & Study','Travel'].map(title => ({ title, slug: slugify(title) }))
