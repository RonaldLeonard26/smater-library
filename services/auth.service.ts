import { NavProfile } from '@/components/navbar/useNavbar';
import { ChangePasswordValues } from '@/components/schemas/validation';
import { supabase } from '@/lib/supabase/client';

export const authServices = {
  async getProfile() {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) throw new Error('Sesi tidak ditemukan');
    const { data, error } = await supabase
      .from('profiles')
      .select(
        'id, full_name, position, profile_picture, role, nis, nisn, status, show_on_public_page',
      )
      .eq('id', user.id)
      .single();

    if (error) throw new Error(error.message || 'Pengguna tidak ditemukan');

    return { ...data, email: user.email ?? '' };
  },

  async getNavProfile(userId: string): Promise<NavProfile | null> {
    const { data, error } = await supabase
      .from('profiles')
      .select('id, full_name, role, status, profile_picture')
      .eq('id', userId)
      .maybeSingle();
    if (error) throw new Error(error.message);
    return data as NavProfile | null;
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

  async updatePassword({ currentPassword, newPassword }: ChangePasswordValues) {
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
      password: currentPassword,
    });

    if (signInError) {
      throw new Error('Password lama yang Anda masukkan salah');
    }

    // 3. Jika password lama cocok, update ke password baru
    const { data, error: updateError } = await supabase.auth.updateUser({
      password: newPassword,
    });

    if (updateError) throw new Error(updateError.message);

    // cabut sesi di perangkat lain; kegagalan di sini tidak boleh membatalkan hasil
    await supabase.auth.signOut({ scope: 'others' }).catch(() => {});

    return data;
  },

  async logOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw new Error(error.message);
  },

  async setPublicVisibility(userId: string, visible: boolean) {
    const { error } = await supabase.rpc('set_public_visibility', {
      p_user_id: userId,
      p_visible: visible,
    });
    if (error) throw new Error(error.message);
  },
};
