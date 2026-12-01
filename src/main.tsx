import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import '@fontsource/cormorant-garamond/500.css'
import '@fontsource/inter/400.css'
import './styles/index.css'
import { Header, Footer } from './components'
import * as P from './pages'
import { WishlistProvider } from './hooks/useWishlist'
createRoot(document.getElementById('root')!).render(<BrowserRouter><WishlistProvider><Header/><Routes>
  <Route path="/" element={<P.Home/>}/><Route path="/shop" element={<P.Shop key="shop"/>}/><Route path="/category/:category" element={<P.Shop key="cat"/>}/>
  <Route path="/product/:slug" element={<P.ProductPage/>}/><Route path="/collections" element={<P.Collections/>}/><Route path="/collections/:slug" element={<P.CollectionPage/>}/>
  <Route path="/journal" element={<P.Journal/>}/><Route path="/journal/:slug" element={<P.ArticlePage/>}/><Route path="/wishlist" element={<P.Wishlist/>}/><Route path="/edits/:id" element={<P.EditPage/>}/>
  {P.textIds.map(id => <Route key={id} path={`/${id}`} element={<P.TextPage id={id}/>}/>)}
  <Route path="*" element={<P.NotFound/>}/>
</Routes><Footer/></WishlistProvider></BrowserRouter>)
