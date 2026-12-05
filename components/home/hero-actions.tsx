// components/home/hero-actions.tsx
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import useSession from '../hooks/useSession';

export default function HeroActions() {
  const { isAuthenticated } = useSession(); // sesuaikan dengan hook-mu
  if (isAuthenticated) return null;

  return (
    <Button
      asChild
      variant="outline"
      size="lg"
      className="rounded-full border-slate-300 hover:bg-accent"
    >
      <Link href="/auth">Masuk / Daftar</Link>
    </Button>
  );
}
