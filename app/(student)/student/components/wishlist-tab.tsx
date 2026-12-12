'use client';

import Image from 'next/image';
import Link from 'next/link';
import { BookOpen, Heart, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import useMyProfile from '@/app/admin/settings/hooks/useMyProfile';
import useMyWishlist from '../hooks/useMyWishlists';

export default function WishlistTab() {
  const { data: profile } = useMyProfile();
  const { query, remove } = useMyWishlist(profile!.id);

  if (query.isLoading) {
    return (
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="aspect-3/4 animate-pulse rounded-2xl bg-slate-100"
          />
        ))}
      </div>
    );
  }
  if (query.isError) {
    return (
      <div className="flex flex-col items-center gap-3 py-12 text-center">
        <p className="text-sm text-destructive">Gagal memuat wishlist.</p>
        <Button size="sm" variant="outline" onClick={() => query.refetch()}>
          Coba lagi
        </Button>
      </div>
    );
  }

  const books = query.data ?? [];
  if (books.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 py-14 text-center">
        <div className="rounded-full bg-rose-50 p-4 text-rose-400">
          <Heart className="size-6" />
        </div>
        <p className="text-sm text-muted-foreground">
          Wishlist-mu masih kosong.
        </p>
        <Button asChild size="sm">
          <Link href="/books">Jelajahi katalog</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-500">{books.length} buku di wishlist</p>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {books.map((b) => {
          const out = b.availableCopies === 0;
          return (
            <article
              key={b.id}
              className="flex flex-col gap-3 rounded-2xl border border-slate-200/70 bg-white p-2 shadow-sm"
            >
              <div className="relative aspect-3/4 w-full overflow-hidden rounded-xl bg-slate-100">
                {b.coverUrl ? (
                  <Image
                    src={b.coverUrl}
                    alt={`Cover ${b.title}`}
                    fill
                    sizes="(min-width: 1024px) 22vw, 45vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-slate-300">
                    <BookOpen className="size-10" />
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => remove.mutate(b.id)}
                  disabled={remove.isPending}
                  aria-label={`Hapus ${b.title} dari wishlist`}
                  className="absolute right-2 top-2 flex size-8 items-center justify-center rounded-full bg-white/90 text-rose-500 shadow-sm backdrop-blur transition-transform hover:scale-110 disabled:opacity-50"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
              <div className="min-w-0 flex-1 space-y-1">
                <Badge
                  variant="outline"
                  className="max-w-full truncate py-0 text-[10px]"
                >
                  {b.category}
                </Badge>
                <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-slate-800">
                  {b.title}
                </h3>
                <p className="line-clamp-1 text-xs text-slate-500">
                  {b.authors.length ? b.authors.join(', ') : '-'}
                </p>
              </div>
              <p
                className={cn(
                  'text-xs font-medium',
                  out ? 'text-red-500' : 'text-primary',
                )}
              >
                {out
                  ? 'Stok habis'
                  : `${b.availableCopies} dari ${b.totalCopies} tersedia`}
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
