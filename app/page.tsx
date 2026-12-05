import BookShelf from '@/components/home/book-shelf';
import Hero from '@/components/home/hero';
import Navbar from '@/components/navbar/navbar';
import { homeServices } from '@/services/home.service';

export const revalidate = 300;
export default async function Home() {
  const [latest, popular] = await Promise.all([
    homeServices.getLatestBooks(10),
    homeServices.getPopularBooks(10),
  ]);
  return (
    <main>
      <Navbar />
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
    </main>
  );
}
