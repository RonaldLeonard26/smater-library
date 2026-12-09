import { supabase } from '@/lib/supabase/client';

export const wishlistServices = {
  async getIds(): Promise<string[]> {
    const { data, error } = await supabase.from('wishlists').select('book_id');
    if (error) throw new Error(error.message);
    return (data ?? []).map((r) => r.book_id as string);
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
