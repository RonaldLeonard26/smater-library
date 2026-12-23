'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import useAttendance from '../hooks/useAttendance';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import FeedbackPanel from './feedback-panel';
import TodayVisitCard from './today-visit-card';

export default function Attendance() {
  const { inputRef, nisn, onChange, submit, isRecording, feedback, visits } =
    useAttendance();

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

      <TodayVisitCard
        visits={visits.data ?? []}
        isLoading={visits.isLoading}
        isError={visits.isError}
        onRetry={() => visits.refetch()}
      />
    </div>
  );
}
