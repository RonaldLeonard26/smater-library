import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface CardWishlistProps {
  title: string;
  authors: string[];
  category: string;
  availableCopies: number;
  count: number;
}

export default function CardWishlist({
  title,
  authors,
  category,
  availableCopies,
  count,
}: CardWishlistProps) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-lg bg-slate-50/80 p-3 transition-colors hover:bg-slate-100/80">
      <div className="min-w-0 space-y-1">
        <div className="flex items-center gap-2">
          <h4 className="line-clamp-1 text-sm font-semibold text-slate-800">
            {title}
          </h4>
          <Badge variant="outline" className="shrink-0 py-0 text-[10px]">
            {category}
          </Badge>
        </div>
        <p className="line-clamp-1 text-xs text-slate-500">
          {authors.length ? authors.join(', ') : '-'}
        </p>
      </div>
      <div className="shrink-0 text-right">
        <span className="block text-xs font-bold text-rose-500">
          {count} wishlist
        </span>
        <span
          className={cn(
            'block text-[11px] font-medium',
            availableCopies === 0
              ? 'font-semibold text-red-500'
              : 'text-primary',
          )}
        >
          {availableCopies === 0
            ? 'Stok habis'
            : `Sisa ${availableCopies} stok`}
        </span>
      </div>
    </div>
  );
}
