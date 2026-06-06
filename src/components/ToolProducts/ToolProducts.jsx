import React, { useState } from 'react';
import Secateurs from '../../images/secateurs.png';
import Collection from '../../images/collection.png';
import Gloves from '../../images/gloves.png';
import Sickle from '../../images/sickle.png';
import Bayonet from '../../images/bayonet.png';
import Garden from '../../images/garden.png';
import Barbell from '../../images/barbell.png';
import Souvenir from '../../images/souvenir.png';
import style from './Tools.module.css';

const ToolProducts = () => {
  // Данные товаров
  const products = [
    { id: 1, name: 'Secateurs', price: 199, oldPrice: 240, discount: 17, image: Secateurs, alt: 'Secateurs' },
    { id: 2, name: 'Collection for berries (plastic)...', price: 26, oldPrice: 35, discount: 26, image: Collection, alt: 'Collection for berries' },
    { id: 3, name: 'Gloves (black)', price: 9, oldPrice: 14, discount: 36, image: Gloves, alt: 'Gloves black' },
    { id: 4, name: 'Sickle-shaped hacksaw', price: 155, oldPrice: null, discount: null, image: Sickle, alt: 'Sickle-shaped hacksaw' },
    { id: 5, name: 'Bayonet shovel', price: 180, oldPrice: null, discount: null, image: Bayonet, alt: 'Bayonet shovel' },
    { id: 6, name: 'Garden pitchfork', price: 179, oldPrice: null, discount: null, image: Garden, alt: 'Garden pitchfork' },
    { id: 7, name: 'Barbell', price: 12, oldPrice: null, discount: null, image: Barbell, alt: 'Barbell' },
    { id: 8, name: 'Souvenir thermometer', price: 98, oldPrice: 120, discount: 18, image: Souvenir, alt: 'Souvenir thermometer' },
  ];

  // Состояния фильтров
  const [priceFrom, setPriceFrom] = useState('');
  const [priceTo, setPriceTo] = useState('');
  const [showDiscounted, setShowDiscounted] = useState(false);
  const [sortBy, setSortBy] = useState('default'); // default, price-asc, price-desc

  // Фильтрация
  let filteredProducts = products.filter(product => {
    // Фильтр по цене от
    if (priceFrom && product.price < Number(priceFrom)) return false;
    // Фильтр по цене до
    if (priceTo && product.price > Number(priceTo)) return false;
    // Фильтр только товары со скидкой
    if (showDiscounted && !product.discount) return false;
    return true;
  });

  // Сортировка
  if (sortBy === 'price-asc') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-desc') {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else {
    // default – исходный порядок (по id)
    filteredProducts.sort((a, b) => a.id - b.id);
  }

  return (
    <section>
      <div className={style.tools}>
        <div className={style.title}>
          <h1 className={style.qwe}>Tools and equipment</h1>
        </div>

        {/* Блок фильтров */}
        <div className={style.filters}>
          <div className={style.filterGroup}>
            <label>Price</label>
            <div className={style.priceInputs}>
              <input
                type="number"
                placeholder="from"
                value={priceFrom}
                onChange={(e) => setPriceFrom(e.target.value)}
                className={style.priceInput}
              />
              <span>—</span>
              <input
                type="number"
                placeholder="to"
                value={priceTo}
                onChange={(e) => setPriceTo(e.target.value)}
                className={style.priceInput}
              />
            </div>
          </div>

          <div className={style.filterGroup}>
            <label className={style.checkboxLabel}>
              <input
                type="checkbox"
                checked={showDiscounted}
                onChange={(e) => setShowDiscounted(e.target.checked)}
              />
              Discounted items
            </label>
          </div>

          <div className={style.filterGroup}>
            <label>Sorted</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className={style.select}
            >
              <option value="default">by default</option>
              <option value="price-asc">price ↑</option>
              <option value="price-desc">price ↓</option>
            </select>
          </div>
        </div>

        {/* Сетка товаров */}
        <div className={style.image_tools}>
          {filteredProducts.map(product => (
            <div key={product.id} className={style.image}>
              {product.discount && <span className={style.test}>{`-${product.discount}%`}</span>}
              <img className={style.wer} src={product.image} alt={product.alt} />
              <p className={style.text}>{product.name}</p>
              <div className={style.total_price}>
                <span className={style.price}>${product.price}</span>
                {product.oldPrice && <span className={style.pric}>${product.oldPrice}</span>}
              </div>
              <button className={style.add_button}>Add to cart</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ToolProducts;