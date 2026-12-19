import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Controller, useWatch } from 'react-hook-form';
import { Spinner } from '@/components/ui/spinner';
import useEditCategory from '../hooks/useEditCategory';
import { Plus, X } from 'lucide-react';
import DurationField from '../components/duration-field';
import { useState } from 'react';

interface PropsTypes {
  close: () => void;
  categoryId: number;
  onSuccess: () => void;
}

export default function EditCategoryForm({
  close,
  categoryId,
  onSuccess,
}: PropsTypes) {
  const { form, typesArray, handleUpdate, isPending, isLoading, isError } =
    useEditCategory({
      categoryId,
      onSuccess,
    });

  const [showTypes, setShowTypes] = useState(false);
  const hasTypes = typesArray.fields.length > 0 || showTypes;

  const { errors } = form.formState;
  const rawOptions = useWatch({
    control: form.control,
    name: 'duration_options',
  });

  const options = Array.isArray(rawOptions) ? (rawOptions as number[]) : [];
  const defaultDays = useWatch({
    control: form.control,
    name: 'duration_days',
  }) as number | undefined;

  if (isLoading) {
    return (
      <div className="flex justify-center py-10">
        <Spinner className="size-6" />
      </div>
    );
  }
  if (isError) {
    return (
      <p className="py-6 text-center text-sm text-destructive">
        Gagal memuat kategori.
      </p>
    );
  }

  return (
    <div className=" max-h-[60vh] overflow-y-auto scrollbar-thin p-2">
      <form onSubmit={handleUpdate}>
        <div className="grid space-y-4">
          {/* Nama */}
          <Controller
            control={form.control}
            name="name"
            render={({ field, fieldState }) => (
              <Field>
                <FieldLabel>Kategori</FieldLabel>
                <Input
                  {...field}
                  disabled={isPending}
                  type="text"
                  value={field.value ?? ''}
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

          <div className="space-y-3">
            {typesArray.fields.map((t, ti) => (
              <div
                key={t._key}
                className="grid grid-cols-[1fr_8rem_auto] items-start gap-2 rounded-md border p-2"
              >
                {/* Jenis */}
                <Controller
                  control={form.control}
                  name={`types.${ti}.name`}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel>Jenis</FieldLabel>

                      <Input
                        {...field}
                        disabled={isPending}
                        value={field.value ?? ''}
                        placeholder="Contoh: IPA"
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
                {/* kode jenis */}
                <Controller
                  control={form.control}
                  name={`types.${ti}.code`}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel>Kode</FieldLabel>
                      <Input
                        {...field}
                        value={field.value ?? ''}
                        placeholder="Contoh: IPA"
                        aria-invalid={fieldState.invalid}
                        disabled={isPending}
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
                  disabled={isPending}
                  onClick={() => typesArray.remove(ti)}
                  aria-label="Hapus jenis"
                  className="mt-6 text-destructive"
                >
                  <X size={14} />
                </Button>
              </div>
            ))}

            {hasTypes ? (
              <>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  disabled={isPending}
                  onClick={() => typesArray.append({ name: '', code: '' })}
                  className="h-8 gap-1 px-2 text-xs text-primary hover:bg-primary/10"
                >
                  <Plus size={14} /> Tambah jenis
                </Button>
              </>
            ) : (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="h-8 gap-1 px-2 text-xs text-primary hover:bg-primary/10"
                disabled={isPending}
                onClick={() => {
                  setShowTypes(true);
                  typesArray.append({ name: '', code: '' });
                }}
              >
                <Plus size={14} /> Aktifkan jenis untuk kategori ini
              </Button>
            )}
            {errors.types?.message && (
              <p className="text-xs text-destructive">{errors.types.message}</p>
            )}
          </div>

          {/* Durasi Peminjaman */}
          <DurationField
            options={options}
            defaultDays={defaultDays}
            disabled={isPending}
            error={
              errors.duration_options?.message ||
              errors.duration_options?.root?.message ||
              errors.duration_days?.message
            }
            onChange={({ options, defaultDays }) => {
              form.setValue('duration_options', options, {
                shouldValidate: true,
                shouldDirty: true,
              });
              form.setValue('duration_days', defaultDays, {
                shouldValidate: true,
                shouldDirty: true,
              });
            }}
          />

          {/* Denda */}
          <Controller
            control={form.control}
            name="fine_amount"
            render={({ field: { onChange, ...field }, fieldState }) => (
              <Field>
                <FieldLabel>Denda Keterlambatan</FieldLabel>
                <Input
                  {...field}
                  type="number"
                  value={field.value == null ? '' : String(field.value)}
                  onKeyDown={(e) =>
                    ['-', '+', 'e', 'E', '.', ','].includes(e.key) &&
                    e.preventDefault()
                  }
                  onChange={(e) =>
                    onChange(Math.max(0, e.target.valueAsNumber || 0))
                  }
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

          <Controller
            control={form.control}
            name="code"
            render={({ field, fieldState }) => (
              <Field>
                <FieldLabel>Kode</FieldLabel>
                <Input
                  {...field}
                  disabled={isPending}
                  type="text"
                  value={field.value ?? ''}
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
        </div>

        <div className="mt-4 flex gap-2 items-center justify-end">
          <Button
            type="button"
            variant="destructive"
            disabled={isPending}
            onClick={close}
          >
            Batal
          </Button>
          <Button type="submit" className="bg-teal-500 hover:bg-teal-300">
            {isPending ? <Spinner className="size-6" /> : 'Simpan'}
          </Button>
        </div>
      </form>
    </div>
  );
}
