'use client';

import useNavbar from '@/components/navbar/useNavbar';
import { wishlistServices } from '@/services/wishlists.service';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ReactNode, useContext, useMemo } from 'react';
import { toast } from 'sonner';
import { createContext } from 'react';

type Mode = 'loading' | 'guest' | 'hidden' | 'pending' | 'active';

type Ctx = {
  mode: Mode;
  ids: Set<string>;
  toggle: (bookId: string) => void;
  busy: Set<string>;
};
const WishlistContext = createContext<Ctx>({
  mode: 'loading',
  ids: new Set(),
  toggle: () => {},
  busy: new Set(),
});

export const useCatalogWishlist = () => useContext(WishlistContext);

export function CatalogWishlistProvider({ children }: { children: ReactNode }) {
  const qc = useQueryClient();
  const { profile, isAuthenticated, isLoading } = useNavbar();

  const mode: Mode = isLoading
    ? 'loading'
    : !isAuthenticated
      ? 'guest'
      : profile?.role === 'ADMIN'
        ? 'hidden'
        : profile?.status !== 'ACTIVE'
          ? 'pending'
          : 'active';

  const userId = profile?.id ?? null;
  const key = ['wishlist-ids', userId];

  const { data: list = [] } = useQuery({
    queryKey: key,
    queryFn: wishlistServices.getIds,
    enabled: mode === 'active',
    staleTime: 60_000,
  });

  const mutation = useMutation({
    mutationFn: async ({ bookId, add }: { bookId: string; add: boolean }) => {
      if (!userId) throw new Error('Sesi tidak ditemukan');
      return add
        ? wishlistServices.add(userId, bookId)
        : wishlistServices.remove(userId, bookId);
    },
    onMutate: async ({ bookId, add }) => {
      await qc.cancelQueries({ queryKey: key });
      const prev = qc.getQueryData<string[]>(key) ?? [];
      qc.setQueryData<string[]>(
        key,
        add
          ? [...new Set([...prev, bookId])]
          : prev.filter((i) => i !== bookId),
      );
      return { prev };
    },
    onError: (e: Error, _v, ctx) => {
      if (ctx) qc.setQueryData(key, ctx.prev); // batalkan pembaruan optimistis
      toast.error(e.message || 'Gagal memperbarui wishlist');
    },
    onSuccess: (_d, v) =>
      toast.success(
        v.add ? 'Ditambahkan ke wishlist' : 'Dihapus dari wishlist',
      ),
    onSettled: () => {
      qc.invalidateQueries({ queryKey: key });
      qc.invalidateQueries({ queryKey: ['dashboard'] }); // dashboard admin ikut segar
    },
  });

  const value = useMemo<Ctx>(() => {
    const ids = new Set(list);
    return {
      mode,
      ids,
      busy:
        mutation.isPending && mutation.variables
          ? new Set([mutation.variables.bookId])
          : new Set(),
      toggle: (bookId) => mutation.mutate({ bookId, add: !ids.has(bookId) }),
    };
  }, [mode, list, mutation]);

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}
