import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

export default function Offers() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOffers = async () => {
      try {
        // Fetch all products, then filter client-side for discounted ones
        const res = await axios.get('http://localhost:5000/api/v1/products?limit=50');
        if (res.data && res.data.success) {
          const discounted = res.data.products.filter(
            (p) => p.discountPrice && p.discountPrice < p.price
          );
          setProducts(discounted);
        }
      } catch (err) {
        console.error('Error loading offers:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchOffers();
  }, []);

  return (
    <div className="container py-4 pb-5">
      {/* Header */}
      <div className="text-center mb-5">
        <div
          className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
          style={{
            width: '70px',
            height: '70px',
            background: 'linear-gradient(135deg, #ef4444, #f97316)',
            boxShadow: '0 8px 30px rgba(239,68,68,0.3)',
          }}
        >
          <i className="bi bi-fire text-white" style={{ fontSize: '2rem' }}></i>
        </div>
        <h2 className="fw-bold mb-2">
          Hot Deals & Offers <span className="badge-hot ms-2" style={{ fontSize: '0.9rem' }}>🔥 Live</span>
        </h2>
        <p className="text-muted col-md-6 mx-auto">
          Grab these limited-time deals before they're gone! All products below are on special discount.
        </p>
      </div>

      {/* Offer Banner */}
      <div
        className="rounded-4 p-4 mb-5 text-white position-relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #4f46e5, #7c3aed, #a855f7)',
          boxShadow: '0 10px 40px rgba(79,70,229,0.25)',
        }}
      >
        <div className="position-absolute opacity-25" style={{ width: '200px', height: '200px', borderRadius: '50%', background: 'white', top: '-60px', right: '-40px' }}></div>
        <div className="position-absolute opacity-10" style={{ width: '150px', height: '150px', borderRadius: '50%', background: 'white', bottom: '-40px', left: '20px' }}></div>
        <div className="row align-items-center position-relative z-1">
          <div className="col-md-8">
            <h3 className="fw-bold mb-2">🎉 Mega Summer Sale — Up to 50% Off!</h3>
            <p className="mb-0 opacity-75">Save big on electronics, fashion, accessories, and home decor. Limited stock available.</p>
          </div>
          <div className="col-md-4 text-md-end mt-3 mt-md-0">
            <span className="badge bg-white text-dark px-4 py-3 rounded-pill fw-bold" style={{ fontSize: '1.1rem' }}>
              {products.length} Deals Live
            </span>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      {loading ? (
        <div className="row g-4">
          {[...Array(8)].map((_, idx) => (
            <div key={idx} className="col-lg-3 col-md-4 col-sm-6 col-12">
              <div className="card border-0 shadow-sm rounded-4 overflow-hidden" style={{ minHeight: '320px' }}>
                <div style={{ height: '220px', animation: 'skeleton-loading 1.5s infinite ease-in-out' }}></div>
                <div className="card-body p-3">
                  <div className="mb-2" style={{ height: '14px', width: '50%', animation: 'skeleton-loading 1.5s infinite ease-in-out' }}></div>
                  <div style={{ height: '20px', width: '70%', animation: 'skeleton-loading 1.5s infinite ease-in-out' }}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-5 bg-white rounded-4 shadow-sm p-5">
          <i className="bi bi-tag text-muted display-1 mb-3"></i>
          <h4 className="fw-bold">No Offers Available Right Now</h4>
          <p className="text-muted">Check back soon for exciting deals and discounts!</p>
        </div>
      ) : (
        <div className="row g-4">
          {products.map((product) => (
            <div key={product._id} className="col-lg-3 col-md-4 col-sm-6 col-12">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}

      <style>{`
        @keyframes skeleton-loading {
          0% { background-color: #e2e8f0; }
          50% { background-color: #f1f5f9; }
          100% { background-color: #e2e8f0; }
        }
      `}</style>
    </div>
  );
}
