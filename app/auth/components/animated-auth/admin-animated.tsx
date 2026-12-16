'use client';

import { motion as m } from 'framer-motion';
import AdminLoginForm from '../forms/admin-login-form';
import Image from 'next/image';
import { ShieldCheck, ShieldCheckIcon } from 'lucide-react';

export type AuthMode = 'login' | 'register';

export default function AnimatedAdminAuth() {
  return (
    <div className="mx-auto w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xl shadow-slate-200/50">
      <div className="grid grid-cols-1 md:grid-cols-12">
        {/* PANEL KIRI (Desktop) / HEADER RINGKAS (Mobile) */}
        <div className="flex flex-row items-center gap-4 bg-linear-to-br from-teal-600 to-teal-800 px-5 py-4 text-left text-white md:col-span-5 md:flex-col md:justify-center md:p-8 md:text-center">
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
            <span className="hidden items-center gap-1.5 rounded-full bg-teal-500/20 px-3 py-1 text-[11px] font-medium tracking-wide text-teal-300 ring-1 ring-teal-400/30 md:inline-flex">
              <ShieldCheck className="h-3.5 w-3.5" />
              Portal Administrator
            </span>
            <h2 className="text-base font-bold tracking-tight md:text-2xl">
              Panel Pustakawan
            </h2>
            <p className="text-xs leading-relaxed text-slate-300 md:max-w-xs md:text-sm">
              Kelola katalog buku, verifikasi anggota, dan pantau sirkulasi
              peminjaman perpustakaan.
            </p>
          </div>
        </div>

        {/* PANEL KANAN: Form Login Admin */}
        <div className="flex flex-col justify-center p-5 sm:p-8 md:col-span-7">
          <m.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="space-y-5"
          >
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-900 sm:text-xl">
                Masuk sebagai Admin
              </h3>
              <p className="text-xs text-slate-500">
                Gunakan email dan password akun administrator yang terdaftar.
              </p>
            </div>

            <AdminLoginForm />

            <div className="border-t border-slate-100 pt-4 text-center">
              <p className="text-[11px] text-slate-400">
                Akses terbatas khusus petugas & kepala perpustakaan SMATER MOF.
              </p>
            </div>
          </m.div>
        </div>
      </div>
    </div>
  );
}
