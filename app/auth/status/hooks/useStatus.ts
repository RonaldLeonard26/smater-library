import { RegistrationStatus } from '@/types/student';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';
import { getMyStatus, signOutAction } from '../my-status';
import { deleteOwnRejectedAccount } from '../student-account';

export default function useStatus() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const query = useQuery({
    queryKey: ['status'],
    retry: 1,
    queryFn: async (): Promise<RegistrationStatus | null> => {
      const res = await getMyStatus();
      if (res.error) throw new Error(res.error);
      return res.status; // null = tidak ada sesi
    },
    refetchInterval: (q) => (q.state.data === 'PENDING' ? 10000 : false),
  });
  const logout = async () => {
    setIsLoggingOut(true);
    await signOutAction();
    queryClient.clear();
    router.replace('/auth');
    router.refresh();
  };

  const goToHome = () => {
    router.replace('/');
    router.refresh();
  };

  const reRegister = useMutation({
    mutationFn: async () => {
      const res = await deleteOwnRejectedAccount();
      if (res.error) throw new Error(res.error);
    },
    onSuccess: () => {
      queryClient.clear();
      toast.success('Silakan daftar ulang dengan data yang benar.');
      router.replace('/auth');
      router.refresh();
    },
    onError: (e) => toast.error(e.message),
  });

  return {
    status: query.data,
    isLoading: query.isLoading,
    isError: query.isError,
    isFetching: query.isFetching,
    refetch: query.refetch,
    logout,
    isLoggingOut,
    goToHome,
    reRegister: reRegister.mutate,
    isReRegistering: reRegister.isPending,
  };
}
