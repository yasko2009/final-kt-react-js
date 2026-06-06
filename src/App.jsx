import React from 'react'
import { Routes, Route } from 'react-router'
import Home from './pages/Home'
import Categories from './pages/Categories'
import Tools from './pages/Tools'
import Product from './pages/Product'
import NotFound from './pages/NotFound'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/categories" element={<Categories/>}/>
      <Route path="/all_products" element={<Tools/>}/>
      <Route path="/all_sales" element={<Product/>}/>
      <Route path='/404' element={<NotFound/>}/>
    </Routes>
  )
}

export default App

