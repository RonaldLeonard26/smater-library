import { splitField } from '@/components/common/book-fields';
import { supabase } from '@/lib/supabase/client';
import {
  DashboardOverview,
  TopBorrowedBook,
  TopWishlistedBook,
} from '@/types/dashboard';

type OverviewRaw = {
  total_books: number;
  total_copies: number;
  available_copies: number;
  active_loans: number;
  overdue_loans: number;
  total_wishlists: number;
};

type BookRowBase = {
  id: string;
  title: string;
  authors: string | null;
  category_name: string;
  type_name: string | null;
};
type TopBorrowedRow = BookRowBase & { total_loans: number | string };
type TopWishlistedRow = BookRowBase & {
  wishlist_count: number | string;
  available_copies: number | string;
};

const categoryLabel = (category: string, type: string | null) =>
  type ? `${category} · ${type}` : category;

export const dashboardServices = {
  async getDashboardOverview(): Promise<DashboardOverview> {
    const { data, error } = await supabase.rpc('get_dashboard_overview');
    if (error) throw new Error(error.message);
    const d = data as OverviewRaw;
    return {
      totalBooks: d.total_books,
      totalCopies: d.total_copies,
      availableCopies: d.available_copies,
      activeLoans: d.active_loans,
      overdueLoans: d.overdue_loans,
      totalWishlists: d.total_wishlists,
    };
  },

  async getTopBorrowedBooks(limit = 5): Promise<TopBorrowedBook[]> {
    const { data, error } = await supabase.rpc('get_top_borrowed_books', {
      p_limit: limit,
    });
    if (error) throw new Error(error.message);
    return ((data ?? []) as TopBorrowedRow[]).map((r) => ({
      id: r.id,
      title: r.title,
      authors: splitField(r.authors),
      categoryName: categoryLabel(r.category_name, r.type_name),
      totalLoans: Number(r.total_loans),
    }));
  },

  async getTopWishlistedBooks(limit = 5): Promise<TopWishlistedBook[]> {
    const { data, error } = await supabase.rpc('get_top_wishlisted_books', {
      p_limit: limit,
    });
    if (error) throw new Error(error.message);
    return ((data ?? []) as TopWishlistedRow[]).map((r) => ({
      id: r.id,
      title: r.title,
      authors: splitField(r.authors),
      categoryName: categoryLabel(r.category_name, r.type_name),
      wishlistCount: Number(r.wishlist_count),
      availableCopies: Number(r.available_copies),
    }));
  },
};
