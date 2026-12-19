import {
  Control,
  Controller,
  FieldErrors,
  useFieldArray,
  UseFormSetValue,
  useWatch,
} from 'react-hook-form';
import { CategoriesFormInput } from '../hooks/useAddCategories';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Plus, Trash, X } from 'lucide-react';
import DurationField from './duration-field';

type RowProps = {
  index: number;
  control: Control<CategoriesFormInput>;
  setValue: UseFormSetValue<CategoriesFormInput>;
  errors: FieldErrors<CategoriesFormInput>;
  disabled: boolean;
  onRemove?: () => void;
};

export default function CategoryRow({
  index,
  control,
  setValue,
  errors,
  disabled,
  onRemove,
}: RowProps) {
  const typesArray = useFieldArray({
    control,
    name: `categories.${index}.types`,
  });
  // di dalam CategoryRow
  const options = (useWatch({
    control,
    name: `categories.${index}.duration_options`,
  }) ?? []) as number[];

  const defaultDays = useWatch({
    control,
    name: `categories.${index}.duration_days`,
  }) as number | undefined;

  const rowErrors = errors.categories?.[index];

  return (
    <div className="grid gap-5 rounded-md border p-3">
      {/* Nama */}
      <Controller
        control={control}
        name={`categories.${index}.name`}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name}>Kategori</FieldLabel>
            <Input
              {...field}
              value={field.value ?? ''}
              id={field.name}
              placeholder="Contoh: Mapel"
              aria-invalid={fieldState.invalid}
              disabled={disabled}
              autoComplete="off"
            />
            {fieldState.invalid && (
              <FieldError
                className="text-xs text-destructive"
                errors={[fieldState.error]}
              />
            )}
          </Field>
        )}
      />

      <div className="space-y-3">
        {typesArray.fields.map((t, ti) => (
          <div
            key={t.id}
            className="grid grid-cols-[1fr_8rem_auto] items-start gap-2 rounded-md border p-2"
          >
            {/* jenis */}
            <Controller
              control={control}
              name={`categories.${index}.types.${ti}.name`}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Jenis</FieldLabel>
                  <Input
                    {...field}
                    value={field.value ?? ''}
                    placeholder="Contoh: Matematika"
                    aria-invalid={fieldState.invalid}
                    disabled={disabled}
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError
                      className="text-xs text-destructive"
                      errors={[fieldState.error]}
                    />
                  )}
                </Field>
              )}
            />
            {/* kode */}
            <Controller
              control={control}
              name={`categories.${index}.types.${ti}.code`}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Kode</FieldLabel>
                  <Input
                    {...field}
                    value={field.value ?? ''}
                    onChange={(e) =>
                      field.onChange(e.target.value.toUpperCase())
                    }
                    maxLength={6}
                    placeholder="MTK"
                    aria-invalid={fieldState.invalid}
                    disabled={disabled}
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError
                      className="text-xs text-destructive"
                      errors={[fieldState.error]}
                    />
                  )}
                </Field>
              )}
            />

            <Button
              type="button"
              variant="ghost"
              size="icon"
              disabled={disabled}
              onClick={() => typesArray.remove(ti)}
              className="mt-6 text-destructive"
              aria-label="Hapus jenis"
            >
              <X size={14} />
            </Button>
          </div>
        ))}

        <Button
          type="button"
          variant="ghost"
          size="sm"
          disabled={disabled}
          onClick={() => typesArray.append({ name: '', code: '' })}
          className="h-8 gap-1 px-2 text-xs text-primary hover:bg-primary/10"
        >
          <Plus size={14} /> Tambah jenis kategori (opsional)
        </Button>
      </div>

      {/* Durasi */}
      <DurationField
        options={options}
        defaultDays={defaultDays}
        disabled={disabled}
        error={
          rowErrors?.duration_options?.message ||
          rowErrors?.duration_options?.root?.message ||
          rowErrors?.duration_days?.message
        }
        onChange={({ options, defaultDays }) => {
          setValue(`categories.${index}.duration_options`, options, {
            shouldValidate: true,
            shouldDirty: true,
          });
          setValue(`categories.${index}.duration_days`, defaultDays, {
            shouldValidate: true,
            shouldDirty: true,
          });
        }}
      />

      {/* Denda */}
      <Controller
        control={control}
        name={`categories.${index}.fine_amount`}
        render={({ field: { onChange, ...field }, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name}>
              Denda keterlambatan per hari (Rp)
            </FieldLabel>
            <Input
              {...field}
              type="number"
              min={0}
              id={field.name}
              value={field.value == null ? '' : String(field.value)}
              onChange={(e) =>
                onChange(Math.max(0, e.target.valueAsNumber || 0))
              }
              onKeyDown={(e) =>
                ['-', '+', 'e', 'E', '.', ','].includes(e.key) &&
                e.preventDefault()
              }
              disabled={disabled}
              aria-invalid={fieldState.invalid}
              autoComplete="off"
            />
            {fieldState.invalid && (
              <FieldError
                className="text-xs text-destructive"
                errors={[fieldState.error]}
              />
            )}
          </Field>
        )}
      />

      {/* Kode */}
      <Controller
        control={control}
        name={`categories.${index}.code`}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name}>Kode Kategori</FieldLabel>
            <Input
              {...field}
              id={field.name}
              onChange={(e) => field.onChange(e.target.value.toUpperCase())}
              placeholder="Contoh: MPL"
              aria-invalid={fieldState.invalid}
              disabled={disabled}
              autoComplete="off"
            />
            {fieldState.invalid && (
              <FieldError
                className="text-xs text-destructive"
                errors={[fieldState.error]}
              />
            )}
          </Field>
        )}
      />

      {onRemove && (
        <Button
          type="button"
          variant="destructive"
          className="w-full"
          disabled={disabled}
          onClick={onRemove}
        >
          <Trash size={14} /> Hapus kategori ini
        </Button>
      )}
    </div>
  );
}
