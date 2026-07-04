import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, logoutUser } = useAuth();
  const { getCartTotals, wishlist } = useCart();
  const navigate = useNavigate();

  const { count: cartCount } = getCartTotals();
  const wishlistCount = wishlist.length;

  const isLoggedIn = !!user;
  const userName = user ? user.name : 'Account';
  const userRole = user ? user.role : 'customer';

  const handleLogout = async () => {
    await logoutUser();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light glass-header shadow-sm">
      <div className="container">
        {/* Brand Logo */}
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <i className="bi bi-lightning-charge-fill text-indigo me-2" style={{ color: 'var(--primary-color)', fontSize: '1.5rem' }}></i>
          <span className="fw-bold tracking-tight text-dark" style={{ fontSize: '1.4rem' }}>
            Shop<span style={{ color: 'var(--primary-color)' }}>EZ</span>
          </span>
        </Link>

        {/* Mobile Toggle Button */}
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Collapsible Content */}
        <div className="collapse navbar-collapse" id="navbarContent">
          {/* Main Navigation Links */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-4">
            <li className="nav-item">
              <NavLink className={({ isActive }) => `nav-link fw-semibold px-3 ${isActive ? 'text-indigo' : ''}`} to="/" end>
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={({ isActive }) => `nav-link fw-semibold px-3 ${isActive ? 'text-indigo' : ''}`} to="/shop">
                Shop
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={({ isActive }) => `nav-link fw-semibold px-3 ${isActive ? 'text-indigo' : ''}`} to="/offers">
                Offers <span className="badge-hot ms-1">Hot</span>
              </NavLink>
            </li>
          </ul>

          {/* Search Bar */}
          <form className="d-flex mx-auto col-lg-5 col-md-8 col-12 my-2 my-lg-0">
            <div className="input-group">
              <input
                type="text"
                className="form-control bg-light border-end-0 border-slate"
                placeholder="Search products, brands, and categories..."
                aria-label="Search"
                style={{ borderRadius: '8px 0 0 8px', fontSize: '0.9rem' }}
              />
              <button className="btn btn-outline-secondary border-start-0 bg-light" type="submit" style={{ borderRadius: '0 8px 8px 0' }}>
                <i className="bi bi-search text-muted"></i>
              </button>
            </div>
          </form>

          {/* Right Action Icons (Wishlist, Cart, User Profiles) */}
          <ul className="navbar-nav ms-auto align-items-center flex-row justify-content-between pt-2 pt-lg-0">
            {/* Wishlist Icon */}
            <li className="nav-item me-3">
              <Link className="nav-link position-relative px-2" to="/wishlist" title="Wishlist">
                <i className="bi bi-heart text-dark" style={{ fontSize: '1.3rem' }}></i>
                {wishlistCount > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ fontSize: '0.7rem' }}>
                    {wishlistCount}
                  </span>
                )}
              </Link>
            </li>

            {/* Cart Icon */}
            <li className="nav-item me-4">
              <Link className="nav-link position-relative px-2" to="/cart" title="Shopping Cart">
                <i className="bi bi-cart text-dark" style={{ fontSize: '1.3rem' }}></i>
                {cartCount > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill text-white" style={{ fontSize: '0.7rem', backgroundColor: 'var(--primary-color)' }}>
                    {cartCount}
                  </span>
                )}
              </Link>
            </li>

            {/* User Login/Account Dropdown */}
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle d-flex align-items-center text-dark fw-semibold"
                href="#"
                id="userDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <i className="bi bi-person-circle me-1" style={{ fontSize: '1.3rem' }}></i>
                <span className="d-none d-md-inline text-truncate" style={{ maxWidth: '100px' }}>{userName}</span>
              </a>
              <ul className="dropdown-menu dropdown-menu-end shadow border-0 mt-2 p-2" aria-labelledby="userDropdown" style={{ borderRadius: '12px', minWidth: '180px' }}>
                {isLoggedIn ? (
                  <>
                    <li><div className="dropdown-header small text-muted">Signed in as <br /><strong className="text-dark">{user.email}</strong></div></li>
                    <li><hr className="dropdown-divider" /></li>
                    <li><Link className="dropdown-item rounded py-2" to="/profile">My Profile</Link></li>
                    <li><Link className="dropdown-item rounded py-2" to="/my-orders">My Orders</Link></li>
                    {userRole === 'admin' && (
                      <>
                        <li><hr className="dropdown-divider" /></li>
                        <li><Link className="dropdown-item rounded py-2 text-indigo fw-semibold" to="/admin/dashboard">Admin Dashboard</Link></li>
                      </>
                    )}
                    <li><hr className="dropdown-divider" /></li>
                    <li><button onClick={handleLogout} className="dropdown-item rounded py-2 text-danger">Logout</button></li>
                  </>
                ) : (
                  <>
                    <li><Link className="dropdown-item rounded py-2 fw-semibold text-center text-white mb-1" to="/login" style={{ backgroundColor: 'var(--primary-color)' }}>Login</Link></li>
                    <li><Link className="dropdown-item rounded py-2 text-center border mt-1" to="/register">Register</Link></li>
                  </>
                )}
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
