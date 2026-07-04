import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isWishlisted } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [quantity, setQuantity] = useState(1);

  // Fetch single product details on load
  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        setLoading(true);
        setError('');
        const res = await axios.get(`http://localhost:5000/api/v1/products/${id}`);
        if (res.data && res.data.success) {
          setProduct(res.data.product);
        }
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.error || 'Failed to fetch product information');
      } finally {
        setLoading(false);
      }
    };

    fetchProductDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary my-5" role="status" style={{ width: '3rem', height: '3rem' }}>
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container py-5 text-center">
        <div className="alert alert-danger border-0 p-4 rounded-4 col-md-6 mx-auto">
          <i className="bi bi-exclamation-triangle-fill display-4 mb-3"></i>
          <h4>Error Loading Product</h4>
          <p className="small mb-4">{error || 'The requested product listing does not exist in our catalog.'}</p>
          <Link to="/shop" className="btn btn-outline-danger px-4" style={{ borderRadius: '8px' }}>
            Back to Catalog
          </Link>
        </div>
      </div>
    );
  }

  const { name, description, price, discountPrice, images, stock, brand, ratings, numReviews, category } = product;
  const originalPrice = price;
  const currentPrice = discountPrice || price;
  const hasDiscount = discountPrice && discountPrice < price;
  const favorited = isWishlisted(product._id);

  const handleAddToCart = () => {
    addToCart(product._id, quantity);
  };

  const handleWishlistToggle = () => {
    toggleWishlist(product._id);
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
    <div className="container py-5">
      {/* Breadcrumbs */}
      <nav aria-label="breadcrumb" className="mb-4">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><Link to="/" className="text-decoration-none">Home</Link></li>
          <li className="breadcrumb-item"><Link to="/shop" className="text-decoration-none">Shop</Link></li>
          <li className="breadcrumb-item active" aria-current="page">{name}</li>
        </ol>
      </nav>

      {/* Main product columns */}
      <div className="row g-5">
        {/* Left Side: Product Showcase Images */}
        <div className="col-lg-6 col-12">
          <div className="card border-0 shadow-sm overflow-hidden bg-white p-3 rounded-4">
            <img
              src={images[0]?.url}
              alt={name}
              className="img-fluid rounded-3 object-fit-cover w-100"
              style={{ maxHeight: '480px' }}
            />
          </div>
        </div>

        {/* Right Side: Product Details & Purchase Form */}
        <div className="col-lg-6 col-12">
          {/* Category Tag */}
          <span className="text-uppercase tracking-wider fw-bold text-indigo mb-2 d-block" style={{ fontSize: '0.8rem', color: 'var(--primary-color)' }}>
            {category?.name || 'Catalog Item'}
          </span>

          {/* Title & Brand */}
          <h2 className="fw-bold mb-2 text-dark">{name}</h2>
          <span className="text-muted small d-block mb-3">Brand: <strong className="text-dark">{brand}</strong></span>

          {/* Ratings & reviews */}
          <div className="d-flex align-items-center mb-4">
            <div className="d-flex text-warning me-2" style={{ fontSize: '0.9rem' }}>{renderStars(ratings)}</div>
            <span className="text-muted small">({ratings.toFixed(1)} ratings from {numReviews} customer reviews)</span>
          </div>

          {/* Price Tag */}
          <div className="bg-light p-3 rounded-3 mb-4 d-inline-flex align-items-center gap-3">
            {hasDiscount ? (
              <>
                <span className="fs-3 fw-bold text-danger">₹{currentPrice.toFixed(2)}</span>
                <span className="text-muted text-decoration-line-through small">₹{originalPrice.toFixed(2)}</span>
                <span className="badge bg-danger">Save {Math.round(((originalPrice - currentPrice) / originalPrice) * 100)}%</span>
              </>
            ) : (
              <span className="fs-3 fw-bold text-dark">₹{originalPrice.toFixed(2)}</span>
            )}
          </div>

          {/* Description */}
          <div className="mb-4">
            <h6 className="fw-bold mb-2 text-dark">Product Description</h6>
            <p className="small text-muted">{description}</p>
          </div>

          <hr className="my-4" />

          {/* Action form */}
          {stock > 0 ? (
            <div className="d-flex flex-column gap-3">
              <div className="d-flex align-items-center gap-3">
                {/* Quantity select */}
                <div style={{ width: '120px' }}>
                  <label className="form-label small fw-semibold text-slate-700 mb-1">Quantity</label>
                  <select
                    className="form-select bg-light border-slate"
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value, 10))}
                    style={{ borderRadius: '8px' }}
                  >
                    {[...Array(Math.min(stock, 10))].map((_, i) => (
                      <option key={i + 1} value={i + 1}>
                        {i + 1}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Stock alert status badge */}
                <div className="pt-4">
                  <span className="badge bg-success-subtle text-success border border-success-subtle px-3 py-2 rounded-3 small">
                    <i className="bi bi-check-circle-fill me-1"></i> {stock} Items Available in Stock
                  </span>
                </div>
              </div>

              {/* Purchase Buttons */}
              <div className="d-flex gap-3 mt-3">
                <button
                  onClick={handleAddToCart}
                  className="btn btn-primary btn-lg flex-grow-1 py-3"
                  style={{ borderRadius: '10px', fontSize: '1rem' }}
                >
                  <i className="bi bi-cart-plus me-2"></i> Add to Shopping Cart
                </button>

                <button
                  onClick={handleWishlistToggle}
                  className={`btn btn-lg btn-outline-${favorited ? 'danger' : 'secondary'} px-3 d-flex align-items-center justify-content-center`}
                  style={{ borderRadius: '10px', width: '56px', height: '56px' }}
                  title={favorited ? 'Remove from Wishlist' : 'Add to Wishlist'}
                >
                  <i className={`bi ${favorited ? 'bi-heart-fill' : 'bi-heart'}`} style={{ fontSize: '1.2rem' }}></i>
                </button>
              </div>
            </div>
          ) : (
            /* Out of Stock banner */
            <div className="alert alert-danger border-0 p-3 rounded-3" style={{ borderRadius: '8px' }}>
              <i className="bi bi-exclamation-octagon-fill me-2"></i> This product is currently **Out of Stock** and cannot be ordered at this time.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
