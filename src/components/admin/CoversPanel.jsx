import { useMemo, useState } from 'react';
import { ImageOff } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import CoverUploader from '@/components/admin/CoverUploader';

export default function CoversPanel({ books, onSave }) {
  const [search, setSearch] = useState('');
  const [missingOnly, setMissingOnly] = useState(false);

  const missing = books.filter((book) => !book.cover_url).length;

  const visible = useMemo(() => {
    const term = search.trim().toLowerCase();
    return books
      .filter((book) => !missingOnly || !book.cover_url)
      .filter(
        (book) =>
          !term ||
          [book.title, book.author, book.category]
            .filter(Boolean)
            .some((value) => String(value).toLowerCase().includes(term))
      )
      .slice(0, 60);
  }, [books, search, missingOnly]);

  return (
    <div className="rounded-2xl border border-border/70 bg-white p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-sm font-bold text-primary">Book photos</h2>
          <p className="text-[11.5px] text-muted-foreground">
            Upload a cover photo for any title. {missing > 0 ? `${missing} still show the BookNest design.` : 'Every title has a photo.'}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <Switch id="missing-only" checked={missingOnly} onCheckedChange={setMissingOnly} />
            <Label htmlFor="missing-only" className="flex items-center gap-1 text-[12px] text-slate-600">
              <ImageOff className="h-3.5 w-3.5" /> Missing photo only
            </Label>
          </div>
          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search catalogue"
            className="h-9 w-44 rounded-full text-[12px]"
          />
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {visible.map((book) => (
          <div key={book.id} className="rounded-xl border border-border/60 bg-white p-2.5">
            <CoverUploader book={book} onChange={(url) => onSave({ ...book, cover_url: url })} />
            <p className="mt-2 line-clamp-2 text-[12px] font-semibold leading-snug text-primary">{book.title}</p>
            <p className="line-clamp-1 text-[10.5px] text-muted-foreground">{book.author}</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.08em] text-slate-400">
              {book.book_type === 'used' ? 'Second-hand' : 'New'}
            </p>
          </div>
        ))}
      </div>

      {visible.length === 0 && (
        <p className="py-10 text-center text-[12.5px] text-muted-foreground">
          {missingOnly ? 'Every title already has a photo.' : 'No books match that search.'}
        </p>
      )}
    </div>
  );
}