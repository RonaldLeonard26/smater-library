import { splitField } from '@/components/common/book-fields';
import { supabase } from '@/lib/supabase/client';
import { WishlistBook, WishRow } from '@/types/wishlist';

export const wishlistServices = {
  async getIds(): Promise<string[]> {
    const { data, error } = await supabase.from('wishlists').select('book_id');
    if (error) throw new Error(error.message);
    return (data ?? []).map((r) => r.book_id as string);
  },

  async getMine(): Promise<WishlistBook[]> {
    const { data, error } = await supabase.rpc('get_my_wishlist');
    if (error) throw new Error(error.message);
    return ((data ?? []) as WishRow[]).map((r) => ({
      id: r.id,
      title: r.title,
      authors: splitField(r.authors),
      coverUrl: r.cover_url || null,
      category: r.type_name
        ? `${r.category_name} · ${r.type_name}`
        : r.category_name,
      availableCopies: Number(r.available_copies),
      totalCopies: Number(r.total_copies),
    }));
  },

  async add(studentId: string, bookId: string) {
    const { error } = await supabase
      .from('wishlists')
      .insert({ student_id: studentId, book_id: bookId });
    if (error && error.code !== '23505') throw new Error(error.message); // sudah ada = aman
  },

  async remove(studentId: string, bookId: string) {
    const { error } = await supabase
      .from('wishlists')
      .delete()
      .eq('student_id', studentId)
      .eq('book_id', bookId);
    if (error) throw new Error(error.message);
  },
};
