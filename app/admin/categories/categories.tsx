'use client';

import { useEffect, useState } from 'react';
import DataTable from '@/components/data-table/date-table';
import { columns } from '../categories/components/columns';
import TableToolbar from '@/components/data-table/table-toolbar';
import AddCategoryModal from './modal/add-categories-modal';
import useCategories from './hooks/useCategories';
import { SkeletonTable } from '@/components/skeleton/skeleton-table';
import { LIMIT_DEFAULT, PAGE_DEFAULT } from '@/constants/list.constants';

export default function Categories() {
  const [globalFilter, setGlobalFilter] = useState('');
  const [mounted, setMounted] = useState(false);

  const [pagination, setPagination] = useState({
    pageIndex: PAGE_DEFAULT,
    pageSize: Number(LIMIT_DEFAULT),
  });
  const { categories, total, isLoading } = useCategories(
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
          <AddCategoryModal />
        </TableToolbar>
      </div>

      {/*---------table------------- */}
      <div className="min-h-0 flex-1">
        {isLoading ? (
          <SkeletonTable />
        ) : (
          <DataTable
            data={categories || []}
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
