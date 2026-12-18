import Link from 'next/link';
import BookCard from './book-card';
import { TONES } from './home.constant';
import { cn } from '@/lib/utils';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '../ui/carousel';
import { ShelfBook } from '@/types/home';
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from '../common/motion-wrapper';

interface BookShelfProps {
  title: string;
  description: string;
  badge: string;
  books: ShelfBook[];
  tone?: keyof typeof TONES;
  showLoans?: boolean;
  showRank?: boolean;
}

export default function BookShelf({
  title,
  description,
  badge,
  books,
  tone = 'mint',
  showLoans,
  showRank,
}: BookShelfProps) {
  if (books.length === 0) return null;
  const t = TONES[tone];
  const Icon = t.icon; // jangan tampilkan section kosong

  return (
    <section className={cn('relative overflow-hidden py-12', t.bg)}>
      {/* hiasan lembut di latar */}
      <div
        className={cn(
          'pointer-events-none absolute -right-24 top-10 size-72 rounded-full blur-3xl',
          t.blob,
        )}
      />
      <div
        className={cn(
          'pointer-events-none absolute -left-24 bottom-10 size-72 rounded-full blur-3xl',
          t.blob,
        )}
      />
      {/* ==================================================================== */}
      <div className="container relative mx-auto px-6">
        {/* header section */}

        <ScrollReveal
          direction="up"
          className="mb-4 flex flex-wrap items-end justify-between gap-4"
        >
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-semibold text-slate-800 sm:text-3xl">
                {title}
              </h2>
              <span
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold tracking-wide',
                  t.pill,
                )}
              >
                <Icon className="size-3.5" />
                {badge}
              </span>
            </div>

            <p className="text-sm text-slate-500">{description}</p>
          </div>
          <Link
            href="/books"
            className="shrink-0 text-sm font-medium text-primary hover:underline"
          >
            Lihat semua →
          </Link>
        </ScrollReveal>

        {/* content section */}
        <StaggerContainer>
          <Carousel
            opts={{ align: 'start', dragFree: true }}
            className="w-full"
          >
            <CarouselContent className="-ml-4 py-3">
              {books.map((b, i) => (
                <CarouselItem
                  key={b.id}
                  className="basis-1/2 pl-4 sm:basis-1/3 lg:basis-1/5"
                >
                  <StaggerItem>
                    <BookCard
                      book={b}
                      rank={showRank ? i + 1 : undefined}
                      showLoans={showLoans}
                    />
                  </StaggerItem>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="-left-3 hidden sm:flex lg:-left-5" />
            <CarouselNext className="-right-3 hidden sm:flex lg:-right-5" />
          </Carousel>
        </StaggerContainer>
      </div>
    </section>
  );
}
