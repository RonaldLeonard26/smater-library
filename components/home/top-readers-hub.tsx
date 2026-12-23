'use client';

import { RankItem } from '@/types/home';
import { Award, BookOpenCheck, DoorOpen } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface TopReadersHubProps {
  borrowers: RankItem[];
  visitors: RankItem[];
}

// Koordinat Y (%) untuk 5 baris avatar vertikal yang rapi
const ROW_Y = [16, 27, 38, 49, 60];
const LEFT_X = 14; // Posisi kolom kiri (%)
const RIGHT_X = 86; // Posisi kolom kanan (%)
const CENTER = { x: 50, y: 56 }; // Kotak pusat agak ke bawah seperti referensi

function getInitials(name: string) {
  return name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase();
}

export default function TopReadersHub({
  borrowers,
  visitors,
}: TopReadersHubProps) {
  const topBorrowers = borrowers.slice(0, 5);
  const topVisitors = visitors.slice(0, 5);

  if (topBorrowers.length === 0 && topVisitors.length === 0) return null;

  return (
    <div className="rounded-2xl border border-teal-100/80 bg-linear-to-b from-white to-teal-50/90 p-5 shadow-sm backdrop-blur-sm sm:p-8">
      {/* Header Legend */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 text-xs font-semibold">
        <span className="inline-flex items-center gap-1.5 text-teal-700">
          <BookOpenCheck className="size-4" /> Top 5 Peminjam Teraktif
        </span>
        <span className="inline-flex items-center gap-1.5 text-amber-600">
          <DoorOpen className="size-4" /> Top 5 Pengunjung Teraktif
        </span>
      </div>

      {/* TAMPILAN DESKTOP (Animated Beam Layout) */}
      <div className="relative hidden h-90 w-full md:block">
        {/* Layer 1: SVG Kurva Bezier + Cahaya Mengalir */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 size-full"
        >
          <defs>
            {/* Gradien cahaya untuk jalur Peminjam (Teal) */}
            <linearGradient id="beam-teal" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0d9488" stopOpacity="0" />
              <stop offset="80%" stopColor="#14b8a6" stopOpacity="1" />
              <stop offset="100%" stopColor="#0d9488" stopOpacity="0" />
            </linearGradient>

            {/* Gradien cahaya untuk jalur Pengunjung (Amber) */}
            <linearGradient id="beam-amber" x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#d97706" stopOpacity="0" />
              <stop offset="50%" stopColor="#f59e0b" stopOpacity="1" />
              <stop offset="100%" stopColor="#d97706" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Kurva Sisi Kiri (Peminjam -> Pusat) */}
          {topBorrowers.map((_, i) => {
            const startY = ROW_Y[i];
            // Kurva Cubic Bezier (M startX startY C ctrl1X ctrl1Y, ctrl2X ctrl2Y, endX endY)
            const d = `M ${LEFT_X} ${startY} C ${LEFT_X + 18} ${startY}, ${CENTER.x - 18} ${CENTER.y}, ${CENTER.x} ${CENTER.y}`;
            return (
              <g key={`beam-left-${i}`}>
                {/* Garis dasar tipis */}
                <path d={d} fill="none" stroke="#e2e8f0" strokeWidth="0.35" />
                {/* Garis cahaya bergerak */}
                <path
                  d={d}
                  fill="none"
                  stroke="url(#beam-teal)"
                  strokeWidth="0.4"
                  strokeLinecap="round"
                  pathLength={60}
                  className="animate-beam"
                  style={{ animationDelay: `${i * 0.45}s` }}
                />
              </g>
            );
          })}

          {/* Kurva Sisi Kanan (Pengunjung -> Pusat) */}
          {topVisitors.map((_, i) => {
            const startY = ROW_Y[i];
            const d = `M ${RIGHT_X} ${startY} C ${RIGHT_X - 18} ${startY}, ${CENTER.x + 18} ${CENTER.y}, ${CENTER.x} ${CENTER.y}`;
            return (
              <g key={`beam-right-${i}`}>
                <path d={d} fill="none" stroke="#e2e8f0" strokeWidth="0.35" />
                <path
                  d={d}
                  fill="none"
                  stroke="url(#beam-amber)"
                  strokeWidth="0.6"
                  strokeLinecap="round"
                  pathLength={100}
                  className="animate-beam"
                  style={{ animationDelay: `${i * 0.45 + 0.2}s` }}
                />
              </g>
            );
          })}
        </svg>

        {/* Layer 2: Kotak Pusat (Hub) */}
        <div
          style={{ left: `${CENTER.x}%`, top: `${CENTER.y}%` }}
          className="absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-teal-200 bg-linear-to-b from-white to-teal-50/90 px-7 py-4 text-center shadow-lg shadow-teal-900/5 ring-4 ring-white"
        >
          <div className="mx-auto mb-1 flex size-8 items-center justify-center rounded-lg bg-teal-600 text-white shadow-xs">
            <Award className="size-4" />
          </div>
          <p className="text-base font-bold tracking-tight text-slate-800">
            Sahabat Perpus
          </p>
          <p className="text-[11px] font-medium text-teal-700">
            Siswa Teraktif
          </p>
        </div>

        {/* Layer 3: Kolom Vertikal Kiri (Top 5 Peminjam) */}
        {topBorrowers.map((item, i) => (
          <div
            key={`borrower-${item.name}-${i}`}
            style={{ left: `${LEFT_X}%`, top: `${ROW_Y[i]}%` }}
            className="group absolute z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2.5"
          >
            {/* Nama di sebelah kiri avatar agar garis beam bersih ke arah kanan */}
            <span className="hidden w-28 truncate text-right text-xs font-medium text-slate-700 transition-colors group-hover:text-teal-700 lg:block">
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
            className="group absolute z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2.5"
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

            {/* Nama di sebelah kanan avatar agar garis beam bersih ke arah kiri */}
            <span className="hidden w-28 truncate text-left text-xs font-medium text-slate-700 transition-colors group-hover:text-amber-700 lg:block">
              {item.name}
            </span>
          </div>
        ))}
      </div>

      {/* TAMPILAN MOBILE (Fallback rapi untuk layar kecil) */}
      <div className="grid gap-6 md:hidden">
        {[
          {
            label: 'Top 5 Peminjam',
            data: topBorrowers,
            badgeBg: 'bg-teal-600',
          },
          {
            label: 'Top 5 Pengunjung',
            data: topVisitors,
            badgeBg: 'bg-amber-500',
          },
        ].map((group) => (
          <div key={group.label} className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {group.label}
            </h4>
            <div className="flex flex-wrap justify-center gap-4">
              {group.data.map((item, i) => (
                <div
                  key={item.name}
                  className="flex w-20 flex-col items-center"
                >
                  <div className="relative">
                    <Avatar className="size-12 border-2 border-white shadow-sm ring-1 ring-slate-200">
                      <AvatarImage
                        src={item.photo ?? undefined}
                        alt={item.name}
                      />
                      <AvatarFallback className="text-xs font-bold">
                        {getInitials(item.name)}
                      </AvatarFallback>
                    </Avatar>
                    <span
                      className={`absolute -bottom-1 -right-1 flex size-4 items-center justify-center rounded-full ${group.badgeBg} text-[9px] font-bold text-white`}
                    >
                      {i + 1}
                    </span>
                  </div>
                  <p className="mt-1.5 w-full truncate text-center text-[11px] font-medium text-slate-700">
                    {item.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
