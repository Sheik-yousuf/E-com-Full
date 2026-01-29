import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [relatedProducts, setRelatedProducts] = useState([]);

  useEffect(() => {
    fetchProductDetails();
  }, [id]);

  const fetchProductDetails = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_URL}/products/${id}`);
      setProduct(response.data);
      // Fetch related products
      const allProducts = await axios.get(`${API_URL}/products`);
      const related = allProducts.data
        .filter(p => p.category === response.data.category && p.id !== response.data.id)
        .slice(0, 4);
      setRelatedProducts(related);
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = () => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please login to add items to cart');
      // In a real app, you would open login modal
      navigate('/login');
      return;
    }

    const cartItem = {
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity: quantity,
      image: product.image
    };

    // Get existing cart or create new
    const existingCart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItemIndex = existingCart.findIndex(item => item.productId === product.id);
    
    if (existingItemIndex > -1) {
      existingCart[existingItemIndex].quantity += quantity;
    } else {
      existingCart.push(cartItem);
    }
    
    localStorage.setItem('cart', JSON.stringify(existingCart));
    alert(`${quantity} x ${product.name} added to cart!`);
  };

  const buyNow = () => {
    addToCart();
    navigate('/cart');
  };

  if (loading) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '100px' }}>
        <div className="spinner"></div>
        <p>Loading product details...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '100px' }}>
        <i className="fas fa-exclamation-circle" style={{ fontSize: '3rem', color: '#ff4757', marginBottom: '20px' }}></i>
        <h2>Product not found</h2>
        <p>The product you're looking for doesn't exist.</p>
        <button 
          className="btn btn-primary" 
          onClick={() => navigate('/')}
          style={{ marginTop: '20px' }}
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="container">
      <button 
        className="btn btn-secondary" 
        onClick={() => navigate(-1)}
        style={{ marginBottom: '30px' }}
      >
        <i className="fas fa-arrow-left"></i> Back
      </button>

      <div className="product-detail-container">
        <div className="product-detail-images">
          <div className="main-image">
            <img 
              src={product.image || 'https://images.unsplash.com/photo-1550745165-9bc0b252726f'} 
              alt={product.name}
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1550745165-9bc0b252726f';
              }}
            />
          </div>
        </div>

        <div className="product-detail-info">
          <h1 className="product-detail-title">{product.name}</h1>
          <div className="product-detail-category">{product.category}</div>
          
          <div className="product-detail-price">${product.price?.toFixed(2)}</div>
          
          <div className="product-detail-stock">
            <span className={`stock-status ${product.stock < 10 ? 'low' : product.stock < 20 ? 'medium' : 'high'}`}>
              {product.stock} in stock
            </span>
          </div>

          <div className="product-detail-description">
            <h3>Description</h3>
            <p>{product.description || 'No description available.'}</p>
          </div>

          <div className="product-detail-specs">
            <h3>Specifications</h3>
            <ul>
              <li><strong>Category:</strong> {product.category}</li>
              <li><strong>Status:</strong> {product.status || 'Active'}</li>
              <li><strong>Last Updated:</strong> {product.lastUpdated || 'N/A'}</li>
            </ul>
          </div>

          <div className="product-detail-actions">
            <div className="quantity-selector">
              <button 
                className="quantity-btn" 
                onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
              >
                -
              </button>
              <span className="quantity-display">{quantity}</span>
              <button 
                className="quantity-btn" 
                onClick={() => setQuantity(prev => Math.min(product.stock, prev + 1))}
              >
                +
              </button>
            </div>

            <div className="action-buttons">
              <button className="btn btn-secondary add-to-cart" onClick={addToCart}>
                <i className="fas fa-shopping-cart"></i> Add to Cart
              </button>
              <button className="btn btn-primary buy-now" onClick={buyNow}>
                <i className="fas fa-bolt"></i> Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="related-products">
          <h2>Related Products</h2>
          <div className="related-products-grid">
            {relatedProducts.map(relatedProduct => (
              <div 
                key={relatedProduct.id} 
                className="related-product-card"
                onClick={() => navigate(`/product/${relatedProduct.id}`)}
              >
                <img 
                  src={relatedProduct.image || 'https://images.unsplash.com/photo-1550745165-9bc0b252726f'} 
                  alt={relatedProduct.name}
                />
                <h4>{relatedProduct.name}</h4>
                <p className="price">${relatedProduct.price?.toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;