'use client';

import { wishlistServices } from '@/services/wishlists.service';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

export default function useMyWishlist(userId: string) {
  const qc = useQueryClient();

  const query = useQuery({
    queryKey: ['my-wishlist'],
    queryFn: wishlistServices.getMine,
  });

  const remove = useMutation({
    mutationFn: (bookId: string) => wishlistServices.remove(userId, bookId),
    onSuccess: () => {
      toast.success('Dihapus dari wishlist');
      qc.invalidateQueries({ queryKey: ['my-wishlist'] });
      qc.invalidateQueries({ queryKey: ['wishlist-ids'] }); // hati di katalog ikut sinkron
      qc.invalidateQueries({ queryKey: ['dashboard'] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  return { query, remove };
}
