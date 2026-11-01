'use server';

import { createClient } from '@/lib/supabase/server';
import { createSupabaseService } from '@/lib/supabase/service';

export async function deleteOwnRejectedAccount(): Promise<{
  error: string | null;
}> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser(); // id dari cookie, di server
  if (!user) return { error: 'Sesi tidak ditemukan' };

  const service = createSupabaseService();

  const { data: profile } = await service
    .from('profiles')
    .select('role, status')
    .eq('id', user.id)
    .single();

  if (profile?.role !== 'STUDENT' || profile.status !== 'REJECTED') {
    return { error: 'Akses ditolak' };
  }

  const { count } = await service
    .from('loans')
    .select('id', { count: 'exact', head: true })
    .eq('student_id', user.id);
  if (count && count > 0) {
    return { error: 'Akun ini punya riwayat peminjaman, tidak bisa dihapus' };
  }

  const { error } = await service.auth.admin.deleteUser(user.id);
  if (error) return { error: error.message };

  // bersihkan cookie di browser lewat server (tanpa menghubungi sesi yang sudah mati)
  await supabase.auth.signOut({ scope: 'local' });

  return { error: null };
}
