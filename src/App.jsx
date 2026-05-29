import React from 'react'
import { Routes, Route } from 'react-router'
import Home from './pages/Home'
import Categories from './pages/Categories'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/categories" element={<Categories/>}/>
      <Route path="/all_products" element={<Categories/>}/>
      <Route path="/all_sales" element={<Categories/>}/>
    </Routes>
  )
}

export default App

