import { Progress } from '@/components/ui/progress';
import { BookCheck, SwatchBook } from 'lucide-react';

interface CardBorrowedProps {
  title: string;
  categoryName: string;
  authors: string[];
  totalLoans: number;
  maxBorrow: number;
}

export default function CardTopBorrowed({
  title,
  categoryName,
  authors,
  totalLoans,
  maxBorrow,
}: CardBorrowedProps) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-start justify-between gap-3 text-sm">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <BookCheck size={16} className="text-amber-600" />
            <p className="line-clamp-1 font-medium text-slate-700">{title}</p>
          </div>
          <p className="line-clamp-1 text-xs text-slate-400">
            {categoryName}
            {authors.length > 0 && ` · ${authors.join(', ')}`}
          </p>
        </div>
        <span className="shrink-0 text-xs font-semibold text-slate-500">
          {totalLoans}x dipinjam
        </span>
      </div>
      <Progress
        value={Math.round((totalLoans / maxBorrow) * 100)}
        className="h-2"
      />
    </div>
  );
}
