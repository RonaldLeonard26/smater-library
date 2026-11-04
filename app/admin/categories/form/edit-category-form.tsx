import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Controller, useWatch } from 'react-hook-form';
import { Spinner } from '@/components/ui/spinner';
import useEditCategory from '../hooks/useEditCategory';
import { Plus, X } from 'lucide-react';
import DurationField from '../components/duration-field';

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

  const { errors } = form.formState;
  const options = (useWatch({
    control: form.control,
    name: 'duration_options',
  }) ?? []) as number[];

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
    <form onSubmit={handleUpdate}>
      <div className="grid gap-4">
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

        {/* Jenis/ opsional */}
        <div className="grid gap-2">
          <FieldLabel>Jenis(Opsional)</FieldLabel>
          <div className="grid max-h-60 gap-2 overflow-y-auto pr-1">
            {typesArray.fields.map((t, ti) => (
              <Controller
                key={t._key}
                control={form.control}
                name={`types.${ti}.name`}
                render={({ field, fieldState }) => (
                  <Field>
                    <div className="flex gap-2">
                      <Input
                        {...field}
                        disabled={isPending}
                        value={field.value ?? ''}
                        placeholder="Contoh: IPA"
                        aria-invalid={fieldState.invalid}
                        autoComplete="off"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        disabled={isPending}
                        onClick={() => typesArray.remove(ti)}
                        aria-label="Hapus jenis"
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
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={isPending}
            onClick={() => typesArray.append({ name: '' })}
          >
            <Plus size={14} />
          </Button>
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
                onChange={(e) => onChange(e.target.valueAsNumber || 0)}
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
  );
}
