import { RankItem } from '@/types/home';
import { BookOpenCheck } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { initial } from './staff-card';

interface RankCardProps {
  title: string;
  unit: string;
  icon: typeof BookOpenCheck;
  items: RankItem[];
}

export default function RankCard({
  title,
  icon: Icon,
  unit,
  items,
}: RankCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="flex items-center gap-2 font-semibold text-slate-800">
          <Icon className="size-5 text-primary" /> {title}
        </h3>
        <span className="text-xs text-slate-400">Bulan ini</span>
      </div>
      {items.length === 0 ? (
        <p className="py-6 text-center text-xs text-muted-foreground">
          Belum ada data bulan ini.
        </p>
      ) : (
        <ol className="space-y-3">
          {items.map((r, i) => (
            <li key={`${r.name}-${i}`} className="flex items-center gap-3">
              <span className="w-5 text-sm font-bold text-slate-400">
                {i + 1}
              </span>
              <Avatar className="size-9">
                <AvatarImage src={r.photo ?? undefined} alt={r.name} />
                <AvatarFallback>{initial(r.name)}</AvatarFallback>
              </Avatar>
              <span className="min-w-0 flex-1 truncate text-sm font-medium text-slate-700">
                {r.name}
              </span>
              <span className="shrink-0 text-xs font-semibold text-primary">
                {r.total} {unit}
              </span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
