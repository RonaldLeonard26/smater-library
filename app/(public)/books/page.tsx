import { redirect } from 'next/navigation';
import Link from 'next/link';
import { SearchX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { catalogServices, PAGE_SIZE } from '@/services/catalog.service';
import {
  catalogHref,
  parseCatalogParams,
} from '@/app/(public)/books/components/catalog-params';
import CatalogFilters from './components/catalog-filters';
import { CatalogWishlistProvider } from './components/catalog-wishlist';
import CatalogCard from './components/catalog-card';
import CatalogPagination from './components/catalog-pagination';

export const metadata = { title: 'Katalog Buku' };

export default async function BooksPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = parseCatalogParams(await searchParams);

  const [result, categories] = await Promise.all([
    catalogServices.search(params),
    catalogServices.getFilterOptions(),
  ]);

  // halaman di luar jangkauan (mis. link lama): kembali ke halaman 1
  if (!result.failed && result.items.length === 0 && params.page > 1) {
    redirect(catalogHref({ ...params, page: 1 }));
  }

  const totalPages = Math.max(1, Math.ceil(result.total / PAGE_SIZE));
  const hasFilter = !!(params.q || params.cat || params.type || params.avail);

  return (
    <section className="bg-linear-to-b from-teal-50 via-white to-white pb-14">
      <div className="container mx-auto space-y-6 px-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold text-slate-800 sm:text-3xl">
            Katalog Buku
          </h1>
          <p className="text-sm text-slate-500">
            Cari buku perpustakaan dan simpan buku favorit di wishlist.
          </p>
        </div>

        <CatalogFilters current={params} categories={categories} />

        {result.failed ? (
          <p className="py-16 text-center text-sm text-destructive">
            Katalog tidak bisa dimuat. Coba muat ulang halaman.
          </p>
        ) : result.items.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-16 text-center">
            <div className="rounded-full bg-slate-100 p-4 text-slate-400">
              <SearchX className="size-6" />
            </div>
            <p className="text-sm text-muted-foreground">
              {hasFilter
                ? 'Tidak ada buku yang cocok dengan pencarianmu.'
                : 'Belum ada buku di katalog.'}
            </p>
            {hasFilter && (
              <Button asChild variant="outline" size="sm">
                <Link href="/books">Reset filter</Link>
              </Button>
            )}
          </div>
        ) : (
          <>
            <p className="text-sm text-slate-500">
              {result.total} buku ditemukan
            </p>
            <CatalogWishlistProvider>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                {result.items.map((b) => (
                  <CatalogCard key={b.id} book={b} />
                ))}
              </div>
            </CatalogWishlistProvider>
            <CatalogPagination current={params} totalPages={totalPages} />
          </>
        )}
      </div>
    </section>
  );
}
