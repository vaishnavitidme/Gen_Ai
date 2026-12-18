import { Link } from 'react-router-dom';
import { ChevronDown, LayoutDashboard, LogOut, Receipt, UserRound } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import UserAvatar from '@/components/account/UserAvatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function UserMenu() {
  const { user, logout } = useAuth();
  const name = user?.display_name || user?.full_name || (user?.email || '').split('@')[0] || 'Account';

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label="Account menu"
          className="flex items-center gap-1 rounded-full p-0.5 pr-1.5 transition hover:bg-primary/5"
        >
          <UserAvatar user={user} className="h-8 w-8" />
          <span className="hidden pr-1 text-[13px] font-semibold text-primary md:inline">
            {name.split(' ')[0]}
          </span>
          <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-60 rounded-xl">
        <DropdownMenuLabel>
          <p className="truncate text-[13px] font-semibold text-primary">{name}</p>
          <p className="truncate text-[11.5px] font-normal text-muted-foreground">{user?.email}</p>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link to="/account" className="cursor-pointer">
            <UserRound className="mr-2 h-4 w-4" /> Account settings
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link to="/dashboard" className="cursor-pointer">
            <LayoutDashboard className="mr-2 h-4 w-4" /> My dashboard
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link to="/orders" className="cursor-pointer">
            <Receipt className="mr-2 h-4 w-4" /> My orders
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={() => logout()}
          className="cursor-pointer text-red-600 focus:text-red-600"
        >
          <LogOut className="mr-2 h-4 w-4" /> Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}