import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';
import { TodayVisit } from '@/types/attendance';
import { Users } from 'lucide-react';

interface TodayVisitsCardProps {
  visits: TodayVisit[];
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
}

const timeFmt = new Intl.DateTimeFormat('id-ID', {
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Asia/Makassar',
});

export default function TodayVisitCard({
  isError,
  isLoading,
  onRetry,
  visits,
}: TodayVisitsCardProps) {
  const uniqueCount = new Set(visits.map((v) => v.nisn)).size;

  return (
    <Card className="border-slate-200/80 shadow-sm">
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <CardTitle className="flex items-center gap-2 text-base">
          <Users className="size-5 text-primary" /> Kunjungan Hari Ini
        </CardTitle>
        <span className="text-sm font-semibold text-primary">
          {visits.length} kunjungan . {uniqueCount} siswa
        </span>
      </CardHeader>
      <CardContent className="max-h-96 overflow-y-auto scrollbar-thin">
        {isLoading ? (
          <div className="flex justify-center py-8">
            <Spinner className="size-6" />
          </div>
        ) : isError ? (
          <div className="flex flex-col items-center gap-2 py-8 text-center">
            <p className="text-xs text-destructive">
              Gagal memuat daftar kunjungan.
            </p>
            <Button size="sm" variant="outline" onClick={onRetry}>
              Coba lagi
            </Button>
          </div>
        ) : visits.length === 0 ? (
          <p className="py-8 text-center text-xs text-muted-foreground">
            Belum ada pengunjung hari ini.
          </p>
        ) : (
          <ul className="divide-y">
            {visits.map((v, i) => (
              <li
                key={v.visit_id}
                className="flex items-center justify-between gap-3 py-2.5 text-sm"
              >
                <div className="min-w-0">
                  <p className="truncate font-medium text-slate-800">
                    {visits.length - i}. {v.full_name}
                  </p>
                  {Number(v.visit_number) > 1 && (
                    <Badge variant="outline" className="ml-2 text-[10px]">
                      ke-{v.visit_number}
                    </Badge>
                  )}
                  <p className="text-xs text-muted-foreground">
                    NIS {v.nis ?? '-'}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-xs text-slate-500">
                  {timeFmt.format(new Date(v.visited_at))}
                </span>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
