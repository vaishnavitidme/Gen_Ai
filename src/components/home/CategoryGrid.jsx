import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORIES } from '@/lib/catalog';

export default function CategoryGrid() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
            Browse the shelves
          </p>
          <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">Featured categories</h2>
        </div>
        <Link
          to="/categories"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5"
        >
          All categories <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {CATEGORIES.map((category) => (
          <Link
            key={category.name}
            to={`/new-books?category=${encodeURIComponent(category.name)}`}
            className="group relative overflow-hidden rounded-2xl border border-border/70 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-[0_20px_40px_-28px_rgba(20,43,74,0.5)] sm:p-5"
          >
            <span
              className="grid h-11 w-11 place-items-center rounded-xl text-white transition-transform duration-300 group-hover:scale-105"
              style={{
                background: `linear-gradient(140deg, ${category.tone.from}, ${category.tone.to})`,
              }}
            >
              <category.icon className="h-5 w-5" />
            </span>
            <h3 className="mt-4 text-sm font-bold leading-tight text-primary sm:text-[15px]">
              {category.name}
            </h3>
            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
              {category.blurb}
            </p>
            <ArrowUpRight className="absolute right-4 top-4 h-4 w-4 text-slate-300 transition group-hover:text-primary" />
          </Link>
        ))}
      </div>
    </section>
  );
}