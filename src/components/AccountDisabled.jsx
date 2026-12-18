import { LogOut, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AccountDisabled({ email, onLogout }) {
  return (
    <div className="grid min-h-screen place-items-center bg-background px-4">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-destructive/10 text-destructive">
          <ShieldAlert className="h-6 w-6" />
        </span>
        <h1 className="mt-4 font-heading text-xl font-bold text-primary">This account is deactivated</h1>
        <p className="mt-2 text-[13px] text-muted-foreground">
          Access for {email || 'this account'} has been turned off. Contact BookNest support if you
          think this is a mistake.
        </p>
        <Button onClick={onLogout} variant="outline" className="mt-6 h-10 rounded-full">
          <LogOut className="mr-1.5 h-4 w-4" /> Log out
        </Button>
      </div>
    </div>
  );
}