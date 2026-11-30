import { useEffect, useState, ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Heart, Menu, Search } from 'lucide-react'
import { site } from '../config/site'
import { categories } from '../data/categories'
import { visibleProducts } from '../data/products'
import { useWishlist } from '../hooks/useWishlist'
import type { Product } from '../types'
export function Page({ title, children }: { title: string; children: ReactNode }) {
  useEffect(() => { document.title = `${title} | ${site.name}` }, [title])
  return <main className="max-w-[1440px] mx-auto px-5 py-10">{children}</main>
}
const cats = categories.map(c => [`/category/${c.slug}`, c.title])
const Links = ({ items }: { items: string[][] }) => <>{items.map(([to, l]) => <Link key={to} to={to}>{l}</Link>)}</>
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
    <nav aria-label="Categories" className="flex flex-wrap justify-center gap-4 border-t border-line p-3 text-xs"><Links items={cats}/></nav>
    {site.affiliateEnabled && <p className="bg-beige text-center text-sm p-2">As an Amazon Associate I earn from qualifying purchases.</p>}
  </header>
}
export function Footer() {
  return <footer className="border-t border-line p-8 flex flex-wrap gap-5 text-sm">
    <Links items={[...cats,['/journal','Journal'],['/about','About'],['/contact','Contact'],['/affiliate-disclosure','Affiliate disclosure'],['/privacy','Privacy'],['/terms','Terms']]}/>
    {site.pinterestUrl && <a href={site.pinterestUrl} target="_blank" rel="noopener noreferrer">Pinterest</a>}
    <p className="w-full">© {new Date().getFullYear()} {site.name}</p></footer>
}
export function WishlistButton({ p }: { p: Product }) {
  const { ids, toggle } = useWishlist(); const on = ids.includes(p.id)
  return <button onClick={() => toggle(p.id)} aria-pressed={on} aria-label={`Save ${p.title}`} className="p-2"><Heart fill={on ? '#D7B5B5' : 'none'}/></button>
}
export function AffiliateButton({ p }: { p: Product }) {
  if (!p.affiliateUrl.startsWith('https://')) return null
  return <div><a className="btn" href={p.affiliateUrl} target="_blank" rel="sponsored noopener noreferrer">View on Amazon</a>{site.affiliateEnabled && <p className="text-xs mt-1">Paid link: we may earn a commission.</p>}</div>
}
export const Picture = ({ p }: { p: Product }) => p.image && p.imageRights ?
  <img src={p.image} alt={p.imageAlt} loading="lazy" className="aspect-[4/5] w-full object-cover"/> :
  <div className="aspect-[4/5] bg-beige grid place-items-center text-xs">Image placeholder</div>
export function ProductGrid({ items }: { items: Product[] }) {
  if (!items.length) return <p className="py-8">No products to show. <Link className="underline" to="/shop">Go to the shop</Link></p>
  return <div className="cards">{items.map(p => <article key={p.id} className="space-y-2"><Picture p={p}/>
    <div className="flex justify-between"><h3><Link to={`/product/${p.slug}`}>{p.title}</Link></h3><WishlistButton p={p}/></div>
    <p className="text-xs">{categories.find(c => c.slug === p.category)?.title}{!p.published && ' (demo, unpublished)'}</p>
    <p className="text-sm">{p.description}</p><p className="text-sm italic">{p.whyWePickedIt}</p><AffiliateButton p={p}/></article>)}</div>
}
