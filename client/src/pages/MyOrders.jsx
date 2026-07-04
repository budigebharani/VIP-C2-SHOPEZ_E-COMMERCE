import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

export default function MyOrders() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const fetchOrders = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/v1/orders/my', {
          withCredentials: true,
        });
        if (res.data.success) {
          setOrders(res.data.orders);
        }
      } catch (err) {
        console.error('Error loading orders:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [user]);

  if (!user) {
    return (
      <div className="container py-5 text-center">
        <div className="py-5 bg-white rounded-4 shadow-sm border p-4 col-md-6 mx-auto">
          <i className="bi bi-person-lock text-muted display-1 mb-3"></i>
          <h3 className="fw-bold">Please Login</h3>
          <p className="text-muted">Log in to view your order history.</p>
          <button onClick={() => navigate('/login')} className="btn btn-primary px-4 py-2 mt-2">
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Processing': return 'warning';
      case 'Confirmed': return 'info';
      case 'Shipped': return 'primary';
      case 'Delivered': return 'success';
      case 'Cancelled': return 'danger';
      default: return 'secondary';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Processing': return 'bi-hourglass-split';
      case 'Confirmed': return 'bi-check-circle';
      case 'Shipped': return 'bi-truck';
      case 'Delivered': return 'bi-box-seam';
      case 'Cancelled': return 'bi-x-circle';
      default: return 'bi-circle';
    }
  };

  return (
    <div className="container py-4 pb-5">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <h2 className="fw-bold mb-1">My Orders</h2>
          <p className="text-muted small mb-0">{orders.length} order{orders.length !== 1 ? 's' : ''} placed</p>
        </div>
        <Link to="/shop" className="btn btn-primary px-4 py-2 rounded-3">
          <i className="bi bi-bag me-1"></i> Continue Shopping
        </Link>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status"></div>
          <p className="text-muted mt-3">Loading your orders...</p>
        </div>
      ) : orders.length === 0 ? (
        <div className="text-center py-5 bg-white rounded-4 shadow-sm border p-5">
          <i className="bi bi-bag-x text-muted display-1 mb-3"></i>
          <h4 className="fw-bold">No Orders Yet</h4>
          <p className="text-muted col-md-6 mx-auto">You haven't placed any orders yet. Browse our shop and find something you love!</p>
          <Link to="/shop" className="btn btn-primary px-4 py-2 mt-2">Start Shopping</Link>
        </div>
      ) : (
        <div className="d-flex flex-column gap-4">
          {orders.map((order) => (
            <div key={order._id} className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
              {/* Order Header */}
              <div className="d-flex flex-wrap align-items-center justify-content-between p-3 px-4 bg-light border-bottom" style={{ gap: '8px' }}>
                <div className="d-flex align-items-center gap-3 flex-wrap">
                  <div>
                    <span className="text-muted small d-block">Order ID</span>
                    <strong className="small" style={{ fontFamily: 'monospace' }}>#{order._id.slice(-8).toUpperCase()}</strong>
                  </div>
                  <div className="vr d-none d-sm-block"></div>
                  <div>
                    <span className="text-muted small d-block">Placed On</span>
                    <strong className="small">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</strong>
                  </div>
                  <div className="vr d-none d-sm-block"></div>
                  <div>
                    <span className="text-muted small d-block">Total</span>
                    <strong className="small" style={{ color: 'var(--primary-color)' }}>₹{order.totalPrice.toFixed(2)}</strong>
                  </div>
                </div>
                <span className={`badge bg-${getStatusColor(order.orderStatus)} rounded-pill px-3 py-2 d-flex align-items-center gap-1`} style={{ fontSize: '0.8rem' }}>
                  <i className={`bi ${getStatusIcon(order.orderStatus)}`}></i>
                  {order.orderStatus}
                </span>
              </div>

              {/* Order Items */}
              <div className="p-4">
                <div className="d-flex flex-column gap-3">
                  {order.orderItems.map((item, idx) => (
                    <div key={idx} className="d-flex align-items-center" style={{ gap: '14px' }}>
                      <img
                        src={item.image || 'https://via.placeholder.com/60'}
                        alt={item.name}
                        className="rounded-3 object-fit-cover bg-light border"
                        style={{ width: '60px', height: '60px' }}
                      />
                      <div className="flex-grow-1">
                        <span className="fw-semibold small d-block">{item.name}</span>
                        <span className="text-muted small">Qty: {item.quantity} × ₹{item.price.toFixed(2)}</span>
                      </div>
                      <span className="fw-bold small">₹{(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                {/* Footer info */}
                <div className="d-flex flex-wrap align-items-center justify-content-between mt-3 pt-3 border-top" style={{ gap: '8px' }}>
                  <div className="small text-muted">
                    <i className="bi bi-cash-stack me-1"></i>
                    Cash on Delivery
                    {' · '}
                    <span className={order.paymentStatus === 'Paid' ? 'text-success' : 'text-warning'}>
                      {order.paymentStatus}
                    </span>
                  </div>
                  <Link
                    to={`/order-success/${order._id}`}
                    className="btn btn-sm btn-outline-primary rounded-3 px-3"
                  >
                    View Details <i className="bi bi-arrow-right-short"></i>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
