import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import BookCover from '@/components/BookCover';
import { rupees } from '@/lib/format';

export default function RecommendationCard({ book }) {
  const available = Number(book.stock) > 0;
  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-border/70 bg-white p-4 sm:flex-row">
      <Link to={`/book/${book.id}`} className="h-40 w-28 shrink-0 self-center sm:self-start">
        <BookCover book={book} />
      </Link>

      <div className="flex flex-1 flex-col">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              {book.category} · {book.book_type === 'used' ? `Second-hand${book.condition ? ` · ${book.condition}` : ''}` : 'New copy'}
            </p>
            <Link to={`/book/${book.id}`} className="mt-1 block text-[15px] font-bold leading-snug text-primary hover:underline">
              {book.title}
            </Link>
            <p className="text-[12px] text-muted-foreground">{book.author}</p>
          </div>
          <div className="text-right">
            <p className="text-lg font-extrabold text-primary">{rupees(book.price)}</p>
            {book.original_price > book.price && (
              <p className="text-[11px] text-muted-foreground line-through">{rupees(book.original_price)}</p>
            )}
            <p className={`mt-1 text-[11px] font-medium ${available ? 'text-emerald-700' : 'text-red-600'}`}>
              {available ? 'In stock' : 'Out of stock'}
            </p>
          </div>
        </div>

        <div className="mt-3 rounded-xl bg-accent/10 px-3 py-2.5">
          <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-amber-800">
            <Sparkles className="h-3 w-3" /> Why this one
          </p>
          <p className="mt-1 text-[12.5px] leading-relaxed text-slate-700">{book.reason}</p>
        </div>

        <div className="mt-auto flex justify-end pt-3">
          <Link
            to={`/book/${book.id}`}
            className="rounded-full bg-primary px-4 py-2 text-[12px] font-semibold text-white hover:bg-primary/90"
          >
            View details
          </Link>
        </div>
      </div>
    </article>
  );
}