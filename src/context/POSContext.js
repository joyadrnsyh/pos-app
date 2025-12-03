import React, { createContext, useState } from "react";
export const POSContext = createContext();

export const POSProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [products] = useState([
    { id: 1, image: "/assets/placeholder.png", name: "Item A", price: 10000 },
    { id: 2, image: "/assets/placeholder.png", name: "Item B", price: 20000 },
    { id: 3, image: "/assets/placeholder.png", name: "Item C", price: 15000 },
    { id: 4, image: "/assets/placeholder.png", name: "Item D", price: 25000 },
  ]);

  const addToCart = (product, quantity) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item));
    } else {
      setCart([...cart, { ...product, quantity }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <POSContext.Provider value={{ products, cart, addToCart, removeFromCart, totalPrice }}>
      {children}
    </POSContext.Provider>
  );
};
