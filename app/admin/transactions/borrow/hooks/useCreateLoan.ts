import { useMutation, useQueryClient } from '@tanstack/react-query';
import { loansServices } from '@/services/loans.service';
import { CreateLoanPayload } from '@/types/type';
import { toast } from 'sonner';

export default function useCreateLoan() {
  const queryClient = useQueryClient();
  //create loan
  const { mutateAsync: mutateCreateLoan, isPending: isCreateLoan } =
    useMutation({
      mutationFn: (payload: CreateLoanPayload) =>
        loansServices.createLoanTransactions(payload),
      onError: (error) => {
        toast.error(error.message || 'Gagal memproses pinjaman!');
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['dashboard'] });
        // key lain yang ikut berubah (sesuaikan nama key-mu)
        queryClient.invalidateQueries({ queryKey: ['books'] });
        queryClient.invalidateQueries({ queryKey: ['loans'] });
      },
    });

  return {
    mutateCreateLoan,
    isCreateLoan,
  };
}
