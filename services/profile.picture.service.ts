import { supabase } from '@/lib/supabase/client';

const BUCKET = 'profile_picture';
const pathFromUrl = (url: string | null) =>
  url?.split(`/${BUCKET}/`)[1] ?? null;

export const profilePictureServices = {
  async upload(userId: string, file: File, oldUrl: string | null) {
    const ext = file.name.split('.').pop()?.toLowerCase() ?? 'jpg';
    const path = `${userId}/${Date.now()}.${ext}`;

    const { error: upErr } = await supabase.storage
      .from(BUCKET)
      .upload(path, file);
    if (upErr) throw new Error(`Upload foto: ${upErr.message}`);

    const {
      data: { publicUrl },
    } = supabase.storage.from(BUCKET).getPublicUrl(path);

    const { data, error } = await supabase
      .from('profiles')
      .update({ profile_picture: publicUrl })
      .eq('id', userId)
      .select('id');

    if (error || !data?.length) {
      await supabase.storage.from(BUCKET).remove([path]);
      throw new Error(error?.message ?? 'Foto tidak bisa disimpan.');
    }

    const oldPath = pathFromUrl(oldUrl);
    if (oldPath) await supabase.storage.from(BUCKET).remove([oldPath]);
    return publicUrl;
  },

  async remove(userId: string, oldUrl: string | null) {
    const { error } = await supabase
      .from('profiles')
      .update({ profile_picutre: null })
      .eq('id', userId);
    if (error) throw new Error(error.message);

    const oldPath = pathFromUrl(oldUrl);
    if (oldPath) await supabase.storage.from(BUCKET).remove([oldPath]);
  },
};
