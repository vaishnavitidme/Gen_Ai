export const ADMIN_PASSCODE = 'booknest-admin';
export const ORDER_STATUSES = ['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'];
export const FREE_DELIVERY_ABOVE = 999;
export const DELIVERY_FEE = 49;

export function makeOrderNumber() {
  const stamp = Date.now().toString().slice(-5);
  const rand = Math.floor(Math.random() * 90 + 10);
  return `BN-${stamp}${rand}`;
}

export function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value || '').trim());
}

export function isPhone(value) {
  const digits = String(value || '').replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 13;
}

// Accepts either an array or a { items } page from the entity API.
export function toArray(result) {
  if (Array.isArray(result)) return result;
  if (result && Array.isArray(result.items)) return result.items;
  return [];
}