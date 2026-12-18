export default function StatCards({ items }) {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="rounded-2xl border border-border/70 bg-white p-4">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary/5 text-primary">
            <item.icon className="h-4 w-4" />
          </span>
          <p className="mt-3 text-xl font-extrabold text-primary">{item.value}</p>
          <p className="text-[11.5px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
            {item.label}
          </p>
          {item.hint && <p className="mt-1 text-[11px] text-slate-400">{item.hint}</p>}
        </div>
      ))}
    </div>
  );
}