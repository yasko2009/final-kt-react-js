import React from 'react'
import style from './Authorization.module.css'
import Garden from '../../images/xz.png'

const Authorization = () => {
  return (
     <section>
        <div className={style.authorization}>

          <h1 className={style.sale}>5% off on the first order</h1>
          <div className={style.gardener}>
            <img className={style.gar} src={Garden} alt=""/> 
            <div className={style.autor}>
              <input type="text" placeholder="Name" className={style.nam}/>
              <input type="text" placeholder="Phone number" className={style.nam}/>
              <input type="text" placeholder="Email" className={style.nam}/>
              
              <button className={style.discount}>Get a discount</button>
            </div>
          </div>
        </div>
    </section>
  )
}

export default Authorization