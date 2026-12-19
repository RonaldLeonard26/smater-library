'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import useAttendance from '../hooks/useAttendance';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import FeedbackPanel from './feedback-panel';
import { Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const timeFmt = new Intl.DateTimeFormat('id-ID', {
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Asia/Makassar',
});

export default function Attendance() {
  const { inputRef, nisn, onChange, submit, isRecording, feedback, visits } =
    useAttendance();
  const list = visits.data ?? [];
  const uniqueCount = new Set(list.map((v) => v.nisn)).size;

  return (
    <div className="mx-auto grid max-w-3xl gap-4 p-2">
      <Card className="border-slate-200/80 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Daftar Pengunjung</CardTitle>
          <p className="text-xs text-muted-foreground">Masukan NISN siswa</p>
        </CardHeader>
        <CardContent className="grid gap-3">
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
          >
            <Input
              ref={inputRef}
              value={nisn}
              onChange={(e) => onChange(e.target.value)}
              inputMode="numeric"
              autoComplete="off"
              maxLength={10}
              placeholder="NISN (10 digit)"
              className="h-12 text-lg tracking-widest"
              disabled={isRecording}
            />
            <Button
              type="submit"
              className="h-12 px-6"
              disabled={isRecording || nisn.length !== 10}
            >
              {isRecording ? <Spinner className="size-5" /> : 'Masuk'}
            </Button>
          </form>

          <FeedbackPanel feedback={feedback} />
        </CardContent>
      </Card>

      <Card className="border-slate-200/80 shadow-sm">
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <CardTitle className="flex items-center gap-2 text-base">
            <Users className="size-5 text-primary" /> Kunjungan Hari Ini
          </CardTitle>
          <span className="text-sm font-semibold text-primary">
            {list.length} kunjungan . {uniqueCount} siswa
          </span>
        </CardHeader>
        <CardContent className="max-h-96 overflow-y-auto scrollbar-thin">
          {visits.isLoading ? (
            <div className="flex justify-center py-8">
              <Spinner className="size-6" />
            </div>
          ) : visits.isError ? (
            <div className="flex flex-col items-center gap-2 py-8 text-center">
              <p className="text-xs text-destructive">
                Gagal memuat daftar kunjungan.
              </p>
              <Button
                size="sm"
                variant="outline"
                onClick={() => visits.refetch()}
              >
                Coba lagi
              </Button>
            </div>
          ) : list.length === 0 ? (
            <p className="py-8 text-center text-xs text-muted-foreground">
              Belum ada pengunjung hari ini.
            </p>
          ) : (
            <ul className="divide-y">
              {list.map((v, i) => (
                <li
                  key={v.visit_id}
                  className="flex items-center justify-between gap-3 py-2.5 text-sm"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-slate-800">
                      {list.length - i}. {v.full_name}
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
    </div>
  );
}
