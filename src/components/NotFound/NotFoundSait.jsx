import React from 'react';
import Figure from '../../images/figure.png'
import Cactus from '../../images/cactus.png'
import style from './NotFound.module.css';

const NotFoundSait = () => {
  return (
       <section>
        <div className={style.not_found}>
          <div className={style.numbers}>
            <img className={style.wer} src={Figure} alt=""/>  
            <img className={style.wer} src={Cactus} alt=""/>  
            <img className={style.wer} src={Figure} alt=""/>  
          </div>
          <div className={style.txt}>
            <h1 className={style.pnf}>Page Not Found</h1>
            <p className={style.explanation}>We’re sorry, the page you requested could not be found.<br/>
            Please go back to the homepage.</p>
            <button className={style.go_home}>Go Home</button>
          </div>
        </div>
        
       </section>
  )
}

export default NotFoundSait