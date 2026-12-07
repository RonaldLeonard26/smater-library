import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import HeroActions from './hero-actions';

export default function Hero() {
  return (
    <section className="flex min-h-[calc(100vh-5rem)]  w-full items-center bg-linear-to-b from-background to-teal-50 py-6 lg:py-12">
      <div className="container mx-auto grid grid-cols-1 items-center gap-10 px-6 lg:grid-cols-2">
        <div className="space-y-4 text-left">
          <span className="inline-block rounded-full bg-accent px-4 py-1.5 text-sm font-bold tracking-wide text-primary">
            PERPUSTAKAAN DIGITAL
          </span>
          <h1 className="text-3xl font-light leading-tight tracking-tight text-slate-700 sm:text-5xl lg:text-6xl">
            SMAK FRATERAN <br className="hidden sm:inline" />
            <span className="text-primary">MAUMERE</span>
          </h1>
          <p className="max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">
            Telusuri koleksi buku perpustakaan, pantau peminjamanmu, dan simpan
            buku incaran dalam satu tempat.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-primary px-8 text-white hover:bg-primary/90"
            >
              <Link href="/books">Jelajahi Katalog</Link>
            </Button>
            <HeroActions />
          </div>
        </div>

        <div className="relative aspect-4/3 w-full overflow-hidden rounded-3xl border-2 border-slate-50 shadow-lg">
          <Image
            src="/images/library-cover.svg"
            alt="Perpustakaan SMAK Frateran Maumere"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
