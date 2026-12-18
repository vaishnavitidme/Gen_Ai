import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'booknest_cart_v1';
const CartContext = createContext(null);

const readCart = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export function CartProvider({ children }) {
  const [items, setItems] = useState(readCart);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const value = useMemo(() => {
    const addItem = (book, qty = 1) => {
      const stock = Math.max(1, Number(book.stock) || 1);
      setItems((prev) => {
        const existing = prev.find((i) => i.id === book.id);
        if (existing) {
          return prev.map((i) =>
            i.id === book.id ? { ...i, quantity: Math.min(stock, i.quantity + qty) } : i
          );
        }
        return [
          ...prev,
          {
            id: book.id,
            title: book.title,
            author: book.author,
            category: book.category,
            price: Number(book.price) || 0,
            original_price: book.original_price ?? null,
            book_type: book.book_type || 'new',
            condition: book.condition ?? null,
            cover_url: book.cover_url ?? null,
            stock,
            quantity: Math.min(stock, qty),
          },
        ];
      });
    };

    const removeItem = (id) => setItems((prev) => prev.filter((i) => i.id !== id));

    const setQuantity = (id, qty) =>
      setItems((prev) =>
        prev.map((i) =>
          i.id === id
            ? { ...i, quantity: Math.max(1, Math.min(Math.max(1, i.stock), Number(qty) || 1)) }
            : i
        )
      );

    const clear = () => setItems([]);

    return {
      items,
      addItem,
      removeItem,
      setQuantity,
      clear,
      count: items.reduce((sum, i) => sum + i.quantity, 0),
      subtotal: items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);