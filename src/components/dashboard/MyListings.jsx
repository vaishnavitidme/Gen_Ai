import { Link } from 'react-router-dom';
import { BookPlus } from 'lucide-react';
import StatusBadge from '@/components/StatusBadge';
import { rupees } from '@/lib/format';

export default function MyListings({ books, loading }) {
  return (
    <div className="rounded-2xl border border-border/70 bg-white p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-bold text-primary">My listed books</h2>
          <p className="text-[11.5px] text-muted-foreground">
            Approval status for every book you have listed.
          </p>
        </div>
        <Link
          to="/sell"
          className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 px-3 py-1.5 text-[11.5px] font-semibold text-primary hover:bg-primary hover:text-white"
        >
          <BookPlus className="h-3.5 w-3.5" /> List a book
        </Link>
      </div>

      {loading ? (
        <div className="mt-4 space-y-2">
          {[0, 1].map((row) => (
            <div key={row} className="h-14 animate-pulse rounded-xl bg-slate-100" />
          ))}
        </div>
      ) : books.length === 0 ? (
        <p className="mt-4 rounded-xl bg-background px-4 py-6 text-center text-[12.5px] text-muted-foreground">
          You have not listed any books yet. Finished with a subject? List it and earn back part of
          what you paid.
        </p>
      ) : (
        <ul className="mt-4 divide-y divide-border/60">
          {books.map((book) => (
            <li key={book.id} className="flex items-start justify-between gap-3 py-3">
              <div>
                <Link to={`/book/${book.id}`} className="text-[13px] font-semibold text-primary hover:underline">
                  {book.title}
                </Link>
                <p className="text-[11.5px] text-muted-foreground">
                  {book.condition} · {rupees(book.price)}
                </p>
                {book.review_note && (
                  <p className="mt-1 rounded-md bg-red-50 px-2 py-1 text-[11px] text-red-700">
                    Admin note: {book.review_note}
                  </p>
                )}
              </div>
              <StatusBadge status={book.listing_status} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}