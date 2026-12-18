import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Circle, Copy, PackageCheck } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import StatusBadge from '@/components/StatusBadge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { readProfile } from '@/lib/profile';
import { dateLabel, rupees } from '@/lib/format';

const STEPS = ['Pending', 'Confirmed', 'Shipped', 'Delivered'];

export default function OrderTracking() {
  const { orderNumber } = useParams();
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState(searchParams.get('email') || readProfile().email || '');
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const load = async (mail) => {
    if (!mail) return;
    setLoading(true);
    setError('');
    try {
      const response = await base44.functions.invoke('lookupOrders', { email: mail });
      const found = (response.data?.orders || []).find((item) => item.order_number === orderNumber);
      if (!found) {
        setOrder(null);
        setError(`No order ${orderNumber} was found for ${mail}.`);
      } else {
        setOrder(found);
      }
    } catch (err) {
      setError(err?.response?.data?.error || 'Could not load this order.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (email) load(email);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orderNumber]);

  const stepIndex = order ? STEPS.indexOf(order.status) : -1;
  const cancelled = order?.status === 'Cancelled';

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      {!order && (
        <div className="rounded-2xl border border-border/70 bg-white p-6">
          <h1 className="text-xl font-extrabold">Track order {orderNumber}</h1>
          <p className="mt-1.5 text-[13px] text-muted-foreground">
            Confirm the email you used at checkout to open this order.
          </p>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              load(email);
            }}
            className="mt-4 flex flex-col gap-2 sm:flex-row"
          >
            <Input
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@student.edu"
              className="h-11 rounded-xl"
            />
            <Button type="submit" className="h-11 rounded-xl bg-primary px-6 text-sm font-semibold">
              {loading ? 'Looking…' : 'Track order'}
            </Button>
          </form>
          {error && <p className="mt-3 text-[12.5px] text-red-600">{error}</p>}
        </div>
      )}

      {order && (
        <>
          <div className="rounded-2xl border border-border/70 bg-white p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                  <PackageCheck className="h-3.5 w-3.5" /> Order saved
                </span>
                <h1 className="mt-3 text-2xl font-extrabold">{order.order_number}</h1>
                <p className="mt-1 text-[13px] text-muted-foreground">
                  Placed on {dateLabel(order.created_date)} · {order.item_count}{' '}
                  {order.item_count === 1 ? 'book' : 'books'} · delivering to {order.city}
                </p>
              </div>
              <div className="text-right">
                <StatusBadge status={order.status} />
                <p className="mt-2 text-lg font-extrabold text-primary">{rupees(order.total)}</p>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  navigator.clipboard?.writeText(order.order_number);
                  setCopied(true);
                }}
                className="rounded-full border-border text-[12px]"
              >
                <Copy className="mr-1.5 h-3.5 w-3.5" />
                {copied ? 'Copied' : 'Copy order ID'}
              </Button>
              <Link
                to="/orders"
                className="rounded-full px-3 py-2 text-[12px] font-medium text-primary hover:bg-primary/5"
              >
                All my orders
              </Link>
            </div>

            {cancelled ? (
              <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[12.5px] text-red-700">
                This order was cancelled by the BookNest team. Contact support if you need help.
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-4 gap-2">
                {STEPS.map((step, index) => {
                  const done = index <= stepIndex;
                  return (
                    <div key={step} className="text-center">
                      <div className="flex items-center">
                        <div className={`h-0.5 flex-1 ${index === 0 ? 'bg-transparent' : done ? 'bg-emerald-500' : 'bg-border'}`} />
                        <span className={done ? 'text-emerald-600' : 'text-slate-300'}>
                          {done ? <CheckCircle2 className="h-5 w-5" /> : <Circle className="h-5 w-5" />}
                        </span>
                        <div className={`h-0.5 flex-1 ${index === STEPS.length - 1 ? 'bg-transparent' : index < stepIndex ? 'bg-emerald-500' : 'bg-border'}`} />
                      </div>
                      <p className={`mt-1.5 text-[11px] font-semibold ${done ? 'text-primary' : 'text-slate-400'}`}>
                        {step}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="mt-5 rounded-2xl border border-border/70 bg-white p-6">
            <h2 className="text-sm font-bold text-primary">Books in this order</h2>
            <ul className="mt-3 divide-y divide-border/60">
              {order.items.map((item, index) => (
                <li key={`${item.book_id}-${index}`} className="flex items-start justify-between gap-3 py-3 text-[13px]">
                  <div>
                    <p className="font-medium leading-snug text-primary">{item.title}</p>
                    <p className="text-[11.5px] text-muted-foreground">
                      {item.author} · {item.book_type === 'used' ? `Second-hand (${item.condition || 'used'})` : 'New'} · Qty {item.quantity}
                    </p>
                  </div>
                  <span className="shrink-0 font-semibold text-primary">
                    {rupees(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-3 space-y-1.5 border-t border-border/70 pt-3 text-[13px]">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-medium text-primary">{rupees(order.subtotal)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Delivery</span>
                <span className="font-medium text-primary">
                  {order.delivery_fee === 0 ? 'Free' : rupees(order.delivery_fee)}
                </span>
              </div>
              <div className="flex justify-between pt-1 text-base">
                <span className="font-semibold text-primary">Total</span>
                <span className="font-extrabold text-primary">{rupees(order.total)}</span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}