'use client';

import { useCallback, useEffect, useRef, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, Search, SlidersHorizontal, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { CatalogParams, CatalogSort, CategoryFilter } from '@/types/catalog';
import { catalogHref } from '@/app/(public)/books/components/catalog-params';

const SORT_LABEL: Record<CatalogSort, string> = {
  newest: 'Terbaru',
  title: 'Judul A-Z',
  popular: 'Paling sering dipinjam',
};

export default function CatalogFilters({
  current,
  categories,
}: {
  current: CatalogParams;
  categories: CategoryFilter[];
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [text, setText] = useState(current.q);
  const [sheetOpen, setSheetOpen] = useState(false);
  const lastPushed = useRef(current.q);

  const push = useCallback(
    (updates: Partial<CatalogParams>) => {
      startTransition(() => {
        router.replace(catalogHref({ ...current, page: 1, ...updates }), {
          scroll: false,
        });
      });
    },
    [current, router],
  );

  // pencarian: tunggu 400 ms setelah berhenti mengetik
  useEffect(() => {
    const value = text.trim();
    if (value === lastPushed.current) return;
    const t = setTimeout(() => {
      lastPushed.current = value;
      push({ q: value });
    }, 400);
    return () => clearTimeout(t);
  }, [text, push]);

  // URL berubah dari luar (tombol back, reset): ikuti
  useEffect(() => {
    if (current.q !== lastPushed.current) {
      lastPushed.current = current.q;
      setText(current.q);
    }
  }, [current.q]);

  const types = categories.find((c) => c.id === current.cat)?.types ?? [];
  const activeCount = [
    current.cat,
    current.type,
    current.avail || null,
    current.sort !== 'newest' || null,
  ].filter(Boolean).length;

  const reset = () => {
    lastPushed.current = '';
    setText('');
    startTransition(() => router.replace('/books', { scroll: false }));
  };

  const controls = (idPrefix: string) => (
    <>
      <Select
        value={current.cat ? String(current.cat) : 'all'}
        onValueChange={(v) =>
          push({ cat: v === 'all' ? null : Number(v), type: null })
        }
      >
        <SelectTrigger className="w-full md:w-44">
          <SelectValue placeholder="Kategori" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Semua kategori</SelectItem>
          {categories.map((c) => (
            <SelectItem key={c.id} value={String(c.id)}>
              {c.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {types.length > 0 && (
        <Select
          value={current.type ? String(current.type) : 'all'}
          onValueChange={(v) => push({ type: v === 'all' ? null : Number(v) })}
        >
          <SelectTrigger className="w-full md:w-44">
            <SelectValue placeholder="Jenis" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua jenis</SelectItem>
            {types.map((t) => (
              <SelectItem key={t.id} value={String(t.id)}>
                {t.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}

      <Select
        value={current.sort}
        onValueChange={(v) => push({ sort: v as CatalogSort })}
      >
        <SelectTrigger className="w-full md:w-52">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {(Object.keys(SORT_LABEL) as CatalogSort[]).map((s) => (
            <SelectItem key={s} value={s}>
              {SORT_LABEL[s]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <div className="flex items-center gap-2">
        <Switch
          id={`${idPrefix}-avail`}
          checked={current.avail}
          onCheckedChange={(v) => push({ avail: v })}
        />
        <Label htmlFor={`${idPrefix}-avail`} className="text-sm font-normal">
          Hanya yang tersedia
        </Label>
      </div>
    </>
  );

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Cari judul, penulis, ISBN, atau penerbit"
            className="bg-white pl-9 pr-9"
            maxLength={100}
          />
          {isPending && (
            <Loader2 className="absolute right-3 top-1/2 size-4 -translate-y-1/2 animate-spin text-muted-foreground" />
          )}
        </div>

        {/* HP: filter lain di dalam sheet */}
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
            <div className="grid gap-3">{controls('m')}</div>
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1" onClick={reset}>
                Reset
              </Button>
              <Button className="flex-1" onClick={() => setSheetOpen(false)}>
                Selesai
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* desktop: satu baris */}
      <div className="hidden flex-wrap items-center gap-3 md:flex">
        {controls('d')}
        {(activeCount > 0 || current.q) && (
          <Button variant="ghost" size="sm" onClick={reset}>
            <X className="size-4" /> Reset
          </Button>
        )}
      </div>
    </div>
  );
}
