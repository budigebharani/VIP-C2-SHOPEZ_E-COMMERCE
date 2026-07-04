import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="text-white mt-auto" style={{ backgroundColor: 'var(--dark-bg)' }}>
      {/* Main Footer Links Section */}
      <div className="container py-5">
        <div className="row g-4">
          {/* Brand Info */}
          <div className="col-lg-4 col-md-6">
            <h5 className="fw-bold mb-3 d-flex align-items-center text-white">
              <i className="bi bi-lightning-charge-fill me-2" style={{ color: 'var(--primary-color)' }}></i>
              Shop<span style={{ color: 'var(--primary-color)' }}>EZ</span>
            </h5>
            <p className="text-muted small pe-lg-4">
              Your ultimate destination for a seamless, fast, and secure online shopping experience. Explore premium brands and high-quality products today.
            </p>
            <div className="d-flex gap-3 mt-3">
              <a href="#" className="text-muted hover-white" title="Facebook"><i className="bi bi-facebook" style={{ fontSize: '1.2rem' }}></i></a>
              <a href="#" className="text-muted hover-white" title="Twitter"><i className="bi bi-twitter-x" style={{ fontSize: '1.2rem' }}></i></a>
              <a href="#" className="text-muted hover-white" title="Instagram"><i className="bi bi-instagram" style={{ fontSize: '1.2rem' }}></i></a>
              <a href="#" className="text-muted hover-white" title="LinkedIn"><i className="bi bi-linkedin" style={{ fontSize: '1.2rem' }}></i></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6 col-6">
            <h6 className="fw-bold mb-3 text-uppercase text-white" style={{ fontSize: '0.85rem', letterSpacing: '1px' }}>Quick Links</h6>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/" className="text-muted text-decoration-none small hover-white">Home</Link></li>
              <li className="mb-2"><Link to="/shop" className="text-muted text-decoration-none small hover-white">Shop Catalog</Link></li>
              <li className="mb-2"><Link to="/offers" className="text-muted text-decoration-none small hover-white">Hot Offers</Link></li>
              <li className="mb-2"><Link to="/about" className="text-muted text-decoration-none small hover-white">About Us</Link></li>
            </ul>
          </div>

          {/* Customer Help Desk */}
          <div className="col-lg-3 col-md-6 col-6">
            <h6 className="fw-bold mb-3 text-uppercase text-white" style={{ fontSize: '0.85rem', letterSpacing: '1px' }}>Help & Support</h6>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/orders/track" className="text-muted text-decoration-none small hover-white">Track Order</Link></li>
              <li className="mb-2"><Link to="/shipping-policy" className="text-muted text-decoration-none small hover-white">Shipping & Delivery</Link></li>
              <li className="mb-2"><Link to="/returns" className="text-muted text-decoration-none small hover-white">Returns & Refunds</Link></li>
              <li className="mb-2"><Link to="/faqs" className="text-muted text-decoration-none small hover-white">FAQs & Help</Link></li>
            </ul>
          </div>

          {/* Store Info */}
          <div className="col-lg-3 col-md-6">
            <h6 className="fw-bold mb-3 text-uppercase text-white" style={{ fontSize: '0.85rem', letterSpacing: '1px' }}>Contact Store</h6>
            <ul className="list-unstyled">
              <li className="mb-2 d-flex align-items-start text-muted small">
                <i className="bi bi-geo-alt me-2 mt-1"></i>
                123 E-Commerce Blvd, Tech City, NY 10001
              </li>
              <li className="mb-2 d-flex align-items-center text-muted small">
                <i className="bi bi-telephone me-2"></i>
                +1 (555) 123-4567
              </li>
              <li className="mb-2 d-flex align-items-center text-muted small">
                <i className="bi bi-envelope me-2"></i>
                support@shopez.com
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Divider */}
      <hr className="my-0 border-secondary opacity-25" />

      {/* Bottom Legal Copyright */}
      <div className="container py-4">
        <div className="row align-items-center justify-content-between g-2">
          <div className="col-md-6 text-center text-md-start">
            <span className="text-muted small">&copy; {currentYear} ShopEZ. All rights reserved. Designed with passion by your full-stack team.</span>
          </div>
          <div className="col-md-6 text-center text-md-end">
            <div className="d-inline-flex gap-3 text-muted small">
              <a href="#" className="text-muted text-decoration-none hover-white">Privacy Policy</a>
              <span>|</span>
              <a href="#" className="text-muted text-decoration-none hover-white">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>

      {/* Hover White Custom Style block */}
      <style>{`
        .hover-white:hover {
          color: #ffffff !important;
          transition: var(--transition-smooth);
        }
      `}</style>
    </footer>
  );
}
