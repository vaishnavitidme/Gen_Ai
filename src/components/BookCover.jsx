import { useEffect, useState } from 'react';
import { Image } from '@/components/ui/image';
import { categoryTone } from '@/lib/catalog';

export default function BookCover({ book, className = '' }) {
  const tone = categoryTone(book?.category);
  const [failed, setFailed] = useState(false);

  useEffect(() => setFailed(false), [book?.cover_url]);

  if (book?.cover_url && !failed) {
    return (
      <div className={`relative h-full w-full overflow-hidden rounded-[10px] bg-slate-100 ${className}`}>
        <Image
          src={book.cover_url}
          alt={`Cover of ${book?.title || 'book'}`}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[10px] p-4 ${className}`}
      style={{ background: `linear-gradient(155deg, ${tone.from} 0%, ${tone.to} 100%)` }}
    >
      <div
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-25 blur-xl"
        style={{ background: tone.accent }}
      />
      <div className="absolute inset-y-0 left-0 w-[7px] bg-black/20" />
      <div className="relative">
        <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-white/60">
          {book?.category || 'BookNest'}
        </p>
        <div className="mt-2 h-px w-8" style={{ background: tone.accent }} />
      </div>
      <div className="relative">
        <h3 className="font-cover text-[1.05rem] leading-snug text-white line-clamp-4">
          {book?.title}
        </h3>
        <p className="mt-2 text-[10px] uppercase tracking-[0.12em] text-white/65 line-clamp-2">
          {book?.author}
        </p>
      </div>
      <div className="relative flex items-end justify-between">
        <span className="text-[8px] uppercase tracking-[0.24em] text-white/40">BookNest</span>
        <span
          className="h-1.5 w-1.5 rounded-full"
          style={{ background: tone.accent }}
        />
      </div>
    </div>
  );
}