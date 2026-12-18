import { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';

export const PRICE_BANDS = [
  { key: 'all', label: 'Any price' },
  { key: 'under300', label: 'Under ₹300', min: 0, max: 299 },
  { key: '300to600', label: '₹300 – ₹600', min: 300, max: 600 },
  { key: '600to1200', label: '₹600 – ₹1,200', min: 600, max: 1200 },
  { key: 'above1200', label: 'Above ₹1,200', min: 1200, max: 999999 },
];

export const SORT_OPTIONS = [
  { key: 'recommended', label: 'Recommended' },
  { key: 'price-asc', label: 'Price: low to high' },
  { key: 'price-desc', label: 'Price: high to low' },
  { key: 'title', label: 'Title: A to Z' },
];

export function inBand(price, band) {
  const found = PRICE_BANDS.find((b) => b.key === band);
  if (!found || band === 'all') return true;
  return Number(price) >= found.min && Number(price) <= found.max;
}

export function sortBooks(books, sort) {
  const list = [...books];
  if (sort === 'price-asc') return list.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') return list.sort((a, b) => b.price - a.price);
  if (sort === 'title') return list.sort((a, b) => a.title.localeCompare(b.title));
  return list.sort((a, b) => Number(b.featured) - Number(a.featured) || a.price - b.price);
}

export function matchesSearch(book, search) {
  const term = String(search || '').trim().toLowerCase();
  if (!term) return true;
  return [book.title, book.author, book.subject, book.category, book.publisher]
    .filter(Boolean)
    .some((value) => String(value).toLowerCase().includes(term));
}

export function useBooks({ type, category = 'all', condition = 'all' } = {}) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const query = { listing_status: 'approved' };
    if (type) query.book_type = type;
    if (category !== 'all') query.category = category;
    if (condition !== 'all') query.condition = condition;

    setLoading(true);
    base44.entities.Book.filter(query, { limit: 400, sort: '-created_date' })
      .then((page) => {
        if (active) setBooks(page.items ?? []);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [type, category, condition]);

  return { books, loading };
}