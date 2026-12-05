import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

export default async function AttendanceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect('/auth');

  const { data: me } = await supabase
    .from('profiles')
    .select('role, status')
    .eq('id', user.id)
    .maybeSingle();

  if (me?.role !== 'ADMIN' || me.status !== 'ACTIVE') redirect('/');

  return <main className="min-h-screen bg-slate-50 p-4">{children}</main>;
}
