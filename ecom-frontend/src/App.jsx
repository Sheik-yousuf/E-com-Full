// 
import React, { useState } from 'react';

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import Login from './pages/Login';
import CartPage from './pages/CartPage';
// import OrderHistoryPage from './pages/OrderHistoryPage';
import './App.css';
//import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderHistoryPage from './pages/OrderHistoryPage';
import AuthModal from './components/AuthModal';
import ProductDetail from './pages/ProductDetail';
import AdminDashboard from './pages/AdminDashboard';


function App() {
 const [showAuthModal, setShowAuthModal] = useState(false);
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setShowAuthModal(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <Router>
      <div className="App">
        {/* <Header /> */}
         <Header user={user} onLogout={handleLogout} onLoginClick={() => setShowAuthModal(true)} />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
           <Route path="/product/:id" element={<ProductDetail />} />
             <Route path="/cart" element={<CartPage />} />
          <Route path="/login" element={<Login />} />
               <Route path="/checkout" element={<CheckoutPage />} />
                   <Route path="/orders" element={<OrderHistoryPage />} />
          {/* <Route path="/cart" element={<CartPage />} />
          <Route path="/orders" element={<OrderHistoryPage />} /> */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        
         <AuthModal 
          show={showAuthModal} 
          onClose={() => setShowAuthModal(false)}
          onSuccess={handleLoginSuccess}
        />
      </div>
    </Router>
  );
}

export default App;