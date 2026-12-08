import { authServices } from '@/services/auth.service';
import { useQuery } from '@tanstack/react-query';
import useSession from '../hooks/useSession';

export type NavProfile = {
  id: string;
  full_name: string;
  role: 'ADMIN' | 'STUDENT';
  status: 'PENDING' | 'ACTIVE' | 'REJECTED';
  profile_picture: string | null;
};

export default function useNavbar() {
  const { userId, loading: sessionLoading } = useSession();

  const query = useQuery({
    queryKey: ['nav-profile', userId],
    queryFn: () => authServices.getNavProfile(userId!),
    enabled: !!userId && !sessionLoading,
    staleTime: 60_000,
  });

  return {
    profile: query.data ?? null,
    isLoading: sessionLoading || (!!userId && query.isLoading),
    isAuthenticated: !!userId,
  };
}
