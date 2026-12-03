'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { dashboardOverviewConfig } from '../config/dashboard-stats';
import useDashboard from '../hooks/useDashboard';
import CardKpi from './card-kpi';
import ErrorState from './error-state';
import SkeletonCard from './skeleton-card';
import { Heart, TrendingUp } from 'lucide-react';
import ListSkeleton from './list-skeleton';
import EmptyState from './empty-state';
import CardWishlist from './card-wishlists';
import { Progress } from '@/components/ui/progress';

export default function Dashboard() {
  const { overview, topWishlist, topBorrowed } = useDashboard();
  const stats = dashboardOverviewConfig(overview.data);

  const borrowed = topBorrowed.data ?? [];
  const maxBorrow = Math.max(1, ...borrowed.map((b) => b.totalLoans));

  return (
    <div className="flex h-full flex-col gap-4 overflow-y-auto p-2 lg:overflow-hidden">
      {/* KPI */}
      {overview.isLoading ? (
        <SkeletonCard />
      ) : overview.isError ? (
        <ErrorState onRetry={() => overview.refetch()} />
      ) : (
        <div className="grid shrink-0 grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((item) => (
            <CardKpi
              key={item.id}
              title={item.title}
              value={item.value}
              desc={item.desc}
              icon={item.icon}
              iconBg={item.bg}
              iconColor={item.color}
            />
          ))}
        </div>
      )}

      <div className="grid flex-1 grid-cols-1 gap-4 lg:min-h-0 lg:grid-cols-2">
        {/* Top wishlist */}
        <Card className="flex flex-col overflow-hidden border-slate-200/80 shadow-sm lg:max-h-96">
          <CardHeader className="shrink-0 border-b border-slate-100 pb-3">
            <CardTitle className="flex items-center gap-2 text-base font-semibold">
              <Heart className="size-6 fill-rose-500 text-rose-500" />
              Permintaan Tinggi (Top Wishlist)
            </CardTitle>
            <p className="mt-0.5 text-xs text-slate-500">
              Buku yang paling banyak diminati siswa. Petunjuk pengadaan stok
              baru.
            </p>
          </CardHeader>
          <CardContent className="min-h-0 flex-1 space-y-2.5 overflow-y-auto p-3 scrollbar-thin">
            {topWishlist.isLoading ? (
              <ListSkeleton />
            ) : topWishlist.isError ? (
              <ErrorState onRetry={() => topWishlist.refetch()} />
            ) : (topWishlist.data ?? []).length === 0 ? (
              <EmptyState text="Belum ada buku yang ditambahkan ke wishlist." />
            ) : (
              topWishlist.data!.map((item) => (
                <CardWishlist
                  key={item.id}
                  title={item.title}
                  authors={item.authors}
                  category={item.categoryName}
                  availableCopies={item.availableCopies}
                  count={item.wishlistCount}
                />
              ))
            )}
          </CardContent>
        </Card>

        {/* Top borrowed */}
        <Card className="flex flex-col overflow-hidden border-slate-200/80 shadow-sm lg:max-h-96">
          <CardHeader className="shrink-0 border-b border-slate-100 pb-3">
            <CardTitle className="flex items-center gap-2 text-base font-semibold">
              <TrendingUp className="size-6 text-blue-500" />
              Buku Terpopuler (Sering Dipinjam)
            </CardTitle>
            <p className="mt-0.5 text-xs text-slate-500">
              Total peminjaman eksemplar berdasarkan riwayat transaksi.
            </p>
          </CardHeader>
          <CardContent className="min-h-0 flex-1 space-y-4 overflow-y-auto pt-4 scrollbar-thin">
            {topBorrowed.isLoading ? (
              <ListSkeleton />
            ) : topBorrowed.isError ? (
              <ErrorState onRetry={() => topBorrowed.refetch()} />
            ) : borrowed.length === 0 ? (
              <EmptyState text="Belum ada transaksi peminjaman." />
            ) : (
              borrowed.map((book, i) => (
                <div key={book.id} className="space-y-1.5">
                  <div className="flex items-start justify-between gap-3 text-sm">
                    <div className="min-w-0">
                      <p className="line-clamp-1 font-medium text-slate-700">
                        {i + 1}. {book.title}
                      </p>
                      <p className="line-clamp-1 text-xs text-slate-400">
                        {book.categoryName}
                        {book.authors.length > 0 &&
                          ` · ${book.authors.join(', ')}`}
                      </p>
                    </div>
                    <span className="shrink-0 text-xs font-semibold text-slate-500">
                      {book.totalLoans}x dipinjam
                    </span>
                  </div>
                  <Progress
                    value={Math.round((book.totalLoans / maxBorrow) * 100)}
                    className="h-2"
                  />
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
