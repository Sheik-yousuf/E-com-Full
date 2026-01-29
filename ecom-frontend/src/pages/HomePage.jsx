import React, { useEffect } from 'react';
import HomeAd from '../components/HomeAd';
import CategorySection from '../components/CategorySection';
import ProductSection from '../components/ProductSection';
import { useProductStore } from '../store/store';
import '../App.css';
import Footer from '../components/Footer';

function HomePage() {
  const fetchProducts = useProductStore(state => state.fetchProducts);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <div className="container">
      <div className="floating-elements">
        <div className="floating-circle circle-1"></div>
        <div className="floating-circle circle-2"></div>
        <div className="floating-circle circle-3"></div>
      </div>
      <HomeAd />
     
      <CategorySection />
      <ProductSection />

      <Footer />
    </div>
  );
}

export default HomePage;