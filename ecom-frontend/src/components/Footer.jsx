import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        {/* Top Section */}
        <div className="footer-top">
          <div className="footer-brand">
            <div className="logo">
              <div className="logo-icon"></div>
              Y<span>OLO</span>GEARS
            </div>
            <p className="footer-description">
              Premium gaming gear and electronics store. 
              Experience the future of gaming with our curated collection.
            </p>
            <div className="social-links">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <i className="fab fa-youtube"></i>
              </a>
              <a href="https://discord.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <i className="fab fa-discord"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-links">
            <div className="link-group">
              <h4>Shop</h4>
              <ul>
                <li><Link to="/">All Products</Link></li>
                <li><Link to="/">New Arrivals</Link></li>
                <li><Link to="/">Best Sellers</Link></li>
                <li><Link to="/">Special Offers</Link></li>
                <li><Link to="/">Gaming Bundles</Link></li>
              </ul>
            </div>

            <div className="link-group">
              <h4>Categories</h4>
              <ul>
                <li><Link to="/?category=Controllers">Controllers</Link></li>
                <li><Link to="/?category=Headsets">Headsets</Link></li>
                <li><Link to="/?category=Keyboards">Keyboards</Link></li>
                <li><Link to="/?category=Mouse">Mice</Link></li>
                <li><Link to="/?category=Consoles">Consoles</Link></li>
              </ul>
            </div>

            <div className="link-group">
              <h4>Support</h4>
              <ul>
                <li><Link to="/orders">Order Tracking</Link></li>
                <li><Link to="/">FAQ</Link></li>
                <li><Link to="/">Shipping Info</Link></li>
                <li><Link to="/">Returns & Refunds</Link></li>
                <li><Link to="/">Contact Us</Link></li>
              </ul>
            </div>

            <div className="link-group">
              <h4>Company</h4>
              <ul>
                <li><Link to="/">About Us</Link></li>
                <li><Link to="/">Careers</Link></li>
                <li><Link to="/">Privacy Policy</Link></li>
                <li><Link to="/">Terms of Service</Link></li>
                <li><Link to="/admindashboard">Admin Dashboard</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Middle Section - Newsletter */}
        <div className="footer-middle">
          <div className="newsletter">
            <h4>Stay Updated</h4>
            <p>Subscribe to get special offers, free giveaways, and gaming tips!</p>
            <form className="newsletter-form">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="newsletter-input"
              />
              <button type="submit" className="newsletter-btn">
                <i className="fas fa-paper-plane"></i> Subscribe
              </button>
            </form>
          </div>

          <div className="payment-methods">
            <h4>Secure Payment</h4>
            <div className="payment-icons">
              <i className="fab fa-cc-visa" title="Visa"></i>
              <i className="fab fa-cc-mastercard" title="Mastercard"></i>
              <i className="fab fa-cc-amex" title="American Express"></i>
              <i className="fab fa-cc-paypal" title="PayPal"></i>
              <i className="fas fa-credit-card" title="Credit Card"></i>
              <i className="fas fa-university" title="Bank Transfer"></i>
            </div>
            <p className="secure-text">
              <i className="fas fa-shield-alt"></i> 100% Secure Payment
            </p>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="footer-bottom">
          <div className="copyright">
            <p>&copy; {currentYear} Ecom Site. All rights reserved.</p>
            <p className="footer-disclaimer">
              All product names, logos, and brands are property of their respective owners.
            </p>
          </div>

          <div className="footer-stats">
            <div className="stat-item">
              <i className="fas fa-shipping-fast"></i>
              <span>Free Shipping Over $99</span>
            </div>
            <div className="stat-item">
              <i className="fas fa-undo"></i>
              <span>30-Day Returns</span>
            </div>
            <div className="stat-item">
              <i className="fas fa-headset"></i>
              <span>24/7 Support</span>
            </div>
            <div className="stat-item">
              <i className="fas fa-shield-alt"></i>
              <span>2-Year Warranty</span>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button 
        className="back-to-top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <i className="fas fa-chevron-up"></i>
      </button>
    </footer>
  );
};

export default Footer;