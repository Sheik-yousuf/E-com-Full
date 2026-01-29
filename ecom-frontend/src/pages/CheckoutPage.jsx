// ecom-frontend/src/pages/CheckoutPage.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [paymentError, setPaymentError] = useState(null);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    saveAddress: false
  });

  useEffect(() => {
    loadCartItems();
    loadUserData();
    loadRazorpayScript();
  }, []);

  const loadRazorpayScript = () => {
    if (window.Razorpay) {
      console.log('Razorpay script already loaded');
      return;
    }
    
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => {
      console.log('Razorpay script loaded successfully');
    };
    script.onerror = () => {
      console.error('Failed to load Razorpay script');
      setPaymentError('Failed to load payment gateway. Please refresh the page.');
    };
    document.body.appendChild(script);
  };

  const loadCartItems = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    if (cart.length === 0) {
      alert('Your cart is empty');
      navigate('/cart');
      return;
    }
    setCartItems(cart);
  };

  const loadUserData = () => {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    if (user) {
      setFormData(prev => ({
        ...prev,
        fullName: user.name || '',
        email: user.email || ''
      }));
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
    setPaymentError(null);
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const calculateTotal = () => {
    const subtotal = calculateSubtotal();
    const shipping = 9.99;
    const tax = subtotal * 0.08;
    return subtotal + shipping + tax;
  };

  const validateForm = () => {
    setPaymentError(null);
    
    const requiredFields = [
      'fullName', 'email', 'phone', 'address', 'city', 'state', 'zipCode'
    ];

    for (const field of requiredFields) {
      if (!formData[field]?.trim()) {
        const fieldName = field.replace(/([A-Z])/g, ' $1').toLowerCase();
        setPaymentError(`Please fill in the ${fieldName} field`);
        return false;
      }
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setPaymentError('Please enter a valid email address');
      return false;
    }

    // Validate phone
    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(formData.phone.replace(/\D/g, ''))) {
      setPaymentError('Please enter a valid 10-digit phone number');
      return false;
    }

    return true;
  };

  const createRazorpayOrder = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      const totalAmount = calculateTotal();
      const amountInINR = totalAmount * 83; // Convert USD to INR (approx)

      console.log('Creating payment order for amount:', amountInINR);

      const response = await axios.post(`${API_URL}/payments/create-order`, {
        amount: amountInINR,
        currency: 'INR',
        receipt: `order_${Date.now()}`,
        notes: {
          items: cartItems.length,
          customer: formData.fullName
        }
      }, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      console.log('Payment order created:', response.data);

      if (!response.data.success) {
        throw new Error(response.data.message || 'Failed to create payment order');
      }

      return response.data;
    } catch (error) {
      console.error('Error creating Razorpay order:', error.response?.data || error.message);
      throw new Error(error.response?.data?.message || 'Failed to create payment order. Please try again.');
    }
  };

  const verifyPayment = async (paymentData, orderData) => {
    try {
      const token = localStorage.getItem('token');
      
      const response = await axios.post(`${API_URL}/payments/verify-payment`, {
        ...paymentData,
        orderData
      }, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.data.success) {
        throw new Error(response.data.message || 'Payment verification failed');
      }

      return response.data;
    } catch (error) {
      console.error('Error verifying payment:', error.response?.data || error.message);
      throw new Error(error.response?.data?.message || 'Payment verification failed. Please contact support.');
    }
  };

  const handleRazorpayPayment = async () => {
    if (!validateForm()) return;

    setLoading(true);
    setPaymentError(null);

    try {
      // Check if Razorpay is available
      if (!window.Razorpay) {
        throw new Error('Payment gateway not loaded. Please refresh the page.');
      }

      // Create Razorpay order
      const razorpayOrder = await createRazorpayOrder();

      // Prepare order data
      const orderData = {
        items: cartItems.map(item => ({
          productId: item.productId,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image
        })),
        total: calculateTotal(),
        shippingAddress: {
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          city: formData.city,
          state: formData.state,
          zipCode: formData.zipCode
        },
        paymentMethod: 'Razorpay'
      };

      // Razorpay options
      const options = {
        key: razorpayOrder.key,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        name: 'Ecom Store',
        description: `Order for ${cartItems.length} item(s)`,
        order_id: razorpayOrder.orderId,
        handler: async (response) => {
          try {
            console.log('Payment successful:', response);
            
            // Verify payment
            const verification = await verifyPayment(response, orderData);
            
            if (verification.success) {
              // Clear cart
              localStorage.removeItem('cart');
              
              // Show success message
              alert(`Payment successful! Order ID: ${verification.order._id}`);
              
              // Navigate to order history
              navigate('/orders');
            } else {
              setPaymentError('Payment verification failed. Please contact support.');
            }
          } catch (error) {
            console.error('Payment verification error:', error);
            setPaymentError(error.message);
          }
        },
        prefill: {
          name: formData.fullName,
          email: formData.email,
          contact: formData.phone
        },
        notes: {
          address: formData.address,
          items: cartItems.length.toString()
        },
        theme: {
          color: '#6a4cff'
        },
        modal: {
          ondismiss: function() {
            setLoading(false);
            setPaymentError('Payment cancelled by user');
          },
          escape: true,
          handleback: true
        }
      };

      // Initialize Razorpay
      const rzp = new window.Razorpay(options);
      
      // Handle payment failure
      rzp.on('payment.failed', function(response) {
        console.error('Payment failed:', response.error);
        setPaymentError(`Payment failed: ${response.error.description || 'Unknown error'}`);
        setLoading(false);
      });
      
      // Open Razorpay checkout
      rzp.open();
      
    } catch (error) {
      console.error('Payment error:', error);
      setPaymentError(error.message);
      setLoading(false);
    }
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    handleRazorpayPayment();
  };

  // Test payment connection
  const testPaymentConnection = async () => {
    try {
      const response = await axios.get(`${API_URL}/payments/test`);
      console.log('Payment connection test:', response.data);
      alert(`Payment connection: ${response.data.razorpay}\nHas keys: ${response.data.hasKeys}`);
    } catch (error) {
      console.error('Test connection error:', error);
      alert('Payment service is not available');
    }
  };

  return (
    <div className="container">
      <button 
        className="btn btn-secondary" 
        onClick={() => navigate('/cart')}
        style={{ marginBottom: '30px' }}
      >
        <i className="fas fa-arrow-left"></i> Back to Cart
      </button>

      <h1 className="page-title">Checkout</h1>
      <p className="page-subtitle">Complete your purchase</p>

      {/* Payment Error Display */}
      {paymentError && (
        <div className="alert alert-danger" style={{
          background: 'rgba(255, 71, 87, 0.1)',
          border: '1px solid var(--danger)',
          borderRadius: '8px',
          padding: '15px',
          marginBottom: '20px',
          color: 'var(--danger)',
          display: 'flex',
          alignItems: 'center',
          gap: '10px'
        }}>
          <i className="fas fa-exclamation-circle"></i>
          {paymentError}
          <button 
            className="btn btn-sm btn-outline-light"
            onClick={testPaymentConnection}
            style={{ marginLeft: 'auto' }}
          >
            Test Connection
          </button>
        </div>
      )}

      <div className="checkout-container">
        <div className="checkout-form-section">
          <form onSubmit={handleSubmitOrder}>
            {/* Shipping Address */}
            <div className="form-section">
              <h2 className="form-section-title">
                <i className="fas fa-shipping-fast"></i> Shipping Address
              </h2>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="fullName">Full Name *</label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    required
                    className="form-control"
                    disabled={loading}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="form-control"
                    disabled={loading}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="form-control"
                    placeholder="1234567890"
                    disabled={loading}
                  />
                </div>
                <div className="form-group full-width">
                  <label htmlFor="address">Address *</label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                    className="form-control"
                    placeholder="Street address"
                    disabled={loading}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="city">City *</label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    required
                    className="form-control"
                    disabled={loading}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="state">State *</label>
                  <input
                    type="text"
                    id="state"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    required
                    className="form-control"
                    disabled={loading}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="zipCode">ZIP Code *</label>
                  <input
                    type="text"
                    id="zipCode"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleInputChange}
                    required
                    className="form-control"
                    disabled={loading}
                  />
                </div>
              </div>
              <div className="form-check">
                <input
                  type="checkbox"
                  id="saveAddress"
                  name="saveAddress"
                  checked={formData.saveAddress}
                  onChange={handleInputChange}
                  className="form-check-input"
                  disabled={loading}
                />
                <label htmlFor="saveAddress" className="form-check-label">
                  Save shipping address for future orders
                </label>
              </div>
            </div>

            <div className="payment-methods">
              <h2 className="form-section-title">
                <i className="fas fa-credit-card"></i> Payment Method
              </h2>
              <div className="payment-options">
                <div className="payment-option selected">
                  <i className="fas fa-shield-alt"></i>
                  <div>
                    <strong>Razorpay Secure Payment</strong>
                    <p>Pay securely with Razorpay</p>
                  </div>
                  <i className="fas fa-check-circle"></i>
                </div>
                
                <div className="razorpay-info">
                  <div className="razorpay-features">
                    <div className="feature">
                      <i className="fas fa-lock"></i>
                      <span>100% Secure Payments</span>
                    </div>
                    <div className="feature">
                      <i className="fas fa-bolt"></i>
                      <span>Instant Payment Processing</span>
                    </div>
                    <div className="feature">
                      <i className="fas fa-mobile-alt"></i>
                      <span>UPI, Cards, Net Banking</span>
                    </div>
                    <div className="feature">
                      <i className="fas fa-headset"></i>
                      <span>24/7 Support</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="form-actions">
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={() => navigate('/cart')}
                disabled={loading}
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="btn btn-success"
                disabled={loading || cartItems.length === 0}
              >
                {loading ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i> Processing...
                  </>
                ) : (
                  <>
                    <i className="fas fa-lock"></i> 
                    Pay ₹{(calculateTotal() * 83).toFixed(2)}
                  </>
                )}
              </button>
            </div>

            <div className="payment-test-info" style={{
              marginTop: '20px',
              padding: '15px',
              background: 'rgba(0, 0, 0, 0.2)',
              borderRadius: '8px',
              fontSize: '0.9rem',
              color: '#aaa'
            }}>
              <p>
                <i className="fas fa-info-circle"></i>
                <strong> Test Mode:</strong> Using mock payments. For real payments, add Razorpay API keys to .env file.
              </p>
              <button 
                type="button"
                className="btn btn-sm btn-outline-secondary"
                onClick={testPaymentConnection}
                style={{ marginTop: '10px' }}
              >
                <i className="fas fa-plug"></i> Test Payment Connection
              </button>
            </div>
          </form>
        </div>

        {/* Order Summary Sidebar */}
        <div className="checkout-summary">
          <h2>Order Summary</h2>
          
          <div className="summary-items">
            {cartItems.map((item) => (
              <div key={item.productId} className="summary-item">
                <div className="summary-item-image">
                  <img src={item.image} alt={item.name} />
                </div>
                <div className="summary-item-details">
                  <h4>{item.name}</h4>
                  <p>Qty: {item.quantity} × ${item.price.toFixed(2)}</p>
                </div>
                <div className="summary-item-price">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          <div className="summary-totals">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${calculateSubtotal().toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>$9.99</span>
            </div>
            <div className="summary-row">
              <span>Tax (8%)</span>
              <span>${(calculateSubtotal() * 0.08).toFixed(2)}</span>
            </div>
            <div className="summary-row total">
              <span>Total (USD)</span>
              <span>${calculateTotal().toFixed(2)}</span>
            </div>
            <div className="summary-row currency">
              <span>Total (INR)</span>
              <span>₹{(calculateTotal() * 83).toFixed(2)}</span>
            </div>
          </div>

          <div className="security-notice">
            <i className="fas fa-shield-alt"></i>
            <div>
              <strong>Secure Payment Gateway</strong>
              <p>Your payment is secured with industry-standard encryption</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;