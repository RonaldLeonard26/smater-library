'use client';
import { ColumnDef } from '@tanstack/react-table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { ChevronDown, MoreVertical } from 'lucide-react';
import EditCategoryModal from '../modal/edit-category-modal';
import { Badge } from '@/components/ui/badge';
import DeleteCategoryModal from '../modal/delete-category-modal';
import { formatCurrency } from '@/utils/format-currency';
import { CategoryColumn } from '@/types/categories';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';

export const columns: ColumnDef<CategoryColumn>[] = [
  {
    accessorKey: 'name',
    header: () => <div className=" pl-2 font-semibold ">Kategori</div>,
    cell: ({ row }) => (
      <p className="pl-2 font-medium text-slate-800 leading-snug ">
        {row.original.name}
      </p>
    ),
  },
  {
    id: 'category_types',
    header: () => <div className="font-semibold">Jenis</div>,
    cell: ({ row }) => {
      const types = row.original.category_types ?? [];
      if (types.length === 0)
        return <span className="text-muted-foreground">-</span>;

      return (
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="h-7 gap-1 font-normal"
            >
              {types.length} Jenis <ChevronDown size={12} />
            </Button>
          </PopoverTrigger>
          <PopoverContent
            align="start"
            className="max-h-60 w-46 overflow-y-auto p-2"
          >
            <ul className="grid gap-1 text-sm">
              {types.map((t) => (
                <li key={t.id} className="rounded px-1 py-1 hover:bg-accent">
                  {t.name}
                </li>
              ))}
            </ul>
          </PopoverContent>
        </Popover>
      );
    },
  },
  {
    accessorKey: 'duration_options',
    header: () => <div className="font-semibold">Durasi</div>,
    cell: ({ row }) => {
      const { duration_options, duration_days } = row.original;
      return (
        <div className="flex flex-wrap gap-1.5">
          {(duration_options ?? [duration_days]).map((d) => (
            <Badge
              key={d}
              variant="outline"
              className={
                d === duration_days
                  ? 'border-primary text-primary'
                  : 'font-normal'
              }
            >
              {d} hari
            </Badge>
          ))}
        </div>
      );
    },
  },
  {
    accessorKey: 'fine_amount',
    header: () => <div className="font-semibold">Denda/hari</div>,
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue('fine_amount'));

      return amount > 0 ? (
        <Badge
          variant="outline"
          className="bg-amber-50/80 text-amber-700 border-amber-200 font-normal"
        >
          {formatCurrency(amount)}
        </Badge>
      ) : (
        <Badge variant="outline" className="text-muted-foreground bg-teal-500">
          Free
        </Badge>
      );
    },
  },
  {
    accessorKey: 'code',
    header: () => <div className="font-semibold ">Kode</div>,
    cell: ({ row }) => (
      <p className="font-medium text-slate-800  leading-snug">
        {row.original.code}
      </p>
    ),
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      const category = row.original;
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="xs" className="p-0">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <EditCategoryModal category={category} />
            <DeleteCategoryModal category={category} />
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
