import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Page, Breadcrumbs, ProductGrid, Picture, WishlistButton, AffiliateButton } from '../components'
import { site } from '../config/site'
import { categories } from '../data/categories'
import { collections } from '../data/collections'
import { visibleProducts as products, products as allProducts } from '../data/products'
import { visibleArticles as articles } from '../data/articles'
import { visibleEdits } from '../data/edits'
import { useWishlist } from '../hooks/useWishlist'
import type { Category, Article, Product } from '../types'
const Tiles = ({ items, base }: { items: Category[]; base: string }) => <div className="cards">{items.map(i => <Link key={i.slug} to={`${base}/${i.slug}`} className="aspect-[4/5] bg-beige flex items-end p-4 font-serif text-2xl">{i.title}</Link>)}</div>
const List = ({ items }: { items: Article[] }) => items.length ? <div className="grid md:grid-cols-3 gap-6">{items.map(a => <article key={a.slug} className="border-t border-line pt-4"><h3>{a.title}</h3><p className="text-sm my-2">{a.summary}</p><Link className="underline" to={`/journal/${a.slug}`}>Read article</Link></article>)}</div> : <p>New stories are on the way.</p>
export function Home() { return <Page title="Home">
  <section className="bg-beige px-6 py-14 md:py-24 mb-12"><h1 className="max-w-xl">Discover the art of everyday elegance.</h1><p className="mb-6">Thoughtfully curated finds for a beautiful life, without the luxury price tag.</p><Link className="btn mr-4" to="/shop">Explore the Edit</Link><Link className="underline" to="/journal">Read the Journal</Link></section>
  <h2>Shop by category</h2><Tiles items={categories} base="/category"/>
  <h2>The Weekly Edit</h2><ProductGrid items={products.filter(p => p.featured).slice(0,8)}/><Link className="btn mb-12" to="/shop">View all</Link>
  <h2>Featured collections</h2><Tiles items={collections} base="/collections"/>
  <h2>The Journal</h2><List items={articles.slice(0,3)}/>
  <p className="max-w-xl my-12">{site.name} helps you discover thoughtful, beautiful and practical things for everyday life.</p>
  {site.pinterestUrl && <a className="btn" href={site.pinterestUrl} target="_blank" rel="noopener noreferrer">Follow on Pinterest</a>}
</Page> }
export function Shop() {
  const { category } = useParams()
  const [q, setQ] = useState(''), [cat, setCat] = useState(''), [col, setCol] = useState(''), [sort, setSort] = useState('newest')
  const active = category ?? cat
  const items = products.filter(p => (!active || p.category === active) && (!col || p.collectionIds.includes(col)) && `${p.title} ${p.brand ?? ''} ${p.subcategory ?? ''} ${p.description} ${p.tags.join(' ')}`.toLowerCase().includes(q.trim().toLowerCase()))
    .sort((a,b) => sort === 'az' ? a.title.localeCompare(b.title) : sort === 'featured' ? Number(b.featured) - Number(a.featured) : b.createdAt.localeCompare(a.createdAt))
  const title = categories.find(c => c.slug === category)?.title ?? 'Shop'
  const select = (label: string, value: string, set: (v: string) => void, opts: Category[]) => <select aria-label={label} value={value} onChange={e => set(e.target.value)}><option value="">All: {label}</option>{opts.map(o => <option key={o.slug} value={o.slug}>{o.title}</option>)}</select>
  return <Page title={title}><h1>{title}</h1><div className="flex flex-wrap gap-3 mb-8">
    <input aria-label="Search products" placeholder="Search" value={q} onChange={e => setQ(e.target.value)} className="border border-line p-2"/>
    {!category && select('Category', cat, setCat, categories)}{select('Collection', col, setCol, collections)}
    <select aria-label="Sort" value={sort} onChange={e => setSort(e.target.value)}><option value="newest">Newest</option><option value="featured">Featured</option><option value="az">A to Z</option></select>
    <button className="underline" onClick={() => { setQ(''); setCat(''); setCol(''); setSort('newest') }}>Clear filters</button></div><ProductGrid items={items}/></Page>
}
export function ProductPage() {
  const { slug } = useParams(); const p = products.find(x => x.slug === slug)
  if (!p) return <NotFound/>
  const buy = p.affiliateUrl.startsWith('https://')
  return <Page title={p.title} description={p.description}><div className="pb-28 md:pb-0">
    <Breadcrumbs items={[['Home','/'],['Shop','/shop'],[p.title]]}/>
    <div className="grid md:grid-cols-2 gap-6 md:gap-10">
      <Picture p={p}/>
      <div className="space-y-4">
        <h1>{p.title}</h1><p>{p.description}</p>
        {p.brand && <p className="text-sm">Brand: {p.brand}</p>}{p.whyWePickedIt && <><h2 className="!text-2xl">Why we picked it</h2><p>{p.whyWePickedIt}</p></>}
        <div className="hidden md:block"><AffiliateButton p={p}/></div>
        <WishlistButton p={p}/>
      </div>
    </div>
    <h2 className="mt-12">More like this</h2><ProductGrid items={products.filter(x => x.category === p.category && x.id !== p.id).slice(0,4)}/>
  </div>
  {buy && <div className="md:hidden fixed bottom-0 inset-x-0 z-20 bg-white border-t border-line p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"><AffiliateButton p={p} full/></div>}
  </Page>
}
export function EditPage() {
  const { id } = useParams(); const e = visibleEdits.find(x => x.id === id)
  if (!e) return <NotFound/>
  const items = e.asins.map(a => products.find(p => p.asin === a)).filter((p): p is Product => !!p)
  const col = collections.find(c => c.slug === e.collectionId)
  return <Page title={e.title} description={e.intro}>
    <Breadcrumbs items={[['Home','/'],['Shop this pin']]}/>
    <h1>{e.title}</h1><p className="max-w-xl mb-6">{e.intro}</p>
    {site.affiliateEnabled && <p className="text-sm mb-6">Some links on this page are paid Amazon links. We may earn a commission if you buy.</p>}
    {e.image && e.imageRights && <img src={e.image} alt={e.imageAlt} className="w-full max-w-md mx-auto mb-10"/>}
    <h2>The pieces</h2>
    {items.length ? <ol className="space-y-8 max-w-2xl">{items.map((p, i) => <li key={p.id} className="grid grid-cols-[110px_1fr] gap-4"><Picture p={p} compact/>
      <div className="space-y-2"><p className="text-xs">No. {i + 1}</p><h3><Link to={`/product/${p.slug}`}>{p.title}</Link></h3>{p.brand && <p className="text-xs">{p.brand}</p>}<p className="text-sm">{p.description}</p><AffiliateButton p={p}/></div></li>)}</ol> : <p>These pieces are not available yet.</p>}
    {col && <p className="mt-10">More in <Link className="underline" to={`/collections/${col.slug}`}>{col.title}</Link></p>}
  </Page>
}
export const Collections = () => <Page title="Collections"><h1>Collections</h1><Tiles items={collections} base="/collections"/></Page>
export function CollectionPage() {
  const { slug } = useParams(); const c = collections.find(x => x.slug === slug); const [msg, setMsg] = useState('')
  if (!c) return <NotFound/>
  const inCol = allProducts.filter(p => p.collectionIds.includes(c.slug)).map(p => p.slug)
  const related = articles.filter(a => a.productSlugs?.some(s => inCol.includes(s)))
  const share = async () => { try { if (navigator.share) await navigator.share({ title: c.title, url: location.href }); else { await navigator.clipboard.writeText(location.href); setMsg('Link copied') } } catch { setMsg('Not shared') } }
  return <Page title={c.title} description={c.intro.split('\n')[0]}><Breadcrumbs items={[['Home','/'],['Collections','/collections'],[c.title]]}/><h1>{c.title}</h1>{c.subtitle && <p className="font-serif text-2xl italic mb-4">{c.subtitle}</p>}<p className="mb-6 max-w-2xl whitespace-pre-line">{c.intro}</p><button className="btn mb-8" onClick={share}>Share</button><span role="status" className="ml-3">{msg}</span><ProductGrid items={products.filter(p => p.collectionIds.includes(c.slug))}/>{related.length > 0 && <section className="mt-12 border-t border-line pt-6"><h2>From the Journal</h2><ul className="space-y-2">{related.map(a => <li key={a.slug}><Link className="underline" to={`/journal/${a.slug}`}>{a.title}</Link></li>)}</ul></section>}</Page>
}
export const Journal = () => <Page title="The Journal"><h1>The Journal</h1><List items={articles}/></Page>
export function ArticlePage() {
  const { slug } = useParams(); const a = articles.find(x => x.slug === slug)
  if (!a) return <NotFound/>
  const picks = (a.productSlugs ?? []).map(s => products.find(p => p.slug === s)).filter((p): p is Product => !!p)
  const min = Math.max(1, Math.ceil(a.body.map(s => s.text).join(' ').split(/\s+/).length / 220))
  return <Page title={a.title} description={a.summary}><article className="max-w-2xl"><Breadcrumbs items={[['Home','/'],['Journal','/journal'],[a.title]]}/><p className="text-sm">{a.category}</p><h1>{a.title}</h1><p className="text-lg italic mb-2">{a.summary}</p><p className="text-sm">{a.publishedAt || 'Draft'}, {min} min read</p>{a.body.map((s, i) => <section key={i} className="mt-6">{s.heading && <h2>{s.heading}</h2>}<p className="whitespace-pre-line leading-relaxed">{s.text}</p></section>)}</article>
  {picks.length > 0 && <aside className="mt-12 border-t border-line pt-6"><h2 className="!text-2xl">Inspired by this article</h2><p className="text-sm mb-4">A few pieces that fit the ideas above.</p><ProductGrid items={picks}/></aside>}</Page>
}
export function Wishlist() { const { ids } = useWishlist(); return <Page title="Wishlist"><h1>Your wishlist</h1><ProductGrid items={products.filter(p => ids.includes(p.id))}/></Page> }
const text: Record<string, string[]> = {
  about: ['About', 'An independent digital shopping magazine. We do not sell products, take payments or handle shipping.'],
  contact: ['Contact', site.contactEmail || '[OWNER: add a contact email in src/config/site.ts]'],
  'affiliate-disclosure': ['Affiliate disclosure', site.affiliateEnabled ? 'As an Amazon Associate I earn from qualifying purchases. When you buy through a paid link, we may earn a commission.' : 'This publication does not currently claim membership in any affiliate programme.'],
  privacy: ['Privacy policy', `TEMPLATE, OWNER REVIEW REQUIRED. Operator: ${site.operatorName}. Your wishlist is stored in your browser’s localStorage and is not sent to us. No analytics are included. The hosting provider may process technical data such as IP addresses. Add legal basis, retention, GDPR rights and how to complain to IMY.`],
  terms: ['Terms of use', 'TEMPLATE, OWNER REVIEW REQUIRED. Content is general information. Check product details with the retailer before buying.'],
}
export const textIds = Object.keys(text)
export const TextPage = ({ id }: { id: string }) => <Page title={text[id][0]}><h1>{text[id][0]}</h1><p className="max-w-2xl">{text[id][1]}</p></Page>
export const NotFound = () => <Page title="Page not found"><h1>Page not found</h1><Link className="btn" to="/">Go home</Link></Page>
