import useNavbar from '@/components/navbar/useNavbar';

export type WishlistMode =
  | 'loading'
  | 'guest'
  | 'hidden'
  | 'pending'
  | 'active';

export default function useWishlistAccess() {
  const { isAuthenticated, isLoading, profile } = useNavbar();

  const getMode = (): WishlistMode => {
    if (isLoading) return 'loading';
    if (!isAuthenticated) return 'guest';
    if (profile?.role === 'ADMIN') return 'hidden';
    if (profile?.status !== 'ACTIVE') return 'pending';
    return 'active';
  };

  return { mode: getMode(), userId: profile?.id ?? null };
}
