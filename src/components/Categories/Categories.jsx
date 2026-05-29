import React from 'react'
import Fertilizer from '../../images/plant.png'
import Protective from '../../images/plant2.png'
import Planting from '../../images/plant3.png'
import Tools from '../../images/plant4.png'
import style from './Categories.module.css'

const Categories = () => {
  return (
     <section>
        <div className={style.categories}>
          <div className={style.title}>
            <h1 className={style.qwe}>Categories</h1>
            <hr className={style.line}/>
            <div className={style.all_categories}>All categories</div>
          </div>
          <div className={style.image_categ}>

          <div className={style.image}>
            <img className={style.wer} src={Fertilizer} alt=""/>
            <p className={style.text}>Fertilizer</p>
          </div>
          <div className={style.image}>
            <img className={style.wer} src={Protective} alt=""/>
            <p className={style.text}>Protective products and septic tanks</p>
          </div>
          <div className={style.image}>
            <img className={style.wer} src={Planting} alt=""/>
            <p className={style.text}>Planting material</p>    
          </div>
          <div className={style.image}>
            <img className={style.wer} src={Tools} alt=""/>
            <p className={style.text}>Tools and equipment</p>    
          </div>

          </div>
        </div>
    </section>
  )
}

export default Categories