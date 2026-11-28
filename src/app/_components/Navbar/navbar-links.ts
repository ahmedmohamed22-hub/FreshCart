import type { LucideIcon } from 'lucide-react';
import { Heart, MapPin, Package, Settings, UserRound } from 'lucide-react';

export type PrimaryNavigationItem =
  | { kind: 'link'; label: string; href: string }
  | { kind: 'categories'; label: string; href: string };

export const primaryNavigation: PrimaryNavigationItem[] = [
  { kind: 'link', label: 'Home', href: '/' },
  { kind: 'link', label: 'Shop', href: '/shop' },
  { kind: 'categories', label: 'Categories', href: '/categories' },
  { kind: 'link', label: 'Brands', href: '/categories/brands' },
];

export type AccountNavigationItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const accountNavigation: AccountNavigationItem[] = [
  { label: 'My Profile', href: '/profile', icon: UserRound },
  { label: 'My Orders', href: '/allorders', icon: Package },
  { label: 'My Wishlist', href: '/wishlist', icon: Heart },
  { label: 'Addresses', href: '/profile#addresses', icon: MapPin },
  { label: 'Settings', href: '/profile#security', icon: Settings },
];

export const mobileAccountNavigation = accountNavigation.slice(0, 2);
