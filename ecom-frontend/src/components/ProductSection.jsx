import React, { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProductStore } from '../store/store';

const ProductSection = () => {
  const navigate = useNavigate();

  const {
    products,
    loading,
    currentPage,
    productsPerPage,
    selectedCategory,
    setCurrentPage,
    nextPage,
    prevPage,
  } = useProductStore();

  // Reset page when category changes
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, setCurrentPage]);

  // Filter products
  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'all') return products;
    return products.filter(
      (product) => product.category === selectedCategory
    );
  }, [products, selectedCategory]);

  // Pagination
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * productsPerPage;
    return filteredProducts.slice(start, start + productsPerPage);
  }, [filteredProducts, currentPage, productsPerPage]);

  const totalPages = Math.ceil(
    filteredProducts.length / productsPerPage
  );

  if (loading) {
    return <p style={{ textAlign: 'center' }}>Loading...</p>;
  }

  return (
    <section className="product-section">
      <h2>
        Products {selectedCategory !== 'all' && `(${selectedCategory})`}
      </h2>

      <div className="product-grid">
        {paginatedProducts.map((product) => (
          <div
            key={product.id}
            className="product-card"
            onClick={() => navigate(`/product/${product.id}`)}
          >
            <img
              src={product.image}
              alt={product.name}
              onError={(e) => {
                e.target.src =
                  'https://images.unsplash.com/photo-1606813907291-d86efa9b94db';
              }}
            />

            <h3>{product.name}</h3>
            <p>${product.price}</p>
            <p>{product.category}</p>

            <button
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/product/${product.id}`);
              }}
            >
              View Details
            </button>
          </div>
        ))}
      </div>

      {paginatedProducts.length === 0 && (
        <p style={{ textAlign: 'center' }}>
          No products found
        </p>
      )}

      {totalPages > 1 && (
        <div className="pagination">
          <button
            onClick={prevPage}
            disabled={currentPage === 1}
          >
            Prev
          </button>

          <span>
            Page {currentPage} of {totalPages}
          </span>

          <button
            onClick={nextPage}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      )}
    </section>
  );
};

export default ProductSection;
