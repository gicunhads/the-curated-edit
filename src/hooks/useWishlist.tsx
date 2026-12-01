import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
const KEY = 'curated-edit-wishlist'
const Ctx = createContext({ ids: [] as string[], toggle: (_id: string) => {} })
const load = (): string[] => { try { const v = JSON.parse(localStorage.getItem(KEY) ?? '[]'); return Array.isArray(v) ? v : [] } catch { return [] } }
export function WishlistProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState(load)
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(ids)) } catch { /* blocked */ } }, [ids])
  const toggle = (id: string) => setIds(x => x.includes(id) ? x.filter(i => i !== id) : [...x, id])
  return <Ctx.Provider value={{ ids, toggle }}>{children}</Ctx.Provider>
}
export const useWishlist = () => useContext(Ctx)
