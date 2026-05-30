import React from 'react'
import Header from '../components/Header/Header'
import Bunner from '../components/Bunner/Bunner'
import Categories from '../components/Categories/Categories'
import Authorization from '../components/Authorization/Authorization'
import Sale from '../components/Sale/Sale'
import Footer from '../components/Footer/Footer'
import { cat1, cat2, cat3, cat4, cat5 } from '../data/categoriesData';

const App = () => {
  return (
    <div>
      <Header/>
      <Bunner/>
      <Categories item1={cat1} item2={cat2} item3={cat3} item4={cat4} />
      <Authorization/>
      <Sale/>
      <Footer/>
    </div>
  )
}

export default App

