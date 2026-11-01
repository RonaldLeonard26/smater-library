'use server';

import { createClient } from '@/lib/supabase/server';
import type { RegistrationStatus } from '@/types/student';

export async function getMyStatus(): Promise<{
  status: RegistrationStatus | null;
  error: string | null;
}> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { status: null, error: null };

  const { data, error } = await supabase
    .from('profiles')
    .select('status')
    .eq('id', user.id)
    .maybeSingle();

  if (error || !data) return { status: null, error: 'Gagal memuat status' };
  return { status: data.status as RegistrationStatus, error: null };
}

export async function signOutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
}
