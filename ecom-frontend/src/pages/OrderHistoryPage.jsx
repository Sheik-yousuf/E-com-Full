// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

// const API_URL = 'http://localhost:5000/api';

// const OrderHistoryPage = () => {
//   const navigate = useNavigate();
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     fetchOrders();
//   }, []);

//   const fetchOrders = async () => {
//     setLoading(true);
//     setError(null);
    
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) {
//         navigate('/login');
//         return;
//       }

//       const response = await axios.get(`${API_URL}/orders`, {
//         headers: {
//           'Authorization': `Bearer ${token}`
//         }
//       });
      
//       setOrders(response.data || []);
//     } catch (error) {
//       console.error('Error fetching orders:', error);
//       setError('Failed to load orders. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const formatDate = (dateString) => {
//     const date = new Date(dateString);
//     return date.toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric',
//       hour: '2-digit',
//       minute: '2-digit'
//     });
//   };

//   const getStatusColor = (status) => {
//     switch(status?.toLowerCase()) {
//       case 'delivered': return 'var(--success)';
//       case 'processing': return 'var(--warning)';
//       case 'pending': return 'var(--neon-blue)';
//       case 'cancelled': return 'var(--danger)';
//       default: return '#aaa';
//     }
//   };

//   const getStatusText = (status) => {
//     return status || 'Processing';
//   };

//   if (loading) {
//     return (
//       <div className="container" style={{ textAlign: 'center', padding: '100px' }}>
//         <div className="spinner"></div>
//         <p>Loading orders...</p>
//       </div>
//     );
//   }

//   return (
//     <div className="container">
//       <h1 className="page-title">Order History</h1>
//       <p className="page-subtitle">Your past purchases and orders</p>

//       {error && (
//         <div className="error-message">
//           <i className="fas fa-exclamation-circle"></i>
//           {error}
//         </div>
//       )}

//       {orders.length === 0 ? (
//         <div className="empty-orders">
//           <i className="fas fa-clipboard-list"></i>
//           <h2>No Orders Yet</h2>
//           <p>Your order history will appear here once you make a purchase.</p>
//           <button 
//             className="btn btn-primary"
//             onClick={() => navigate('/')}
//           >
//             Start Shopping
//           </button>
//         </div>
//       ) : (
//         <div className="orders-container">
//           {orders.map((order) => (
//             <div key={order._id} className="order-card">
//               <div className="order-header">
//                 <div>
//                   <h3>Order #{order._id.slice(-8).toUpperCase()}</h3>
//                   <p className="order-date">{formatDate(order.createdAt)}</p>
//                 </div>
//                 <div className="order-status">
//                   <span 
//                     className="status-badge"
//                     style={{ 
//                       backgroundColor: getStatusColor(order.status),
//                       color: 'white'
//                     }}
//                   >
//                     {getStatusText(order.status)}
//                   </span>
//                   <span className="order-total">${order.total.toFixed(2)}</span>
//                 </div>
//               </div>

//               <div className="order-items">
//                 <h4>Items ({order.items?.length || 0})</h4>
//                 <div className="items-list">
//                   {order.items?.map((item, index) => (
//                     <div key={index} className="order-item">
//                       <div className="order-item-image">
//                         <img 
//                           src={item.image || 'https://images.unsplash.com/photo-1550745165-9bc0b252726f'} 
//                           alt={item.name} 
//                         />
//                       </div>
//                       <div className="order-item-details">
//                         <h5>{item.name}</h5>
//                         <p>Quantity: {item.quantity} × ${item.price.toFixed(2)}</p>
//                         <p className="item-subtotal">${(item.price * item.quantity).toFixed(2)}</p>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               <div className="order-footer">
//                 <div className="order-actions">
//                   <button 
//                     className="btn btn-secondary"
//                     onClick={() => alert(`Order details for ${order._id}`)}
//                   >
//                     <i className="fas fa-eye"></i> View Details
//                   </button>
//                   {order.status === 'processing' && (
//                     <button className="btn btn-danger">
//                       <i className="fas fa-times"></i> Cancel Order
//                     </button>
//                   )}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default OrderHistoryPage;

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const API_URL = 'http://localhost:5000/api';

const OrderHistoryPage = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [cancellingOrder, setCancellingOrder] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }

      const response = await axios.get(`${API_URL}/orders`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      // Sort orders by date (newest first)
      const sortedOrders = (response.data || []).sort((a, b) => 
        new Date(b.createdAt) - new Date(a.createdAt)
      );
      setOrders(sortedOrders);
    } catch (error) {
      console.error('Error fetching orders:', error);
      if (error.response?.status === 401) {
        setError('Please login to view orders');
        navigate('/');
      } else {
        setError('Failed to load orders. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatDateShort = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getStatusColor = (status) => {
    switch(status?.toLowerCase()) {
      case 'delivered': return 'var(--success)';
      case 'processing': return 'var(--warning)';
      case 'pending': return 'var(--neon-blue)';
      case 'shipped': return 'var(--neon-purple)';
      case 'cancelled': return 'var(--danger)';
      default: return '#aaa';
    }
  };

  const getStatusText = (status) => {
    if (!status) return 'Processing';
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  const getPaymentStatusColor = (status) => {
    switch(status?.toLowerCase()) {
      case 'paid': return 'var(--success)';
      case 'pending': return 'var(--warning)';
      case 'failed': return 'var(--danger)';
      case 'refunded': return 'var(--neon-blue)';
      default: return '#aaa';
    }
  };

  const getPaymentStatusText = (status) => {
    if (!status) return 'Pending';
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  const handleCancelOrder = async (orderId) => {
    if (!window.confirm('Are you sure you want to cancel this order?')) return;

    setCancellingOrder(orderId);
    
    try {
      const token = localStorage.getItem('token');
      await axios.put(`${API_URL}/orders/${orderId}/cancel`, {}, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      // Update local state
      setOrders(orders.map(order => 
        order._id === orderId ? { ...order, status: 'cancelled' } : order
      ));
      
      alert('Order cancelled successfully');
    } catch (error) {
      console.error('Error cancelling order:', error);
      alert(error.response?.data?.message || 'Failed to cancel order');
    } finally {
      setCancellingOrder(null);
    }
  };

  const handleReorder = (order) => {
    // Add all items from order to cart
    const existingCart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    order.items.forEach(orderItem => {
      const existingItemIndex = existingCart.findIndex(item => 
        item.productId === orderItem.productId
      );
      
      if (existingItemIndex > -1) {
        existingCart[existingItemIndex].quantity += orderItem.quantity;
      } else {
        existingCart.push({
          productId: orderItem.productId,
          name: orderItem.name,
          price: orderItem.price,
          quantity: orderItem.quantity,
          image: orderItem.image
        });
      }
    });
    
    localStorage.setItem('cart', JSON.stringify(existingCart));
    alert('Items added to cart!');
    navigate('/cart');
  };

  const toggleOrderDetails = (orderId) => {
    if (expandedOrder === orderId) {
      setExpandedOrder(null);
    } else {
      setExpandedOrder(orderId);
    }
  };

  const getOrderProgress = (status) => {
    const steps = [
      { id: 'pending', label: 'Order Placed', icon: 'fas fa-shopping-cart' },
      { id: 'processing', label: 'Processing', icon: 'fas fa-cog' },
      { id: 'shipped', label: 'Shipped', icon: 'fas fa-shipping-fast' },
      { id: 'delivered', label: 'Delivered', icon: 'fas fa-check-circle' }
    ];
    
    const currentIndex = steps.findIndex(step => step.id === status?.toLowerCase());
    
    return steps.map((step, index) => ({
      ...step,
      active: index <= currentIndex,
      current: index === currentIndex
    }));
  };

  if (loading) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '100px' }}>
        <div className="spinner"></div>
        <p>Loading orders...</p>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Order History</h1>
          <p className="page-subtitle">Your past purchases and orders</p>
        </div>
        <div className="action-buttons">
          <button 
            className="btn btn-secondary"
            onClick={fetchOrders}
          >
            <i className="fas fa-sync-alt"></i> Refresh
          </button>
        </div>
      </div>

      {error && (
        <div className="error-message">
          <i className="fas fa-exclamation-circle"></i>
          {error}
        </div>
      )}

      {orders.length === 0 ? (
        <div className="empty-orders">
          <i className="fas fa-clipboard-list"></i>
          <h2>No Orders Yet</h2>
          <p>Your order history will appear here once you make a purchase.</p>
          <button 
            className="btn btn-primary"
            onClick={() => navigate('/')}
          >
            <i className="fas fa-shopping-bag"></i> Start Shopping
          </button>
        </div>
      ) : (
        <div className="orders-container">
          {orders.map((order) => (
            <div key={order._id} className="order-card">
              <div className="order-header">
                <div className="order-main-info">
                  <div>
                    <h3>
                      Order #{order._id.slice(-8).toUpperCase()}
                      {order.paymentMethod && (
                        <span className="payment-method-badge">
                          <i className={`fas ${
                            order.paymentMethod === 'Razorpay' ? 'fa-shield-alt' : 
                            order.paymentMethod === 'Credit Card' ? 'fa-credit-card' : 
                            'fa-money-bill'
                          }`}></i>
                          {order.paymentMethod}
                        </span>
                      )}
                    </h3>
                    <p className="order-date">
                      <i className="fas fa-calendar-alt"></i> 
                      {formatDate(order.createdAt)}
                    </p>
                  </div>
                  
                  <div className="order-status-section">
                    <div className="status-badges">
                      <span 
                        className="status-badge order-status"
                        style={{ 
                          backgroundColor: getStatusColor(order.status),
                          color: 'white'
                        }}
                      >
                        <i className="fas fa-box"></i>
                        {getStatusText(order.status)}
                      </span>
                      
                      {order.paymentStatus && (
                        <span 
                          className="status-badge payment-status"
                          style={{ 
                            backgroundColor: getPaymentStatusColor(order.paymentStatus),
                            color: 'white'
                          }}
                        >
                          <i className="fas fa-money-check-alt"></i>
                          {getPaymentStatusText(order.paymentStatus)}
                        </span>
                      )}
                    </div>
                    
                    <div className="order-total-section">
                      <span className="order-total">${order.total?.toFixed(2) || '0.00'}</span>
                      <button 
                        className="toggle-details-btn"
                        onClick={() => toggleOrderDetails(order._id)}
                      >
                        <i className={`fas fa-chevron-${expandedOrder === order._id ? 'up' : 'down'}`}></i>
                        {expandedOrder === order._id ? 'Show Less' : 'View Details'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Order Progress Bar */}
              <div className="order-progress">
                {getOrderProgress(order.status).map((step) => (
                  <div key={step.id} className={`progress-step ${step.active ? 'active' : ''} ${step.current ? 'current' : ''}`}>
                    <div className="step-icon">
                      <i className={step.icon}></i>
                    </div>
                    <div className="step-label">{step.label}</div>
                  </div>
                ))}
              </div>

              {expandedOrder === order._id && (
                <div className="order-details-expanded">
                  {/* Items List */}
                  <div className="order-items-expanded">
                    <h4>
                      <i className="fas fa-boxes"></i>
                      Items ({order.items?.length || 0})
                    </h4>
                    <div className="items-list-expanded">
                      {order.items?.map((item, index) => (
                        <div key={index} className="order-item-expanded">
                          <div className="order-item-image-expanded">
                            <img 
                              src={item.image || 'https://images.unsplash.com/photo-1550745165-9bc0b252726f'} 
                              alt={item.name} 
                              onClick={() => navigate(`/product/${item.productId}`)}
                            />
                          </div>
                          <div className="order-item-details-expanded">
                            <h5 onClick={() => navigate(`/product/${item.productId}`)}>
                              {item.name}
                            </h5>
                            <div className="item-specs">
                              <p><strong>Price:</strong> ${item.price?.toFixed(2)} each</p>
                              <p><strong>Quantity:</strong> {item.quantity}</p>
                              <p><strong>Subtotal:</strong> ${(item.price * item.quantity)?.toFixed(2)}</p>
                            </div>
                            <button 
                              className="btn btn-small btn-secondary"
                              onClick={() => {
                                const existingCart = JSON.parse(localStorage.getItem('cart') || '[]');
                                const existingItemIndex = existingCart.findIndex(cartItem => 
                                  cartItem.productId === item.productId
                                );
                                
                                if (existingItemIndex > -1) {
                                  existingCart[existingItemIndex].quantity += 1;
                                } else {
                                  existingCart.push({
                                    productId: item.productId,
                                    name: item.name,
                                    price: item.price,
                                    quantity: 1,
                                    image: item.image
                                  });
                                }
                                
                                localStorage.setItem('cart', JSON.stringify(existingCart));
                                alert(`${item.name} added to cart!`);
                              }}
                            >
                              <i className="fas fa-cart-plus"></i> Add to Cart
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Shipping & Payment Info */}
                  <div className="order-info-grid">
                    <div className="info-card shipping-info">
                      <h5><i className="fas fa-shipping-fast"></i> Shipping Address</h5>
                      {order.shippingAddress ? (
                        <div className="address-details">
                          <p><strong>{order.shippingAddress.fullName}</strong></p>
                          <p>{order.shippingAddress.address}</p>
                          <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}</p>
                          <p><i className="fas fa-phone"></i> {order.shippingAddress.phone}</p>
                          <p><i className="fas fa-envelope"></i> {order.shippingAddress.email}</p>
                        </div>
                      ) : (
                        <p>No shipping address recorded</p>
                      )}
                    </div>

                    <div className="info-card payment-info">
                      <h5><i className="fas fa-credit-card"></i> Payment Information</h5>
                      <div className="payment-details">
                        <p><strong>Method:</strong> {order.paymentMethod || 'Not specified'}</p>
                        <p><strong>Status:</strong> 
                          <span className={`payment-status-badge ${order.paymentStatus}`}>
                            {getPaymentStatusText(order.paymentStatus)}
                          </span>
                        </p>
                        {order.paymentId && (
                          <p><strong>Payment ID:</strong> 
                            <span className="payment-id">{order.paymentId}</span>
                          </p>
                        )}
                        {order.orderId && (
                          <p><strong>Order ID:</strong> 
                            <span className="order-id">{order.orderId}</span>
                          </p>
                        )}
                        <p><strong>Amount:</strong> ${order.total?.toFixed(2) || '0.00'}</p>
                        <p><strong>Date:</strong> {formatDateShort(order.createdAt)}</p>
                      </div>
                    </div>
                  </div>

                  {/* Order Summary */}
                  <div className="order-summary">
                    <h5><i className="fas fa-receipt"></i> Order Summary</h5>
                    <div className="summary-details">
                      <div className="summary-row">
                        <span>Subtotal</span>
                        <span>${(order.items?.reduce((sum, item) => sum + (item.price * item.quantity), 0) || 0).toFixed(2)}</span>
                      </div>
                      <div className="summary-row">
                        <span>Shipping</span>
                        <span>$9.99</span>
                      </div>
                      <div className="summary-row">
                        <span>Tax</span>
                        <span>${(order.total * 0.08 || 0).toFixed(2)}</span>
                      </div>
                      <div className="summary-row total">
                        <span>Total</span>
                        <span>${order.total?.toFixed(2) || '0.00'}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="order-actions-expanded">
                    {order.status === 'processing' && (
                      <button 
                        className="btn btn-danger"
                        onClick={() => handleCancelOrder(order._id)}
                        disabled={cancellingOrder === order._id}
                      >
                        {cancellingOrder === order._id ? (
                          <>
                            <i className="fas fa-spinner fa-spin"></i> Cancelling...
                          </>
                        ) : (
                          <>
                            <i className="fas fa-times"></i> Cancel Order
                          </>
                        )}
                      </button>
                    )}
                    
                    {order.status === 'delivered' && (
                      <button 
                        className="btn btn-success"
                        onClick={() => alert('Review feature would open here')}
                      >
                        <i className="fas fa-star"></i> Write a Review
                      </button>
                    )}
                    
                    <button 
                      className="btn btn-primary"
                      onClick={() => handleReorder(order)}
                    >
                      <i className="fas fa-redo"></i> Reorder All Items
                    </button>
                    
                    <button 
                      className="btn btn-secondary"
                      onClick={() => {
                        // Print order details
                        window.print();
                      }}
                    >
                      <i className="fas fa-print"></i> Print Invoice
                    </button>
                    
                    <button 
                      className="btn btn-secondary"
                      onClick={() => alert(`Need help with order ${order._id}? Contact support.`)}
                    >
                      <i className="fas fa-headset"></i> Get Help
                    </button>
                  </div>
                </div>
              )}

              <div className="order-footer">
                <div className="order-actions">
                  <button 
                    className="btn btn-secondary"
                    onClick={() => toggleOrderDetails(order._id)}
                  >
                    <i className="fas fa-eye"></i>
                    {expandedOrder === order._id ? 'Show Less' : 'View Details'}
                  </button>
                  
                  {order.status === 'processing' && (
                    <button 
                      className="btn btn-danger"
                      onClick={() => handleCancelOrder(order._id)}
                      disabled={cancellingOrder === order._id}
                    >
                      {cancellingOrder === order._id ? (
                        <>
                          <i className="fas fa-spinner fa-spin"></i> Cancelling...
                        </>
                      ) : (
                        <>
                          <i className="fas fa-times"></i> Cancel Order
                        </>
                      )}
                    </button>
                  )}
                  
                  <button 
                    className="btn btn-primary"
                    onClick={() => handleReorder(order)}
                  >
                    <i className="fas fa-redo"></i> Reorder
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderHistoryPage;