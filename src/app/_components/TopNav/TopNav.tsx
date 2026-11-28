import Link from 'next/link';
import {
  Gift,
  LogOut,
  Mail,
  Phone,
  Truck,
  UserRound,
  UserPlus,
} from 'lucide-react';

type TopNavProps = {
  loggedIn: boolean;
  accountName: string;
  onSignOut: () => void;
};

export default function TopNav({
  loggedIn,
  accountName,
  onSignOut,
}: TopNavProps) {
  return (
    <div className="hidden border-b border-slate-200 bg-white text-[11px] text-slate-600 md:block">
      <div className="mx-auto flex h-10 max-w-350 items-center justify-between gap-4 px-5 xl:px-8">
        <div className="flex shrink-0 items-center gap-6">
          <span className="flex items-center gap-2 whitespace-nowrap">
            <Truck className="size-3.5 fill-primary text-primary" />
            Free Shipping on Orders 500 EGP
          </span>
          <span className="hidden items-center gap-2 whitespace-nowrap sm:flex">
            <Gift className="size-3.5 fill-primary text-primary" />
            New Arrivals Daily
          </span>
        </div>

        {/* Contact links  */}
        <div className="flex min-w-0 items-center gap-4 whitespace-nowrap">
          <Link
            href="tel:+18001234567"
            className="hidden items-center gap-1.5 hover:text-primary lg:flex"
          >
            <Phone className="size-3.5 fill-slate-500" /> +1 (800) 123-4567
          </Link>
          <Link
            href="mailto:support@freshcart.com"
            className="hidden items-center gap-1.5 hover:text-primary lg:flex"
          >
            <Mail className="size-3.5" /> support@freshcart.com
          </Link>
          <span className="hidden h-5 w-px bg-slate-200 lg:block" />
          {loggedIn ? (
            <>
              <Link
                href="/profile"
                className="flex max-w-40 items-center gap-1.5 truncate hover:text-primary"
              >
                <UserRound className="size-3.5 shrink-0" />
                <span className="truncate">{accountName}</span>
              </Link>
              <button
                type="button"
                onClick={onSignOut}
                className="flex items-center gap-1.5 text-rose-600 hover:text-rose-700 cursor-pointer"
              >
                <LogOut className="size-3.5" /> Sign Out
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="flex items-center gap-1.5 hover:text-primary"
              >
                <UserRound className="size-3.5" /> Sign In
              </Link>
              <Link
                href="/register"
                className="flex items-center gap-1.5 hover:text-primary"
              >
                <UserPlus className="size-3.5" /> Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
