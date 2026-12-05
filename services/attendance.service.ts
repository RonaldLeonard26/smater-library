// services/attendance.service.ts
import { supabase } from '@/lib/supabase/client';

export type RecordVisitResult = {
  status: 'RECORDED' | 'ALREADY_RECORDED';
  full_name: string;
};

export type TodayVisit = {
  visit_id: string;
  full_name: string;
  nis: string | null;
  nisn: string | null;
  visited_at: string;
};

export const attendanceServices = {
  async recordVisit(nisn: string): Promise<RecordVisitResult> {
    const { data, error } = await supabase.rpc('record_visit', {
      p_nisn: nisn,
    });
    if (error) throw new Error(error.message);
    return data as RecordVisitResult;
  },

  async getTodayVisits(): Promise<TodayVisit[]> {
    const { data, error } = await supabase.rpc('get_today_visits', {
      p_limit: 200,
    });
    if (error) throw new Error(error.message);
    return (data ?? []) as TodayVisit[];
  },
};
