'use client';

import { PublicStats, RankItem } from '@/types/home';
import { BarChart3, BookOpenCheck, DoorOpen } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { getInitials } from '@/utils/get-initials';

interface TopReadersHubProps {
  borrowers: RankItem[];
  visitors: RankItem[];
  stats: PublicStats | null;
}

// Koordinat Y (%) untuk 5 baris avatar vertikal yang rapi
const ROW_Y = [16, 32, 48, 64, 80];
const LEFT_X = 14; // Posisi kolom kiri (%)
const RIGHT_X = 86; // Posisi kolom kanan (%)
const CENTER = { x: 50, y: 50 }; // Kotak pusat agak ke bawah seperti referensi

export default function TopReadersHub({
  borrowers,
  visitors,
  stats,
}: TopReadersHubProps) {
  const topBorrowers = borrowers.slice(0, 5);
  const topVisitors = visitors.slice(0, 5);

  if (topBorrowers.length === 0 && topVisitors.length === 0 && !stats)
    return null;

  return (
    <div className="rounded-2xl border border-teal-100/80 bg-linear-to-b from-white to-teal-50/90 p-5 shadow-sm backdrop-blur-sm sm:p-8">
      {/* Header Legend */}
      <div className="mb-6 hidden lg:flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 text-xs font-semibold">
        <span className="inline-flex items-center gap-1.5 text-teal-700">
          <BookOpenCheck className="size-4" /> Top 5 Peminjam Teraktif
        </span>
        <span className="inline-flex items-center gap-1.5 text-amber-600">
          <DoorOpen className="size-4" /> Top 5 Pengunjung Teraktif
        </span>
      </div>

      {/* TAMPILAN DESKTOP */}
      <div className="relative hidden h-90 w-full lg:block">
        {/* Layer 1: SVG Garis Penghubung Statis */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 size-full"
        >
          {/* Kurva Sisi Kiri (Peminjam -> Pusat) */}
          {topBorrowers.map((_, i) => {
            const startY = ROW_Y[i];
            const d = `M ${LEFT_X} ${startY} C ${LEFT_X + 18} ${startY}, ${CENTER.x - 20} ${CENTER.y}, ${CENTER.x} ${CENTER.y}`;
            return (
              <path
                key={`line-left-${i}`}
                d={d}
                fill="none"
                stroke="#cbd5e1"
                strokeWidth="0.35"
              />
            );
          })}

          {/* Kurva Sisi Kanan (Pengunjung -> Pusat) */}
          {topVisitors.map((_, i) => {
            const startY = ROW_Y[i];
            const d = `M ${RIGHT_X} ${startY} C ${RIGHT_X - 18} ${startY}, ${CENTER.x + 18} ${CENTER.y}, ${CENTER.x} ${CENTER.y}`;
            return (
              <path
                key={`line-right-${i}`}
                d={d}
                fill="none"
                stroke="#cbd5e1"
                strokeWidth="0.35"
              />
            );
          })}
        </svg>

        {/* Layer 2: Kotak Pusat (Hub) */}
        {stats && (
          <div
            style={{ left: `${CENTER.x}%`, top: `${CENTER.y}%` }}
            className="absolute z-10 w-60 -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-teal-200 bg-linear-to-b from-white to-teal-50/95 p-5 shadow-lg shadow-teal-900/5 ring-4 ring-white"
          >
            <div className="mx-auto mb-3 flex size-9 items-center justify-center rounded-xl bg-teal-600 text-white shadow-xs">
              <BarChart3 className="size-4" />
            </div>
            <p className="mb-3 text-center text-xs font-bold uppercase tracking-wider text-teal-800">
              Statistik Kunjungan
            </p>

            <div className="space-y-2.5 border-t border-teal-100/80 pt-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-slate-500">Hari ini</span>
                <span className="text-lg font-bold text-slate-800">
                  {stats.todayVisits}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-slate-500">Total kunjungan</span>
                <span className="text-lg font-bold text-teal-700">
                  {stats.totalVisits}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Layer 3: Kolom Vertikal Kiri (Top 5 Peminjam) */}
        {topBorrowers.map((item, i) => (
          <div
            key={`borrower-${item.name}-${i}`}
            style={{ left: `${LEFT_X}%`, top: `${ROW_Y[i]}%` }}
            className="group absolute z-10 flex -translate-x-full -translate-y-1/2 items-center gap-2.5 pr-1"
          >
            <span className="hidden max-w-36 truncate text-right text-xs font-medium text-slate-700 transition-colors group-hover:text-teal-700 md:block lg:max-w-44">
              {item.name}
            </span>

            <div className="relative shrink-0">
              <Avatar className="size-12 border-2 border-white bg-teal-50 shadow-md ring-2 ring-teal-500/40 transition-transform duration-200 group-hover:scale-110">
                <AvatarImage src={item.photo ?? undefined} alt={item.name} />
                <AvatarFallback className="bg-teal-100 text-xs font-bold text-teal-800">
                  {getInitials(item.name)}
                </AvatarFallback>
              </Avatar>
              <span className="absolute -left-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full bg-teal-600 text-[10px] font-bold text-white shadow-xs ring-2 ring-white">
                {i + 1}
              </span>
            </div>
          </div>
        ))}

        {/* Layer 4: Kolom Vertikal Kanan (Top 5 Pengunjung) */}
        {topVisitors.map((item, i) => (
          <div
            key={`visitor-${item.name}-${i}`}
            style={{ left: `${RIGHT_X}%`, top: `${ROW_Y[i]}%` }}
            className="group absolute z-10 flex   -translate-y-1/2 items-center gap-2.5"
          >
            <div className="relative shrink-0">
              <Avatar className="size-12 border-2 border-white bg-amber-50 shadow-md ring-2 ring-amber-500/40 transition-transform duration-200 group-hover:scale-110">
                <AvatarImage src={item.photo ?? undefined} alt={item.name} />
                <AvatarFallback className="bg-amber-100 text-xs font-bold text-amber-800">
                  {getInitials(item.name)}
                </AvatarFallback>
              </Avatar>
              <span className="absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full bg-amber-500 text-[10px] font-bold text-white shadow-xs ring-2 ring-white">
                {i + 1}
              </span>
            </div>

            <span className="hidden max-w-36 truncate text-left text-xs font-medium text-slate-700 transition-colors group-hover:text-amber-700 md:block lg:max-w-44">
              {item.name}
            </span>
          </div>
        ))}
      </div>

      {/* TAMPILAN MOBILE (Fallback rapi untuk layar kecil) */}
      <div className="flex flex-col gap-4 md:flex lg:hidden">
        {/* top 5 peminjam */}
        {topBorrowers.length > 0 && (
          <div className="space-y-3">
            <h4 className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-700">
              <BookOpenCheck className="size-3.5" /> Top 5 Peminjam
            </h4>
            <div className="flex flex-row items-start justify-center -space-x-2 pt-1 gap-1.5 md:space-x-6">
              {topBorrowers.map((item, i) => (
                <div
                  key={`mobile-borrower-${item.name}-${i}`}
                  style={{ zIndex: 5 - i }}
                  className="flex w-16 flex-col items-center sm:w-20 md:w-24"
                >
                  <div className="relative">
                    <Avatar className="size-11 border-2 border-white bg-teal-50 shadow-sm ring-1 ring-teal-500/40">
                      <AvatarImage
                        src={item.photo ?? undefined}
                        alt={item.name}
                      />
                      <AvatarFallback className="bg-teal-100 text-[11px] font-bold text-teal-800">
                        {getInitials(item.name)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="absolute -bottom-1 -right-1 flex size-4 items-center justify-center rounded-full bg-teal-600 text-[9px] font-bold text-white ring-1 ring-white">
                      {i + 1}
                    </span>
                  </div>
                  <p className="mt-1.5 w-full max-w-16 truncate text-center text-[11px] font-medium text-slate-700">
                    {item.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* statistik kunjungan */}
        {stats && (
          <div className="rounded-xl border border-teal-200 bg-linear-to-b from-white to-teal-50/80 p-4 shadow-xs">
            <div className="mb-2.5 flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-800">
              <BarChart3 className="size-4 text-teal-600" /> Statistik Kunjungan
            </div>
            <div className="grid grid-cols-2 divide-x divide-teal-100 border-t border-teal-100/80 pt-3 text-center">
              <div className="px-2">
                <p className="text-[11px] text-slate-500">Hari ini</p>
                <p className="text-xl font-bold text-slate-800">
                  {stats.todayVisits}
                </p>
              </div>
              <div className="px-2">
                <p className="text-[11px] text-slate-500">Total kunjungan</p>
                <p className="text-xl font-bold text-teal-700">
                  {stats.totalVisits}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* top 5 pengunjung */}
        {topVisitors.length > 0 && (
          <div className="space-y-3">
            <h4 className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-600">
              <DoorOpen className="size-3.5" /> Top 5 Pengunjung
            </h4>
            <div className="flex flex-row items-start justify-center -space-x-2 pt-1 gap-1.5 md:space-x-6">
              {topVisitors.map((item, i) => (
                <div
                  key={`mobile-visitor-${item.name}-${i}`}
                  style={{ zIndex: 5 - i }}
                  className="flex w-16 flex-col items-center sm:w-20 md:w-24"
                >
                  <div className="relative">
                    <Avatar className="size-11 border-2 border-white bg-amber-50 shadow-sm ring-1 ring-amber-500/40">
                      <AvatarImage
                        src={item.photo ?? undefined}
                        alt={item.name}
                      />
                      <AvatarFallback className="bg-amber-100 text-[11px] font-bold text-amber-800">
                        {getInitials(item.name)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="absolute -bottom-1 -right-1 flex size-4 items-center justify-center rounded-full bg-amber-500 text-[9px] font-bold text-white ring-1 ring-white">
                      {i + 1}
                    </span>
                  </div>
                  <p className="mt-1.5 w-full max-w-16 truncate text-center text-[11px] font-medium text-slate-700">
                    {item.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
