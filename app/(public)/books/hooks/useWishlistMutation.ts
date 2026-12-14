import { wishlistServices } from '@/services/wishlists.service';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

export default function useWishlistMutation(
  userId: string | null,
  queryKey: unknown[],
) {
  const queryQlient = useQueryClient();
  return useMutation({
    mutationFn: async ({ bookId, add }: { bookId: string; add: boolean }) => {
      if (!userId) throw new Error('Sesi tidak ditemukan');
      return add
        ? wishlistServices.add(userId, bookId)
        : wishlistServices.remove(userId, bookId);
    },
    onMutate: async ({ bookId, add }) => {
      await queryQlient.cancelQueries({ queryKey });
      const prev = queryQlient.getQueryData<string[]>(queryKey) ?? [];
      const next = add
        ? [...new Set([...prev, bookId])]
        : prev.filter((id) => id !== bookId);

      queryQlient.setQueryData<string[]>(queryKey, next);
      return { prev };
    },

    onError: (e, _v, ctx) => {
      if (ctx) queryQlient.setQueryData(queryKey, ctx.prev);
      toast.error(e.message || 'Gagal memperbarui wishlist');
    },

    onSuccess: (_d, { add }) => {
      toast.success(add ? 'Ditambahkan ke wishlist' : 'Dihapus dari wishlist');
    },
    onSettled: () => {
      queryQlient.invalidateQueries({ queryKey });
      queryQlient.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
}
