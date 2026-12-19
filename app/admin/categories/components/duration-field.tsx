import { FieldLabel } from '@/components/ui/field';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Plus, X } from 'lucide-react';

type DurationFieldProps = {
  options: number[];
  defaultDays: number | undefined;
  onChange: (next: {
    options: number[];
    defaultDays: number | undefined;
  }) => void;
  error?: string;
  disabled?: boolean;
};

export default function DurationField({
  options,
  defaultDays,
  onChange,
  error,
  disabled,
}: DurationFieldProps) {
  const [draft, setDraft] = useState('');
  const full = options.length >= 5;

  const add = () => {
    const n = Number.parseInt(draft, 10);
    if (!Number.isInteger(n) || n < 1 || n > 730) return;
    if (options.includes(n) || full) return;

    const next = [...options, n].sort((a, b) => a - b);
    const keepDefult =
      defaultDays !== undefined && options.includes(defaultDays);
    onChange({ options: next, defaultDays: keepDefult ? defaultDays : n });
    setDraft('');
  };

  const removeOption = (n: number) => {
    const next = options.filter((o) => o !== n);

    let nextDefault: number | undefined = defaultDays;
    if (next.length === 0) {
      nextDefault = undefined; // daftar kosong, bawaan kosong
    } else if (defaultDays === n || defaultDays === undefined) {
      nextDefault = next[0]; // bawaan ikut pindah ke opsi pertama
    }

    onChange({ options: next, defaultDays: nextDefault });
  };

  const list = Array.isArray(options) ? options : [];

  const setDefault = (n: number) => onChange({ options, defaultDays: n });
  return (
    <div className="grid gap-2">
      <FieldLabel>Durasi peminjaman (hari)</FieldLabel>

      <div className="flex flex-wrap gap-2">
        {list.map((n) => (
          <span
            key={n}
            className={cn(
              'inline-flex items-center gap-1 rounded-full border px-2 py-1 text-sm',
              n === defaultDays
                ? 'border-primary bg-accent text-primary'
                : 'text-muted-foreground',
            )}
          >
            <button
              type="button"
              disabled={disabled}
              onClick={() => setDefault(n)}
              title="Jadikan durasi bawaan"
            >
              {n} hari{n === defaultDays && ' (bawaan)'}
            </button>

            <button
              type="button"
              disabled={disabled}
              onClick={() => removeOption(n)}
              aria-label={`Hapus ${n} hari`}
            >
              <X size={12} />
            </button>
          </span>
        ))}
      </div>

      <div className="flex gap-2">
        <Input
          type="number"
          min={1}
          max={730}
          value={draft}
          onChange={(e) => setDraft(e.target.value.replace(/[^\d]/g, ''))}
          onKeyDown={(e) => {
            if (['-', '+', 'e', 'E', '.', ','].includes(e.key)) {
              e.preventDefault();
              return;
            }
            if (e.key === 'Enter') {
              e.preventDefault();
              add();
            }
          }}
          placeholder="Tambah durasi, mis. 365"
          disabled={disabled || list.length >= 5}
        />
        <Button
          type="button"
          variant="outline"
          disabled={disabled || list.length >= 5}
          onClick={add}
        >
          <Plus size={12} />
        </Button>
      </div>

      <p className="text-xs text-muted-foreground">
        Klik salah satu durasi untuk menjadikannya bawaan. Petugas bisa memilih
        durasi lain saat transaksi.
      </p>
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
