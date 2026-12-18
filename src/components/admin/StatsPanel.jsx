import { IndianRupee, Library, ListChecks, Package, ShoppingBasket, TrendingUp } from 'lucide-react';
import { rupees } from '@/lib/format';

export default function StatsPanel({ stats }) {
  const cards = [
    { label: 'Total books', value: stats.totalBooks, hint: `${stats.newBooks} new · ${stats.usedBooks} second-hand`, icon: Library },
    { label: 'Total orders', value: stats.totalOrders, hint: `${stats.pendingListings} listing(s) waiting`, icon: ShoppingBasket },
    { label: 'Total sales', value: rupees(stats.totalSales), hint: 'Cancelled orders excluded', icon: IndianRupee },
    { label: 'New book sales', value: rupees(stats.newSales), hint: 'Printed copies sold', icon: TrendingUp },
    { label: 'Second-hand sales', value: rupees(stats.usedSales), hint: 'Student marketplace', icon: ListChecks },
  ];

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        {cards.map((card) => (
          <div key={card.label} className="rounded-2xl border border-border/70 bg-white p-4">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary/5 text-primary">
              <card.icon className="h-4 w-4" />
            </span>
            <p className="mt-3 text-lg font-extrabold text-primary">{card.value}</p>
            <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-muted-foreground">{card.label}</p>
            <p className="mt-1 text-[10.5px] text-slate-400">{card.hint}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-border/70 bg-white p-5">
        <div className="flex items-center gap-2">
          <Package className="h-4 w-4 text-primary" />
          <h2 className="text-sm font-bold text-primary">Popular books</h2>
        </div>
        {stats.popular.length === 0 ? (
          <p className="mt-3 rounded-xl bg-background px-4 py-6 text-center text-[12.5px] text-muted-foreground">
            No copies sold yet — place an order and the ranking appears here.
          </p>
        ) : (
          <ul className="mt-3 divide-y divide-border/60">
            {stats.popular.map((item, index) => (
              <li key={item.title} className="flex items-center justify-between gap-3 py-2.5">
                <div className="flex items-center gap-3">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/5 text-[11px] font-bold text-primary">
                    {index + 1}
                  </span>
                  <span className="text-[12.5px] font-medium text-primary">{item.title}</span>
                </div>
                <span className="text-[11.5px] text-muted-foreground">
                  {item.copies} sold · {rupees(item.revenue)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}