import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

// Configure Axios globally to send cookies (session tokens) with every cross-origin request
axios.defaults.withCredentials = true;

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  // Auto-Login: Check if user is already logged in (runs on app startup / page refresh)
  const checkUserLoggedIn = async () => {
    try {
      setLoading(true);
      const res = await axios.get('http://localhost:5000/api/v1/auth/me');
      if (res.data && res.data.success) {
        setUser(res.data.user);
      }
    } catch (err) {
      // User is not logged in / cookie expired; fail silently
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkUserLoggedIn();
  }, []);

  // Action: Register User Account
  const registerUser = async (name, email, password) => {
    try {
      setLoading(true);
      setError(null);
      setSuccessMessage(null);
      const res = await axios.post('http://localhost:5000/api/v1/auth/register', {
        name,
        email,
        password,
      });
      if (res.data && res.data.success) {
        setSuccessMessage(res.data.message);
        return true;
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed. Please try again.');
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Action: Authenticate and Login User
  const loginUser = async (email, password) => {
    try {
      setLoading(true);
      setError(null);
      setSuccessMessage(null);
      const res = await axios.post('http://localhost:5000/api/v1/auth/login', {
        email,
        password,
      });
      if (res.data && res.data.success) {
        setUser(res.data.user);
        return true;
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Invalid credentials. Please try again.');
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Action: Terminate Session
  const logoutUser = async () => {
    try {
      setLoading(true);
      await axios.post('http://localhost:5000/api/v1/auth/logout');
      setUser(null);
      setSuccessMessage('Logged out successfully');
    } catch (err) {
      setError('Logout failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        error,
        successMessage,
        setError,
        setSuccessMessage,
        registerUser,
        loginUser,
        logoutUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom React Hook to access Auth context easily
export const useAuth = () => useContext(AuthContext);
export default AuthContext;
