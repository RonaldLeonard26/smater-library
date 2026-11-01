import useDebounce from '@/components/hooks/useDebounce';
import { studentServices } from '@/services/students.service';
import { GetStudentParams } from '@/types/student';
import { keepPreviousData, useQuery } from '@tanstack/react-query';

export default function useGetStudents({
  search,
  page,
  limit,
  status,
}: GetStudentParams) {
  const debouncedSearch = useDebounce(search, 300);
  const query = useQuery({
    queryKey: ['students', debouncedSearch, page, limit, status],
    queryFn: () =>
      studentServices.getStudents({ search: debouncedSearch, page, limit, status }),
    placeholderData: keepPreviousData,
  });

  return {
    students: query.data?.items ?? [],
    total: query.data?.total ?? 0,
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  };
}
