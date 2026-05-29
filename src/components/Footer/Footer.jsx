import React from 'react'
import style from './Footer.module.css'
import Instagram from '../../images/instagram.png'
import WhatsApp from '../../images/WhatsApp.png'
import Map from '../../images/map.jpg'

const Footer = () => {
  return (
    <footer>
        <div className={style.footer}>
           <div className={style.title}>
               Contact
           </div>
           

           <div className={style.wrapper}>
                <div className={style.info}>

              <div className={style.text}>
                <span className={style.tel}>Phone</span>
                <span className={style.number}>+7 (499) 350-66-04</span>
              </div>
              <div className={style.text3}>
                <span className={style.soc}>Socials</span>
                <div className={style.socBlock}>
                  <img className={style.message} src={Instagram} alt="inst" />
                  <img className={style.message} src={WhatsApp} alt="wsp" />
                </div>
              </div>
              <div className={style.text2}>
                <span className={style.add}>Address</span>
                <span className={style.dub}>Dubininskaya Ulitsa, 96, Moscow, <br/> Russia, 115093</span>
              </div>
              <div className={style.text4}>
                <span className={style.work}>Working Hours</span>
                <span className={style.hours}>24 hours a day</span>
              </div>
                </div>
            
           <div className={style.img}>
               <img src={Map} alt="map" />
           </div>
           </div>
        </div>
    </footer>
  )
}

export default Footer
