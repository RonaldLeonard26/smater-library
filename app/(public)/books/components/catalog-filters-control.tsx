import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { CatalogParams, CatalogSort, CategoryFilter } from '@/types/catalog';

const SORT_LABEL: Record<CatalogSort, string> = {
  newest: 'Terbaru',
  title: 'Judul A-Z',
  popular: 'Paling sering dipinjam',
};

interface CatalogFiltersProps {
  idPrefix: string;
  current: CatalogParams;
  categories: CategoryFilter[];
  onUpdate: (updates: Partial<CatalogParams>) => void;
}

export default function CatalogFiltersControl({
  categories,
  current,
  idPrefix,
  onUpdate,
}: CatalogFiltersProps) {
  const types = categories.find((c) => c.id === current.cat)?.types ?? [];
  return (
    <>
      {/* =========Select Kategori=================== */}
      <Select
        value={current.cat ? String(current.cat) : 'all'}
        onValueChange={(v) =>
          onUpdate({
            cat: v === 'all' ? null : Number(v),
            type: null,
          })
        }
      >
        <SelectTrigger className="w-full md:w-44">
          <SelectValue placeholder="Kategori" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Semua Kategori</SelectItem>
          {categories.map((c) => (
            <SelectItem key={c.id} value={String(c.id)}>
              {c.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* ================Select Jenis Kategori Kalau ada==================== */}

      {types.length > 0 && (
        <Select
          value={current.type ? String(current.type) : 'all'}
          onValueChange={(v) =>
            onUpdate({
              type: v === 'all' ? null : Number(v),
            })
          }
        >
          <SelectTrigger className="w-full md:w-44">
            <SelectValue placeholder="Jenis" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua Jenis</SelectItem>
            {types.map((t) => (
              <SelectItem key={t.id} value={String(t.id)}>
                {t.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}

      {/* ==========Select Sort Catalog=================== */}
      <Select
        value={current.sort}
        onValueChange={(v) => onUpdate({ sort: v as CatalogSort })}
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

      {/* =============Switch yang tersedia============ */}
      <div className="flex items-center gap-2">
        <Switch
          id={`${idPrefix}-avail`}
          checked={current.avail}
          onCheckedChange={(v) => onUpdate({ avail: v })}
        />
        <Label htmlFor={`${idPrefix}-avail`} className="text-sm font-normal">
          Hanya yang tersedia
        </Label>
      </div>
    </>
  );
}
