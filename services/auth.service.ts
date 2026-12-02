import { ChangePasswordValues } from '@/app/(student)/student/profile/components/validation';
import { supabase } from '@/lib/supabase/client';

export const authServices = {
  async getProfile() {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) throw new Error('Sesi tidak ditemukan');
    const { data, error } = await supabase
      .from('profiles')
      .select('id, full_name, position, profile_picture, role, nis, nisn')
      .eq('id', user.id)
      .single();

    if (error) throw new Error(error.message || 'Pengguna tidak ditemukan');

    return { ...data, email: user.email ?? '' };
  },

  async updateName(userId: string, full_name: string, position: string) {
    const { data, error } = await supabase
      .from('profiles')
      .update({ full_name, position })
      .eq('id', userId)
      .select('id');

    if (error) throw new Error(error.message);
    if (!data?.length) throw new Error('Profil tidak bisa diperbarui.');
  },

  async updatePassword({ oldPassword, newPassword }: ChangePasswordValues) {
    // 1. Ambil email pengguna yang sedang aktif
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user?.email) {
      throw new Error('Gagal mengidentifikasi pengguna. Silakan login ulang.');
    }

    // 2. Verifikasi apakah password lama benar dengan cara re-authenticate
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: user.email,
      password: oldPassword,
    });

    if (signInError) {
      throw new Error('Password lama yang Anda masukkan salah');
    }

    // 3. Jika password lama cocok, update ke password baru
    const { data, error: updateError } = await supabase.auth.updateUser({
      password: newPassword,
    });

    if (updateError) {
      throw new Error(updateError.message);
    }

    return data;
  },

  async logOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw new Error(error.message);
  },
};
