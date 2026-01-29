import React, { useRef } from 'react';
import { useProductStore } from '../store/store';

const categories = [
  {
    icon: 'fas fa-gamepad',
    label: 'Game Controllers',
    value: 'Game Controllers',
  },
  {
    icon: 'fas fa-headset',
    label: 'Gaming Headsets',
    value: 'Gaming Headsets',
  },
  {
    icon: 'fas fa-keyboard',
    label: 'Mechanical Keyboards',
    value: 'Mechanical Keyboards',
  },
  {
    icon: 'fas fa-mouse',
    label: 'Gaming Mice',
    value: 'Gaming Mice',
  },
];

const CategorySection = () => {
  const wrapperRef = useRef(null);
  const selectedCategory = useProductStore(state => state.selectedCategory);
  const setCategory = useProductStore(state => state.setCategory);

  const scroll = (direction) => {
    if (wrapperRef.current) {
      wrapperRef.current.scrollLeft += direction === 'next' ? 200 : -200;
    }
  };

  return (
    <section className="icon-category-section">
      <div className="icon-cat-header">
        <h2>Browse Categories</h2>
        <div className="icon-cat-nav">
          <button onClick={() => scroll('prev')}>
            <i className="fas fa-chevron-left"></i>
          </button>
          <button onClick={() => scroll('next')}>
            <i className="fas fa-chevron-right"></i>
          </button>
        </div>
      </div>

      <div className="icon-cat-wrapper" ref={wrapperRef}>
        {/* ALL */}
        <div
          className={`icon-cat-item ${selectedCategory === 'all' ? 'active' : ''}`}
          onClick={() => setCategory('all')}
        >
          <i className="fas fa-th-large"></i>
          <span>All</span>
        </div>

        {/* CATEGORY ITEMS */}
        {categories.map(cat => (
          <div
            key={cat.value}
            className={`icon-cat-item ${
              selectedCategory === cat.value ? 'active' : ''
            }`}
            onClick={() => setCategory(cat.value)}
          >
            <i className={cat.icon}></i>
            <span>{cat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CategorySection;
