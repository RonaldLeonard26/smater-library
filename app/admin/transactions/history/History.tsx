'use client';

import { useState } from 'react';
import { LIMIT_DEFAULT, PAGE_DEFAULT } from '@/constants/list.constants';
import DataTable from '@/components/data-table/date-table';
import { SkeletonTable } from '@/components/skeleton/skeleton-table';
import { columns } from './components/columns';
import TableToolbar from '@/components/data-table/table-toolbar';
import HistoryFilter, {
  HistoryFilterValue,
} from '../../../../components/shared/history-filter';
import useGetBookCopyHistory from './hooks/useGetBookCopyHistory';

export default function History() {
  const [globalFilter, setGlobalFilter] = useState('');
  const [pagination, setPagination] = useState({
    pageIndex: PAGE_DEFAULT,
    pageSize: Number(LIMIT_DEFAULT),
  });
  const [filters, setFilters] = useState<HistoryFilterValue>({
    statuses: [],
    isOverdue: false,
  });
  const { history, total, isLoading } = useGetBookCopyHistory({
    search: globalFilter,
    page: pagination.pageIndex + 1,
    limit: pagination.pageSize,
    statuses: filters.statuses,
    isOverdue: filters.isOverdue,
  });

  return (
    <div className="flex h-full min-h-0 flex-col gap-4">
      <div className="shrink-0">
        <TableToolbar
          globalFilter={globalFilter}
          setGlobalFilter={setGlobalFilter}
          childrenPosition="left"
        >
          <HistoryFilter value={filters} onChange={setFilters} />
        </TableToolbar>
      </div>

      <div className="min-h-0 flex-1">
        {isLoading ? (
          <SkeletonTable />
        ) : (
          <DataTable
            data={history || []}
            columns={columns}
            globalFilter={globalFilter}
            setGlobalFilter={setGlobalFilter}
            pagination={pagination}
            setPagination={setPagination}
            pageCount={Math.ceil(total / pagination.pageSize)}
            rowSpanBy="book_id"
            rowSpanColumns={['book_title']}
            getRowId={(row) => row.loan_item_id}
            containerClassName="h-full"
          />
        )}
      </div>
    </div>
  );
}
