'use client';

import { useRouter } from 'next/navigation';
import { Heart } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { useCatalogWishlist } from './catalog-wishlist';

export default function WishlistButton({ bookId }: { bookId: string }) {
  const router = useRouter();
  const { mode, ids, toggle, busy } = useCatalogWishlist();

  if (mode === 'hidden') return null; // admin tidak memakai wishlist

  const wished = ids.has(bookId);
  const disabled = mode === 'loading' || mode === 'pending' || busy.has(bookId);

  const onClick = () => {
    if (mode === 'guest') {
      toast('Masuk dulu untuk menyimpan wishlist', {
        action: { label: 'Masuk', onClick: () => router.push('/auth') },
      });
      return;
    }
    toggle(bookId);
  };

  const label =
    mode === 'pending'
      ? 'Akunmu belum aktif'
      : wished
        ? 'Hapus dari wishlist'
        : 'Tambah ke wishlist';

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={wished}
      aria-label={label}
      title={label}
      className="absolute right-2 top-2 z-10 flex size-8 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur transition-transform hover:scale-110 disabled:opacity-50"
    >
      <Heart
        className={cn(
          'size-4',
          wished ? 'fill-rose-500 text-rose-500' : 'text-slate-500',
        )}
      />
    </button>
  );
}
