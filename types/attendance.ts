export type RecordVisitResult = {
  status: 'RECORDED' | 'TOO_SOON';
  full_name: string;
  visit_number: number;
};

export type TodayVisit = {
  visit_id: string;
  full_name: string;
  nis: string | null;
  nisn: string | null;
  visited_at: string;
  visit_number: number | string;
};
