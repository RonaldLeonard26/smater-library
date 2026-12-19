import { PublicStats } from '@/types/home';
import { BookCopy, BookOpenCheck, CalendarDays, DoorOpen } from 'lucide-react';

export default function StatsStrip({ stats }: { stats: PublicStats }) {
  const items = [
    {
      label: 'Kunjungan bulan ini',
      value: stats.monthVisits,
      icon: CalendarDays,
    },
    { label: 'Total kunjungan', value: stats.totalVisits, icon: DoorOpen },
    { label: 'Buku dipinjam', value: stats.totalBorrowed, icon: BookOpenCheck },
    { label: 'Judul buku', value: stats.totalBooks, icon: BookCopy },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {items.map(({ label, value, icon: Icon }) => (
        <div
          key={label}
          className="flex items-center gap-3 rounded-2xl border border-teal-100 bg-white/80 p-4 shadow-sm backdrop-blur"
        >
          <div className="rounded-xl bg-teal-50 p-2.5 text-primary">
            <Icon className="size-5" />
          </div>
          <div className="min-w-0">
            <p className="text-xl font-bold leading-tight text-slate-800">
              {value.toLocaleString('id-ID')}
            </p>
            <p className="truncate text-xs text-slate-500">{label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
