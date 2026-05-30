// import React from 'react'
// import Fertilizer from '../../images/plant.png'
// import Protective from '../../images/plant2.png'
// import Planting from '../../images/plant3.png'
// import Tools from '../../images/plant4.png'
// import Pots from '../../images/plant5.png'
// import style from './Categories.module.css'

// const Categories = () => {
//   return (
//      <section>
//         <div className={style.categories}>
//           <div className={style.title}>
//             <h1 className={style.qwe}>Categories</h1>
//             <hr className={style.line}/>
//             <div className={style.all_categories}>All categories</div>
//           </div>
//           <div className={style.image_categ}>

//           <div className={style.image}>
//             <img className={style.wer} src={Fertilizer} alt=""/>
//             <p className={style.text}>Fertilizer</p>
//           </div>
//           <div className={style.image}>
//             <img className={style.wer} src={Protective} alt=""/>
//             <p className={style.text}>Protective products and septic tanks</p>
//           </div>
//           <div className={style.image}>
//             <img className={style.wer} src={Planting} alt=""/>
//             <p className={style.text}>Planting material</p>    
//           </div>
//           <div className={style.image}>
//             <img className={style.wer} src={Tools} alt=""/>
//             <p className={style.text}>Tools and equipment</p>    
//           </div>
//           <div className={style.image}>
//             <img className={style.wer} src={Pots} alt=""/>
//             <p className={style.text}>Pots and planters</p>    
//           </div>

//           </div>
//         </div>
//     </section>
//   )
// }

// export default Categories




// components/Categories/Categories.jsx
import React from 'react';
import style from './Categories.module.css';

const Categories = ({ item1, item2, item3, item4, item5 }) => {
  // Собираем все переданные пропы в массив (фильтруем undefined)
  const items = [item1, item2, item3, item4, item5].filter(item => item !== undefined);

  return (
    <section>
      <div className={style.categories}>
        <div className={style.title}>
          <h1 className={style.qwe}>Categories</h1>
          <hr className={style.line} />
          <div className={style.all_categories}>All categories</div>
        </div>
        <div className={style.image_categ}>
          {items.map((item, index) => (
            <div key={index} className={style.image}>
              <img className={style.wer} src={item.img} alt={item.name} />
              <p className={style.text}>{item.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;