import { Star } from 'lucide-react';

const SIZES = {
  sm: 'h-3.5 w-3.5',
  md: 'h-5 w-5',
  lg: 'h-6 w-6',
};

export default function StarRating({ value = 0, size = 'md', onChange }) {
  const interactive = typeof onChange === 'function';
  const starClass = SIZES[size] || SIZES.md;

  return (
    <div
      className="flex items-center gap-0.5"
      role={interactive ? 'radiogroup' : undefined}
      aria-label={interactive ? 'Your rating' : `${value} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= Math.round(Number(value) || 0);

        if (!interactive) {
          return (
            <Star
              key={star}
              className={`${starClass} ${filled ? 'fill-accent text-accent' : 'text-slate-300'}`}
            />
          );
        }

        return (
          <button
            key={star}
            type="button"
            onClick={() => onChange(star)}
            aria-label={`${star} star${star === 1 ? '' : 's'}`}
            aria-pressed={star <= Number(value)}
            className="rounded p-0.5 transition hover:scale-110"
          >
            <Star
              className={`${starClass} ${
                star <= Number(value) ? 'fill-accent text-accent' : 'text-slate-300 hover:text-accent'
              }`}
            />
          </button>
        );
      })}
    </div>
  );
}