import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [formError, setFormError] = useState('');
  const [isRegistered, setIsRegistered] = useState(false);

  const { registerUser, user, error, setError, successMessage, setSuccessMessage, loading } = useAuth();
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

    if (!name || !email || !password) {
      setFormError('Please fill out all registration fields');
      return;
    }

    if (password.length < 6) {
      setFormError('Password must be at least 6 characters long');
      return;
    }

    const success = await registerUser(name, email, password);
    if (success) {
      setIsRegistered(true);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center py-4">
        <div className="col-md-5 col-12">
          <div className="card border-0 shadow-lg p-4 rounded-4 bg-white">
            <div className="card-body">
              {/* Heading */}
              <h3 className="fw-bold text-center mb-2">Create Account</h3>
              <p className="text-muted text-center mb-4 small">Join ShopEZ to track wishlists, checkout items, and store orders.</p>

              {/* Status Alert Panels */}
              {formError && <div className="alert alert-danger border-0 small py-2.5 mb-3">{formError}</div>}
              {error && <div className="alert alert-danger border-0 small py-2.5 mb-3">{error}</div>}

              {isRegistered && successMessage ? (
                /* Registration Success Frame with simulation guide */
                <div className="text-center py-3">
                  <div className="rounded-circle bg-success-subtle text-success d-inline-flex align-items-center justify-content-center p-3 mb-3" style={{ width: '64px', height: '64px' }}>
                    <i className="bi bi-envelope-check fs-2"></i>
                  </div>
                  <h5 className="fw-bold text-success">Verification Email Sent!</h5>
                  <p className="text-muted small mb-4">{successMessage}</p>
                  <div className="p-3 bg-light border rounded-3 text-start small mb-4 text-slate-600">
                    <span className="fw-bold text-indigo d-block mb-1">🛠️ Mentor Sandbox Guide:</span>
                    Since we are building in a local development sandbox without an SMTP mail server, the verification email was simulated. 
                    <strong> Open your backend terminal log</strong> to copy and click the activation link!
                  </div>
                  <Link to="/login" className="btn btn-primary w-100 py-2.5" style={{ borderRadius: '8px' }}>
                    Proceed to Login
                  </Link>
                </div>
              ) : (
                /* Registration Input Form */
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-slate-700">Full Name</label>
                    <input
                      type="text"
                      className="form-control bg-light py-2"
                      placeholder="John Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      style={{ borderRadius: '8px' }}
                      required
                    />
                  </div>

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
                    <label className="form-label small fw-semibold text-slate-700">Password</label>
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

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="btn btn-primary w-100 py-2.5 mb-3"
                    style={{ borderRadius: '8px' }}
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Registering...
                      </>
                    ) : (
                      'Sign Up'
                    )}
                  </button>
                </form>
              )}

              {!isRegistered && (
                /* Redirection Link to Login */
                <div className="text-center mt-3">
                  <span className="text-muted small">Already have an account? </span>
                  <Link to="/login" className="text-decoration-none small fw-semibold" style={{ color: 'var(--primary-color)' }}>
                    Login
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
