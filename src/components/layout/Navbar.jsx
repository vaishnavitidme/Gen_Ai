import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { BookOpen, LogIn, Menu, Receipt, ShoppingBag, X } from 'lucide-react';
import { useCart } from '@/lib/cart';
import { useAuth } from '@/lib/AuthContext';
import UserMenu from '@/components/layout/UserMenu';

const LINKS = [
  { label: 'Home', to: '/' },
  { label: 'New Books', to: '/new-books' },
  { label: 'Used Books', to: '/used-books' },
  { label: 'Categories', to: '/categories' },
  { label: 'AI Book Finder', to: '/ai-finder' },
  { label: 'Sell Your Book', to: '/sell' },
];

export default function Navbar() {
  const { count } = useCart();
  const { isAuthenticated } = useAuth();
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `rounded-full px-3 py-2 text-[13px] font-medium transition-colors ${
      isActive ? 'bg-primary/5 text-primary' : 'text-slate-600 hover:bg-primary/5 hover:text-primary'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-white">
            <BookOpen className="h-[18px] w-[18px]" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-heading text-[17px] font-extrabold tracking-tight text-primary">
              Book<span className="text-accent">Nest</span>
            </span>
            <span className="mt-0.5 text-[9px] uppercase tracking-[0.16em] text-slate-400">
              New · Used · AI
            </span>
          </span>
        </Link>

        <nav className="ml-4 hidden items-center gap-0.5 lg:flex">
          {LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass} end={link.to === '/'}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1.5">
          <NavLink
            to="/orders"
            className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-[13px] font-medium text-slate-600 transition hover:bg-primary/5 hover:text-primary sm:flex"
          >
            <Receipt className="h-4 w-4" />
            My Orders
          </NavLink>

          {isAuthenticated ? (
            <UserMenu />
          ) : (
            <Link
              to="/login"
              className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-[13px] font-semibold text-primary transition hover:bg-primary/5 sm:flex"
            >
              <LogIn className="h-4 w-4" />
              Log in
            </Link>
          )}

          <Link
            to="/cart"
            className="relative flex items-center gap-2 rounded-full bg-primary px-3.5 py-2 text-[13px] font-semibold text-white transition hover:bg-primary/90"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Cart</span>
            {count > 0 && (
              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-[11px] font-bold text-primary">
                {count}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="grid h-9 w-9 place-items-center rounded-full text-primary hover:bg-primary/5 lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border/60 bg-white px-4 pb-4 pt-2 lg:hidden">
          <div className="flex flex-col">
            {[
              ...LINKS,
              { label: 'My Orders', to: '/orders' },
              { label: 'Student Dashboard', to: '/dashboard' },
              ...(isAuthenticated
                ? [{ label: 'Account', to: '/account' }]
                : [
                    { label: 'Log in', to: '/login' },
                    { label: 'Create account', to: '/register' },
                  ]),
            ].map(
              (link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2.5 text-sm font-medium ${
                      isActive ? 'bg-primary/5 text-primary' : 'text-slate-600'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              )
            )}
          </div>
        </div>
      )}
    </header>
  );
}