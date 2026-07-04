import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

export default function Wishlist() {
  const { wishlist } = useCart();

  if (wishlist.length === 0) {
    return (
      <div className="container py-5 text-center">
        <div className="py-5 bg-white rounded-4 shadow-sm border p-4 col-md-6 mx-auto">
          <i className="bi bi-heart-broken text-muted display-1 mb-3"></i>
          <h3 className="fw-bold">Your Wishlist is Empty</h3>
          <p className="text-muted small mb-4">You haven't saved any products to your wishlist yet. Browse the catalog and add items you love!</p>
          <Link to="/shop" className="btn btn-primary px-4 py-2.5" style={{ borderRadius: '8px' }}>
            Browse Catalog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <h2 className="fw-bold mb-1">My Wishlist</h2>
          <p className="text-muted small mb-0">Saved items you plan to buy later</p>
        </div>
        <span className="badge bg-indigo-subtle text-indigo px-3 py-2 text-dark rounded-3" style={{ fontSize: '0.8rem' }}>{wishlist.length} Items Saved</span>
      </div>

      <div className="row g-4">
        {wishlist.map((product) => (
          <div key={product._id} className="col-lg-3 col-md-4 col-sm-6 col-12">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}
