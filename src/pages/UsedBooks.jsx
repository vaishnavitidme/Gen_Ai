import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import FilterBar from '@/components/books/FilterBar';
import BookGrid from '@/components/books/BookGrid';
import { inBand, matchesSearch, sortBooks, useBooks } from '@/lib/books';

export default function UsedBooks() {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') || 'all';
  const [filters, setFilters] = useState({
    search: '',
    category: categoryParam,
    condition: 'all',
    sort: 'recommended',
    band: 'all',
  });

  useEffect(() => {
    setFilters((prev) => ({ ...prev, category: categoryParam }));
  }, [categoryParam]);

  const { books, loading } = useBooks({
    type: 'used',
    category: filters.category,
    condition: filters.condition,
  });

  const visible = useMemo(() => {
    const filtered = books.filter(
      (book) => matchesSearch(book, filters.search) && inBand(book.price, filters.band)
    );
    return sortBooks(filtered, filters.sort);
  }, [books, filters]);

  return (
    <div>
      <PageHeader
        eyebrow="Second-hand marketplace"
        title="Used textbooks from seniors"
        description="Every listing is submitted by a student and reviewed by the BookNest team before it appears here. Compare the used price against the new price on each book page."
      >
        <Link
          to="/sell"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:gap-3"
        >
          Sell your book <ArrowRight className="h-4 w-4" />
        </Link>
      </PageHeader>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <FilterBar value={filters} onChange={setFilters} showCondition />

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] text-muted-foreground">
            {loading ? 'Loading listings…' : `${visible.length} approved listings`}
          </p>
          <p className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-700">
            <ShieldCheck className="h-3.5 w-3.5" /> Every listing admin-approved
          </p>
        </div>

        <div className="mt-4">
          <BookGrid
            books={visible}
            loading={loading}
            emptyTitle="No used books match those filters"
            emptyHint="Change the condition or price range, or list your own book for sale."
          />
        </div>
      </div>
    </div>
  );
}