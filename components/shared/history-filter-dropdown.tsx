import { SlidersHorizontal } from 'lucide-react';
import { Button } from '../ui/button';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { HistoryFilterProps, statusOptions } from './history-filter';
import { LoanHistoryStatus } from '@/types/history';

export default function HistoryFilterDropdown({
  value,
  onChange,
}: HistoryFilterProps) {
  const handleStatusChange = (status: LoanHistoryStatus, checked: boolean) => {
    const statuses = checked
      ? [...value.statuses, status]
      : value.statuses.filter((item: LoanHistoryStatus) => item !== status);

    onChange({ ...value, statuses });
  };

  const handleOverdueChange = (checked: boolean) => {
    onChange({ ...value, isOverdue: checked });
  };
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="relative shrink-0"
          aria-label="Filter"
        >
          <SlidersHorizontal className="size-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Status</DropdownMenuLabel>
        {statusOptions.map((o) => (
          <DropdownMenuCheckboxItem
            key={o.value}
            checked={value.statuses.includes(o.value)}
            onCheckedChange={(c) => handleStatusChange(o.value, !!c)}
            onSelect={(e) => e.preventDefault()}
          >
            {o.label}
          </DropdownMenuCheckboxItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem
          checked={value.isOverdue}
          onCheckedChange={(c) => handleOverdueChange(!!c)}
          onSelect={(e) => e.preventDefault()}
        >
          Hanya yang terlambat
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
