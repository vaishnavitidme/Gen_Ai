import { Mail, Phone, UserRound } from 'lucide-react';

export default function SellerCard({ book }) {
  return (
    <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4">
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-800">
        Listed by a student
      </p>
      <div className="mt-3 flex items-center gap-2.5">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-amber-100 text-amber-800">
          <UserRound className="h-4 w-4" />
        </span>
        <div>
          <p className="text-sm font-semibold text-primary">{book.seller_name || 'BookNest student'}</p>
          <p className="text-[11px] text-amber-800/80">
            {book.condition ? `Copy condition: ${book.condition}` : 'Second-hand copy'}
          </p>
        </div>
      </div>
      <div className="mt-3 space-y-1.5 text-[12.5px] text-slate-600">
        {book.seller_email && (
          <a href={`mailto:${book.seller_email}`} className="flex items-center gap-2 hover:text-primary">
            <Mail className="h-3.5 w-3.5" /> {book.seller_email}
          </a>
        )}
        {book.seller_phone && (
          <a href={`tel:${book.seller_phone.replace(/\s/g, '')}`} className="flex items-center gap-2 hover:text-primary">
            <Phone className="h-3.5 w-3.5" /> {book.seller_phone}
          </a>
        )}
      </div>
    </div>
  );
}