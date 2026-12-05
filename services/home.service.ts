import { splitField } from '@/components/common/book-fields';
import { supabasePublic } from '@/lib/supabase/public';

type ShelfRow = {
  id: string;
  title: string;
  authors: string | null;
  cover_url: string | null;
  category_name: string;
  type_name: string | null;
  available_copies: number | string;
  total_loans?: number | string;
};

export type ShelfBook = {
  id: string;
  title: string;
  authors: string[];
  coverUrl: string | null;
  category: string;
  availableCopies: number;
  totalLoans?: number;
};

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
