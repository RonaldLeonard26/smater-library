import { authServices } from '@/services/auth.service';
import { useQuery } from '@tanstack/react-query';

export default function useMyProfile() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['my-profile'],
    queryFn: authServices.getProfile,
  });

  return { data, isLoading, isError, refetch };
}
