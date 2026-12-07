'use client';

import TableToolbar from '@/components/data-table/table-toolbar';
import { useEffect, useState } from 'react';
import AddBooksModal from './modals/add-books-modal';
import DataTable from '@/components/data-table/date-table';
import { columns } from './components/columns';
import useBooks from './hooks/useBooks';
import { SkeletonTable } from '@/components/skeleton/skeleton-table';
import { LIMIT_DEFAULT, PAGE_DEFAULT } from '@/constants/list.constants';

export default function Books() {
  const [mounted, setMounted] = useState(false);
  const [globalFilter, setGlobalFilter] = useState('');

  const [pagination, setPagination] = useState({
    pageIndex: PAGE_DEFAULT,
    pageSize: Number(LIMIT_DEFAULT),
  });
  const { books, total, isLoading } = useBooks(
    pagination.pageIndex,
    pagination.pageSize,
    globalFilter,
  );

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setMounted(true);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  if (!mounted) return null;

  return (
    <div className="flex h-full min-h-0 flex-col gap-4">
      <div className="shrink-0">
        <TableToolbar
          globalFilter={globalFilter}
          setGlobalFilter={setGlobalFilter}
        >
          <AddBooksModal />
        </TableToolbar>
      </div>

      <div className="min-h-0 flex-1">
        {isLoading ? (
          <SkeletonTable />
        ) : (
          <DataTable
            data={books || []}
            columns={columns}
            globalFilter={globalFilter}
            setGlobalFilter={setGlobalFilter}
            pagination={pagination}
            setPagination={setPagination}
            pageCount={Math.ceil(total / pagination.pageSize)}
            containerClassName="h-full"
          />
        )}
      </div>
    </div>
  );
}
