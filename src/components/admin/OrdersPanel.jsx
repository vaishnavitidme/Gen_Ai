import { useState } from 'react';
import StatusBadge from '@/components/StatusBadge';
import { dateLabel, rupees } from '@/lib/format';

const STATUSES = ['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'];

export default function OrdersPanel({ orders, onUpdateStatus }) {
  const [filter, setFilter] = useState('all');
  const visible = filter === 'all' ? orders : orders.filter((order) => order.status === filter);

  return (
    <div className="rounded-2xl border border-border/70 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-bold text-primary">Orders ({orders.length})</h2>
          <p className="text-[11.5px] text-muted-foreground">
            Update the delivery status — students see the change instantly on their tracking page.
          </p>
        </div>
        <select
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
          className="h-9 rounded-full border border-border bg-white px-3 text-[12px] text-slate-700"
          aria-label="Filter orders by status"
        >
          <option value="all">All statuses</option>
          {STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      {visible.length === 0 ? (
        <p className="mt-4 rounded-xl bg-background px-4 py-8 text-center text-[12.5px] text-muted-foreground">
          No orders in this view yet.
        </p>
      ) : (
        <div className="mt-4 space-y-3">
          {visible.map((order) => (
            <div key={order.id} className="rounded-xl border border-border/70 bg-background p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-[13px] font-bold text-primary">{order.order_number}</p>
                    <StatusBadge status={order.status} />
                  </div>
                  <p className="mt-1 text-[11.5px] text-muted-foreground">
                    {order.customer_name} · {order.customer_email} · {order.customer_phone}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {order.address}, {order.city} – {order.pincode}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-400">{dateLabel(order.created_date)}</p>
                </div>

                <div className="text-right">
                  <p className="text-[13px] font-extrabold text-primary">{rupees(order.total)}</p>
                  <select
                    value={order.status}
                    onChange={(event) => onUpdateStatus(order.id, event.target.value)}
                    className="mt-2 h-8 rounded-full border border-border bg-white px-2.5 text-[11.5px] text-slate-700"
                    aria-label={`Status for ${order.order_number}`}
                  >
                    {STATUSES.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <ul className="mt-2 border-t border-border/60 pt-2 text-[11.5px] text-slate-600">
                {(order.items || []).map((item, index) => (
                  <li key={`${order.id}-${index}`} className="flex justify-between gap-3">
                    <span className="line-clamp-1">
                      {item.title} <span className="text-slate-400">({item.book_type})</span>
                    </span>
                    <span className="shrink-0 text-slate-500">×{item.quantity}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}