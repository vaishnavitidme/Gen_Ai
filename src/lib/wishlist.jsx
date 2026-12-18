import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'booknest_wishlist_v1';
const WishlistContext = createContext(null);

const readWishlist = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export function WishlistProvider({ children }) {
  const [items, setItems] = useState(readWishlist);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const value = useMemo(() => {
    const isSaved = (id) => items.some((i) => i.id === id);
    const toggle = (book) => {
      setItems((prev) => {
        if (prev.some((i) => i.id === book.id)) return prev.filter((i) => i.id !== book.id);
        return [
          ...prev,
          {
            id: book.id,
            title: book.title,
            author: book.author,
            category: book.category,
            price: Number(book.price) || 0,
            book_type: book.book_type || 'new',
            condition: book.condition ?? null,
            cover_url: book.cover_url ?? null,
            stock: book.stock ?? 0,
          },
        ];
      });
    };
    const remove = (id) => setItems((prev) => prev.filter((i) => i.id !== id));
    return { items, isSaved, toggle, remove, count: items.length };
  }, [items]);

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export const useWishlist = () => useContext(WishlistContext);