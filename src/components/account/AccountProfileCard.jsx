import { useState } from 'react';
import { Mail, UserRound } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import AvatarUploader from '@/components/account/AvatarUploader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function AccountProfileCard() {
  const { user, checkUserAuth } = useAuth();
  const [form, setForm] = useState({
    display_name: user?.display_name || user?.full_name || '',
    phone: user?.phone || '',
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  const set = (key) => (event) => {
    setSaved(false);
    setForm((prev) => ({ ...prev, [key]: event.target.value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    if (!form.display_name.trim()) {
      setError('Please enter your name.');
      return;
    }
    setSaving(true);
    try {
      await base44.auth.updateMe({
        display_name: form.display_name.trim(),
        phone: form.phone.trim(),
      });
      await checkUserAuth();
      setSaved(true);
    } catch (err) {
      setError(err.message || 'Could not save your profile.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rounded-2xl border border-border/70 bg-white p-5">
      <div className="flex items-center gap-2.5">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary/5 text-primary">
          <UserRound className="h-4 w-4" />
        </span>
        <div>
          <h2 className="text-sm font-bold text-primary">Profile</h2>
          <p className="text-[11.5px] text-muted-foreground">How you appear across BookNest.</p>
        </div>
      </div>

      <div className="mt-4">
        <AvatarUploader />
      </div>

      {error && (
        <p className="mt-3 rounded-lg bg-destructive/10 px-3 py-2 text-[12px] text-destructive">
          {error}
        </p>
      )}

      <form onSubmit={submit} className="mt-4 space-y-3">
        <div>
          <Label htmlFor="account-name" className="text-[12px] text-slate-600">
            Full name
          </Label>
          <Input
            id="account-name"
            value={form.display_name}
            onChange={set('display_name')}
            className="mt-1 h-10 rounded-xl"
            placeholder="Your full name"
          />
        </div>
        <div>
          <Label htmlFor="account-phone" className="text-[12px] text-slate-600">
            Mobile
          </Label>
          <Input
            id="account-phone"
            value={form.phone}
            onChange={set('phone')}
            className="mt-1 h-10 rounded-xl"
            placeholder="98765 43210"
          />
        </div>
        <div>
          <Label className="text-[12px] text-slate-600">Email</Label>
          <div className="mt-1 flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2 text-[13px] text-slate-600">
            <Mail className="h-4 w-4 text-muted-foreground" />
            <span className="truncate">{user?.email}</span>
          </div>
        </div>
        <Button
          type="submit"
          disabled={saving}
          className="h-10 w-full rounded-full bg-primary text-[13px] font-semibold"
        >
          {saving ? 'Saving…' : saved ? 'Saved' : 'Save changes'}
        </Button>
      </form>
    </div>
  );
}