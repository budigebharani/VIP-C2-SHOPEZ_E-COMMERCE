import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cart, updateCartQuantity, removeFromCart, getCartTotals, loading } = useCart();
  const navigate = useNavigate();

  const { subtotal } = getCartTotals();
  const shippingPrice = subtotal > 500 || subtotal === 0 ? 0.0 : 40.00;
  const taxPrice = subtotal * 0.08; // 8% sales tax estimate
  const totalPrice = subtotal + shippingPrice + taxPrice;

  const handleQtyChange = (productId, e) => {
    const qty = parseInt(e.target.value, 10);
    if (qty > 0) {
      updateCartQuantity(productId, qty);
    }
  };

  const handleCheckout = () => {
    navigate('/checkout'); // Leads to Phase 7 checkout page!
  };

  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <div className="container py-5 text-center">
        <div className="py-5 bg-white rounded-4 shadow-sm border p-4 col-md-6 mx-auto">
          <i className="bi bi-cart-x text-muted display-1 mb-3"></i>
          <h3 className="fw-bold">Your Cart is Empty</h3>
          <p className="text-muted small mb-4">You haven't added any products to your shopping cart yet. Discover hot deals and add items today!</p>
          <Link to="/shop" className="btn btn-primary px-4 py-2.5" style={{ borderRadius: '8px' }}>
            Browse Catalog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-4">Shopping Cart</h2>

      <div className="row g-4">
        {/* Left Side: Cart Items List */}
        <div className="col-lg-8 col-12">
          <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
            <div className="table-responsive">
              <table className="table align-middle">
                <thead>
                  <tr className="text-muted small">
                    <th>Product</th>
                    <th className="text-center">Price</th>
                    <th className="text-center">Quantity</th>
                    <th className="text-center">Total</th>
                    <th className="text-center">Remove</th>
                  </tr>
                </thead>
                <tbody>
                  {cart.items.map((item) => {
                    if (!item.product) return null;
                    const { _id, name, price, discountPrice, images, stock } = item.product;
                    const itemPrice = discountPrice || price;
                    const itemTotal = itemPrice * item.quantity;

                    return (
                      <tr key={_id}>
                        {/* Column Product Detail */}
                        <td>
                          <div className="d-flex align-items-center">
                            <img
                              src={images[0]?.url}
                              alt={name}
                              className="rounded object-fit-cover me-3"
                              style={{ width: '60px', height: '60px' }}
                            />
                            <div>
                              <Link to={`/product/${_id}`} className="text-decoration-none text-dark fw-semibold small d-block hover-indigo" style={{ maxWidth: '220px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                {name}
                              </Link>
                              <span className="text-muted small" style={{ fontSize: '0.75rem' }}>Brand: {item.product.brand}</span>
                            </div>
                          </div>
                        </td>

                        {/* Column Single Price */}
                        <td className="text-center fw-semibold small">
                          ₹{itemPrice.toFixed(2)}
                        </td>

                        {/* Column Quantity Dropdown */}
                        <td className="text-center">
                          <select
                            className="form-select form-select-sm bg-light text-center mx-auto"
                            value={item.quantity}
                            onChange={(e) => handleQtyChange(_id, e)}
                            style={{ maxWidth: '80px', borderRadius: '6px' }}
                            disabled={loading}
                          >
                            {[...Array(Math.min(stock, 10))].map((_, idx) => (
                              <option key={idx + 1} value={idx + 1}>
                                {idx + 1}
                              </option>
                            ))}
                          </select>
                        </td>

                        {/* Column Line Total */}
                        <td className="text-center fw-bold text-dark small">
                          ₹{itemTotal.toFixed(2)}
                        </td>

                        {/* Column Delete Action */}
                        <td className="text-center">
                          <button
                            onClick={() => removeFromCart(_id)}
                            className="btn btn-sm btn-outline-danger border-0 rounded-circle"
                            title="Remove item"
                            disabled={loading}
                          >
                            <i className="bi bi-trash3-fill"></i>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Side: Order Summary */}
        <div className="col-lg-4 col-12">
          <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
            <h5 className="fw-bold mb-4">Order Summary</h5>

            <div className="d-flex justify-content-between mb-2 small">
              <span className="text-muted">Subtotal</span>
              <span className="fw-semibold text-dark">₹{subtotal.toFixed(2)}</span>
            </div>

            <div className="d-flex justify-content-between mb-2 small">
              <span className="text-muted">Estimated Tax (8%)</span>
              <span className="fw-semibold text-dark">₹{taxPrice.toFixed(2)}</span>
            </div>

            <div className="d-flex justify-content-between mb-3 small">
              <span className="text-muted">Shipping Charges</span>
              <span className="fw-semibold text-dark">
                {shippingPrice === 0 ? 'FREE' : `₹${shippingPrice.toFixed(2)}`}
              </span>
            </div>

            {shippingPrice > 0 && (
              <div className="alert alert-warning border-0 p-2.5 small mb-4 text-warning-emphasis" style={{ borderRadius: '8px', fontSize: '0.75rem' }}>
                <i className="bi bi-info-circle me-1"></i> Add <strong>₹{(500 - subtotal).toFixed(2)}</strong> more for <strong>FREE shipping</strong>!
              </div>
            )}

            <hr className="my-3" />

            <div className="d-flex justify-content-between mb-4">
              <strong className="text-dark">Grand Total</strong>
              <strong className="fs-5 text-indigo" style={{ color: 'var(--primary-color)' }}>₹{totalPrice.toFixed(2)}</strong>
            </div>

            {/* Checkout Button */}
            <button
              onClick={handleCheckout}
              className="btn btn-primary w-100 py-2.5 rounded-3 fw-bold"
              style={{ fontSize: '0.95rem' }}
              disabled={loading}
            >
              Checkout Order <i className="bi bi-arrow-right-short ms-1"></i>
            </button>

            <Link to="/shop" className="btn btn-link text-decoration-none text-center d-block small mt-3" style={{ color: 'var(--text-muted)' }}>
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
      
      <style>{`
        .hover-indigo:hover {
          color: var(--primary-color) !important;
        }
      `}</style>
    </div>
  );
}
