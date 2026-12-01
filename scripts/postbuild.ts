// Runs after `vite build`: writes per-page HTML with real meta tags, plus sitemap.xml and robots.txt.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs'
import { site } from '../src/config/site'
import { categories } from '../src/data/categories'
import { collections } from '../src/data/collections'
import { products } from '../src/data/products'
import { edits } from '../src/data/edits'

const base = site.siteUrl.replace(/\/$/, '')
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const abs = (p: string) => (p.startsWith('http') ? p : base + p)
type P = { path: string; title: string; desc: string; image?: string; date?: string; article?: boolean }
const pages: P[] = [
  { path: '/', title: site.name, desc: site.description },
  { path: '/shop', title: 'Shop', desc: 'Browse the curated finds.' },
  { path: '/collections', title: 'Collections', desc: 'Edits built around a mood, a place or a routine.' },
  { path: '/journal', title: 'The Journal', desc: 'Essays and guides on living well at home.' },
  { path: '/about', title: 'About', desc: 'About The Curated Edit.' },
  { path: '/contact', title: 'Contact', desc: 'How to contact The Curated Edit.' },
  { path: '/affiliate-disclosure', title: 'Affiliate disclosure', desc: 'How this site earns money.' },
  { path: '/privacy', title: 'Privacy policy', desc: 'How this site handles your data.' },
  { path: '/terms', title: 'Terms of use', desc: 'Terms of use.' },
  ...categories.map(c => ({ path: `/category/${c.slug}`, title: c.title, desc: `${c.title} finds from ${site.name}.` })),
  ...collections.map(c => ({ path: `/collections/${c.slug}`, title: c.title, desc: c.intro.split('\n')[0] })),
]
pages.push(...products.filter(p => p.published).map(p => ({ path: `/product/${p.slug}`, title: p.title, desc: p.description, image: p.image && p.imageRights ? p.image : undefined })))
pages.push(...edits.filter(e => e.published).map(e => ({ path: `/edits/${e.id}`, title: e.title, desc: e.intro, image: e.image })))
const dir = 'src/content/articles'
for (const f of readdirSync(dir).filter(f => f.endsWith('.md'))) {
  const m = readFileSync(`${dir}/${f}`, 'utf8').replace(/\r/g, '').match(/^---\n([\s\S]*?)\n---/)
  const meta: Record<string, string> = {}
  ;(m?.[1] ?? '').split('\n').forEach(l => { const i = l.indexOf(':'); if (i > 0) meta[l.slice(0, i).trim()] = l.slice(i + 1).trim() })
  if (meta.published !== 'true') continue
  pages.push({ path: `/journal/${f.replace(/\.md$/, '')}`, title: meta.title, desc: meta.summary, image: meta.image, date: meta.date, article: true })
}

const tpl = readFileSync('dist/index.html', 'utf8')
for (const p of pages) {
  const url = abs(p.path === '/' ? '/' : p.path)
  const img = p.image || site.ogImage
  const full = p.path === '/' ? p.title : `${p.title} | ${site.name}`
  const crumbs = [{ n: 'Home', u: base + '/' }, ...(p.article ? [{ n: 'Journal', u: base + '/journal' }] : []), ...(p.path === '/' ? [] : [{ n: p.title, u: url }])]
  const ld: object[] = [{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.n, item: c.u })) }]
  if (p.article) ld.push({ '@context': 'https://schema.org', '@type': 'Article', headline: p.title, description: p.desc, datePublished: p.date, mainEntityOfPage: url, ...(img ? { image: abs(img) } : {}), publisher: { '@type': 'Organization', name: site.name } })
  const tags = [
    `<link rel="canonical" href="${url}">`,
    `<meta property="og:site_name" content="${esc(site.name)}">`,
    `<meta property="og:type" content="${p.article ? 'article' : 'website'}">`,
    `<meta property="og:title" content="${esc(full)}">`,
    `<meta property="og:description" content="${esc(p.desc)}">`,
    `<meta property="og:url" content="${url}">`,
    ...(img ? [`<meta property="og:image" content="${abs(img)}">`] : []),
    ...(p.article && p.date ? [`<meta property="article:published_time" content="${p.date}">`] : []),
    `<meta name="twitter:card" content="${img ? 'summary_large_image' : 'summary'}">`,
    ...ld.map(o => `<script type="application/ld+json">${JSON.stringify(o)}</script>`),
  ].join('\n')
  const html = tpl.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(full)}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(p.desc)}">`)
    .replace('</head>', `${tags}\n</head>`)
  const out = p.path === '/' ? 'dist/index.html' : `dist${p.path}/index.html`
  if (p.path !== '/') mkdirSync(`dist${p.path}`, { recursive: true })
  writeFileSync(out, html)
}
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(p => `<url><loc>${abs(p.path)}</loc>${p.date ? `<lastmod>${p.date}</lastmod>` : ''}</url>`).join('\n')}\n</urlset>\n`)
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`)
console.log(`postbuild: ${pages.length} pages, sitemap and robots written`)

const unchecked = products.filter(p => p.published && !p.linkVerified).map(p => `${p.slug} (${p.asin})`)
if (unchecked.length) console.warn(`WARNING: published products whose Amazon link is not marked linkVerified: ${unchecked.join(', ')}`)
