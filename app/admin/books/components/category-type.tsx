'use client';

import {
  Controller,
  useWatch,
  Control,
  UseFormSetValue,
} from 'react-hook-form';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { BooksFormInput } from './validation';
import { CategoryOption } from '../../categories/hooks/useCategoryOption';

type Props = {
  index: number;
  control: Control<BooksFormInput>;
  setValue: UseFormSetValue<BooksFormInput>;
  categories: CategoryOption[];
  disabled?: boolean;
};

export default function CategoryTypeSelect({
  index,
  control,
  setValue,
  categories,
  disabled,
}: Props) {
  const categoryId = useWatch({ control, name: `books.${index}.category_id` });

  const selected = categories.find((c) => c.id === Number(categoryId));
  const types = selected?.category_types ?? [];

  return (
    <>
      {/* Kategori */}
      <Controller
        control={control}
        name={`books.${index}.category_id`}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel>Kategori</FieldLabel>
            <Select
              disabled={disabled}
              value={field.value ? String(field.value) : ''}
              onValueChange={(v) => {
                field.onChange(Number(v));
                // jenis milik kategori lama tidak berlaku lagi
                setValue(`books.${index}.type_id`, null, {
                  shouldValidate: true,
                });
              }}
            >
              <SelectTrigger aria-invalid={fieldState.invalid}>
                <SelectValue placeholder="Pilih kategori" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((c) => (
                  <SelectItem key={c.id} value={String(c.id)}>
                    {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {fieldState.invalid && (
              <FieldError
                className="text-xs text-destructive"
                errors={[fieldState.error]}
              />
            )}
          </Field>
        )}
      />

      {/* Jenis: hanya jika kategori punya jenis */}
      {types.length > 0 && (
        <Controller
          control={control}
          name={`books.${index}.type_id`}
          rules={{ required: 'Pilih jenis' }}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Jenis</FieldLabel>
              <Select
                disabled={disabled}
                value={field.value ? String(field.value) : ''}
                onValueChange={(v) => field.onChange(Number(v))}
              >
                <SelectTrigger aria-invalid={fieldState.invalid}>
                  <SelectValue placeholder="Pilih jenis" />
                </SelectTrigger>
                <SelectContent>
                  {types.map((t) => (
                    <SelectItem key={t.id} value={String(t.id)}>
                      {t.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {fieldState.invalid && (
                <FieldError
                  className="text-xs text-destructive"
                  errors={[fieldState.error]}
                />
              )}
            </Field>
          )}
        />
      )}
    </>
  );
}
