import { catalogHref } from '@/app/(public)/books/components/catalog-params';
import { cn } from '@/lib/utils';
import { CatalogParams } from '@/types/catalog';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';

function pageWindow(page: number, total: number): (number | '…')[] {
  const nums = [...new Set([1, total, page - 1, page, page + 1])]
    .filter((n) => n >= 1 && n <= total)
    .sort((a, b) => a - b);

  const out: (number | '…')[] = [];

  nums.forEach((n, i) => {
    if (i > 0 && n - nums[i - 1] > 1) out.push('…');
    out.push(n);
  });

  return out;
}
const base =
  'flex size-9 items-center justify-center rounded-full border text-sm font-medium transition-colors';

export default function CatalogPagination({
  current,
  totalPages,
}: {
  current: CatalogParams;
  totalPages: number;
}) {
  if (totalPages <= 1) return null;
  const href = (page: number) => catalogHref({ ...current, page });

  return (
    <nav
      aria-label="Halaman katalog"
      className="flex items-center justify-center gap-1.5 pt-4"
    >
      {current.page > 1 ? (
        <Link
          href={href(current.page - 1)}
          aria-label="Sebelumnya"
          className={cn(base, 'bg-white hover:bg-accent')}
        >
          <ChevronLeft className="size-4" />
        </Link>
      ) : (
        <span className={cn(base, 'opacity-40')}>
          <ChevronLeft className="size-4" />
        </span>
      )}

      {pageWindow(current.page, totalPages).map((p, i) =>
        p === '…' ? (
          <span key={`gap-${i}`} className="px-1 text-slate-400">
            …
          </span>
        ) : (
          <Link
            key={p}
            href={href(p)}
            aria-current={p === current.page ? 'page' : undefined}
            className={cn(
              base,
              p === current.page
                ? 'border-primary bg-primary text-white'
                : 'bg-white hover:bg-accent',
            )}
          >
            {p}
          </Link>
        ),
      )}

      {current.page < totalPages ? (
        <Link
          href={href(current.page + 1)}
          aria-label="Berikutnya"
          className={cn(base, 'bg-white hover:bg-accent')}
        >
          <ChevronRight className="size-4" />
        </Link>
      ) : (
        <span className={cn(base, 'opacity-40')}>
          <ChevronRight className="size-4" />
        </span>
      )}
    </nav>
  );
}
