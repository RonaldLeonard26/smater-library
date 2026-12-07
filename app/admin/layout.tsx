'use client';

import AdminHeader from '@/components/sidebar/admin-header';
import Sidebard from '@/components/sidebar/sidebar';
import { cn } from '@/lib/utils';

import { useState } from 'react';

export default function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [open, setOpen] = useState(false);
  return (
    <section className="flex min-h-screen w-full lg:h-screen lg:overflow-hidden">
      {/* sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-64 border-r  bg-background transition-transform duration-300',
          open ? 'translate-x-0' : '-translate-x-full',
          'lg:relative lg:translate-x-0',
        )}
      >
        <Sidebard open={open} setOpen={setOpen} />
      </aside>
      {/* main content */}
      <main className="flex min-h-0 min-w-0 flex-1 flex-col py-2 px-3 lg:h-screen lg:overflow-hidden">
        <div className="shrink-0">
          <AdminHeader open={open} setOpen={setOpen} />
        </div>
        <div className="min-h-0 flex-1">{children}</div>
      </main>
    </section>
  );
}
