import { splitField } from '@/components/common/book-fields';
import { supabasePublic } from '@/lib/supabase/public';
import {
  PublicStats,
  RankItem,
  RankRow,
  ShelfBook,
  ShelfRow,
  Staff,
  StaffRow,
} from '@/types/home';

const toBook = (r: ShelfRow): ShelfBook => ({
  id: r.id,
  title: r.title,
  authors: splitField(r.authors),
  coverUrl: r.cover_url || null,
  category: r.type_name
    ? `${r.category_name} · ${r.type_name}`
    : r.category_name,
  availableCopies: Number(r.available_copies),
  totalLoans: r.total_loans !== undefined ? Number(r.total_loans) : undefined,
});

// gagal -> daftar kosong, supaya homepage tidak ikut error
async function fetchShelf(fn: string, limit: number): Promise<ShelfBook[]> {
  const { data, error } = await supabasePublic.rpc(fn, { p_limit: limit });
  if (error) {
    console.error(`${fn}:`, error.message);
    return [];
  }
  return ((data ?? []) as ShelfRow[]).map(toBook);
}

export const homeServices = {
  getLatestBooks: (limit = 10) => fetchShelf('get_latest_books', limit),
  getPopularBooks: (limit = 10) => fetchShelf('get_popular_books', limit),
};

// =============================================================================
export const aboutServices = {
  async getStaff(): Promise<Staff[]> {
    const { data, error } = await supabasePublic.rpc('get_public_staff');
    if (error) {
      console.error('get_public_staff:', error.message);
      return [];
    }
    return ((data ?? []) as StaffRow[]).map((r) => ({
      name: r.full_name,
      position: r.position ?? '',
      photo: r.profile_picture,
    }));
  },
  async getRank(
    fn: 'get_top_borrowers' | 'get_top_visitors',
  ): Promise<RankItem[]> {
    const { data, error } = await supabasePublic.rpc(fn, { p_limit: 5 });
    if (error) {
      console.error(`${fn}:`, error.message);
      return [];
    }
    return ((data ?? []) as RankRow[]).map((r) => ({
      name: r.display_name,
      photo: r.profile_picture,
      total: Number(r.total_borrowed ?? r.total_visits ?? 0),
    }));
  },

  async getStats(): Promise<PublicStats | null> {
    const { data, error } = await supabasePublic.rpc('get_public_visit_stats');
    if (error) {
      console.error('get_public_visit_stats:', error.message);
      return null;
    }
    const d = data as {
      month_visits: number;
      total_visits: number;
      total_borrowed: number;
      total_books: number;
    };

    return {
      monthVisits: Number(d.month_visits),
      totalVisits: Number(d.total_visits),
      totalBorrowed: Number(d.total_borrowed),
      totalBooks: Number(d.total_books),
    };
  },
};
