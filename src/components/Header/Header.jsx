import React from 'react'
import Logo from '../../images/logo.png'
import Basket from '../../images/basket.png'
import style from './Header.module.css'
import { Link } from 'react-router'
const Header = () => {
  return (
       <header className={style.header}>
            <div className={style.logo}>
                <img src={Logo} alt="Logo"/>
            </div>
                <div className={style.link}>
                    <Link to="/">Main Page</Link>
                    <Link to="/categories">Categories</Link>
                    <Link to="/all_products">All products</Link>
                    <Link to="/all_sales">All sales</Link>
                </div>
            <div className={style.basket}>
                <img src={Basket} alt="Basket"/>
            </div>                
    </header>
  )
}

export default Header
