import { PublicStats, RankItem, Staff } from '@/types/home';
import { Info } from 'lucide-react';
import StaffCard from './staff-card';
import TopReadersHub from './top-readers-hub';
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from '../common/motion-wrapper';

interface AboutSectionProps {
  staff: Staff[];
  borrowers: RankItem[];
  visitors: RankItem[];
  stats: PublicStats | null;
}

export default function AboutSection({
  borrowers,
  staff,
  visitors,
  stats,
}: AboutSectionProps) {
  const showRanks = borrowers.length > 0 || visitors.length > 0;

  return (
    <section
      id="tentang"
      className="relative overflow-hidden bg-linear-to-b from-teal-50 to-white pb-16 pt-6"
    >
      <div className="container mx-auto px-6">
        <ScrollReveal className="mb-6 space-y-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-100 px-3 py-1 text-xs font-bold tracking-wide text-teal-700">
            <Info className="size-3.5" /> TENTANG KAMI
          </span>
          <h2 className="text-2xl font-semibold text-slate-800 sm:text-3xl">
            Perpustakaan SMAK Frateran Maumere
          </h2>
        </ScrollReveal>

        <div className="grid items-center gap-8 lg:grid-cols-2">
          <ScrollReveal delay={0.2}>
            <p className="text-base leading-relaxed text-slate-600">
              {/* ganti dengan deskripsi dari sekolah */}
              Perpustakaan SMAK Frateran Maumere menyediakan buku pelajaran,
              bacaan sastra, dan referensi untuk menunjang belajar siswa. Siswa
              dapat menelusuri koleksi buku, memantau peminjaman, dan menyimpan
              buku favorit secara daring.
            </p>
          </ScrollReveal>

          {staff.length > 0 && (
            <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {staff.map((s) => (
                <StaggerItem key={s.name}>
                  <StaffCard s={s} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          )}
        </div>

        {(stats || showRanks) && (
          <ScrollReveal delay={0.3} className="mt-12">
            <TopReadersHub
              borrowers={borrowers}
              visitors={visitors}
              stats={stats}
            />
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}
