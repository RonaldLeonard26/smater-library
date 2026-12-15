'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { StudentHistoryItem } from '@/types/student';
import { formatCurrency } from '@/utils/format-currency';
import { formatDate } from '@/utils/format-date';
import { BookOpen } from 'lucide-react';
import Image from 'next/image';

function Stat({
  label,
  children,
  className,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className="min-w-0">
      <p className="text-[10px] uppercase tracking-wide text-slate-400">
        {label}
      </p>
      <div className={cn('text-xs font-medium text-slate-700', className)}>
        {children}
      </div>
    </div>
  );
}

function StatusBadge({ item }: { item: StudentHistoryItem }) {
  if (!item.returned_at) {
    return item.days_overdue > 0 ? (
      <Badge
        variant="outline"
        className="shrink-0 border-red-200 bg-red-50 text-red-700"
      >
        Terlambat
      </Badge>
    ) : (
      <Badge
        variant="outline"
        className="shrink-0 border-amber-200 bg-amber-50 text-amber-700"
      >
        Dipinjam
      </Badge>
    );
  }
  return (
    <Badge
      variant="outline"
      className="shrink-0 border-teal-200 bg-teal-50 text-teal-700"
    >
      Kembali
    </Badge>
  );
}

export default function StudentHistoryCards({
  items,
}: {
  items: StudentHistoryItem[];
}) {
  if (items.length === 0) {
    return (
      <p className="py-10 text-center text-sm text-muted-foreground">
        Belum ada riwayat peminjaman.
      </p>
    );
  }

  return (
    <Accordion type="single" collapsible className="space-y-3">
      {items.map((it) => {
        const rowKey = `${it.loan_id}-${it.barcode}-${it.loan_date}`;
        const late = it.days_overdue > 0;
        const authors = (it.book_authors ?? '')
          .split('|')
          .map((a) => a.trim())
          .filter(Boolean);

        return (
          <AccordionItem
            key={rowKey}
            value={rowKey}
            className="rounded-xl border border-slate-200/70 bg-white px-3 shadow-sm last:border-b"
          >
            <AccordionTrigger className="gap-2 py-3 hover:no-underline">
              <div className="min-w-0 flex-1 space-y-2.5 text-left">
                <div className="flex items-start justify-between gap-2">
                  <p className="line-clamp-1 text-sm font-semibold text-slate-800">
                    {it.book_title}
                  </p>
                  <StatusBadge item={it} />
                </div>

                <div className="grid grid-cols-3 gap-x-2 gap-y-2">
                  <Stat
                    label="Barcode"
                    className="break-all font-mono text-[11px]"
                  >
                    {it.barcode}
                  </Stat>
                  <Stat label="Tgl pinjam">{formatDate(it.loan_date)}</Stat>
                  <Stat label="Tenggat">{formatDate(it.due_date)}</Stat>

                  <Stat
                    label="Dikembalikan"
                    className={cn(
                      it.returned_at &&
                        (late ? 'text-destructive' : 'text-primary'),
                    )}
                  >
                    {it.returned_at ? formatDate(it.returned_at) : '-'}
                  </Stat>
                  <Stat
                    label="Terlambat"
                    className={cn(late && 'text-destructive')}
                  >
                    {late ? `${it.days_overdue} hari` : '-'}
                  </Stat>
                  {it.returned_at && (
                    <Stat label="Denda">{it.fine_amount}</Stat>
                  )}
                  {it.estimated_fine > 0 && (
                    <Stat label="Denda">
                      {formatCurrency(it.estimated_fine)}
                      <p className="text-xs text-destructive">Estimasi</p>
                    </Stat>
                  )}
                </div>
              </div>
            </AccordionTrigger>

            <AccordionContent className="border-t pt-3">
              <div className="flex gap-3">
                <div className="relative h-24 w-16 shrink-0 overflow-hidden rounded border bg-slate-100">
                  {it.cover_url ? (
                    <Image
                      src={it.cover_url}
                      alt={`Cover ${it.book_title}`}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-slate-300">
                      <BookOpen className="size-5" />
                    </div>
                  )}
                </div>
                <dl className="min-w-0 space-y-1 text-xs">
                  <div>
                    <dt className="inline text-slate-400">Judul: </dt>
                    <dd className="inline font-medium text-slate-700">
                      {it.book_title}
                    </dd>
                  </div>
                  <div>
                    <dt className="inline text-slate-400">Penulis: </dt>
                    <dd className="inline text-slate-700">
                      {authors.length ? authors.join(', ') : '-'}
                    </dd>
                  </div>
                  <div>
                    <dt className="inline text-slate-400">Kategori: </dt>
                    <dd className="inline text-slate-700">
                      {it.category_name || '-'}
                    </dd>
                  </div>
                </dl>
              </div>
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
}
