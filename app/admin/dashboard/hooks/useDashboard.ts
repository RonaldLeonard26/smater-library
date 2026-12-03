import { dashboardServices } from '@/services/dashboard.service';
import { useQuery } from '@tanstack/react-query';

export default function useDashboard() {
  const overview = useQuery({
    queryKey: ['dashboard', 'overview'],
    queryFn: dashboardServices.getDashboardOverview,
    staleTime: 30_000,
  });
  const topWishlist = useQuery({
    queryKey: ['dashboard', 'top-wishlisted'],
    queryFn: () => dashboardServices.getTopWishlistedBooks(5),
    staleTime: 30_000,
  });
  const topBorrowed = useQuery({
    queryKey: ['dashboard', 'top-borrowed'],
    queryFn: () => dashboardServices.getTopBorrowedBooks(5),
    staleTime: 30_000,
  });

  return { overview, topWishlist, topBorrowed };
}
