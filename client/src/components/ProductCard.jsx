import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { toggleWishlist, isWishlisted, addToCart } = useCart();

  // Safely deconstruct product details with fallbacks
  const {
    _id = 'demo-id',
    name = 'Premium Leather Sneakers',
    price = 120,
    discountPrice = null,
    images = [{ url: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=600&auto=format&fit=crop' }],
    category = { name: 'General' },
    ratings = 4.0,
    numReviews = 0,
  } = product || {};

  const originalPrice = price;
  const currentPrice = discountPrice || price;
  const hasDiscount = discountPrice && discountPrice < price;
  const discountPercent = hasDiscount ? Math.round(((originalPrice - currentPrice) / originalPrice) * 100) : 0;

  const favorited = isWishlisted(_id);

  const handleWishlistToggle = (e) => {
    e.preventDefault(); // Stop navigation click events
    toggleWishlist(_id);
  };

  const handleAddToCart = (e) => {
    e.preventDefault(); // Stop navigation click events
    addToCart(_id, 1);
  };

  // Helper to render stars
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<i key={i} className="bi bi-star-fill text-warning me-1"></i>);
      } else if (i === fullStars + 1 && hasHalf) {
        stars.push(<i key={i} className="bi bi-star-half text-warning me-1"></i>);
      } else {
        stars.push(<i key={i} className="bi bi-star text-warning me-1"></i>);
      }
    }
    return stars;
  };

  return (
    <div className="card glass-card h-100 overflow-hidden position-relative">
      {/* Wishlist Toggle Heart */}
      <button
        onClick={handleWishlistToggle}
        className="btn position-absolute top-0 end-0 m-3 z-3 bg-white rounded-circle d-flex align-items-center justify-content-center shadow-sm"
        style={{ width: '38px', height: '38px', border: '1px solid rgba(0,0,0,0.05)', transition: 'var(--transition-smooth)' }}
        title={favorited ? 'Remove from Wishlist' : 'Add to Wishlist'}
      >
        <i className={`bi ${favorited ? 'bi-heart-fill text-danger' : 'bi-heart'} `} style={{ fontSize: '1.1rem' }}></i>
      </button>

      {/* Sale/Discount Badge */}
      {hasDiscount && (
        <span className="badge position-absolute top-0 start-0 m-3 z-3 bg-danger" style={{ borderRadius: '6px', fontSize: '0.8rem', fontWeight: '600' }}>
          -{discountPercent}% OFF
        </span>
      )}

      {/* Product Image Link */}
      <Link to={`/product/${_id}`} className="text-decoration-none text-dark d-block overflow-hidden bg-light" style={{ height: '240px' }}>
        <img
          src={images[0]?.url}
          alt={name}
          className="w-100 h-100 object-fit-cover product-img-zoom"
          style={{ transition: 'transform 0.5s ease' }}
        />
      </Link>

      {/* Card Content Body */}
      <div className="card-body d-flex flex-column p-4">
        {/* Category Label */}
        <span className="text-uppercase tracking-wider fw-bold text-indigo mb-1" style={{ fontSize: '0.75rem', letterSpacing: '0.5px', color: 'var(--primary-color)' }}>
          {category?.name}
        </span>

        {/* Product Title */}
        <Link to={`/product/${_id}`} className="text-decoration-none text-dark">
          <h6 className="card-title fw-semibold text-truncate-2 mb-2 hover-indigo" style={{ height: '40px', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
            {name}
          </h6>
        </Link>

        {/* Ratings Block */}
        <div className="d-flex align-items-center mb-3">
          <div className="d-flex small">{renderStars(ratings)}</div>
          <span className="text-muted small ms-2">({numReviews})</span>
        </div>

        {/* Pricing Block */}
        <div className="mt-auto d-flex align-items-end justify-content-between">
          <div className="d-flex flex-column">
            {hasDiscount ? (
              <>
                <span className="text-muted text-decoration-line-through small" style={{ fontSize: '0.85rem' }}>
                  ₹{originalPrice.toFixed(2)}
                </span>
                <span className="fw-bold text-danger fs-5" style={{ lineHeight: '1.2' }}>
                  ₹{currentPrice.toFixed(2)}
                </span>
              </>
            ) : (
              <span className="fw-bold text-dark fs-5">
                ₹{originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          {/* Add to Cart Action */}
          <button
            onClick={handleAddToCart}
            className="btn btn-primary d-flex align-items-center justify-content-center p-2 rounded-3"
            style={{ width: '40px', height: '40px' }}
            title="Add to Cart"
          >
            <i className="bi bi-bag-plus-fill" style={{ fontSize: '1.2rem' }}></i>
          </button>
        </div>
      </div>

      {/* Embed image hover styling */}
      <style>{`
        .product-img-zoom:hover {
          transform: scale(1.08);
        }
        .hover-indigo:hover {
          color: var(--primary-color) !important;
          transition: var(--transition-smooth);
        }
      `}</style>
    </div>
  );
}
