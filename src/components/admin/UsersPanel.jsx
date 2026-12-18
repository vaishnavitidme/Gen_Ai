import { useMemo, useState } from 'react';
import { Search, Users } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { dateLabel } from '@/lib/format';

export default function UsersPanel({ users = [], onSetStatus, busy }) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return users;
    return users.filter((user) =>
      [user.display_name, user.full_name, user.email]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(term))
    );
  }, [users, query]);

  return (
    <div className="rounded-2xl border border-border/70 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-bold text-primary">Registered users</h2>
          <p className="text-[11.5px] text-muted-foreground">
            {users.length} {users.length === 1 ? 'account' : 'accounts'} · deactivating blocks sign-in
          </p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search name or email"
            className="h-10 rounded-xl pl-9"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed border-border bg-background px-4 py-12 text-center">
          <Users className="mx-auto h-7 w-7 text-slate-300" />
          <p className="mt-2 text-[13px] font-semibold text-primary">No accounts match that search</p>
          <p className="mt-1 text-[12px] text-muted-foreground">
            Try a different name or email address.
          </p>
        </div>
      ) : (
        <ul className="mt-4 divide-y divide-border/60">
          {filtered.map((user) => {
            const name = user.display_name || user.full_name || 'BookNest member';
            const disabled = user.account_status === 'disabled';
            return (
              <li key={user.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-primary/5 text-[11px] font-bold uppercase text-primary">
                    {name.slice(0, 2)}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <p className="text-[13px] font-semibold text-primary">{name}</p>
                      {user.role === 'admin' && (
                        <span className="rounded-full bg-primary px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white">
                          Admin
                        </span>
                      )}
                      {disabled && (
                        <span className="rounded-full bg-red-50 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-red-600">
                          Deactivated
                        </span>
                      )}
                    </div>
                    <p className="text-[11.5px] text-muted-foreground">{user.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-[11.5px] text-muted-foreground">
                    Joined {user.created_date ? dateLabel(user.created_date) : '—'}
                  </span>
                  {user.role === 'admin' ? (
                    <span className="text-[11.5px] font-medium text-muted-foreground">
                      Always active
                    </span>
                  ) : (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => onSetStatus(user.id, disabled ? 'active' : 'disabled')}
                      className={`rounded-full border px-3 py-1.5 text-[11.5px] font-semibold transition disabled:opacity-50 ${
                        disabled
                          ? 'border-emerald-200 text-emerald-700 hover:bg-emerald-50'
                          : 'border-red-200 text-red-600 hover:bg-red-50'
                      }`}
                    >
                      {disabled ? 'Activate' : 'Deactivate'}
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}