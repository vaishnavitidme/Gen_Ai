import { MessageSquare } from 'lucide-react';
import StarRating from './StarRating';

const formatDate = (value) => {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
};

const initials = (name = '') =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');

export default function ReviewList({ reviews, loading }) {
  if (loading) {
    return (
      <div className="space-y-3">
        {[0, 1, 2].map((row) => (
          <div key={row} className="h-28 animate-pulse rounded-2xl border border-border/70 bg-white" />
        ))}
      </div>
    );
  }

  if (!reviews.length) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-white/60 px-6 py-12 text-center">
        <MessageSquare className="mx-auto h-6 w-6 text-slate-300" />
        <p className="mt-3 text-sm font-semibold text-primary">No reviews yet</p>
        <p className="mt-1 text-[12.5px] text-muted-foreground">
          Be the first to share how this book worked for you.
        </p>
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {reviews.map((review) => (
        <li key={review.id} className="rounded-2xl border border-border/70 bg-white p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary/5 text-[12.5px] font-bold text-primary">
                {initials(review.reviewer_name) || 'S'}
              </div>
              <div>
                <p className="text-[13.5px] font-semibold text-primary">{review.reviewer_name}</p>
                <p className="text-[11px] text-slate-400">{formatDate(review.created_date)}</p>
              </div>
            </div>
            <StarRating value={review.rating} size="sm" />
          </div>

          <p className="mt-3 whitespace-pre-line text-[13.5px] leading-relaxed text-muted-foreground">
            {review.comment}
          </p>
        </li>
      ))}
    </ul>
  );
}