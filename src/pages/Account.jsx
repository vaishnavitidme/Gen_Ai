import { useAuth } from '@/lib/AuthContext';
import PageHeader from '@/components/PageHeader';
import AccountProfileCard from '@/components/account/AccountProfileCard';
import AccountSecurityCard from '@/components/account/AccountSecurityCard';
import { dateLabel } from '@/lib/format';

export default function Account() {
  const { user } = useAuth();
  const name = user?.display_name || user?.full_name || 'there';
  const status = user?.account_status === 'disabled' ? 'Deactivated' : 'Active';

  const rows = [
    { label: 'Email', value: user?.email || '—' },
    { label: 'Member since', value: user?.created_date ? dateLabel(user.created_date) : '—' },
    { label: 'Account status', value: status },
    { label: 'Account type', value: user?.role === 'admin' ? 'Administrator' : 'Student' },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="My account"
        title={`Hi, ${name.split(' ')[0]}`}
        description="Manage your profile picture, personal details and password."
      />

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
          <div className="space-y-6">
            <AccountProfileCard />
            <AccountSecurityCard />
          </div>

          <aside className="h-fit rounded-2xl border border-border/70 bg-white p-5">
            <h2 className="text-sm font-bold text-primary">Account details</h2>
            <dl className="mt-3 space-y-3">
              {rows.map((row) => (
                <div key={row.label}>
                  <dt className="text-[11px] uppercase tracking-[0.12em] text-slate-400">
                    {row.label}
                  </dt>
                  <dd className="mt-0.5 break-words text-[13px] font-medium text-primary">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 border-t border-border/60 pt-3 text-[11.5px] text-muted-foreground">
              Your details stay private to your account. Only you can change them.
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}