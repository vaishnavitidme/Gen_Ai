import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock, ShieldCheck } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const STORAGE_KEY = 'booknest_admin_v1';

export const readPasscode = () => sessionStorage.getItem(STORAGE_KEY) || '';
export const storePasscode = (value) => sessionStorage.setItem(STORAGE_KEY, value);
export const clearPasscode = () => sessionStorage.removeItem(STORAGE_KEY);

export default function AdminGate({ onUnlock }) {
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await base44.functions.invoke('adminApi', { passcode, action: 'overview' });
      if (response.data?.error) {
        setError(response.data.error);
        return;
      }
      storePasscode(passcode);
      onUnlock(passcode, response.data);
    } catch (err) {
      setError(err?.response?.data?.error || 'Could not sign in to the admin console.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex max-w-md flex-col justify-center px-4 py-20 sm:px-6">
      <div className="rounded-2xl border border-border/70 bg-white p-7">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary text-white">
          <Lock className="h-5 w-5" />
        </span>
        <h1 className="mt-4 text-xl font-extrabold">BookNest admin console</h1>
        <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
          Manage the catalogue, approve second-hand listings, update orders and read the sales
          analytics.
        </p>

        <form onSubmit={submit} className="mt-5">
          <label htmlFor="passcode" className="text-[12px] font-medium text-slate-600">
            Admin passcode
          </label>
          <Input
            id="passcode"
            type="password"
            value={passcode}
            onChange={(event) => setPasscode(event.target.value)}
            placeholder="Enter passcode"
            className="mt-1.5 h-11 rounded-xl"
          />

          {error && <p className="mt-2 text-[12px] text-red-600">{error}</p>}

          <Button
            type="submit"
            disabled={loading || !passcode}
            className="mt-4 h-11 w-full rounded-full bg-primary text-sm font-semibold"
          >
            {loading ? 'Checking…' : 'Open console'}
          </Button>
        </form>

        <p className="mt-4 flex items-start gap-2 rounded-xl bg-amber-50 px-3 py-2.5 text-[11.5px] leading-relaxed text-amber-800">
          <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          Demo project access — the passcode is <strong>booknest-admin</strong>.
        </p>

        <p className="mt-3 text-center text-[11.5px] text-muted-foreground">
          BookNest administrator?{' '}
          <Link to="/admin/login" className="font-medium text-primary hover:underline">
            Sign in with your account
          </Link>
        </p>
      </div>
    </div>
  );
}