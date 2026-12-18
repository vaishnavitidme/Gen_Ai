import { useState } from 'react';
import { Check, X } from 'lucide-react';
import StatusBadge from '@/components/StatusBadge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { rupees } from '@/lib/format';

export default function ListingsPanel({ books, onSetStatus }) {
  const [notes, setNotes] = useState({});
  const listings = books.filter((book) => book.book_type === 'used');
  const pending = listings.filter((book) => book.listing_status === 'pending');
  const others = listings.filter((book) => book.listing_status !== 'pending');

  const renderCard = (book) => (
    <div key={book.id} className="rounded-xl border border-border/70 bg-background p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-[13px] font-semibold text-primary">{book.title}</p>
          <p className="text-[11.5px] text-muted-foreground">
            {book.author} · {book.condition} · {rupees(book.price)}
          </p>
          <p className="mt-1 text-[11px] text-slate-500">
            Seller: {book.seller_name} · {book.seller_email} · {book.seller_phone}
          </p>
        </div>
        <StatusBadge status={book.listing_status} />
      </div>

      <p className="mt-2 line-clamp-2 text-[11.5px] leading-relaxed text-slate-500">{book.description}</p>

      <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
        <Input
          value={notes[book.id] || ''}
          onChange={(event) => setNotes((prev) => ({ ...prev, [book.id]: event.target.value }))}
          placeholder="Optional note for the student"
          className="h-9 rounded-full bg-white text-[12px]"
        />
        <div className="flex gap-1.5">
          <Button
            onClick={() => onSetStatus(book.id, 'approved', notes[book.id] || '')}
            className="h-9 rounded-full bg-emerald-600 px-3 text-[11.5px] font-semibold hover:bg-emerald-700"
          >
            <Check className="mr-1 h-3.5 w-3.5" /> Approve
          </Button>
          <Button
            onClick={() =>
              onSetStatus(book.id, 'rejected', notes[book.id] || 'Please add clearer condition notes.')
            }
            variant="outline"
            className="h-9 rounded-full border-red-200 px-3 text-[11.5px] font-semibold text-red-600 hover:bg-red-50"
          >
            <X className="mr-1 h-3.5 w-3.5" /> Reject
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-border/70 bg-white p-5">
        <h2 className="text-sm font-bold text-primary">Listings awaiting approval ({pending.length})</h2>
        <p className="text-[11.5px] text-muted-foreground">
          A listing stays hidden from shoppers until you approve it.
        </p>
        <div className="mt-4 space-y-3">
          {pending.length === 0 ? (
            <p className="rounded-xl bg-background px-4 py-6 text-center text-[12.5px] text-muted-foreground">
              Nothing waiting — every submission has been reviewed.
            </p>
          ) : (
            pending.map(renderCard)
          )}
        </div>
      </div>

      <div className="rounded-2xl border border-border/70 bg-white p-5">
        <h2 className="text-sm font-bold text-primary">All second-hand listings ({others.length})</h2>
        <div className="mt-4 space-y-3">
          {others.length === 0 ? (
            <p className="rounded-xl bg-background px-4 py-6 text-center text-[12.5px] text-muted-foreground">
              No reviewed listings yet.
            </p>
          ) : (
            others.map(renderCard)
          )}
        </div>
      </div>
    </div>
  );
}