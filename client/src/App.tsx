import { useState } from 'react'
import Home from "./pages/home"
import Collections from './pages/collections'
import NotFound from './pages/NotFoundPage'
import ProductDetailsPage from './pages/ProductDetailsPage'
import NewIn from './pages/NewIn'
import Wishlist from './pages/Wishlist'
import { Routes, Route} from "react-router-dom"
import { ThemeProvider } from './components/context/ThemeContext'
import Brands from './pages/Brands'

function App() {


  return (
    <>
    <ThemeProvider>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/Collections" element={<Collections/>}/>
      <Route path='/new-in' element={<NewIn/>}/>
      <Route path='/brands' element={<Brands/>}/>
      <Route path='/wishlist' element={<Wishlist/>}/>
      <Route path="*" element={<NotFound/>}/>
      <Route path="/pdp" element={<ProductDetailsPage />} />
    </Routes>
    </ThemeProvider>
    </>
  )
}

export default App
