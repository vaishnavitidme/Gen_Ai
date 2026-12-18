import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import BookGrid from '@/components/books/BookGrid';

const TABS = [
  { key: 'new', label: 'New arrivals', to: '/new-books' },
  { key: 'used', label: 'Second-hand picks', to: '/used-books' },
];

export default function FeaturedBooks() {
  const [tab, setTab] = useState('new');
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    base44.entities.Book.filter({ listing_status: 'approved' }, { limit: 400, sort: '-created_date' })
      .then((page) => {
        if (active) setBooks(page.items ?? []);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const activeTab = TABS.find((item) => item.key === tab);
  const visible = books
    .filter((book) => book.book_type === tab)
    .sort((a, b) => Number(b.featured) - Number(a.featured) || a.price - b.price)
    .slice(0, 4);

  return (
    <section className="border-y border-border/60 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
              Handpicked for students
            </p>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">Featured books</h2>
          </div>

          <div className="flex items-center gap-1 rounded-full border border-border bg-background p-1">
            {TABS.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setTab(item.key)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  tab === item.key ? 'bg-primary text-white' : 'text-slate-600 hover:text-primary'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <BookGrid books={visible} loading={loading} />
        </div>

        <div className="mt-9 flex justify-center">
          <Link
            to={activeTab.to}
            className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white px-5 py-2.5 text-sm font-semibold text-primary transition hover:border-primary hover:bg-primary hover:text-white"
          >
            Browse all {activeTab.label.toLowerCase()}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}