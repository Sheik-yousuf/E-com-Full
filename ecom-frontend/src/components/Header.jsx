// 

import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

const Header = ({ user, onLogout, onLoginClick }) => {
  const navigate = useNavigate();

  const cartItems = JSON.parse(localStorage.getItem('cart') || '[]');
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="admin-header">
     <div className="logo" onClick={() => navigate('/')}>
    <span className="logo-y">Y</span>
    <span className="logo-rest">OLO</span>
  </div>
      
      <div className="admin-nav">
        <NavLink 
          to="/" 
          className={({ isActive }) => 
            `nav-item ${isActive ? 'active' : ''}`
          }
          end
        >
          <i className="fas fa-home"></i>
          <span>home</span>
        </NavLink>
        
        {user ? (
          <>
            <div className="nav-item" onClick={onLogout}>
              <i className="fas fa-sign-out-alt"></i>
              <span>logout</span>
            </div>
            <NavLink 
  to="/admin-dashboard"
  className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
>
  <i className="fas fa-tachometer-alt"></i>
  <span>dashboard</span>
</NavLink>
          </>
        ) : (
          <div className="nav-item" onClick={onLoginClick}>
            <i className="fas fa-sign-in-alt"></i>
            <span>login</span>
          </div>
        )}
        
        <NavLink 
          to="/cart" 
          className={({ isActive }) => 
            `nav-item ${isActive ? 'active' : ''}`
          }
        >
          <i className="fas fa-shopping-cart"></i>
          <span>cart</span>
          {cartCount > 0 && (
            <span className="cart-badge">{cartCount}</span>
          )}
        </NavLink>
        
        <div className="user-info">
          <div className="avatar">
            <i className="fas fa-user"></i>
          </div>
          <div>
            <div>{user ? user.name : 'Guest User'}</div>
            <div style={{fontSize: '0.8rem', color: '#aaa'}}>
              {user ? 'Customer' : 'Please login'}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;