import Image from 'next/image';
import { BookOpen } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import WishlistButton from './wishlist-button';
import { CatalogBook } from '@/types/catalog';

export default function CatalogCard({ book }: { book: CatalogBook }) {
  const { availableCopies: avail, totalCopies: total } = book;
  const out = avail === 0;

  return (
    <article className="flex h-full flex-col gap-3 rounded-2xl border border-slate-200/70 bg-white p-2 shadow-sm transition-shadow hover:shadow-md">
      <div className="relative aspect-3/4 w-full overflow-hidden rounded-xl bg-slate-100">
        {book.coverUrl ? (
          <Image
            src={book.coverUrl}
            alt={`Cover ${book.title}`}
            fill
            sizes="(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 45vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-slate-300">
            <BookOpen className="size-10" />
          </div>
        )}
        <WishlistButton bookId={book.id} />
      </div>

      <div className="min-w-0 flex-1 space-y-1">
        <Badge
          variant="outline"
          className="max-w-full truncate py-0 text-[10px]"
        >
          {book.category}
        </Badge>
        <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-slate-800">
          {book.title}
        </h3>
        <p className="line-clamp-1 text-xs text-slate-500">
          {book.authors.length ? book.authors.join(', ') : '-'}
        </p>
      </div>

      <p
        className={cn(
          'text-xs font-medium',
          total === 0
            ? 'text-slate-400'
            : out
              ? 'text-red-500'
              : 'text-primary',
        )}
      >
        {total === 0
          ? 'Belum ada eksemplar'
          : out
            ? `Stok habis (${total} eksemplar)`
            : ` ${total} tersedia`}
      </p>
    </article>
  );
}
