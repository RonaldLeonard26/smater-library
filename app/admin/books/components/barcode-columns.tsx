'use client';

import { ColumnDef } from '@tanstack/react-table';
import Barcode from 'react-barcode';
import { Download, PrinterCheck, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { CopyType } from '../hooks/useGetBarcode';

interface BarcodeColumnsProps {
  barcodeRefs: React.MutableRefObject<Map<string, HTMLDivElement>>;
  onDownload: (id: string, barcode: string) => void;
  onPrint: (id: string) => void;
  onDelete: (id: string) => void;
  isPendingDelete: boolean;
}

export const getBarcodeColumns = ({
  barcodeRefs,
  onDownload,
  onPrint,
  onDelete,
  isPendingDelete,
}: BarcodeColumnsProps): ColumnDef<CopyType>[] => [
  {
    id: 'no',
    header: () => <div className="text-center">No</div>,
    cell: ({ row }) => (
      <div className="text-center font-medium text-slate-500">
        {row.index + 1}
      </div>
    ),
  },
  {
    accessorKey: 'barcode',
    header: () => <div className="text-center">Barcode</div>,
    cell: ({ row }) => {
      const copy = row.original;
      return (
        <div
          ref={(el) => {
            if (el) {
              barcodeRefs.current.set(copy.id, el);
            } else {
              barcodeRefs.current.delete(copy.id);
            }
          }}
          className="flex rounded-md justify-center border border-slate-100 bg-white px-2 py-1"
        >
          <Barcode
            value={copy.barcode}
            format="CODE128"
            width={1.3}
            height={42}
            fontSize={14}
            font="monospace"
            background="#ffffff"
            lineColor="#0f172a"
            margin={4}
          />
        </div>
      );
    },
  },
  {
    id: 'kode',
    accessorKey: 'barcode',
    header: 'Kode Eksemplar',
    cell: ({ row }) => (
      <span className="rounded bg-slate-100 px-2 py-1 font-mono text-xs font-semibold text-slate-700">
        {row.original.barcode}
      </span>
    ),
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => {
      const isAvailable = row.original.status === 'AVAILABLE';
      return (
        <Badge
          variant={isAvailable ? 'outline' : 'destructive'}
          className={
            isAvailable
              ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
              : ''
          }
        >
          {isAvailable ? 'Tersedia' : 'Dipinjam'}
        </Badge>
      );
    },
  },
  {
    id: 'actions',
    header: () => <div className="text-center">Aksi</div>,
    cell: ({ row }) => {
      const copy = row.original;
      return (
        <div className="flex items-center justify-end gap-1">
          <Button
            type="button"
            title="Unduh Barcode PNG"
            onClick={() => onDownload(copy.id, copy.barcode)}
            variant="ghost"
            size="icon-sm"
            className="text-slate-600 hover:bg-teal-50 hover:text-teal-700"
          >
            <Download className="h-4 w-4" />
          </Button>
          <Button
            type="button"
            title="Cetak Label"
            onClick={() => onPrint(copy.id)}
            variant="ghost"
            size="icon-sm"
            className="text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          >
            <PrinterCheck className="h-4 w-4" />
          </Button>
          <Button
            type="button"
            title="Hapus Eksemplar"
            onClick={() => onDelete(copy.id)}
            disabled={isPendingDelete}
            variant="ghost"
            size="icon-sm"
            className="text-red-500 hover:bg-red-50 hover:text-red-600"
          >
            {isPendingDelete ? (
              <Spinner className="size-4" />
            ) : (
              <Trash2 className="h-4 w-4" />
            )}
          </Button>
        </div>
      );
    },
  },
];
