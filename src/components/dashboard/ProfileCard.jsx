import { useState } from 'react';
import { UserRound } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { saveProfile } from '@/lib/profile';

export default function ProfileCard({ profile, onSaved }) {
  const [form, setForm] = useState(profile);
  const [saved, setSaved] = useState(false);

  const set = (key) => (event) => {
    setSaved(false);
    setForm((prev) => ({ ...prev, [key]: event.target.value }));
  };

  const submit = (event) => {
    event.preventDefault();
    saveProfile(form);
    setSaved(true);
    onSaved?.(form);
  };

  return (
    <div className="rounded-2xl border border-border/70 bg-white p-5">
      <div className="flex items-center gap-2.5">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary/5 text-primary">
          <UserRound className="h-4 w-4" />
        </span>
        <div>
          <h2 className="text-sm font-bold text-primary">Profile information</h2>
          <p className="text-[11.5px] text-muted-foreground">Used to prefill checkout and find your orders.</p>
        </div>
      </div>

      <form onSubmit={submit} className="mt-4 space-y-3">
        <div>
          <Label htmlFor="profile-name" className="text-[12px] text-slate-600">Name</Label>
          <Input id="profile-name" value={form.name || ''} onChange={set('name')} className="mt-1 h-10 rounded-xl" placeholder="Your name" />
        </div>
        <div>
          <Label htmlFor="profile-email" className="text-[12px] text-slate-600">Email</Label>
          <Input id="profile-email" type="email" value={form.email || ''} onChange={set('email')} className="mt-1 h-10 rounded-xl" placeholder="you@student.edu" />
        </div>
        <div>
          <Label htmlFor="profile-phone" className="text-[12px] text-slate-600">Mobile</Label>
          <Input id="profile-phone" value={form.phone || ''} onChange={set('phone')} className="mt-1 h-10 rounded-xl" placeholder="98765 43210" />
        </div>
        <Button type="submit" className="h-10 w-full rounded-full bg-primary text-[13px] font-semibold">
          {saved ? 'Saved' : 'Save profile'}
        </Button>
      </form>
    </div>
  );
}