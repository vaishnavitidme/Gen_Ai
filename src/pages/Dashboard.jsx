import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookHeart, ClipboardList, IndianRupee, Package } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import PageHeader from '@/components/PageHeader';
import StatCards from '@/components/dashboard/StatCards';
import ProfileCard from '@/components/dashboard/ProfileCard';
import MyListings from '@/components/dashboard/MyListings';
import StatusBadge from '@/components/StatusBadge';
import BookCard from '@/components/BookCard';
import { useWishlist } from '@/lib/wishlist';
import { readProfile } from '@/lib/profile';
import { dateLabel, rupees } from '@/lib/format';

export default function Dashboard() {
  const [profile, setProfile] = useState(readProfile);
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [listings, setListings] = useState([]);
  const [listingsLoading, setListingsLoading] = useState(false);
  const { items: wishlist } = useWishlist();

  const email = profile.email?.trim();

  useEffect(() => {
    if (!email) return;
    let active = true;

    setOrdersLoading(true);
    base44.functions
      .invoke('lookupOrders', { email })
      .then((response) => {
        if (active) setOrders(response.data?.orders || []);
      })
      .finally(() => {
        if (active) setOrdersLoading(false);
      });

    setListingsLoading(true);
    base44.entities.Book.filter({ seller_email: email.toLowerCase() }, { limit: 50, sort: '-created_date' })
      .then((page) => {
        if (active) setListings(page.items ?? []);
      })
      .finally(() => {
        if (active) setListingsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [email]);

  const spent = orders
    .filter((order) => order.status !== 'Cancelled')
    .reduce((sum, order) => sum + (Number(order.total) || 0), 0);

  return (
    <div>
      <PageHeader
        eyebrow="Student dashboard"
        title={profile.name ? `Welcome back, ${profile.name.split(' ')[0]}` : 'Welcome to BookNest'}
        description={
          email
            ? 'Your orders, saved books and marketplace listings in one place.'
            : 'Add your email in the profile panel to load your orders and listings.'
        }
      >
        <Link
          to="/ai-finder"
          className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary/90"
        >
          Ask the AI finder
        </Link>
      </PageHeader>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <StatCards
          items={[
            { label: 'Total orders', value: ordersLoading ? '—' : orders.length, icon: Package },
            { label: 'Total spent', value: ordersLoading ? '—' : rupees(spent), icon: IndianRupee },
            { label: 'Wishlist', value: wishlist.length, icon: BookHeart },
            { label: 'My listings', value: listingsLoading ? '—' : listings.length, icon: ClipboardList },
          ]}
        />

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_340px]">
          <div className="space-y-6">
            <div className="rounded-2xl border border-border/70 bg-white p-5">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-sm font-bold text-primary">Recent purchases</h2>
                <Link to="/orders" className="text-[12px] font-semibold text-primary hover:underline">
                  All orders
                </Link>
              </div>

              {ordersLoading ? (
                <div className="mt-4 h-24 animate-pulse rounded-xl bg-slate-100" />
              ) : orders.length === 0 ? (
                <p className="mt-4 rounded-xl bg-background px-4 py-6 text-center text-[12.5px] text-muted-foreground">
                  {email
                    ? 'No orders yet — your first order will appear here.'
                    : 'Add your email above to load your order history.'}
                </p>
              ) : (
                <ul className="mt-4 divide-y divide-border/60">
                  {orders.slice(0, 4).map((order) => (
                    <li key={order.id} className="flex items-start justify-between gap-3 py-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[13px] font-semibold text-primary">{order.order_number}</span>
                          <StatusBadge status={order.status} />
                        </div>
                        <p className="mt-0.5 text-[11.5px] text-muted-foreground">
                          {dateLabel(order.created_date)} · {order.item_count}{' '}
                          {order.item_count === 1 ? 'book' : 'books'}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-[13px] font-bold text-primary">{rupees(order.total)}</p>
                        <Link
                          to={`/order/${order.order_number}?email=${encodeURIComponent(email)}`}
                          className="text-[11.5px] font-semibold text-accent hover:underline"
                        >
                          Track
                        </Link>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <MyListings books={listings} loading={listingsLoading} />
          </div>

          <div className="space-y-6">
            <ProfileCard
              profile={profile}
              onSaved={(next) => setProfile({ ...next })}
            />

            <div className="rounded-2xl border border-border/70 bg-white p-5">
              <h2 className="text-sm font-bold text-primary">Wishlist</h2>
              {wishlist.length === 0 ? (
                <p className="mt-3 rounded-xl bg-background px-3 py-5 text-center text-[12px] text-muted-foreground">
                  Tap the heart on any book to save it here.
                </p>
              ) : (
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {wishlist.slice(0, 4).map((book) => (
                    <BookCard key={book.id} book={book} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}