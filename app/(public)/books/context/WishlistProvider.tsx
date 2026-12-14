'use client';

import { createContext, ReactNode, useContext, useMemo } from 'react';
import useWishlistAccess, { WishlistMode } from '../hooks/useWishlistAccess';
import { useQuery } from '@tanstack/react-query';
import { wishlistServices } from '@/services/wishlists.service';
import useWishlistMutation from '../hooks/useWishlistMutation';

type WishlistContextValue = {
  mode: WishlistMode;
  ids: Set<string>;
  toggle: (bookId: string) => void;
  busy: Set<string>;
};

const WishlistContext = createContext<WishlistContextValue>({
  mode: 'loading',
  ids: new Set(),
  toggle: () => {},
  busy: new Set(),
});

export const useWishlist = () => useContext(WishlistContext);

export default function WishlistProvider({
  children,
}: {
  children: ReactNode;
}) {
  const { mode, userId } = useWishlistAccess();
  const queryKey = useMemo(() => ['wishlist-ids', userId], [userId]);
  const { data: list = [] } = useQuery({
    queryKey,
    queryFn: wishlistServices.getIds,
    enabled: mode === 'active',
    staleTime: 60_000,
  });
  const mutation = useWishlistMutation(userId, queryKey);

  const value = useMemo<WishlistContextValue>(() => {
    const ids = new Set(list);
    const busyId = mutation.isPending ? mutation.variables?.bookId : undefined;

    return {
      mode,
      ids,
      busy: busyId ? new Set([busyId]) : new Set(),
      toggle: (bookId) => mutation.mutate({ bookId, add: !ids.has(bookId) }),
    };
  }, [mode, list, mutation]);

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}
