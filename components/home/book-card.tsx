import { BookOpen } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '../ui/badge';
import { cn } from '@/lib/utils';
import { ShelfBook } from '@/types/home';

export default function BookCard({
  book,
  showLoans,
  rank,
}: {
  book: ShelfBook;
  showLoans?: boolean;
  rank?: number;
}) {
  const out = book.availableCopies === 0;
  return (
    <Link
      href={`/books/${book.id}`}
      className="group flex h-full flex-col gap-2 rounded-2xl border border-slate-200/70 bg-white p-2 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative aspect-3/4 w-full overflow-hidden rounded-xl bg-slate-100">
        {book.coverUrl ? (
          <Image
            src={book.coverUrl}
            alt={`Cover ${book.title}`}
            fill
            sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 45vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-slate-300">
            <BookOpen className="size-10" />
          </div>
        )}

        {rank !== undefined && (
          <span className="absolute left-2 top-2 flex size-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-white shadow">
            {rank}
          </span>
        )}

        <span
          className={cn(
            'absolute bottom-2 right-2 rounded-full px-2 py-0.5 text-[10px] font-semibold shadow-sm backdrop-blur',
            out ? 'bg-red-500/90 text-white' : 'bg-white/90 text-primary',
          )}
        >
          {out ? 'Stok habis' : `${book.availableCopies} tersedia`}
        </span>
      </div>

      <div className="min-w-0 flex-1 space-y-1 p-2">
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
        {showLoans && book.totalLoans !== undefined && (
          <p className="pt-1 text-[11px] font-medium text-amber-600">
            {book.totalLoans}x dipinjam
          </p>
        )}
      </div>
    </Link>
  );
}
