import React from 'react'
import Decoration from '../../images/decoration.png'
import Flower from '../../images/flower.png'
import Aquarium from '../../images/aquarium.png'
import Secateurs from '../../images/secateurs.png'

import style from './Sale.module.css'

const Sale = () => {
  return (
     <section>
        <div className={style.sale}>
          <div className={style.title}>
            <h1 className={style.qwe}>Sale</h1>
            <hr className={style.line}/>
            <div className={style.all_sale}>All sales</div>
          </div>

          <div className={style.image_sale}>

          <div className={style.image}>
            <span className={style.test}>-50%</span>
            <img className={style.wer} src={Decoration} alt=""/>
            <p className={style.text}>Decorative forged bridge...</p>
            <div className={style.total_price}>
              <span className={style.price}>$500</span>
              <span className={style.pric}>$1000</span>
            </div>
          </div>
          <div className={style.image}>
            <span className={style.test}>-34%</span>
            <img className={style.wer} src={Flower} alt=""/>
            <p className={style.text}>Flower basket</p>
            <div className={style.total_price}>
              <span className={style.price}>$100</span>
              <span className={style.pric}>$150</span>
            </div>
          </div>
          <div className={style.image}>
            <span className={style.test}>-25%</span>
            <img className={style.wer} src={Aquarium} alt=""/>
            <p className={style.text}>Aquarium lock</p>
            <div className={style.total_price}>
              <span className={style.price}>$150</span>
              <span className={style.pric}>$200</span>
            </div>   
          </div>
          <div className={style.image}>
            <span className={style.test}>-17%</span>
            <img className={style.wer} src={Secateurs} alt=""/>
            <p className={style.text}>Secateurs</p>
            <div className={style.total_price}>
              <span className={style.price}>$199</span>
              <span className={style.pric}>$240</span>
            </div>  
          </div>

          </div>
        </div>
    </section>
  )
}

export default Sale