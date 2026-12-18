import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import BookCover from '@/components/BookCover';
import { Button } from '@/components/ui/button';
import { useCart } from '@/lib/cart';
import { rupees } from '@/lib/format';

const FREE_DELIVERY_ABOVE = 999;
const DELIVERY_FEE = 49;

export default function Cart() {
  const { items, removeItem, setQuantity, subtotal, count } = useCart();
  const delivery = items.length === 0 || subtotal >= FREE_DELIVERY_ABOVE ? 0 : DELIVERY_FEE;
  const total = subtotal + delivery;

  if (!items.length) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-white text-primary shadow-sm">
          <ShoppingBag className="h-7 w-7" />
        </span>
        <h1 className="mt-5 text-2xl font-extrabold">Your cart is empty</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Add a textbook — new or second-hand — and it will show up here.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            to="/new-books"
            className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary/90"
          >
            Browse new books
          </Link>
          <Link
            to="/used-books"
            className="rounded-full border border-primary/20 px-5 py-2.5 text-sm font-semibold text-primary hover:bg-primary hover:text-white"
          >
            Browse used books
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Cart</p>
          <h1 className="mt-2 text-2xl font-extrabold sm:text-3xl">
            {count} {count === 1 ? 'book' : 'books'} in your cart
          </h1>
        </div>
        <Link to="/new-books" className="text-[13px] font-semibold text-primary hover:underline">
          Continue shopping
        </Link>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_380px]">
        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 rounded-2xl border border-border/70 bg-white p-4"
            >
              <Link to={`/book/${item.id}`} className="h-28 w-20 shrink-0">
                <BookCover book={item} />
              </Link>

              <div className="flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Link to={`/book/${item.id}`} className="text-sm font-semibold text-primary hover:underline">
                      {item.title}
                    </Link>
                    <p className="mt-0.5 text-[12px] text-muted-foreground">{item.author}</p>
                    <p className="mt-1 text-[11px] uppercase tracking-wide text-slate-400">
                      {item.book_type === 'used' ? `Second-hand · ${item.condition || 'used'}` : 'New copy'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    aria-label={`Remove ${item.title}`}
                    className="rounded-full p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
                  <div className="flex items-center rounded-full border border-border">
                    <button
                      type="button"
                      onClick={() => setQuantity(item.id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                      aria-label="Decrease quantity"
                      className="grid h-8 w-8 place-items-center text-primary disabled:opacity-30"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-7 text-center text-[13px] font-semibold">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity(item.id, item.quantity + 1)}
                      disabled={item.quantity >= (item.stock || 1)}
                      aria-label="Increase quantity"
                      className="grid h-8 w-8 place-items-center text-primary disabled:opacity-30"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="text-right">
                    <p className="text-sm font-bold text-primary">{rupees(item.price * item.quantity)}</p>
                    <p className="text-[11px] text-muted-foreground">{rupees(item.price)} each</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <aside className="h-fit rounded-2xl border border-border/70 bg-white p-5 lg:sticky lg:top-24">
          <h2 className="text-sm font-bold text-primary">Order summary</h2>
          <div className="mt-4 space-y-2.5 text-[13px]">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal</span>
              <span className="font-medium text-primary">{rupees(subtotal)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Delivery</span>
              <span className="font-medium text-primary">
                {delivery === 0 ? 'Free' : rupees(delivery)}
              </span>
            </div>
            {delivery > 0 && (
              <p className="rounded-lg bg-amber-50 px-3 py-2 text-[11.5px] text-amber-800">
                Add {rupees(FREE_DELIVERY_ABOVE - subtotal)} more for free delivery.
              </p>
            )}
            <div className="flex justify-between border-t border-border/70 pt-3 text-base">
              <span className="font-semibold text-primary">Total</span>
              <span className="font-extrabold text-primary">{rupees(total)}</span>
            </div>
          </div>

          <Button asChild className="mt-5 h-11 w-full rounded-full bg-primary text-sm font-semibold hover:bg-primary/90">
            <Link to="/checkout">
              Proceed to checkout <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>

          <p className="mt-3 text-center text-[11px] leading-relaxed text-muted-foreground">
            Checkout is simulated for this project. Stock is verified before the order is saved.
          </p>
        </aside>
      </div>
    </div>
  );
}