import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { PRICE_BANDS, SORT_OPTIONS } from '@/lib/books';
import { CATEGORY_NAMES, CONDITIONS } from '@/lib/catalog';

const selectClass =
  'h-10 rounded-full border border-border bg-white px-4 text-[13px] font-medium text-slate-700 outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10';

export default function FilterBar({
  value,
  onChange,
  showCategory = true,
  showCondition = false,
  categories = CATEGORY_NAMES,
}) {
  const set = (patch) => onChange({ ...value, ...patch });

  return (
    <div className="rounded-2xl border border-border/70 bg-white p-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            value={value.search || ''}
            onChange={(event) => set({ search: event.target.value })}
            placeholder="Search by title, author or subject"
            className="h-10 rounded-full border-border bg-background pl-10 pr-9 text-[13px]"
          />
          {value.search ? (
            <button
              type="button"
              onClick={() => set({ search: '' })}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary"
            >
              <X className="h-4 w-4" />
            </button>
          ) : null}
        </div>

        <div className="flex flex-wrap gap-2">
          {showCategory && (
            <select
              value={value.category || 'all'}
              onChange={(event) => set({ category: event.target.value })}
              className={selectClass}
              aria-label="Filter by category"
            >
              <option value="all">All categories</option>
              {categories.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          )}

          {showCondition && (
            <select
              value={value.condition || 'all'}
              onChange={(event) => set({ condition: event.target.value })}
              className={selectClass}
              aria-label="Filter by condition"
            >
              <option value="all">Any condition</option>
              {CONDITIONS.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          )}

          <select
            value={value.sort || 'recommended'}
            onChange={(event) => set({ sort: event.target.value })}
            className={selectClass}
            aria-label="Sort books"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.key} value={option.key}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
        {PRICE_BANDS.map((band) => (
          <button
            key={band.key}
            type="button"
            onClick={() => set({ band: band.key })}
            className={`shrink-0 rounded-full border px-3 py-1.5 text-[11.5px] font-medium transition ${
              (value.band || 'all') === band.key
                ? 'border-primary bg-primary text-white'
                : 'border-border bg-white text-slate-600 hover:border-primary/30 hover:text-primary'
            }`}
          >
            {band.label}
          </button>
        ))}
      </div>
    </div>
  );
}