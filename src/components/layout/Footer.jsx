import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

const COLUMNS = [
  {
    title: 'Shop',
    links: [
      { label: 'New Books', to: '/new-books' },
      { label: 'Used Books', to: '/used-books' },
      { label: 'Categories', to: '/categories' },
      { label: 'AI Book Finder', to: '/ai-finder' },
    ],
  },
  {
    title: 'Sell & Track',
    links: [
      { label: 'Sell Your Book', to: '/sell' },
      { label: 'My Orders', to: '/orders' },
      { label: 'Student Dashboard', to: '/dashboard' },
      { label: 'Admin Console', to: '/admin' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Contact', to: '/contact' },
      { label: 'FAQs', to: '/faqs' },
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Terms of Use', to: '/terms' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-20 bg-primary text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/10">
              <BookOpen className="h-[18px] w-[18px]" />
            </span>
            <span className="font-heading text-lg font-extrabold tracking-tight">
              Book<span className="text-accent">Nest</span>
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/65">
            Buy new. Sell used. Learn more. A student-first bookstore with affordable
            second-hand textbooks and AI-powered recommendations.
          </p>
          <p className="mt-4 text-xs text-white/40">
            Tagline: Buy New. Sell Used. Learn More.
          </p>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/50">
              {col.title}
            </h4>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-white/75 transition hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© 2026 BookNest. Built as a Generative AI practical project.</p>
          <p>Catalogue prices and listings shown are sample demonstration data.</p>
        </div>
      </div>
    </footer>
  );
}