import AboutSection from '@/components/home/about-section';
import BookShelf from '@/components/home/book-shelf';
import Hero from '@/components/home/hero';
import ScrollToHash from '@/components/home/scroll-to-hash';
import { aboutServices, homeServices } from '@/services/home.service';

export const revalidate = 300;
export default async function Home() {
  const [latest, popular, staff, borrowers, visitors, stats] =
    await Promise.all([
      homeServices.getLatestBooks(10),
      homeServices.getPopularBooks(10),
      aboutServices.getStaff(),
      aboutServices.getRank('get_top_borrowers'),
      aboutServices.getRank('get_top_visitors'),
      aboutServices.getStats(),
    ]);
  return (
    <>
      <ScrollToHash />
      <Hero />
      <BookShelf
        badge="BARU"
        title="Koleksi Terbaru"
        description="Buku yang baru ditambahkan ke perpustakaan."
        books={latest}
        tone="mint"
      />
      <BookShelf
        badge="POPULER"
        title="Buku Terpopuler"
        description="Buku yang paling sering dipinjam siswa."
        books={popular}
        tone="warm"
        showLoans
        showRank
      />
      <AboutSection
        staff={staff}
        borrowers={borrowers}
        visitors={visitors}
        stats={stats}
      />
    </>
  );
}
