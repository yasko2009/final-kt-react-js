import React from 'react'
import Header from '../components/Header/Header'
import Bunner from '../components/Bunner/Bunner'
import Categories from '../components/Categories/Categories'
import Authorization from '../components/Authorization/Authorization'
import Sale from '../components/Sale/Sale'
import Footer from '../components/Footer/Footer'


const App = () => {
  return (
    <div>
      <Header/>
      <Bunner/>
      <Categories/>
      <Authorization/>
      <Sale/>
      <Footer/>
    </div>
  )
}

export default App

