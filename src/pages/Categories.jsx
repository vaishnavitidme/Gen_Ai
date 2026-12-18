import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import PageHeader from '@/components/PageHeader';
import { CATEGORIES } from '@/lib/catalog';
import { rupees } from '@/lib/format';

export default function Categories() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    base44.entities.Book.filter({ listing_status: 'approved' }, { limit: 400 })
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

  const statsFor = (name) => {
    const list = books.filter((book) => book.category === name);
    const newCount = list.filter((book) => book.book_type === 'new').length;
    const usedCount = list.filter((book) => book.book_type === 'used').length;
    const from = list.length ? Math.min(...list.map((book) => Number(book.price) || 0)) : 0;
    return { newCount, usedCount, from, total: list.length };
  };

  return (
    <div>
      <PageHeader
        eyebrow="Browse the shelves"
        title="All categories"
        description="Eight shelves, new and second-hand together. Pick a shelf to see every copy in the catalogue."
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category) => {
            const stats = statsFor(category.name);
            return (
              <div
                key={category.name}
                className="flex flex-col rounded-2xl border border-border/70 bg-white p-5"
              >
                <span
                  className="grid h-11 w-11 place-items-center rounded-xl text-white"
                  style={{
                    background: `linear-gradient(140deg, ${category.tone.from}, ${category.tone.to})`,
                  }}
                >
                  <category.icon className="h-5 w-5" />
                </span>

                <h2 className="mt-4 text-[15px] font-bold text-primary">{category.name}</h2>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {category.blurb}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5 text-[11px]">
                  <span className="rounded-full bg-background px-2 py-1 text-slate-600">
                    {loading ? '—' : `${stats.newCount} new`}
                  </span>
                  <span className="rounded-full bg-amber-50 px-2 py-1 text-amber-800">
                    {loading ? '—' : `${stats.usedCount} used`}
                  </span>
                  {stats.total > 0 && (
                    <span className="rounded-full bg-emerald-50 px-2 py-1 text-emerald-700">
                      from {rupees(stats.from)}
                    </span>
                  )}
                </div>

                <div className="mt-5 flex items-center gap-2">
                  <Link
                    to={`/new-books?category=${encodeURIComponent(category.name)}`}
                    className="flex-1 rounded-full bg-primary px-3 py-2 text-center text-[11.5px] font-semibold text-white transition hover:bg-primary/90"
                  >
                    New copies
                  </Link>
                  <Link
                    to={`/used-books?category=${encodeURIComponent(category.name)}`}
                    className="flex-1 rounded-full border border-primary/20 px-3 py-2 text-center text-[11.5px] font-semibold text-primary transition hover:bg-primary hover:text-white"
                  >
                    Used copies
                  </Link>
                  <ArrowUpRight className="h-4 w-4 text-slate-300" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}