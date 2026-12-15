'use client';
import { usePathname } from 'next/navigation';
import { NavProfile } from './useNavbar';
import useLogOut from '@/components/hooks/useLogout';
import { getAccountItem, isActivePath, MAIN_NAV } from './nav-config';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { LogOut } from 'lucide-react';
import Image from 'next/image';

interface DekstopNavProps {
  profile: NavProfile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export default function DekstopNav({
  profile,
  isAuthenticated,
  isLoading,
}: DekstopNavProps) {
  const pathname = usePathname();
  const { logOut, isPendingLogOut } = useLogOut();
  const account = getAccountItem(profile, isAuthenticated);

  return (
    <header className="pointer-events-none sticky top-3 z-50 hidden justify-center px-4 md:flex">
      <nav className="pointer-events-auto flex items-center gap-1 rounded-full border border-slate-200/70 bg-white/80 p-1.5 shadow-lg shadow-black/5 backdrop-blur-md">
        <Link
          href="/"
          className="px-4 text-base flex gap-1.5 items-center font-semibold text-primary"
        >
          <Image
            src={'/images/design.svg'}
            alt="logo"
            width={40}
            height={40}
            className="object-cover"
          />
          SMATER
          <span className="font-serif font-medium text-black">-l𝓲brary.</span>
        </Link>

        {MAIN_NAV.map((item) => (
          <Link
            key={item.title}
            href={item.href}
            className={cn(
              'rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors',
              isActivePath(pathname, item.href)
                ? 'bg-accent text-primary'
                : 'text-slate-600 hover:bg-slate-100',
            )}
          >
            {item.title}
          </Link>
        ))}

        <div className="ml-1 border-l pl-2">
          {isLoading ? (
            <div className="h-8 w-20 animate-pulse rounded-full bg-slate-100" />
          ) : !isAuthenticated ? (
            <Button asChild size="sm" className="rounded-full px-5">
              <Link href="/auth">Masuk</Link>
            </Button>
          ) : (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="rounded-full outline-none ring-offset-2 focus-visible:ring-2"
                >
                  <Avatar className="size-8">
                    <AvatarImage
                      src={profile?.profile_picture ?? undefined}
                      alt={profile?.full_name}
                    />
                    <AvatarFallback>
                      {profile?.full_name?.charAt(0).toUpperCase() ?? '?'}
                    </AvatarFallback>
                  </Avatar>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <div className="px-2 py-1.5">
                  <p className="truncate text-sm font-medium">
                    {profile?.full_name}
                  </p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href={account.href}>
                    <account.icon className="size-4" /> {account.title}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="text-destructive focus:text-destructive"
                  disabled={isPendingLogOut}
                  onClick={() => logOut()}
                >
                  <LogOut className="size-4" /> Keluar
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </nav>
    </header>
  );
}
