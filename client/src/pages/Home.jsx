import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);

  // States to track the backend connection status
  const [backendMessage, setBackendMessage] = useState('Connecting to backend server...');
  const [connectionStatus, setConnectionStatus] = useState('loading'); // 'loading', 'connected', 'error'

  // Fetch data on mount
  useEffect(() => {
    // 1. Fetch backend greeting test
    axios.get('http://localhost:5000/api/v1/test')
      .then((response) => {
        if (response.data && response.data.success) {
          setBackendMessage(response.data.message);
          setConnectionStatus('connected');
        } else {
          setBackendMessage('Connected to server, but received unexpected payload format.');
          setConnectionStatus('error');
        }
      })
      .catch((error) => {
        console.error('Backend connection error:', error);
        setBackendMessage('Cannot connect to backend. Make sure MongoDB and Node server (port 5000) are both running!');
        setConnectionStatus('error');
      });

    // 2. Fetch categories from backend database
    axios.get('http://localhost:5000/api/v1/categories')
      .then((res) => {
        if (res.data && res.data.success) {
          setCategories(res.data.categories.slice(0, 4)); // Limit to first 4 categories on Home Page
        }
      })
      .catch((err) => console.error('Error loading categories:', err));

    // 3. Fetch top 4 featured products from database
    axios.get('http://localhost:5000/api/v1/products?limit=4')
      .then((res) => {
        if (res.data && res.data.success) {
          setFeaturedProducts(res.data.products);
        }
      })
      .catch((err) => console.error('Error loading products:', err))
      .finally(() => setLoadingProducts(false));
  }, []);

  // Standard static fallback categories if DB is empty
  const fallbackCategories = [
    { name: 'Electronics', icon: 'bi-laptop', count: 340, bg: '#e0e7ff', color: '#4f46e5' },
    { name: 'Fashion', icon: 'bi-gender-ambiguous', count: 580, bg: '#fce7f3', color: '#db2777' },
    { name: 'Accessories', icon: 'bi-watch', count: 210, bg: '#fef3c7', color: '#d97706' },
    { name: 'Home Decor', icon: 'bi-house-heart', count: 150, bg: '#dcfce7', color: '#16a34a' },
  ];

  const renderCategories = categories.length > 0 ? categories : [];

  return (
    <div className="pb-5">
      {/* Dynamic API Connection Status Banner */}
      <div className="container mt-3">
        {connectionStatus === 'loading' && (
          <div className="alert alert-info border-0 shadow-sm d-flex align-items-center" role="alert" style={{ borderRadius: '12px' }}>
            <div className="spinner-border spinner-border-sm text-info me-3" role="status"></div>
            <div className="small fw-semibold text-info-emphasis">
              <i className="bi bi-arrow-repeat me-1 spin-icon"></i> {backendMessage}
            </div>
          </div>
        )}
        {connectionStatus === 'connected' && (
          <div className="alert alert-success border-0 shadow-sm d-flex align-items-center justify-content-between p-3" role="alert" style={{ borderRadius: '12px', background: 'rgba(209, 250, 229, 0.6)', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
            <div className="d-flex align-items-center">
              <span className="rounded-circle bg-success d-flex align-items-center justify-content-center p-1 me-3 text-white" style={{ width: '28px', height: '28px' }}>
                <i className="bi bi-database-check"></i>
              </span>
              <div>
                <strong className="text-success-emphasis d-block small">Full-Stack Server Connection Online</strong>
                <span className="text-muted small">{backendMessage}</span>
              </div>
            </div>
            <span className="badge bg-success px-2.5 py-1.5" style={{ fontSize: '0.75rem' }}>Backend Online</span>
          </div>
        )}
        {connectionStatus === 'error' && (
          <div className="alert alert-danger border-0 shadow-sm d-flex align-items-center justify-content-between p-3" role="alert" style={{ borderRadius: '12px', background: 'rgba(254, 226, 226, 0.6)', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
            <div className="d-flex align-items-center">
              <span className="rounded-circle bg-danger d-flex align-items-center justify-content-center p-1 me-3 text-white" style={{ width: '28px', height: '28px' }}>
                <i className="bi bi-database-exclamation"></i>
              </span>
              <div>
                <strong className="text-danger-emphasis d-block small">Backend Server Connection Failed</strong>
                <span className="text-muted small">{backendMessage}</span>
              </div>
            </div>
            <span className="badge bg-danger px-2.5 py-1.5" style={{ fontSize: '0.75rem' }}>Database / Node Offline</span>
          </div>
        )}
      </div>

      {/* 1. Hero Banner Section */}
      <section className="position-relative py-5 overflow-hidden mb-5" style={{ background: 'linear-gradient(135deg, #e0e7ff 0%, #f1f5f9 100%)', borderRadius: '0 0 40px 40px' }}>
        <div className="position-absolute bg-white rounded-circle opacity-50" style={{ width: '400px', height: '400px', top: '-100px', right: '-100px', filter: 'blur(80px)' }}></div>
        <div className="position-absolute rounded-circle opacity-25" style={{ width: '300px', height: '300px', bottom: '-50px', left: '-50px', backgroundColor: 'var(--primary-color)', filter: 'blur(80px)' }}></div>

        <div className="container position-relative z-1 py-4 py-lg-5">
          <div className="row align-items-center g-5">
            {/* Banner Text Content */}
            <div className="col-lg-6 text-center text-lg-start">
              <span className="badge px-3 py-2 bg-indigo text-white mb-3" style={{ backgroundColor: 'var(--primary-color)', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '600' }}>
                🎉 Mega Summer Carnival: Up to 50% Off!
              </span>
              <h1 className="display-4 fw-extrabold text-slate-900 mb-3" style={{ lineHeight: '1.2', letterSpacing: '-1px' }}>
                Discover Curated Quality, <br />
                Delivered <span style={{ color: 'var(--primary-color)' }}>ShopEZ</span>.
              </h1>
              <p className="fs-5 text-muted mb-4 pe-lg-4">
                Upgrade your lifestyle with our premium, high-quality collections of electronics, apparel, and home essentials. Free worldwide delivery on orders over ₹500.
              </p>
              <div className="d-flex flex-wrap justify-content-center justify-content-lg-start gap-3">
                <Link to="/shop" className="btn btn-primary btn-lg px-4 py-3">
                  Shop Catalog Now <i className="bi bi-arrow-right-short ms-1"></i>
                </Link>
                <Link to="/offers" className="btn btn-outline-primary btn-lg px-4 py-3">
                  Explore Hot Deals
                </Link>
              </div>
            </div>

            {/* Banner Hero Image */}
            <div className="col-lg-6">
              <div className="position-relative d-flex justify-content-center">
                <img
                  src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop"
                  alt="ShopEZ Store Promo Hero"
                  className="img-fluid rounded-4 shadow-lg object-fit-cover"
                  style={{ width: '85%', maxHeight: '420px', border: '8px solid white' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Value Propositions (Benefits Grid) */}
      <section className="container mb-5">
        <div className="row g-4 justify-content-center">
          {/* Benefit 1 */}
          <div className="col-md-3 col-sm-6">
            <div className="d-flex align-items-center p-3 bg-white rounded-3 shadow-sm border border-light">
              <div className="rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '48px', height: '48px', backgroundColor: '#eef2ff' }}>
                <i className="bi bi-truck text-primary fs-4" style={{ color: 'var(--primary-color)' }}></i>
              </div>
              <div>
                <h6 className="fw-bold mb-1" style={{ fontSize: '0.95rem' }}>Free Shipping</h6>
                <span className="text-muted small">On orders over ₹500</span>
              </div>
            </div>
          </div>

          {/* Benefit 2 */}
          <div className="col-md-3 col-sm-6">
            <div className="d-flex align-items-center p-3 bg-white rounded-3 shadow-sm border border-light">
              <div className="rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '48px', height: '48px', backgroundColor: '#ecfdf5' }}>
                <i className="bi bi-shield-check text-success fs-4"></i>
              </div>
              <div>
                <h6 className="fw-bold mb-1" style={{ fontSize: '0.95rem' }}>Secure Payment</h6>
                <span className="text-muted small">100% Protected Gateway</span>
              </div>
            </div>
          </div>

          {/* Benefit 3 */}
          <div className="col-md-3 col-sm-6">
            <div className="d-flex align-items-center p-3 bg-white rounded-3 shadow-sm border border-light">
              <div className="rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '48px', height: '48px', backgroundColor: '#fff7ed' }}>
                <i className="bi bi-arrow-counterclockwise text-warning fs-4"></i>
              </div>
              <div>
                <h6 className="fw-bold mb-1" style={{ fontSize: '0.95rem' }}>Easy Returns</h6>
                <span className="text-muted small">30-day return policy</span>
              </div>
            </div>
          </div>

          {/* Benefit 4 */}
          <div className="col-md-3 col-sm-6">
            <div className="d-flex align-items-center p-3 bg-white rounded-3 shadow-sm border border-light">
              <div className="rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '48px', height: '48px', backgroundColor: '#fdf2f8' }}>
                <i className="bi bi-headset text-danger fs-4" style={{ color: 'var(--secondary-color)' }}></i>
              </div>
              <div>
                <h6 className="fw-bold mb-1" style={{ fontSize: '0.95rem' }}>24/7 Support</h6>
                <span className="text-muted small">Dedicated support desk</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Browse Categories */}
      <section className="container mb-5">
        <div className="d-flex align-items-center justify-content-between mb-4">
          <div>
            <h2 className="h4 fw-bold mb-1">Browse Categories</h2>
            <p className="text-muted small mb-0">Find products based on collections</p>
          </div>
          <Link to="/shop" className="text-decoration-none fw-semibold small hover-underline" style={{ color: 'var(--primary-color)' }}>
            See All <i className="bi bi-arrow-right-short"></i>
          </Link>
        </div>

        <div className="row g-4">
          {renderCategories.length > 0 ? (
            renderCategories.map((cat) => (
              <div key={cat._id} className="col-lg-3 col-6">
                <Link to={`/shop?category=${cat._id}`} className="text-decoration-none">
                  <div className="p-4 rounded-4 shadow-sm border border-light text-center bg-white hover-up-card" style={{ transition: 'var(--transition-smooth)' }}>
                    <div className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '64px', height: '64px', backgroundColor: '#eef2ff' }}>
                      <i className="bi bi-tag-fill fs-3" style={{ color: 'var(--primary-color)' }}></i>
                    </div>
                    <h6 className="fw-bold text-dark mb-1">{cat.name}</h6>
                    <span className="text-muted small">View Products</span>
                  </div>
                </Link>
              </div>
            ))
          ) : (
            /* Fallback Categories when DB is unseeded */
            fallbackCategories.map((cat, idx) => (
              <div key={idx} className="col-lg-3 col-6">
                <Link to={`/shop`} className="text-decoration-none">
                  <div className="p-4 rounded-4 shadow-sm border border-light text-center bg-white hover-up-card" style={{ transition: 'var(--transition-smooth)' }}>
                    <div className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '64px', height: '64px', backgroundColor: cat.bg }}>
                      <i className={`bi ${cat.icon} fs-3`} style={{ color: cat.color }}></i>
                    </div>
                    <h6 className="fw-bold text-dark mb-1">{cat.name}</h6>
                    <span className="text-muted small">{cat.count}+ Products</span>
                  </div>
                </Link>
              </div>
            ))
          )}
        </div>
      </section>

      {/* 4. Featured Products Catalog */}
      <section className="container mb-5">
        <div className="d-flex align-items-center justify-content-between mb-4">
          <div>
            <h2 className="h4 fw-bold mb-1">Featured Products</h2>
            <p className="text-muted small mb-0">Handpicked items popular with our customers</p>
          </div>
          <Link to="/shop" className="text-decoration-none fw-semibold small hover-underline" style={{ color: 'var(--primary-color)' }}>
            View Catalog <i className="bi bi-arrow-right-short"></i>
          </Link>
        </div>

        {loadingProducts ? (
          <div className="row g-4 animate-pulse">
            {[...Array(4)].map((_, idx) => (
              <div key={idx} className="col-lg-3 col-md-6 col-sm-6 col-12">
                <div className="card glass-card border-0 shadow-sm overflow-hidden" style={{ minHeight: '340px' }}>
                  <div className="bg-light skeleton-item" style={{ height: '240px' }}></div>
                  <div className="card-body p-4">
                    <div className="bg-light skeleton-item mb-2" style={{ height: '14px', width: '40%' }}></div>
                    <div className="bg-light skeleton-item mb-3" style={{ height: '20px', width: '80%' }}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : featuredProducts.length === 0 ? (
          /* Notice box if admin hasn't created items yet */
          <div className="card border-0 shadow-sm text-center py-5 rounded-4 bg-white p-4">
            <i className="bi bi-basket text-muted display-2 mb-3"></i>
            <h5 className="fw-bold">No Products Seeded</h5>
            <p className="text-muted small col-md-6 mx-auto mb-0">The store database is connected but contains no products. Sign in as Admin to add items, or review Phase 5 test details!</p>
          </div>
        ) : (
          <div className="row g-4">
            {featuredProducts.map((product) => (
              <div key={product._id} className="col-lg-3 col-md-6 col-sm-6 col-12">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Hover styling rules */}
      <style>{`
        .hover-up-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.06) !important;
          border-color: rgba(79, 70, 229, 0.15) !important;
        }
        .hover-underline:hover {
          text-decoration: underline !important;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .spin-icon {
          display: inline-block;
          animation: spin 1.5s linear infinite;
        }
        @keyframes skeleton-loading {
          0% { background-color: #cbd5e1; }
          50% { background-color: #f1f5f9; }
          100% { background-color: #cbd5e1; }
        }
        .skeleton-item {
          animation: skeleton-loading 1.5s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
}
