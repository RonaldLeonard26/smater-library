import Footer from '@/components/footer/footer';
import Navbar from '@/components/navbar/navbar';

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="pb-20 md:pb-0">
      <Navbar />
      <main className="container mx-auto">{children}</main>
      <Footer />
    </div>
  );
}
