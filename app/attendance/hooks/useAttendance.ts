'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { attendanceServices } from '@/services/attendance.service';

export type Feedback =
  | { type: 'success' | 'info'; name: string; message: string }
  | { type: 'error'; message: string };

export default function useAttendance() {
  const queryClient = useQueryClient();
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [nisn, setNisn] = useState('');
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  const visits = useQuery({
    queryKey: ['attendance', 'today'],
    queryFn: attendanceServices.getTodayVisits,
  });

  const showFeedback = useCallback((f: Feedback) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setFeedback(f);
    timerRef.current = setTimeout(() => setFeedback(null), 5000);
  }, []);

  useEffect(() => {
    inputRef.current?.focus();
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const record = useMutation({
    mutationFn: (value: string) => attendanceServices.recordVisit(value),
    onSuccess: (res) => {
      if (res.status === 'RECORDED') {
        showFeedback({
          type: 'success',
          name: res.full_name,
          message: `Kunjungan ke-${res.visit_number} hari ini tercatat`,
        });
      } else {
        showFeedback({
          type: 'info',
          name: res.full_name,
          message: 'Baru saja tercatat, tunggu 2 menit untuk mencatat lagi',
        });
      }
      queryClient.invalidateQueries({ queryKey: ['attendance', 'today'] });
    },
    onError: (e: Error) => showFeedback({ type: 'error', message: e.message }),
    onSettled: () => {
      setNisn('');
      inputRef.current?.focus();
    },
  });

  const onChange = (value: string) =>
    setNisn(value.replace(/\D/g, '').slice(0, 10));

  const submit = () => {
    if (record.isPending) return;
    if (nisn.length !== 10) {
      showFeedback({ type: 'error', message: 'NISN harus 10 digit angka.' });
      return;
    }
    record.mutate(nisn);
  };

  return {
    inputRef,
    nisn,
    onChange,
    submit,
    isRecording: record.isPending,
    feedback,
    visits,
  };
}
