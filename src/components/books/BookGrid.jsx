import BookCard from '@/components/BookCard';
import { BookX } from 'lucide-react';

function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-2xl border border-border/70 bg-white p-3">
      <div className="aspect-[3/4] rounded-[10px] bg-slate-100" />
      <div className="mt-3 h-3 w-2/3 rounded bg-slate-100" />
      <div className="mt-2 h-3 w-1/2 rounded bg-slate-100" />
      <div className="mt-4 h-8 rounded-full bg-slate-100" />
    </div>
  );
}

export default function BookGrid({ books, loading, emptyTitle, emptyHint, columns = 'lg:grid-cols-4' }) {
  if (loading) {
    return (
      <div className={`grid grid-cols-2 gap-4 ${columns}`}>
        {Array.from({ length: 8 }).map((_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>
    );
  }

  if (!books.length) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-white px-6 py-16 text-center">
        <BookX className="mx-auto h-8 w-8 text-slate-300" />
        <p className="mt-3 text-sm font-semibold text-primary">
          {emptyTitle || 'No books match your filters'}
        </p>
        <p className="mt-1 text-[13px] text-muted-foreground">
          {emptyHint || 'Try clearing the search or choosing a different price range.'}
        </p>
      </div>
    );
  }

  return (
    <div className={`grid grid-cols-2 gap-4 ${columns}`}>
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}