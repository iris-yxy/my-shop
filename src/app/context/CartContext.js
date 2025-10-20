"use client";
import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function useCart() {
  return useContext(CartContext);
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  function addToCart(product) {
    setCartItems(prev => [...prev, product]);
  }

  function removeFromCart(productName) {
    const index = cartItems.findIndex(item => item.name === productName);
    if (index !== -1) {
      setCartItems(prev => {
        const newCart = [...prev];
        newCart.splice(index, 1);
        return newCart;
      });
    }
  }

  function clearCart() {
    setCartItems([]);
  }

  const cartCount = cartItems.length;
  const cartTotal = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, clearCart, cartCount, cartTotal }}
    >
      {children}
    </CartContext.Provider>
  );
}