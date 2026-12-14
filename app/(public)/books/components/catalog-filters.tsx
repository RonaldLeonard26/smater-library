'use client';

import { useState } from 'react';
import { Loader2, Search, SlidersHorizontal, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { CatalogParams, CategoryFilter } from '@/types/catalog';
import useCatalogFilterUrl from '../hooks/useCatalogFilterUrl';
import CatalogFiltersControl from './catalog-filters-control';

export default function CatalogFilters({
  current,
  categories,
}: {
  current: CatalogParams;
  categories: CategoryFilter[];
}) {
  const [sheetOpen, setSheetOpen] = useState(false);
  const { isPending, push, reset, setText, text } =
    useCatalogFilterUrl(current);

  const activeCount = [
    current.cat,
    current.type,
    current.avail || null,
    current.sort !== 'newest' || null,
  ].filter(Boolean).length;

  return (
    <div className="space-y-3">
      <div className="flex md:flex-col md:items-center md:space-y-3 gap-2">
        {/* ============ Input Search ==================== */}
        <div className="relative flex-1 md:w-3/4  ">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Cari judul, penulis, ISBN, atau penerbit"
            className="bg-white pl-9 pr-6 text-sm "
            maxLength={100}
          />
          {isPending && (
            <Loader2 className="absolute right-3 top-1/2 size-4 -translate-y-1/2 animate-spin text-muted-foreground" />
          )}
        </div>

        {/* ============= Filter Dekstop =================== */}
        <div className="hidden md:flex md:items-center md:gap-2">
          <CatalogFiltersControl
            idPrefix="desktop"
            current={current}
            categories={categories}
            onUpdate={push}
          />
          {(activeCount > 0 || current.q) && (
            <Button variant="ghost" size="sm" onClick={reset}>
              <X className="size-4" /> Reset
            </Button>
          )}
        </div>

        {/* ============= Filter Mobile Sheet ================== */}
        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" className="relative md:hidden">
              <SlidersHorizontal className="size-4" /> Filter
              {activeCount > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                  {activeCount}
                </span>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent
            side="bottom"
            className="space-y-4 rounded-t-2xl px-4 pb-8"
          >
            <SheetHeader>
              <SheetTitle>Filter katalog</SheetTitle>
            </SheetHeader>

            <CatalogFiltersControl
              idPrefix="mobile"
              current={current}
              categories={categories}
              onUpdate={push}
            />

            <div className="flex gap-2">
              <Button variant="outline" className="flex-1 " onClick={reset}>
                <X className="size-4" /> Reset
              </Button>
              <Button className="flex-1" onClick={() => setSheetOpen(false)}>
                Selesai
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
}
