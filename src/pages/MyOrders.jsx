import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PackageSearch } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import PageHeader from '@/components/PageHeader';
import StatusBadge from '@/components/StatusBadge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { readProfile } from '@/lib/profile';
import { dateLabel, rupees } from '@/lib/format';

export default function MyOrders() {
  const saved = readProfile();
  const [email, setEmail] = useState(saved.email || '');
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState('');

  const search = async (mail) => {
    if (!mail) return;
    setLoading(true);
    setError('');
    try {
      const response = await base44.functions.invoke('lookupOrders', { email: mail });
      setOrders(response.data?.orders || []);
      setSearched(true);
    } catch (err) {
      setError(err?.response?.data?.error || 'Could not load your orders.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (saved.email) search(saved.email);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <PageHeader
        eyebrow="My orders"
        title="Track every BookNest order"
        description="Orders are linked to the email address you used at checkout. Enter it to see your order history and current delivery status."
      />

      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            search(email.trim());
          }}
          className="flex flex-col gap-2 rounded-2xl border border-border/70 bg-white p-4 sm:flex-row"
        >
          <Input
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@student.edu"
            type="email"
            className="h-11 rounded-xl"
          />
          <Button type="submit" disabled={loading || !email} className="h-11 rounded-xl bg-primary px-6 text-sm font-semibold">
            {loading ? 'Looking…' : 'Find my orders'}
          </Button>
        </form>

        {error && <p className="mt-4 text-[13px] text-red-600">{error}</p>}

        {searched && !loading && orders.length === 0 && !error && (
          <div className="mt-6 rounded-2xl border border-dashed border-border bg-white px-6 py-16 text-center">
            <PackageSearch className="mx-auto h-8 w-8 text-slate-300" />
            <p className="mt-3 text-sm font-semibold text-primary">No orders for that email yet</p>
            <p className="mt-1 text-[13px] text-muted-foreground">
              Place your first order and it will appear here with a tracking page.
            </p>
            <Link
              to="/new-books"
              className="mt-5 inline-flex rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white"
            >
              Browse books
            </Link>
          </div>
        )}

        <div className="mt-5 space-y-3">
          {orders.map((order) => (
            <div key={order.id} className="rounded-2xl border border-border/70 bg-white p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-heading text-sm font-bold text-primary">{order.order_number}</p>
                    <StatusBadge status={order.status} />
                  </div>
                  <p className="mt-1 text-[12px] text-muted-foreground">
                    {dateLabel(order.created_date)} · {order.item_count} {order.item_count === 1 ? 'book' : 'books'}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-base font-extrabold text-primary">{rupees(order.total)}</p>
                  <Link
                    to={`/order/${order.order_number}?email=${encodeURIComponent(email.trim())}`}
                    className="text-[12px] font-semibold text-accent hover:underline"
                  >
                    Track order
                  </Link>
                </div>
              </div>

              <ul className="mt-3 space-y-1 border-t border-border/60 pt-3 text-[12.5px] text-slate-600">
                {order.items.map((item, index) => (
                  <li key={`${order.id}-${index}`} className="flex justify-between gap-3">
                    <span className="line-clamp-1">{item.title}</span>
                    <span className="shrink-0 text-muted-foreground">×{item.quantity}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}