import {
  BookOpen,
  Clock,
  Home,
  Info,
  LayoutDashboard,
  LogIn,
  LucideIcon,
  User,
} from 'lucide-react';
import { NavProfile } from './useNavbar';

export type NavItem = {
  title: string;
  href: string;
  icon: LucideIcon;
};

export const MAIN_NAV: NavItem[] = [
  { title: 'Beranda', href: '/', icon: Home },
  { title: 'Katalog', href: '/books', icon: BookOpen },
  { title: 'Tentang', href: '/#tentang', icon: Info },
];

export function getAccountItem(
  profile: NavProfile | null,
  isAuthenticated: boolean,
): NavItem {
  if (!isAuthenticated) return { title: 'Masuk', href: '/auth', icon: LogIn };
  if (!profile || profile.status !== 'ACTIVE')
    return { title: 'Status', href: '/auth/status', icon: Clock };
  if (profile.role === 'ADMIN')
    return { title: 'Admin', href: '/admin/dashboard', icon: LayoutDashboard };
  return { title: 'Akun', href: '/student/profile', icon: User }; // sesuaikan route akun siswa
}

export const isActivePath = (pathname: string, href: string) =>
  href === '/'
    ? pathname === '/'
    : href.startsWith('/#')
      ? false
      : pathname.startsWith(href);
