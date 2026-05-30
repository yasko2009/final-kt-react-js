// pages/MainPage.jsx
import React from 'react';
import Header from '../components/Header/Header';
import Categories from '../components/Categories/Categories';
import Footer from '../components/Footer/Footer';
import { cat1, cat2, cat3, cat4 } from '../data/categoriesData';

const MainPage = () => {
  return (
    <div>
      <Header />
      {/* Передаём только 4 пропа */}
      <Categories item1={cat1} item2={cat2} item3={cat3} item4={cat4} />
      <Footer />
    </div>
  );
};

export default MainPage;