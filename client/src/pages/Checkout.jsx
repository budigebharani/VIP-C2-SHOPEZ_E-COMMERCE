import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Checkout() {
  const { cart, getCartTotals, fetchCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState(1); // 1=Address, 2=Payment, 3=Review
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Shipping address state
  const [address, setAddress] = useState({
    fullName: user?.name || '',
    phone: '',
    addressLine: '',
    city: '',
    state: '',
    pincode: '',
  });

  // Payment method state
  const [paymentMethod, setPaymentMethod] = useState('COD');

  // Redirect if not logged in
  if (!user) {
    return (
      <div className="container py-5 text-center">
        <div className="py-5 bg-white rounded-4 shadow-sm border p-4 col-md-6 mx-auto">
          <i className="bi bi-person-lock text-muted display-1 mb-3"></i>
          <h3 className="fw-bold">Please Login First</h3>
          <p className="text-muted">You need to be logged in to checkout.</p>
          <button onClick={() => navigate('/login')} className="btn btn-primary px-4 py-2 mt-2">
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  // Redirect if cart is empty
  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <div className="container py-5 text-center">
        <div className="py-5 bg-white rounded-4 shadow-sm border p-4 col-md-6 mx-auto">
          <i className="bi bi-cart-x text-muted display-1 mb-3"></i>
          <h3 className="fw-bold">Cart is Empty</h3>
          <p className="text-muted">Add items to your cart before checkout.</p>
          <button onClick={() => navigate('/shop')} className="btn btn-primary px-4 py-2 mt-2">
            Browse Shop
          </button>
        </div>
      </div>
    );
  }

  const { subtotal } = getCartTotals();
  const shippingPrice = subtotal > 500 ? 0 : 40;
  const taxPrice = parseFloat((subtotal * 0.08).toFixed(2));
  const totalPrice = parseFloat((subtotal + shippingPrice + taxPrice).toFixed(2));

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    // Phone: allow only digits
    if (name === 'phone') {
      const digitsOnly = value.replace(/\D/g, '').slice(0, 10);
      setAddress({ ...address, phone: digitsOnly });
      return;
    }
    // Pincode: allow only digits
    if (name === 'pincode') {
      const digitsOnly = value.replace(/\D/g, '').slice(0, 6);
      setAddress({ ...address, pincode: digitsOnly });
      return;
    }
    setAddress({ ...address, [name]: value });
  };

  const validateAddress = () => {
    const { fullName, phone, addressLine, city, state, pincode } = address;
    if (!fullName || !phone || !addressLine || !city || !state || !pincode) {
      setError('Please fill in all delivery address fields.');
      return false;
    }
    if (phone.length !== 10) {
      setError('Please enter a valid 10-digit phone number (digits only).');
      return false;
    }
    if (pincode.length < 5) {
      setError('Please enter a valid 6-digit pincode.');
      return false;
    }
    setError('');
    return true;
  };

  const goToPayment = () => {
    if (validateAddress()) setStep(2);
  };

  const goToReview = () => {
    setStep(3);
  };

  const handlePlaceOrder = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await axios.post(
        'http://localhost:5000/api/v1/orders',
        {
          shippingAddress: address,
          paymentMethod,
        },
        { withCredentials: true }
      );

      if (res.data.success) {
        // Refresh cart (now empty)
        await fetchCart();
        // Navigate to order confirmation
        navigate(`/order-success/${res.data.order._id}`);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Step indicator component
  const StepIndicator = () => (
    <div className="d-flex align-items-center justify-content-center mb-5 gap-0">
      {[
        { num: 1, label: 'Delivery Address', icon: 'bi-geo-alt' },
        { num: 2, label: 'Payment', icon: 'bi-credit-card' },
        { num: 3, label: 'Review & Place', icon: 'bi-check-circle' },
      ].map((s, idx) => (
        <React.Fragment key={s.num}>
          <div
            className="d-flex flex-column align-items-center"
            style={{ cursor: s.num < step ? 'pointer' : 'default', minWidth: '120px' }}
            onClick={() => s.num < step && setStep(s.num)}
          >
            <div
              className={`rounded-circle d-flex align-items-center justify-content-center mb-2 ${
                step >= s.num ? 'text-white' : 'text-muted bg-light border'
              }`}
              style={{
                width: '48px',
                height: '48px',
                background: step >= s.num
                  ? 'linear-gradient(135deg, var(--primary-color), #7c3aed)'
                  : undefined,
                transition: 'all 0.3s ease',
                boxShadow: step >= s.num ? '0 4px 15px rgba(79,70,229,0.3)' : 'none',
              }}
            >
              {step > s.num ? (
                <i className="bi bi-check-lg fs-5"></i>
              ) : (
                <i className={`bi ${s.icon} fs-5`}></i>
              )}
            </div>
            <span
              className={`small fw-semibold ${step >= s.num ? 'text-dark' : 'text-muted'}`}
              style={{ fontSize: '0.8rem' }}
            >
              {s.label}
            </span>
          </div>
          {idx < 2 && (
            <div
              className="flex-grow-0 mx-2"
              style={{
                width: '60px',
                height: '3px',
                backgroundColor: step > s.num ? 'var(--primary-color)' : '#e2e8f0',
                borderRadius: '2px',
                marginBottom: '28px',
                transition: 'background-color 0.3s ease',
              }}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <div className="container py-4 pb-5">
      <h2 className="fw-bold mb-1">Checkout</h2>
      <p className="text-muted small mb-4">Complete your order in 3 simple steps</p>

      <StepIndicator />

      {error && (
        <div className="alert alert-danger border-0 shadow-sm rounded-3 d-flex align-items-center mb-4" style={{ fontSize: '0.9rem' }}>
          <i className="bi bi-exclamation-triangle-fill me-2"></i> {error}
        </div>
      )}

      <div className="row g-4">
        {/* Left: Step Content */}
        <div className="col-lg-8">
          {/* STEP 1: Delivery Address */}
          {step === 1 && (
            <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
              <h5 className="fw-bold mb-1">
                <i className="bi bi-geo-alt-fill me-2" style={{ color: 'var(--primary-color)' }}></i>
                Delivery Address
              </h5>
              <p className="text-muted small mb-4">Where should we deliver your order?</p>

              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label small fw-semibold">Full Name *</label>
                  <input
                    type="text"
                    name="fullName"
                    className="form-control rounded-3 py-2"
                    placeholder="Enter full name"
                    value={address.fullName}
                    onChange={handleAddressChange}
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label small fw-semibold">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    className="form-control rounded-3 py-2"
                    placeholder="10-digit mobile number"
                    value={address.phone}
                    onChange={handleAddressChange}
                    maxLength={10}
                    pattern="[0-9]*"
                    inputMode="numeric"
                  />
                </div>
                <div className="col-12">
                  <label className="form-label small fw-semibold">Address Line *</label>
                  <textarea
                    name="addressLine"
                    className="form-control rounded-3 py-2"
                    placeholder="House no, Street, Locality, Landmark"
                    rows={3}
                    value={address.addressLine}
                    onChange={handleAddressChange}
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label small fw-semibold">City *</label>
                  <input
                    type="text"
                    name="city"
                    className="form-control rounded-3 py-2"
                    placeholder="City"
                    value={address.city}
                    onChange={handleAddressChange}
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label small fw-semibold">State *</label>
                  <input
                    type="text"
                    name="state"
                    className="form-control rounded-3 py-2"
                    placeholder="State"
                    value={address.state}
                    onChange={handleAddressChange}
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label small fw-semibold">Pincode *</label>
                  <input
                    type="text"
                    name="pincode"
                    className="form-control rounded-3 py-2"
                    placeholder="6-digit pincode"
                    value={address.pincode}
                    onChange={handleAddressChange}
                    maxLength={6}
                  />
                </div>
              </div>

              <div className="d-flex justify-content-end mt-4">
                <button onClick={goToPayment} className="btn btn-primary px-4 py-2 rounded-3">
                  Continue to Payment <i className="bi bi-arrow-right ms-1"></i>
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Payment Method */}
          {step === 2 && (
            <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
              <h5 className="fw-bold mb-1">
                <i className="bi bi-credit-card-2-front-fill me-2" style={{ color: 'var(--primary-color)' }}></i>
                Payment Method
              </h5>
              <p className="text-muted small mb-4">Confirm your payment method</p>

              <div className="d-flex flex-column gap-3">
                {/* COD Option - Only Option */}
                <label
                  className="d-flex align-items-center p-4 rounded-3 border border-primary shadow-sm"
                  style={{
                    cursor: 'pointer',
                    backgroundColor: 'rgba(79,70,229,0.04)',
                  }}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="COD"
                    checked={true}
                    readOnly
                    className="form-check-input me-3"
                    style={{ width: '20px', height: '20px' }}
                  />
                  <div className="rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '44px', height: '44px', backgroundColor: '#ecfdf5' }}>
                    <i className="bi bi-cash-stack text-success fs-5"></i>
                  </div>
                  <div>
                    <strong className="d-block">Cash on Delivery (COD)</strong>
                    <span className="text-muted small">Pay when your order arrives at your doorstep</span>
                  </div>
                  <span className="badge bg-success ms-auto px-3 py-2 rounded-pill">Selected</span>
                </label>
              </div>

              <div className="alert alert-success border-0 mt-4 d-flex align-items-center gap-2 small" style={{ borderRadius: '10px', background: 'rgba(209,250,229,0.5)' }}>
                <i className="bi bi-shield-check text-success"></i>
                <span>No online payment required. Pay securely when you receive your order.</span>
              </div>

              <div className="d-flex justify-content-between mt-4">
                <button onClick={() => setStep(1)} className="btn btn-outline-secondary px-4 py-2 rounded-3">
                  <i className="bi bi-arrow-left me-1"></i> Back
                </button>
                <button onClick={goToReview} className="btn btn-primary px-4 py-2 rounded-3">
                  Review Order <i className="bi bi-arrow-right ms-1"></i>
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Review & Place Order */}
          {step === 3 && (
            <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
              <h5 className="fw-bold mb-4">
                <i className="bi bi-clipboard-check-fill me-2" style={{ color: 'var(--primary-color)' }}></i>
                Review Your Order
              </h5>

              {/* Delivery Address Review */}
              <div className="bg-light rounded-3 p-3 mb-4">
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <h6 className="fw-bold small mb-0">
                    <i className="bi bi-geo-alt text-primary me-1"></i> Delivering To
                  </h6>
                  <button onClick={() => setStep(1)} className="btn btn-sm btn-outline-primary border-0 small py-0">
                    Change
                  </button>
                </div>
                <p className="mb-0 small">
                  <strong>{address.fullName}</strong> | {address.phone}<br />
                  {address.addressLine}<br />
                  {address.city}, {address.state} - {address.pincode}
                </p>
              </div>

              {/* Payment Method Review */}
              <div className="bg-light rounded-3 p-3 mb-4">
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <h6 className="fw-bold small mb-0">
                    <i className="bi bi-credit-card text-primary me-1"></i> Payment Method
                  </h6>
                  <button onClick={() => setStep(2)} className="btn btn-sm btn-outline-primary border-0 small py-0">
                    Change
                  </button>
                </div>
                <p className="mb-0 small">💵 Cash on Delivery — Pay when your order arrives</p>
              </div>

              {/* Order Items Review */}
              <h6 className="fw-bold small mb-3">
                <i className="bi bi-bag text-primary me-1"></i> Order Items ({cart.items.length})
              </h6>
              <div className="border rounded-3 overflow-hidden mb-4">
                {cart.items.map((item) => {
                  const p = item.product;
                  if (!p) return null;
                  const unitPrice = p.discountPrice && p.discountPrice < p.price ? p.discountPrice : p.price;
                  return (
                    <div key={p._id} className="d-flex align-items-center p-3 border-bottom" style={{ gap: '12px' }}>
                      <img
                        src={p.images?.[0]?.url || 'https://via.placeholder.com/60'}
                        alt={p.name}
                        className="rounded-3 object-fit-cover bg-light"
                        style={{ width: '55px', height: '55px' }}
                      />
                      <div className="flex-grow-1">
                        <span className="fw-semibold small d-block" style={{ lineHeight: 1.3 }}>{p.name}</span>
                        <span className="text-muted small">Qty: {item.quantity}</span>
                      </div>
                      <span className="fw-bold small text-dark">₹{(unitPrice * item.quantity).toFixed(2)}</span>
                    </div>
                  );
                })}
              </div>

              <div className="d-flex justify-content-between mt-3">
                <button onClick={() => setStep(2)} className="btn btn-outline-secondary px-4 py-2 rounded-3">
                  <i className="bi bi-arrow-left me-1"></i> Back
                </button>
                <button
                  onClick={handlePlaceOrder}
                  disabled={loading}
                  className="btn btn-success btn-lg px-5 py-2 rounded-3 d-flex align-items-center gap-2"
                  style={{ background: 'linear-gradient(135deg, #10b981, #059669)', border: 'none' }}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm"></span>
                      Placing Order...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-bag-check-fill"></i>
                      Place Order — ₹{totalPrice.toFixed(2)}
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right: Order Summary Sidebar */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm rounded-4 p-4 bg-white sticky-top" style={{ top: '90px' }}>
            <h6 className="fw-bold mb-3">
              <i className="bi bi-receipt me-1"></i> Price Details
            </h6>

            <div className="d-flex justify-content-between mb-2 small">
              <span className="text-muted">Items ({cart.items.reduce((a, i) => a + i.quantity, 0)})</span>
              <span className="fw-semibold">₹{subtotal.toFixed(2)}</span>
            </div>

            <div className="d-flex justify-content-between mb-2 small">
              <span className="text-muted">Tax (8% GST)</span>
              <span className="fw-semibold">₹{taxPrice.toFixed(2)}</span>
            </div>

            <div className="d-flex justify-content-between mb-3 small">
              <span className="text-muted">Delivery Charges</span>
              <span className={`fw-semibold ${shippingPrice === 0 ? 'text-success' : ''}`}>
                {shippingPrice === 0 ? 'FREE' : `₹${shippingPrice.toFixed(2)}`}
              </span>
            </div>

            {shippingPrice > 0 && (
              <div className="alert alert-info border-0 py-2 px-3 small mb-3" style={{ borderRadius: '8px', fontSize: '0.75rem' }}>
                <i className="bi bi-info-circle me-1"></i>
                Add <strong>₹{(500 - subtotal).toFixed(2)}</strong> more for <strong>FREE delivery</strong>
              </div>
            )}

            <hr className="my-2" />

            <div className="d-flex justify-content-between">
              <strong>Total Amount</strong>
              <strong className="fs-5" style={{ color: 'var(--primary-color)' }}>₹{totalPrice.toFixed(2)}</strong>
            </div>

            {/* Security badges */}
            <div className="mt-4 pt-3 border-top">
              <div className="d-flex align-items-center gap-2 mb-2 small text-muted">
                <i className="bi bi-shield-lock-fill text-success"></i>
                <span>Safe and Secure Payments</span>
              </div>
              <div className="d-flex align-items-center gap-2 mb-2 small text-muted">
                <i className="bi bi-arrow-counterclockwise text-warning"></i>
                <span>Easy 30-Day Returns</span>
              </div>
              <div className="d-flex align-items-center gap-2 small text-muted">
                <i className="bi bi-truck text-primary"></i>
                <span>Free delivery over ₹500</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
