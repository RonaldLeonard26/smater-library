// services/attendance.service.ts
import { supabase } from '@/lib/supabase/client';
import { RecordVisitResult, TodayVisit } from '@/types/attendance';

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
