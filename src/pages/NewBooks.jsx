import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageHeader from '@/components/PageHeader';
import FilterBar from '@/components/books/FilterBar';
import BookGrid from '@/components/books/BookGrid';
import { inBand, matchesSearch, sortBooks, useBooks } from '@/lib/books';

export default function NewBooks() {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') || 'all';
  const [filters, setFilters] = useState({
    search: '',
    category: categoryParam,
    sort: 'recommended',
    band: 'all',
  });

  useEffect(() => {
    setFilters((prev) => ({ ...prev, category: categoryParam }));
  }, [categoryParam]);

  const { books, loading } = useBooks({ type: 'new', category: filters.category });

  const visible = useMemo(() => {
    const filtered = books.filter(
      (book) => matchesSearch(book, filters.search) && inBand(book.price, filters.band)
    );
    return sortBooks(filtered, filters.sort);
  }, [books, filters]);

  return (
    <div>
      <PageHeader
        eyebrow="New bookstore"
        title="New academic books"
        description="Fresh copies of the textbooks your syllabus asks for. Search by title or author, filter by category and price, and add straight to your cart."
      >
        <div className="rounded-2xl border border-border/70 bg-background px-4 py-3 text-center">
          <p className="text-xl font-extrabold text-primary">{loading ? '—' : books.length}</p>
          <p className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Titles in stock</p>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <FilterBar value={filters} onChange={setFilters} />

        <div className="mt-5 flex items-center justify-between">
          <p className="text-[13px] text-muted-foreground">
            {loading ? 'Loading catalogue…' : `${visible.length} books shown`}
          </p>
          <p className="text-[11px] uppercase tracking-[0.14em] text-slate-400">New copies</p>
        </div>

        <div className="mt-4">
          <BookGrid
            books={visible}
            loading={loading}
            emptyTitle="No new books match those filters"
            emptyHint="Try a different category or clear the price range."
          />
        </div>
      </div>
    </div>
  );
}