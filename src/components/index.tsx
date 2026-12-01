import { useEffect, useState, ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Heart, Menu, Search } from 'lucide-react'
import { site } from '../config/site'
import { categories } from '../data/categories'
import { visibleProducts } from '../data/products'
import { useWishlist } from '../hooks/useWishlist'
import type { Product } from '../types'
function setMeta(sel: string, attr: string, key: string, val: string) {
  let el = document.head.querySelector<HTMLElement>(sel)
  if (!el) { el = document.createElement(sel.startsWith('link') ? 'link' : 'meta'); el.setAttribute(attr, key); document.head.appendChild(el) }
  el.setAttribute(sel.startsWith('link') ? 'href' : 'content', val)
}
export function Page({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  const { pathname } = useLocation()
  useEffect(() => {
    const full = `${title} | ${site.name}`, desc = description ?? site.description, url = site.siteUrl + pathname
    document.title = full
    setMeta('meta[name="description"]', 'name', 'description', desc)
    setMeta('link[rel="canonical"]', 'rel', 'canonical', url)
    setMeta('meta[property="og:title"]', 'property', 'og:title', full)
    setMeta('meta[property="og:description"]', 'property', 'og:description', desc)
    setMeta('meta[property="og:url"]', 'property', 'og:url', url)
  }, [title, description, pathname])
  return <main className="max-w-[1440px] mx-auto px-5 py-10">{children}</main>
}
export function Breadcrumbs({ items }: { items: [string, string?][] }) {
  return <nav aria-label="Breadcrumb" className="text-sm mb-4"><ol className="flex flex-wrap gap-2">{items.map(([l, to], i) => <li key={l}>{to ? <Link className="underline" to={to}>{l}</Link> : <span aria-current="page">{l}</span>}{i < items.length - 1 && ' /'}</li>)}</ol></nav>
}
const cats = categories.map(c => [`/category/${c.slug}`, c.title])
const Links = ({ items }: { items: string[][] }) => <>{items.map(([to, l]) => <Link key={to} className="py-1" to={to}>{l}</Link>)}</>
export function Header() {
  const [open, setOpen] = useState(false); const { pathname } = useLocation(); const { ids } = useWishlist()
  const count = visibleProducts.filter(p => ids.includes(p.id)).length
  useEffect(() => { setOpen(false); window.scrollTo(0, 0) }, [pathname])
  return <header className="bg-white border-b border-line">
    <div className="flex items-center gap-4 p-5">
      <button className="md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu"><Menu/></button>
      <Link to="/" className="font-serif text-2xl mr-auto">{site.name}</Link>
      <Link to="/shop" aria-label="Search"><Search/></Link>
      <Link to="/wishlist" className="flex gap-1" aria-label={`Wishlist, ${count} saved`}><Heart/>{count}</Link>
    </div>
    <nav className={`${open ? 'flex' : 'hidden'} md:flex flex-col md:flex-row md:justify-center gap-5 px-5 pb-4 text-sm`}><Links items={[['/','Home'],['/shop','Shop'],['/collections','Collections'],['/journal','The Journal'],['/about','About']]}/></nav>
    <nav aria-label="Categories" className="flex gap-5 overflow-x-auto whitespace-nowrap md:flex-wrap md:justify-center border-t border-line p-3 text-sm"><Links items={cats}/></nav>
  </header>
}
export function Footer() {
  return <footer className="border-t border-line p-8 flex flex-wrap gap-5 text-sm">
    <Links items={[...cats,['/journal','Journal'],['/about','About'],['/contact','Contact'],['/affiliate-disclosure','Affiliate disclosure'],['/privacy','Privacy'],['/terms','Terms']]}/>
    {site.pinterestUrl && <a href={site.pinterestUrl} target="_blank" rel="noopener noreferrer">Pinterest</a>}
    {site.affiliateEnabled && <p className="w-full text-xs">As an Amazon Associate I earn from qualifying purchases.</p>}<p className="w-full">© {new Date().getFullYear()} {site.name}</p></footer>
}
export function WishlistButton({ p }: { p: Product }) {
  const { ids, toggle } = useWishlist(); const on = ids.includes(p.id)
  return <button onClick={() => toggle(p.id)} aria-pressed={on} aria-label={`Save ${p.title}`} className="p-2"><Heart fill={on ? '#D7B5B5' : 'none'}/></button>
}
export function AffiliateButton({ p, full }: { p: Product; full?: boolean }) {
  if (!p.affiliateUrl.startsWith('https://')) return null
  return <div><a className={`btn ${full ? 'block w-full text-center py-4 text-base' : ''}`} href={p.affiliateUrl} target="_blank" rel="sponsored noopener noreferrer">View on Amazon</a>{site.affiliateEnabled && <p className="text-xs mt-1">Paid link: we may earn a commission if you buy.</p>}</div>
}
export function Picture({ p, compact }: { p: Product; compact?: boolean }) {
  if (p.image && p.imageRights) return <figure><img src={p.image} alt={p.imageAlt} loading="lazy" className="aspect-[4/5] w-full object-cover"/>
    {p.imageKind === 'inspiration' && <figcaption className="text-xs mt-1">Inspiration image, not the actual product</figcaption>}
    {p.imageCredit && <figcaption className="text-xs">{p.imageCredit}</figcaption>}</figure>
  const cat = categories.find(c => c.slug === p.category)?.title
  return <div role="img" aria-label={`${p.title}, photo coming soon`} className="aspect-[4/3] overflow-hidden bg-beige border border-line flex flex-col items-center justify-center text-center p-3">
    {compact ? <p className="font-serif text-sm text-choc">{p.title}</p> : <><p className="text-[10px] uppercase tracking-widest">{p.subcategory ?? cat}</p><p className="font-serif text-xl text-choc my-2">{p.title}</p><p className="text-xs">Photo coming soon</p></>}</div>
}
export function ProductGrid({ items }: { items: Product[] }) {
  if (!items.length) return <p className="py-8">No products to show. <Link className="underline" to="/shop">Go to the shop</Link></p>
  return <div className="cards">{items.map(p => <article key={p.id} className="space-y-2"><Link to={`/product/${p.slug}`}><Picture p={p}/></Link>
    <div className="flex justify-between"><h3><Link to={`/product/${p.slug}`}>{p.title}</Link></h3><WishlistButton p={p}/></div>
    <p className="text-xs">{categories.find(c => c.slug === p.category)?.title}{!p.published && ' (demo, unpublished)'}</p>
    <p className="text-sm">{p.description}</p>{p.brand && <p className="text-xs">{p.brand}</p>}{p.whyWePickedIt && <p className="text-sm italic">{p.whyWePickedIt}</p>}<AffiliateButton p={p}/></article>)}</div>
}
