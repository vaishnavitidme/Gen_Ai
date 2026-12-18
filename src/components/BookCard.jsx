import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import BookCover from '@/components/BookCover';
import { Button } from '@/components/ui/button';
import { useCart } from '@/lib/cart';
import { useWishlist } from '@/lib/wishlist';
import { useToast } from '@/components/ui/use-toast';
import { rupees, savingsLabel } from '@/lib/format';

export default function BookCard({ book }) {
  const { addItem } = useCart();
  const { isSaved, toggle } = useWishlist();
  const { toast } = useToast();
  const available = Number(book.stock) > 0;
  const saved = isSaved(book.id);
  const off = savingsLabel(book);

  const handleAdd = () => {
    addItem(book);
    toast({ title: 'Added to cart', description: book.title });
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-[0_22px_45px_-28px_rgba(20,43,74,0.55)]">
      <div className="relative m-3 mb-0">
        <Link to={`/book/${book.id}`} className="block aspect-[3/4] overflow-hidden rounded-[10px]">
          <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.04]">
            <BookCover book={book} />
          </div>
        </Link>

        <span
          className={`absolute left-2 top-2 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ${
            book.book_type === 'used'
              ? 'bg-accent text-primary'
              : 'bg-white/95 text-primary'
          }`}
        >
          {book.book_type === 'used' ? 'Second-hand' : 'New'}
        </span>

        <button
          type="button"
          onClick={() => toggle(book)}
          aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full backdrop-blur transition ${
            saved ? 'bg-accent text-primary' : 'bg-white/90 text-primary hover:bg-white'
          }`}
        >
          <Heart className="h-4 w-4" fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-1 p-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          {book.category}
        </p>
        <Link to={`/book/${book.id}`} className="hover:underline">
          <h3 className="line-clamp-2 text-[15px] font-semibold leading-snug text-primary">
            {book.title}
          </h3>
        </Link>
        <p className="line-clamp-1 text-xs text-muted-foreground">{book.author}</p>

        {book.book_type === 'used' && book.condition && (
          <p className="text-[11px] font-medium text-slate-500">Condition: {book.condition}</p>
        )}

        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-lg font-bold text-primary">{rupees(book.price)}</span>
          {off > 0 && (
            <>
              <span className="text-xs text-muted-foreground line-through">
                {rupees(book.original_price)}
              </span>
              <span className="text-[11px] font-semibold text-emerald-600">{off}% off</span>
            </>
          )}
        </div>

        <p className={`text-[11px] ${available ? 'text-slate-500' : 'text-red-600'}`}>
          {available
            ? book.book_type === 'used'
              ? 'Single copy available'
              : `${book.stock} in stock`
            : 'Out of stock'}
        </p>

        <div className="mt-auto flex items-center gap-2 pt-3">
          <Button asChild size="sm" className="flex-1 rounded-full bg-primary text-xs hover:bg-primary/90">
            <Link to={`/book/${book.id}`}>View details</Link>
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={!available}
            onClick={handleAdd}
            aria-label="Add to cart"
            className="rounded-full border-primary/20 px-3 text-primary hover:bg-primary hover:text-white"
          >
            <ShoppingBag className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </article>
  );
}