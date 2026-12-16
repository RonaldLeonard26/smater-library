import { createSupabaseService } from '@/lib/supabase/service';
import { notFound } from 'next/navigation';
import AdminRegisterForm from '../auth/components/forms/admin-register-form';
import Image from 'next/image';
import { ShieldAlert } from 'lucide-react';

export default async function SetUpPage() {
  const service = createSupabaseService();
  const { count } = await service
    .from('profiles')
    .select('id', { count: 'exact', head: true })
    .eq('role', 'ADMIN');

  if (count && count > 0) notFound();

  return (
    <main className="relative flex min-h-dvh w-full flex-col items-center justify-center bg-slate-50 px-4 py-8 sm:px-6">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] bg-size-[20px_20px] opacity-40" />

      <div className="relative z-10 w-full max-w-4xl">
        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xl shadow-slate-200/50">
          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* PANEL KIRI */}
            <div className="flex flex-row items-center gap-4 bg-linear-to-br from-slate-800 via-slate-900 to-teal-950 px-5 py-4 text-left text-white md:col-span-5 md:flex-col md:justify-center md:p-8 md:text-center">
              <div className="shrink-0 rounded-xl bg-white/10 p-2 backdrop-blur-sm ring-1 ring-white/15 md:mb-3 md:rounded-2xl md:p-4">
                <Image
                  src="/images/design.svg"
                  alt="Logo SMATER MOF"
                  width={128}
                  height={128}
                  priority
                  className="h-11 w-11 object-contain md:h-28 md:w-28"
                />
              </div>

              <div className="space-y-0.5 md:space-y-2">
                <span className="hidden items-center gap-1.5 rounded-full bg-amber-500/20 px-3 py-1 text-[11px] font-medium tracking-wide text-amber-300 ring-1 ring-amber-400/30 md:inline-flex">
                  <ShieldAlert className="h-3.5 w-3.5" />
                  Konfigurasi Awal Sistem
                </span>
                <h1 className="text-base font-bold tracking-tight md:text-2xl">
                  Setup Super Admin
                </h1>
                <p className="text-xs leading-relaxed text-slate-300 md:max-w-xs md:text-sm">
                  Daftarkan akun administrator utama untuk mulai mengelola
                  Perpustakaan Digital SMATER MOF.
                </p>
              </div>
            </div>

            {/* PANEL KANAN */}
            <div className="flex flex-col justify-center p-5 sm:p-8 md:col-span-7">
              <div className="mb-5 space-y-1">
                <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
                  Buat Akun Administrator
                </h2>
                <p className="text-xs text-slate-500">
                  Halaman ini hanya tersedia satu kali sebelum akun admin
                  pertama dibuat.
                </p>
              </div>

              <AdminRegisterForm />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
