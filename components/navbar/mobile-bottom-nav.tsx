'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { NavProfile } from './useNavbar';
import { getAccountItem, isActivePath, MAIN_NAV } from './nav-config';

type Props = {
  profile: NavProfile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
};

export default function MobileBottomNav({
  profile,
  isAuthenticated,
  isLoading,
}: Props) {
  const pathname = usePathname();
  const account = getAccountItem(profile, isAuthenticated);
  const items = [...MAIN_NAV, account];

  return (
    <nav
      suppressHydrationWarning
      aria-label="Navigasi utama"
      className="fixed inset-x-0 bottom-0 z-50 border-t bg-white/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
    >
      <ul className="grid grid-cols-4">
        {items.map((item, i) => {
          const Icon = item.icon;
          const active = isActivePath(pathname, item.href);
          const isAccountSlot = i === items.length - 1;
          return (
            <li key={item.title}>
              <Link
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex flex-col items-center gap-0.5 py-2 text-[11px] font-medium transition-colors',
                  active ? 'text-primary' : 'text-slate-500',
                  isAccountSlot && isLoading && 'opacity-50',
                )}
              >
                <span
                  className={cn(
                    'rounded-full px-4 py-1 transition-colors',
                    active && 'bg-accent',
                  )}
                >
                  <Icon className="size-5" />
                </span>
                {item.title}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
