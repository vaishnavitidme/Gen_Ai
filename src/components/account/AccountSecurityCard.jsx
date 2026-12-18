import { useState } from 'react';
import { KeyRound, LogOut, ShieldCheck } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import { Button } from '@/components/ui/button';

export default function AccountSecurityCard() {
  const { user, logout } = useAuth();
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const sendReset = async () => {
    setError('');
    setSending(true);
    try {
      await base44.auth.resetPasswordRequest(user.email);
      setSent(true);
    } catch (err) {
      setError(err.message || 'Could not send the reset link.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="rounded-2xl border border-border/70 bg-white p-5">
      <div className="flex items-center gap-2.5">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary/5 text-primary">
          <ShieldCheck className="h-4 w-4" />
        </span>
        <div>
          <h2 className="text-sm font-bold text-primary">Security</h2>
          <p className="text-[11.5px] text-muted-foreground">Password and session controls.</p>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-border/70 bg-background p-4">
        <div className="flex items-start gap-2.5">
          <KeyRound className="mt-0.5 h-4 w-4 text-primary" />
          <div>
            <p className="text-[13px] font-semibold text-primary">Change password</p>
            <p className="mt-0.5 text-[11.5px] text-muted-foreground">
              We email a secure link to {user?.email}. It expires shortly after it is sent.
            </p>
          </div>
        </div>
        {error && <p className="mt-2 text-[11.5px] text-destructive">{error}</p>}
        {sent && (
          <p className="mt-2 rounded-lg bg-emerald-50 px-3 py-2 text-[11.5px] text-emerald-700">
            Reset link sent. Check your inbox to set a new password.
          </p>
        )}
        <Button
          type="button"
          variant="outline"
          onClick={sendReset}
          disabled={sending}
          className="mt-3 h-9 rounded-full border-border text-[12px]"
        >
          {sending ? 'Sending…' : 'Email me a reset link'}
        </Button>
      </div>

      <div className="mt-3 flex items-center justify-between rounded-xl border border-border/70 bg-background px-4 py-3">
        <div>
          <p className="text-[13px] font-semibold text-primary">Sign out</p>
          <p className="text-[11.5px] text-muted-foreground">Ends this session on this device.</p>
        </div>
        <Button
          type="button"
          variant="outline"
          onClick={() => logout()}
          className="h-9 rounded-full border-border text-[12px] text-red-600"
        >
          <LogOut className="mr-1.5 h-3.5 w-3.5" /> Log out
        </Button>
      </div>
    </div>
  );
}