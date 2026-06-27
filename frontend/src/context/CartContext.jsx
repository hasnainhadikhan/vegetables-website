import React, { createContext, useState } from 'react';
import { useToast } from '../hooks/useToast';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const { showToast } = useToast();

  const toggleDrawer = () => setIsDrawerOpen(!isDrawerOpen);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      const addQty = product.moq || 1;
      
      if (existing) {
        showToast(`Increased ${product.name} quantity`, 'success');
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + addQty } : item
        );
      }
      showToast(`${product.name} added to cart`, 'success');
      return [...prev, { ...product, quantity: addQty }];
    });
  };

  const removeFromCart = (productId) => {
    const item = cart.find(i => i.id === productId);
    if (item) showToast(`${item.name} removed`, 'info');
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) return;
    setCart((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
    showToast('Cart cleared', 'info');
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        isDrawerOpen,
        toggleDrawer,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
