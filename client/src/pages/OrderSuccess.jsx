import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

export default function OrderSuccess() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/v1/orders/${id}`, {
          withCredentials: true,
        });
        if (res.data.success) {
          setOrder(res.data.order);
        }
      } catch (err) {
        console.error('Error loading order:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="text-muted mt-3">Loading order details...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="container py-5 text-center">
        <i className="bi bi-exclamation-circle text-danger display-1 mb-3"></i>
        <h3 className="fw-bold">Order Not Found</h3>
        <Link to="/shop" className="btn btn-primary mt-3">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="col-lg-8 mx-auto">
        {/* Success Header */}
        <div className="text-center mb-5">
          <div
            className="rounded-circle d-inline-flex align-items-center justify-content-center mb-4"
            style={{
              width: '100px',
              height: '100px',
              background: 'linear-gradient(135deg, #10b981, #059669)',
              boxShadow: '0 10px 40px rgba(16,185,129,0.3)',
              animation: 'bounceIn 0.6s ease',
            }}
          >
            <i className="bi bi-check-lg text-white" style={{ fontSize: '3rem' }}></i>
          </div>
          <h2 className="fw-bold text-dark mb-2">Order Placed Successfully! 🎉</h2>
          <p className="text-muted">
            Thank you for your purchase. Your order ID is{' '}
            <strong className="text-dark" style={{ fontFamily: 'monospace' }}>
              #{order._id.slice(-8).toUpperCase()}
            </strong>
          </p>
        </div>

        {/* Order Details Card */}
        <div className="card border-0 shadow-sm rounded-4 overflow-hidden mb-4">
          {/* Status Bar */}
          <div
            className="p-3 text-white d-flex align-items-center justify-content-between"
            style={{ background: 'linear-gradient(135deg, var(--primary-color), #7c3aed)' }}
          >
            <div className="d-flex align-items-center gap-2">
              <i className="bi bi-box-seam fs-5"></i>
              <span className="fw-semibold">Order Status</span>
            </div>
            <span className="badge bg-white text-dark px-3 py-2 rounded-pill fw-semibold" style={{ fontSize: '0.8rem' }}>
              {order.orderStatus}
            </span>
          </div>

          <div className="p-4">
            {/* Delivery Address */}
            <div className="mb-4">
              <h6 className="fw-bold small mb-2">
                <i className="bi bi-geo-alt-fill me-1 text-primary"></i> Delivery Address
              </h6>
              <div className="bg-light rounded-3 p-3 small">
                <strong>{order.shippingAddress.fullName}</strong> | {order.shippingAddress.phone}<br />
                {order.shippingAddress.addressLine}<br />
                {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}
              </div>
            </div>

            {/* Payment Info */}
            <div className="mb-4">
              <h6 className="fw-bold small mb-2">
                <i className="bi bi-credit-card-fill me-1 text-primary"></i> Payment
              </h6>
              <div className="bg-light rounded-3 p-3 small d-flex justify-content-between">
                <span>💵 Cash on Delivery</span>
                <span className={`badge ${order.paymentStatus === 'Paid' ? 'bg-success' : 'bg-warning text-dark'} rounded-pill`}>
                  {order.paymentStatus}
                </span>
              </div>
            </div>

            {/* Order Items */}
            <h6 className="fw-bold small mb-3">
              <i className="bi bi-bag-fill me-1 text-primary"></i> Items Ordered ({order.orderItems.length})
            </h6>
            <div className="border rounded-3 overflow-hidden mb-4">
              {order.orderItems.map((item, idx) => (
                <div key={idx} className="d-flex align-items-center p-3 border-bottom" style={{ gap: '12px' }}>
                  <img
                    src={item.image || 'https://via.placeholder.com/50'}
                    alt={item.name}
                    className="rounded-3 object-fit-cover bg-light"
                    style={{ width: '50px', height: '50px' }}
                  />
                  <div className="flex-grow-1">
                    <span className="fw-semibold small d-block">{item.name}</span>
                    <span className="text-muted small">Qty: {item.quantity} × ₹{item.price.toFixed(2)}</span>
                  </div>
                  <span className="fw-bold small">₹{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            {/* Price Breakdown */}
            <div className="bg-light rounded-3 p-3">
              <div className="d-flex justify-content-between mb-2 small">
                <span className="text-muted">Items Total</span>
                <span className="fw-semibold">₹{order.itemsPrice.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between mb-2 small">
                <span className="text-muted">Tax (GST 8%)</span>
                <span className="fw-semibold">₹{order.taxPrice.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between mb-2 small">
                <span className="text-muted">Delivery</span>
                <span className={`fw-semibold ${order.shippingPrice === 0 ? 'text-success' : ''}`}>
                  {order.shippingPrice === 0 ? 'FREE' : `₹${order.shippingPrice.toFixed(2)}`}
                </span>
              </div>
              <hr className="my-2" />
              <div className="d-flex justify-content-between">
                <strong>Total Paid</strong>
                <strong className="fs-5" style={{ color: 'var(--primary-color)' }}>₹{order.totalPrice.toFixed(2)}</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="d-flex flex-wrap justify-content-center gap-3">
          <Link to="/my-orders" className="btn btn-outline-primary px-4 py-2 rounded-3">
            <i className="bi bi-list-ul me-1"></i> View My Orders
          </Link>
          <Link to="/shop" className="btn btn-primary px-4 py-2 rounded-3">
            <i className="bi bi-bag me-1"></i> Continue Shopping
          </Link>
        </div>
      </div>

      <style>{`
        @keyframes bounceIn {
          0% { transform: scale(0.3); opacity: 0; }
          50% { transform: scale(1.05); }
          70% { transform: scale(0.9); }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
