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

      <div className="space-y-4">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          disabled={disabled}
          onClick={() => typesArray.append({ name: '', code: '' })}
          className="text-xs text-primary hover:bg-primary/10 flex items-center gap-1 h-8 px-2"
        >
          <Plus size={14} /> Tambah jenis kategori (opsional)
        </Button>
        {/* Jenis */}
        {typesArray.fields.map((t, ti) => (
          <Controller
            key={t.id}
            control={control}
            name={`categories.${index}.types.${ti}.name`}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Jenis </FieldLabel>
                <div className="flex gap-2">
                  <Input
                    {...field}
                    value={field.value ?? ''}
                    placeholder="Contoh: Matematika"
                    aria-invalid={fieldState.invalid}
                    disabled={disabled}
                    autoComplete="off"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    disabled={disabled}
                    onClick={() => typesArray.remove(ti)}
                    className="text-destructive"
                  >
                    <X size={14} />
                  </Button>
                </div>
                {fieldState.invalid && (
                  <FieldError
                    className="text-xs text-destructive"
                    errors={[fieldState.error]}
                  />
                )}
              </Field>
            )}
          />
        ))}

        {/* kode jenis */}
        <div className="space-y-2">
          {typesArray.fields.map((t, ti) => (
            <Controller
              key={t.id}
              control={control}
              name={`categories.${index}.types.${ti}.code`}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Kode Jenis</FieldLabel>
                  <div className="flex gap-2">
                    <Input
                      {...field}
                      value={field.value ?? ''}
                      placeholder="Contoh: MTK. maks 6 karakter"
                      aria-invalid={fieldState.invalid}
                      disabled={disabled}
                      autoComplete="off"
                    />
                  </div>
                  {fieldState.invalid && (
                    <FieldError
                      className="text-xs text-destructive"
                      errors={[fieldState.error]}
                    />
                  )}
                </Field>
              )}
            />
          ))}
        </div>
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
              onChange={(e) => onChange(e.target.valueAsNumber || 0)}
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
