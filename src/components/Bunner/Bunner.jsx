import React from 'react'
import style from './Bunner.module.css'

const Bunner = () => {
  return (
     <section>
        <div className={style.bunner}>
        <span className={style.title}>
           <b>Amazing Discounts <br/> on Garden Products!</b>
        </span>
           <button className={style.button}>Check out</button>
        </div>
    </section>
  )
}

export default Bunner
