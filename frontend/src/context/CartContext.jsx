import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CartCtx = createContext(null);

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    const s = localStorage.getItem('cart');
    return s ? JSON.parse(s) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items));
  }, [items]);

  const add = (product, qty = 1) => {
    setItems((prev) => {
      const i = prev.find((x) => x.product._id === product._id);
      if (i) return prev.map((x) => x.product._id === product._id ? { ...x, qty: x.qty + qty } : x);
      return [...prev, { product, qty }];
    });
  };

  const remove = (id) => setItems((prev) => prev.filter((x) => x.product._id !== id));
  const clear = () => setItems([]);

  const total = useMemo(() => items.reduce((a, i) => a + i.product.price * i.qty, 0), [items]);

  return (
    <CartCtx.Provider value={{ items, add, remove, clear, total }}>
      {children}
    </CartCtx.Provider>
  );
};

export const useCart = () => useContext(CartCtx);
