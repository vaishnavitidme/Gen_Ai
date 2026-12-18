import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  Heart,
  Minus,
  PackageCheck,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { base44 } from '@/api/base44Client';
import BookCover from '@/components/BookCover';
import BookGrid from '@/components/books/BookGrid';
import SellerCard from '@/components/books/SellerCard';
import BookReviews from '@/components/reviews/BookReviews';
import { Button } from '@/components/ui/button';
import { useCart } from '@/lib/cart';
import { useWishlist } from '@/lib/wishlist';
import { useToast } from '@/components/ui/use-toast';
import { discountPercent, rupees } from '@/lib/format';

export default function BookDetail() {
  const { id } = useParams();
  const { addItem } = useCart();
  const { isSaved, toggle } = useWishlist();
  const { toast } = useToast();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [newCopy, setNewCopy] = useState(null);
  const [related, setRelated] = useState([]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setNotFound(false);
    setBook(null);

    base44.entities.Book.get(id)
      .catch((error) => (error.status === 404 ? null : Promise.reject(error)))
      .then((record) => {
        if (!active) return;
        if (!record || record.listing_status !== 'approved') {
          setNotFound(true);
          return;
        }
        setBook(record);
        setQuantity(1);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  useEffect(() => {
    if (!book) return;
    let active = true;

    base44.entities.Book.filter(
      { title: book.title, book_type: 'new', listing_status: 'approved' },
      { limit: 3 }
    ).then((page) => {
      if (active) setNewCopy((page.items ?? [])[0] ?? null);
    });

    base44.entities.Book.filter(
      { category: book.category, listing_status: 'approved' },
      { limit: 8, sort: '-created_date' }
    ).then((page) => {
      if (active) setRelated((page.items ?? []).filter((item) => item.id !== book.id).slice(0, 4));
    });

    return () => {
      active = false;
    };
  }, [book]);

  useEffect(() => {
    if (!notFound) return undefined;
    const meta = document.createElement('meta');
    meta.name = 'prerender-status-code';
    meta.content = '404';
    document.head.appendChild(meta);
    return () => document.head.removeChild(meta);
  }, [notFound]);

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="h-72 animate-pulse rounded-2xl bg-white" />
      </div>
    );
  }

  if (notFound || !book) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
        <h1 className="text-2xl font-extrabold">This book is not available</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          The listing may have been removed or is still awaiting approval.
        </p>
        <Link
          to="/new-books"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white"
        >
          Back to the bookstore
        </Link>
      </div>
    );
  }

  const available = Number(book.stock) > 0;
  const maxQty = book.book_type === 'used' ? 1 : Math.max(1, Number(book.stock) || 1);
  const saved = isSaved(book.id);
  const off = discountPercent(book.original_price, book.price);
  const facts = [
    ['Publisher', book.publisher],
    ['Edition', book.edition],
    ['Semester', book.semester],
    ['Subject', book.subject],
    ['Level', book.level],
    ['Category', book.category],
  ].filter(([, value]) => value);

  const handleAdd = () => {
    addItem(book, quantity);
    toast({
      title: 'Added to cart',
      description: `${quantity} × ${book.title}`,
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <Link
        to={book.book_type === 'used' ? '/used-books' : '/new-books'}
        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-slate-500 hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to {book.book_type === 'used' ? 'used books' : 'new books'}
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-[380px_1fr]">
        <div>
          <div className="overflow-hidden rounded-2xl border border-border/70 bg-white p-4">
            <div className="aspect-[3/4] w-full">
              <BookCover book={book} />
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            {[
              { icon: Truck, label: 'Free over ₹999' },
              { icon: ShieldCheck, label: 'Reviewed listings' },
              { icon: PackageCheck, label: 'Status tracking' },
            ].map((item) => (
              <div key={item.label} className="rounded-xl border border-border/70 bg-white px-2 py-3">
                <item.icon className="mx-auto h-4 w-4 text-primary" />
                <p className="mt-1.5 text-[10px] leading-tight text-muted-foreground">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-primary/5 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-primary">
              {book.category}
            </span>
            <span
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide ${
                book.book_type === 'used' ? 'bg-accent text-primary' : 'bg-emerald-50 text-emerald-700'
              }`}
            >
              {book.book_type === 'used' ? 'Second-hand' : 'New copy'}
            </span>
            {book.condition && (
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                {book.condition}
              </span>
            )}
          </div>

          <h1 className="mt-4 text-2xl font-extrabold leading-tight sm:text-[2rem]">{book.title}</h1>
          <p className="mt-1.5 text-sm text-muted-foreground">by {book.author}</p>

          <div className="mt-5 flex flex-wrap items-end gap-3">
            <span className="text-3xl font-extrabold text-primary">{rupees(book.price)}</span>
            {off > 0 && (
              <>
                <span className="text-base text-muted-foreground line-through">
                  {rupees(book.original_price)}
                </span>
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">
                  Save {off}%
                </span>
              </>
            )}
          </div>

          <p className={`mt-2 text-[13px] font-medium ${available ? 'text-slate-500' : 'text-red-600'}`}>
            {available
              ? book.book_type === 'used'
                ? '1 copy available · single owner'
                : `${book.stock} copies in stock`
              : 'Currently out of stock'}
          </p>

          {book.book_type === 'used' && newCopy && (
            <div className="mt-4 rounded-xl border border-border/70 bg-white px-4 py-3 text-[13px]">
              <span className="text-slate-500">A new copy of this title is listed at </span>
              <Link to={`/book/${newCopy.id}`} className="font-semibold text-primary underline">
                {rupees(newCopy.price)}
              </Link>
              <span className="text-slate-500">
                {' '}
                — you save {rupees(Number(newCopy.price) - Number(book.price))} buying second-hand.
              </span>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-full border border-border bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
                className="grid h-10 w-10 place-items-center text-primary disabled:opacity-30"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-8 text-center text-sm font-semibold">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(maxQty, q + 1))}
                disabled={quantity >= maxQty}
                aria-label="Increase quantity"
                className="grid h-10 w-10 place-items-center text-primary disabled:opacity-30"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <Button
              onClick={handleAdd}
              disabled={!available}
              className="h-10 rounded-full bg-primary px-6 text-sm font-semibold hover:bg-primary/90"
            >
              <ShoppingBag className="mr-2 h-4 w-4" />
              Add to cart
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={() => toggle(book)}
              className="h-10 rounded-full border-primary/20 px-5 text-sm font-semibold text-primary hover:bg-primary hover:text-white"
            >
              <Heart className="mr-2 h-4 w-4" fill={saved ? 'currentColor' : 'none'} />
              {saved ? 'Saved' : 'Wishlist'}
            </Button>
          </div>

          <div className="mt-8 rounded-2xl border border-border/70 bg-white p-5">
            <h2 className="text-sm font-bold text-primary">About this book</h2>
            <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{book.description}</p>

            <dl className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2">
              {facts.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-3 border-b border-dashed border-border/60 py-1.5">
                  <dt className="text-[12px] text-slate-400">{label}</dt>
                  <dd className="text-[12.5px] font-medium text-slate-700">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-4 flex items-start gap-2 rounded-xl bg-emerald-50/70 px-3 py-2.5 text-[12px] text-emerald-800">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              Stock and price are checked again at checkout before your order is saved.
            </div>
          </div>

          {book.book_type === 'used' && (
            <div className="mt-4">
              <SellerCard book={book} />
            </div>
          )}
        </div>
      </div>

      <BookReviews book={book} />

      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="text-xl font-extrabold">More from {book.category}</h2>
          <p className="mt-1 text-[13px] text-muted-foreground">Other copies on this shelf.</p>
          <div className="mt-5">
            <BookGrid books={related} loading={false} />
          </div>
        </section>
      )}
    </div>
  );
}