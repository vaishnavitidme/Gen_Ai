import { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import StarRating from './StarRating';
import ReviewForm from './ReviewForm';
import ReviewList from './ReviewList';

const EMPTY_SUMMARY = { count: 0, average: 0 };

export default function BookReviews({ book }) {
  const [reviews, setReviews] = useState([]);
  const [summary, setSummary] = useState(EMPTY_SUMMARY);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setReviews([]);
    setSummary(EMPTY_SUMMARY);

    Promise.all([
      base44.entities.Review.filter({ book_id: book.id }, { sort: '-created_date', limit: 50 }),
      base44.entities.Review.aggregate({ query: { book_id: book.id }, avg: ['rating'] }),
    ])
      .then(([page, stats]) => {
        if (!active) return;
        const items = page.items ?? [];
        const row = (stats?.rows ?? [])[0] ?? {};
        const fallbackAverage = items.length
          ? items.reduce((sum, review) => sum + (Number(review.rating) || 0), 0) / items.length
          : 0;

        setReviews(items);
        setSummary({
          count: Number(row.count ?? items.length),
          average: Number(row.avg_rating ?? fallbackAverage),
        });
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [book.id]);

  const handleSubmitted = (review) => {
    if (!review) return;
    setReviews((prev) => [review, ...prev]);
    setSummary((prev) => {
      const count = prev.count + 1;
      const average = (prev.average * prev.count + Number(review.rating)) / count;
      return { count, average };
    });
  };

  return (
    <section className="mt-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold">Student reviews</h2>
          <p className="mt-1 text-[13px] text-muted-foreground">
            Feedback from students who have used this book.
          </p>
        </div>

        {!loading && summary.count > 0 && (
          <div className="flex items-center gap-3 rounded-2xl border border-border/70 bg-white px-4 py-3">
            <span className="text-3xl font-extrabold leading-none text-primary">
              {summary.average.toFixed(1)}
            </span>
            <div>
              <StarRating value={summary.average} size="sm" />
              <p className="mt-1 text-[11px] text-slate-400">
                {summary.count} review{summary.count === 1 ? '' : 's'}
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="mt-5 grid items-start gap-5 lg:grid-cols-[1fr_360px]">
        <ReviewList reviews={reviews} loading={loading} />
        <ReviewForm book={book} onSubmitted={handleSubmitted} />
      </div>
    </section>
  );
}