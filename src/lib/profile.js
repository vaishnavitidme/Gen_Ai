const KEY = 'booknest_profile_v1';

const EMPTY = { name: '', email: '', phone: '' };

export function readProfile() {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY));
    if (parsed && typeof parsed === 'object') return { ...EMPTY, ...parsed };
  } catch {
    /* ignore corrupted storage */
  }
  return { ...EMPTY };
}

export function saveProfile(profile) {
  localStorage.setItem(KEY, JSON.stringify({ ...EMPTY, ...profile }));
}