import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState(null);
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(false);
  const [cartError, setCartError] = useState(null);

  // Helper: Fetch user's cart from backend
  const fetchCart = async () => {
    if (!user) return;
    try {
      setLoading(true);
      const res = await axios.get('http://localhost:5000/api/v1/cart');
      if (res.data && res.data.success) {
        setCart(res.data.cart);
      }
    } catch (err) {
      console.error('Error fetching cart:', err);
      setCartError(err.response?.data?.error || 'Could not fetch cart items');
    } finally {
      setLoading(false);
    }
  };

  // Helper: Fetch user's wishlist from backend
  const fetchWishlist = async () => {
    if (!user) return;
    try {
      const res = await axios.get('http://localhost:5000/api/v1/wishlist');
      if (res.data && res.data.success) {
        setWishlist(res.data.wishlist.products || []);
      }
    } catch (err) {
      console.error('Error fetching wishlist:', err);
    }
  };

  // Trigger sync on user session changes
  useEffect(() => {
    if (user) {
      fetchCart();
      fetchWishlist();
    } else {
      setCart(null);
      setWishlist([]);
    }
  }, [user]);

  // Action: Add product item to cart
  const addToCart = async (productId, quantity = 1) => {
    if (!user) {
      alert('Please log in to add items to your cart!');
      return false;
    }
    try {
      setLoading(true);
      setCartError(null);
      const res = await axios.post('http://localhost:5000/api/v1/cart/add', {
        productId,
        quantity,
      });
      if (res.data && res.data.success) {
        setCart(res.data.cart);
        return true;
      }
    } catch (err) {
      const errMsg = err.response?.data?.error || 'Failed to add item to cart';
      setCartError(errMsg);
      alert(errMsg);
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Action: Update quantity of a cart item
  const updateCartQuantity = async (productId, quantity) => {
    try {
      setLoading(true);
      setCartError(null);
      const res = await axios.put('http://localhost:5000/api/v1/cart/update', {
        productId,
        quantity,
      });
      if (res.data && res.data.success) {
        setCart(res.data.cart);
        return true;
      }
    } catch (err) {
      const errMsg = err.response?.data?.error || 'Failed to update item quantity';
      setCartError(errMsg);
      alert(errMsg);
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Action: Delete item from cart
  const removeFromCart = async (productId) => {
    try {
      setLoading(true);
      setCartError(null);
      const res = await axios.delete(`http://localhost:5000/api/v1/cart/remove/${productId}`);
      if (res.data && res.data.success) {
        setCart(res.data.cart);
        return true;
      }
    } catch (err) {
      const errMsg = err.response?.data?.error || 'Failed to remove item';
      setCartError(errMsg);
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Action: Clear entire cart
  const clearCart = async () => {
    try {
      setLoading(true);
      const res = await axios.delete('http://localhost:5000/api/v1/cart/clear');
      if (res.data && res.data.success) {
        setCart(res.data.cart);
      }
    } catch (err) {
      console.error('Failed to clear cart:', err);
    } finally {
      setLoading(false);
    }
  };

  // Action: Toggle item in wishlist (add/remove)
  const toggleWishlist = async (productId) => {
    if (!user) {
      alert('Please log in to add items to your wishlist!');
      return false;
    }
    try {
      const res = await axios.post('http://localhost:5000/api/v1/wishlist/toggle', {
        productId,
      });
      if (res.data && res.data.success) {
        setWishlist(res.data.wishlist.products || []);
        return true;
      }
    } catch (err) {
      console.error('Failed to toggle wishlist:', err);
      return false;
    }
  };

  // Check if a specific product is favorited
  const isWishlisted = (productId) => {
    return wishlist.some((item) => (item._id || item) === productId);
  };

  // Computes subtotal values dynamically
  const getCartTotals = () => {
    if (!cart || !cart.items) return { count: 0, subtotal: 0 };
    let count = 0;
    let subtotal = 0;

    cart.items.forEach((item) => {
      if (item.product) {
        const itemPrice = item.product.discountPrice || item.product.price;
        count += item.quantity;
        subtotal += itemPrice * item.quantity;
      }
    });

    return { count, subtotal };
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        wishlist,
        loading,
        cartError,
        fetchCart,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        isWishlisted,
        getCartTotals,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
export default CartContext;
