import { Menu } from 'lucide-react';
import { Button } from '../ui/button';
import { usePathname } from 'next/navigation';
import { SIDEBAR_ADMIN } from './sidebar-item';

interface AdminHeaderProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const findCurrent = (pathname: string) => {
  let best: { label: string; dsc?: string; len: number } | null = null;

  for (const item of SIDEBAR_ADMIN) {
    if (item.href && pathname.startsWith(item.href)) {
      if (!best || item.href.length > best.len)
        best = { label: item.label, dsc: item.dsc, len: item.href.length };
    }
    for (const child of item.children ?? []) {
      if (
        pathname.startsWith(child.href) &&
        (!best || child.href.length > best.len)
      )
        best = {
          label: child.label,
          dsc: child.dsc ?? item.dsc,
          len: child.href.length,
        };
    }
  }
  return best;
};

export default function AdminHeader({ open, setOpen }: AdminHeaderProps) {
  const pathname = usePathname();

  const currentPage = findCurrent(pathname);

  return (
    <div className="flex flex-col items-start md:mx-0 lg:mb-4  md:m-0 mx-2 mb-4">
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/10 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}
      <div className="flex w-full items-center justify-between">
        <h2 className="font-medium">{currentPage?.label}</h2>
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={() => setOpen(true)}
        >
          <Menu className="size-6" />
        </Button>
      </div>
      <p className="text-sm text-muted-foreground">{currentPage?.dsc}</p>
    </div>
  );
}
