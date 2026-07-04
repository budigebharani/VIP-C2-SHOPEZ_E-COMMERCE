import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [formError, setFormError] = useState('');

  const { loginUser, user, error, setError, successMessage, setSuccessMessage, loading } = useAuth();
  const navigate = useNavigate();

  // Clear previous error messages on page load
  useEffect(() => {
    setError(null);
    setSuccessMessage(null);
  }, [setError, setSuccessMessage]);

  // If user is already logged in, redirect them to the home page immediately
  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!email || !password) {
      setFormError('Please fill out all credentials');
      return;
    }

    const success = await loginUser(email, password);
    if (success) {
      navigate('/');
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center py-4">
        <div className="col-md-5 col-12">
          <div className="card border-0 shadow-lg p-4 rounded-4 bg-white">
            <div className="card-body">
              {/* Heading */}
              <h3 className="fw-bold text-center mb-2">Welcome Back</h3>
              <p className="text-muted text-center mb-4 small">Sign in to manage shopping carts, orders, and details.</p>

              {/* Status Alert Panels */}
              {formError && <div className="alert alert-danger border-0 small py-2.5 mb-3">{formError}</div>}
              {error && <div className="alert alert-danger border-0 small py-2.5 mb-3">{error}</div>}
              {successMessage && <div className="alert alert-success border-0 small py-2.5 mb-3">{successMessage}</div>}

              {/* Input Form */}
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label small fw-semibold text-slate-700">Email Address</label>
                  <input
                    type="email"
                    className="form-control bg-light py-2"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{ borderRadius: '8px' }}
                    required
                  />
                </div>

                <div className="mb-4">
                  <div className="d-flex justify-content-between mb-1">
                    <label className="form-label small fw-semibold text-slate-700 mb-0">Password</label>
                    <a href="#" className="text-decoration-none small text-indigo" style={{ color: 'var(--primary-color)' }}>Forgot password?</a>
                  </div>
                  <input
                    type="password"
                    className="form-control bg-light py-2"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{ borderRadius: '8px' }}
                    required
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="btn btn-primary w-100 py-2.5 mb-3"
                  style={{ borderRadius: '8px' }}
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Signing In...
                    </>
                  ) : (
                    'Sign In'
                  )}
                </button>
              </form>

              {/* Footer redirection link */}
              <div className="text-center mt-3">
                <span className="text-muted small">New to ShopEZ? </span>
                <Link to="/register" className="text-decoration-none small fw-semibold" style={{ color: 'var(--primary-color)' }}>
                  Create Account
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
