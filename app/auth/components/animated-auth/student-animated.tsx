'use client';

import { useState } from 'react';
import { AuthMode } from './admin-animated';
import { AnimatePresence, motion as m } from 'framer-motion';
import StudentLoginForm from '../forms/student-login-form';
import StudentRegisterForm from '../forms/student-register-form';
import Image from 'next/image';

export default function AnimatedStudentsAuth() {
  const [mode, setMode] = useState<AuthMode>('login');
  return (
    <div className="mx-auto w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xl shadow-slate-200/50">
      <div className="grid grid-cols-1 md:grid-cols-12">
        {/* PANEL KIRI (Desktop) / HEADER RINGKAS (Mobile) */}
        <div className="flex flex-row items-center gap-4 bg-linear-to-br from-teal-600 to-teal-800 px-5 py-4 text-left text-white md:col-span-5 md:flex-col md:justify-center md:p-8 md:text-center">
          <div className="shrink-0 rounded-xl bg-white/15 p-2 backdrop-blur-sm ring-1 ring-white/25 md:mb-3 md:rounded-2xl md:p-4">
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
            <span className="hidden rounded-full bg-teal-500/30 px-3 py-1 text-[11px] font-medium tracking-wide text-teal-100 md:inline-block">
              Area Peserta Didik
            </span>
            <h2 className="text-base font-bold tracking-tight md:text-2xl">
              Selamat Datang!
            </h2>
            <p className="text-xs leading-relaxed text-teal-100/90 md:max-w-xs md:text-sm">
              Masuk untuk menjelajahi katalog buku dan memantau riwayat
              peminjamanmu.
            </p>
          </div>
        </div>

        {/* PANEL KANAN: Form */}
        <div className="flex flex-col justify-center p-3 sm:p-6 md:col-span-7">
          <AnimatePresence mode="wait">
            {mode === 'login' ? (
              <m.div
                key="login"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="space-y-5"
              >
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-slate-900 sm:text-xl">
                    Masuk Akun Peserta Didik
                  </h3>
                  <p className="text-xs text-slate-500">
                    Gunakan NISN atau NIS yang terdaftar di perpustakaan.
                  </p>
                </div>

                <StudentLoginForm />

                <div className="border-t border-slate-100 pt-4 text-center">
                  <p className="text-xs text-slate-600">
                    Belum punya akun?{' '}
                    <button
                      type="button"
                      onClick={() => setMode('register')}
                      className="cursor-pointer font-semibold text-teal-600 transition hover:text-teal-700 hover:underline"
                    >
                      Daftar di sini
                    </button>
                  </p>
                </div>
              </m.div>
            ) : (
              <m.div
                key="register"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="space-y-5"
              >
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-slate-900 sm:text-xl">
                    Registrasi Peserta Didik
                  </h3>
                  <p className="text-xs text-slate-500">
                    Lengkapi data diri di bawah untuk membuat akun perpustakaan.
                  </p>
                </div>

                <StudentRegisterForm />

                <div className="border-t border-slate-100 pt-2 text-center">
                  <p className="text-xs text-slate-600">
                    Sudah punya akun?{' '}
                    <button
                      type="button"
                      onClick={() => setMode('login')}
                      className="cursor-pointer font-semibold text-teal-600 transition hover:text-teal-700 hover:underline"
                    >
                      Masuk di sini
                    </button>
                  </p>
                </div>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
