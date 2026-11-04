import { categoriesServices } from '@/services/categories.service';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

export default function useDeleteCategory() {
  const queryQlient = useQueryClient();

  const { mutate: mutateDeleteCategory, isPending: isPendingDeleteCategory } =
    useMutation({
      mutationFn: (id: number) => categoriesServices.remove(id),
      onError: (e) => {
        toast.error(e.message);
      },
      onSuccess: () => {
        queryQlient.invalidateQueries({ queryKey: ['categories'] });
        toast.success('Berhasil menghapus kategori');
      },
    });

  return { mutateDeleteCategory, isPendingDeleteCategory };
}
