export const rupees = (value) => `₹${Math.round(Number(value) || 0).toLocaleString('en-IN')}`;

export const discountPercent = (original, price) => {
  const o = Number(original) || 0;
  const p = Number(price) || 0;
  if (!o || o <= p) return 0;
  return Math.round(((o - p) / o) * 100);
};

export const savingsLabel = (book) => discountPercent(book?.original_price, book?.price);

export const dateLabel = (value) => {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
};

export const isAvailable = (book) => Number(book?.stock ?? 0) > 0;

export const CONDITION_TONE = {
  'Like New': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Good: 'bg-amber-50 text-amber-800 border-amber-200',
  Acceptable: 'bg-slate-100 text-slate-600 border-slate-200',
};