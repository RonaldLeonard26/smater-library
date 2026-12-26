'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { ChevronRight, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';
import { Spinner } from '../ui/spinner';
import { Separator } from '../ui/separator';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '../ui/collapsible';
import useLogOut from '../hooks/useLogout';
import { SIDEBAR_ADMIN } from './sidebar-item';
import Image from 'next/image';

interface SidebarProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

export default function Sidebard({ setOpen }: SidebarProps) {
  const pathname = usePathname();
  const { logOut, isPendingLogOut } = useLogOut();
  const [manuallyOpenGroups, setManuallyOpenGroups] = useState<
    Record<string, boolean>
  >({});

  return (
    <div className="flex h-screen flex-col justify-between p-3">
      <div className="flex flex-col gap-6">
        <Link
          href="/"
          className="text-base flex gap-1 items-center font-semibold text-primary"
        >
          <Image
            src={'/images/design.svg'}
            alt="logo"
            width={40}
            height={40}
            className="object-cover"
            loading="eager"
          />
          SMATER
          <span className="font-serif font-medium text-black">-l𝓲brary.</span>
        </Link>
        <Separator className="md:hidden" />

        <div className="space-y-3">
          {SIDEBAR_ADMIN.map((item) => {
            const Icon = item.icon;

            /* ---------- menu dengan sub-menu ---------- */
            if (item.children) {
              const isChildActive = item.children.some((c) =>
                pathname.startsWith(c.href),
              );
              const isOpen = manuallyOpenGroups[item.key] ?? isChildActive;

              return (
                <Collapsible
                  key={item.key}
                  open={isOpen}
                  onOpenChange={(v) =>
                    setManuallyOpenGroups((p) => ({ ...p, [item.key]: v }))
                  }
                  className="group/collapsible space-y-1"
                >
                  <CollapsibleTrigger asChild>
                    <button
                      type="button"
                      className={cn(
                        'flex w-full items-center gap-2 rounded-md p-2 text-sm font-medium transition-colors hover:bg-gray-200',
                        isChildActive && 'font-semibold text-teal-600',
                      )}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{item.label}</span>
                      <ChevronRight className="ml-auto h-4 w-4 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                    </button>
                  </CollapsibleTrigger>

                  <CollapsibleContent className="my-1 ml-2 space-y-1 border-l-2 border-slate-100 pl-2">
                    {item.children.map((sub) => {
                      const SubIcon = sub.icon;
                      const isActive = pathname.startsWith(sub.href);
                      return (
                        <Link
                          key={sub.key}
                          href={sub.href}
                          onClick={() => setOpen(false)}
                          className={cn(
                            'flex items-center gap-2 rounded-md p-2 text-sm transition-colors',
                            isActive
                              ? 'bg-teal-600 font-medium text-white'
                              : 'text-slate-600 hover:bg-gray-200',
                          )}
                        >
                          {SubIcon && <SubIcon className="h-4 w-4 shrink-0" />}
                          <span>{sub.label}</span>
                        </Link>
                      );
                    })}
                  </CollapsibleContent>
                </Collapsible>
              );
            }

            /* ---------- menu biasa ---------- */
            const isActive = item.href ? pathname.startsWith(item.href) : false;
            return (
              <Link
                key={item.key}
                href={item.href!}
                onClick={() => setOpen(false)}
                className={cn(
                  'flex items-center gap-2 rounded-md p-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-teal-600 text-white'
                    : 'text-slate-700 hover:bg-gray-200',
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      <Button
        className="flex items-center justify-center gap-2 text-destructive hover:bg-rose-300 hover:text-white"
        variant="outline"
        type="button"
        onClick={() => logOut()}
        disabled={isPendingLogOut}
      >
        <LogOut />
        {isPendingLogOut ? <Spinner className="size-6" /> : 'Logout'}
      </Button>
    </div>
  );
}
