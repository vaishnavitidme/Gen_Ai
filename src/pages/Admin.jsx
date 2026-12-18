import { useEffect, useState } from 'react';
import { LogOut, RefreshCw } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import PageHeader from '@/components/PageHeader';
import AdminGate, { clearPasscode, readPasscode } from '@/components/admin/AdminGate';
import StatsPanel from '@/components/admin/StatsPanel';
import BooksPanel from '@/components/admin/BooksPanel';
import CoversPanel from '@/components/admin/CoversPanel';
import ListingsPanel from '@/components/admin/ListingsPanel';
import OrdersPanel from '@/components/admin/OrdersPanel';
import UsersPanel from '@/components/admin/UsersPanel';
import { Button } from '@/components/ui/button';

const TABS = [
  { key: 'analytics', label: 'Analytics' },
  { key: 'books', label: 'Books' },
  { key: 'covers', label: 'Photos' },
  { key: 'listings', label: 'Marketplace' },
  { key: 'orders', label: 'Orders' },
  { key: 'users', label: 'Users' },
];

export default function Admin() {
  const [passcode, setPasscode] = useState(readPasscode);
  const [data, setData] = useState(null);
  const [tab, setTab] = useState('analytics');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const load = async (code) => {
    const response = await base44.functions.invoke('adminApi', { passcode: code, action: 'overview' });
    if (response.data?.error) throw new Error(response.data.error);
    setData(response.data);
    return response.data;
  };

  useEffect(() => {
    if (!passcode) return;
    load(passcode).catch(() => {
      clearPasscode();
      setPasscode('');
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const call = async (action, payload = {}) => {
    setBusy(true);
    setError('');
    try {
      const response = await base44.functions.invoke('adminApi', { passcode, action, data: payload });
      if (response.data?.error) {
        setError(response.data.error);
        return null;
      }
      await load(passcode);
      return response.data;
    } catch (err) {
      setError(err?.response?.data?.error || 'That action could not be completed.');
      return null;
    } finally {
      setBusy(false);
    }
  };

  const missingCovers = data ? data.books.filter((book) => !book.cover_url).length : 0;

  if (!passcode || !data) {
    return (
      <AdminGate
        onUnlock={(code, initial) => {
          setPasscode(code);
          setData(initial);
        }}
      />
    );
  }

  return (
    <div>
      <PageHeader eyebrow="Admin console" title="BookNest operations" description="Catalogue, marketplace approvals, orders and sales analytics from live database records.">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() => load(passcode)}
            disabled={busy}
            className="h-9 rounded-full border-border text-[12px]"
          >
            <RefreshCw className={`mr-1.5 h-3.5 w-3.5 ${busy ? 'animate-spin' : ''}`} /> Refresh
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              clearPasscode();
              setPasscode('');
              setData(null);
            }}
            className="h-9 rounded-full border-border text-[12px]"
          >
            <LogOut className="mr-1.5 h-3.5 w-3.5" /> Lock
          </Button>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="flex flex-wrap gap-1.5 rounded-full border border-border bg-white p-1">
          {TABS.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key)}
              className={`rounded-full px-4 py-2 text-[12.5px] font-semibold transition ${
                tab === item.key ? 'bg-primary text-white' : 'text-slate-600 hover:text-primary'
              }`}
            >
              {item.label}
              {item.key === 'listings' && data.stats.pendingListings > 0 && (
                <span className="ml-1.5 rounded-full bg-accent px-1.5 text-[10px] font-bold text-primary">
                  {data.stats.pendingListings}
                </span>
              )}
              {item.key === 'covers' && missingCovers > 0 && (
                <span className="ml-1.5 rounded-full bg-accent px-1.5 text-[10px] font-bold text-primary">
                  {missingCovers}
                </span>
              )}
            </button>
          ))}
        </div>

        {error && (
          <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-[12.5px] text-red-700">
            {error}
          </p>
        )}

        <div className="mt-5">
          {tab === 'analytics' && <StatsPanel stats={data.stats} />}

          {tab === 'books' && (
            <BooksPanel
              books={data.books}
              onSave={(book) => call('saveBook', { book })}
              onDelete={(id) => call('deleteBook', { book_id: id })}
            />
          )}

          {tab === 'covers' && (
            <CoversPanel books={data.books} onSave={(book) => call('saveBook', { book })} />
          )}

          {tab === 'listings' && (
            <ListingsPanel
              books={data.books}
              onSetStatus={(bookId, status, note) =>
                call('setListingStatus', { book_id: bookId, status, note })
              }
            />
          )}

          {tab === 'orders' && (
            <OrdersPanel
              orders={data.orders}
              onUpdateStatus={(orderId, status) => call('updateOrderStatus', { order_id: orderId, status })}
            />
          )}

          {tab === 'users' && (
            <UsersPanel
              users={data.users || []}
              busy={busy}
              onSetStatus={(userId, status) => call('setUserStatus', { user_id: userId, status })}
            />
          )}
        </div>
      </div>
    </div>
  );
}