import DataTable from '@/components/data-table/date-table';
import { columns } from './columns';
import useGetHistory from '../../app/admin/students/hooks/useGetStudentHistory';
import { useState } from 'react';
import { LIMIT_DEFAULT, PAGE_DEFAULT } from '@/constants/list.constants';
import HistoryFilter, {
  HistoryFilterValue,
} from '@/components/shared/history-filter';
import TableToolbar from '@/components/data-table/table-toolbar';
import { SkeletonTable } from '@/components/skeleton/skeleton-table';
import HistorySummary from './summary-card';
import HistoryFilterDropdown from './history-filter-dropdown';
import StudentHistoryCards from './student-history-card';
import { Button } from '../ui/button';

interface StudentHistoryProps {
  studentId: string;
}

export default function StudentHistory({ studentId }: StudentHistoryProps) {
  const [globalFilter, setGlobalFilter] = useState('');
  const [pagination, setPagination] = useState({
    pageIndex: PAGE_DEFAULT,
    pageSize: Number(LIMIT_DEFAULT),
  });
  const [filters, setFilters] = useState<HistoryFilterValue>({
    statuses: [],
    isOverdue: false,
  });
  const { history, isLoading, total, summary } = useGetHistory({
    studentId: studentId,
    search: globalFilter,
    statuses: filters.statuses,
    isOverdue: filters.isOverdue,
    page: pagination.pageIndex + 1,
    limit: pagination.pageSize,
  });

  const pageCount = Math.max(1, Math.ceil(total / pagination.pageSize));

  return (
    <div className="h-full flex min-h-0 flex-col gap-4">
      {/* ==================Mobile=========================== */}
      <div className="space-y-3 md:hidden">
        <div className="flex gap-2">
          <TableToolbar
            globalFilter={globalFilter}
            setGlobalFilter={setGlobalFilter}
          />
          <HistoryFilterDropdown value={filters} onChange={setFilters} />
        </div>
        <HistorySummary
          total_fine={summary?.total_fine ?? 0}
          total={summary?.total ?? 0}
        />
        {isLoading ? (
          <div className="h-40 animate-pulse rounded-xl bg-slate-100" />
        ) : (
          <StudentHistoryCards items={history || []} />
        )}
        <div className="flex items-center justify-between pt-1">
          <Button
            size="sm"
            variant="outline"
            disabled={pagination.pageIndex === 0}
            onClick={() =>
              setPagination((p) => ({ ...p, pageIndex: p.pageIndex - 1 }))
            }
          >
            Sebelumnya
          </Button>
          <span className="text-xs text-slate-500">
            {pagination.pageIndex + 1} / {pageCount}
          </span>
          <Button
            size="sm"
            variant="outline"
            disabled={pagination.pageIndex + 1 >= pageCount}
            onClick={() =>
              setPagination((p) => ({ ...p, pageIndex: p.pageIndex + 1 }))
            }
          >
            Berikutnya
          </Button>
        </div>
      </div>

      {/* ===============Dekstop============================ */}
      <div className="hidden min-h-0 flex-1 flex-col gap-4 md:flex">
        <div className="shrink-0 space-y-4">
          <TableToolbar
            globalFilter={globalFilter}
            setGlobalFilter={setGlobalFilter}
            childrenPosition="right"
          >
            <HistoryFilter value={filters} onChange={setFilters} />
            <HistorySummary
              total_fine={summary?.total_fine ?? 0}
              total={summary?.total ?? 0}
            />
          </TableToolbar>
        </div>

        <div className="min-h-0 flex-1">
          {isLoading ? (
            <SkeletonTable />
          ) : (
            <DataTable
              columns={columns}
              data={history || []}
              globalFilter={globalFilter}
              setGlobalFilter={setGlobalFilter}
              pageCount={Math.ceil(total / pagination.pageSize)}
              pagination={pagination}
              setPagination={setPagination}
              rowSpanBy="book_id"
              rowSpanColumns={['book_title']}
              containerClassName="h-full"
            />
          )}
        </div>
      </div>
    </div>
  );
}
