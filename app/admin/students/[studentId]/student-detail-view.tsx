'use client';

import useGetStudentId from '../hooks/useGetStudentId';
import Detail from './components/detail';

export default function StudentDetailView({
  studentId,
}: {
  studentId: string;
}) {
  const { student, isLoading } = useGetStudentId(studentId);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center">
        <p className="text-muted-foreground text-sm animate-pulse">
          Sedang memuat data...
        </p>
      </div>
    );
  }
  if (!student) {
    return (
      <div className="flex items-center justify-between text-muted-foreground text-sm animate-pulse">
        Siswa tidak ditemukan.
      </div>
    );
  }

  return (
    <>
      <Detail
        student={{
          ...student,
          show_on_public_page:
            (student as typeof student & { show_on_public_page?: boolean })
              .show_on_public_page ?? false,
        }}
      />
    </>
  );
}
