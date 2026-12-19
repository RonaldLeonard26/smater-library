import InputFile from '@/components/input-file';
import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Plus, Trash } from 'lucide-react';
import useAddBooks from '../hooks/useAddBooks';
import { Controller } from 'react-hook-form';
import { Spinner } from '@/components/ui/spinner';
import useCategoryOptions from '@/app/admin/categories/hooks/useCategoryOption';
import { AuthorFields } from '../components/author-fields';
import { IsbnFields } from '../components/isbn-fields';
import CategoryTypeSelect from '../components/category-type';
import { BooksFormOutput } from '../components/validation';

interface PropsTypes {
  close: () => void;
  onSuccess: () => void;
}

export default function AddBooksForm(props: PropsTypes) {
  const { close, onSuccess } = props;
  const { data: categories = [], isLoading, isPending } = useCategoryOptions();

  const {
    control,
    handleSubmit,
    isPendingAddBooks,
    mutate,
    fields,
    append,
    remove,
    setValue,
    setError,
  } = useAddBooks({ onSuccess });

  const onSubmit = (data: BooksFormOutput) => {
    const invalid = data.books.findIndex((b) => {
      const cat = categories.find((c) => c.id === b.category_id);
      return (cat?.category_types.length ?? 0) > 0 && !b.type_id;
    });
    if (invalid >= 0) {
      setError(`books.${invalid}.type_id`, { message: 'Pilih jenis' });
      return;
    }
    mutate(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="max-h-80 overflow-y-auto scrollbar-thin px-2">
        {fields.map((field, index) => (
          <div key={field.id} className=" grid gap-4">
            <Controller
              control={control}
              name={`books.${index}.title`}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Judul</FieldLabel>
                  <Input
                    {...field}
                    type="text"
                    id={field.name}
                    aria-invalid={fieldState.invalid}
                    autoComplete="off"
                    placeholder="Input judul buku..."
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
            <CategoryTypeSelect
              index={index}
              control={control}
              setValue={setValue}
              categories={categories}
              disabled={isPending || isLoading}
            />
            {/* Dynamic Authors Field */}
            <AuthorFields nestIndex={index} control={control} />

            {/* Dynamic Isbn Field */}
            <IsbnFields nestIndex={index} control={control} />

            {/* publisher */}
            <Controller
              control={control}
              name={`books.${index}.publisher`}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Penerbit</FieldLabel>
                  <Input
                    {...field}
                    type="text"
                    id={field.name}
                    aria-invalid={fieldState.invalid}
                    autoComplete="off"
                    placeholder="Masukan penerbit buku"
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

            {/* book copies/jumlah */}
            <Controller
              control={control}
              name={`books.${index}.copies`}
              render={({ field: { onChange, ...field }, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Jumlah Buku</FieldLabel>
                  <Input
                    {...field}
                    type="number"
                    id={field.name}
                    aria-invalid={fieldState.invalid}
                    onKeyDown={(e) =>
                      ['-', '+', 'e', 'E', '.', ','].includes(e.key) &&
                      e.preventDefault()
                    }
                    onChange={(e) =>
                      onChange(Math.max(0, e.target.valueAsNumber || 0))
                    }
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

            {/* cover_url */}
            <Controller
              control={control}
              name={`books.${index}.cover_url`}
              render={({ field, fieldState }) => (
                <div className="pt-2">
                  <InputFile
                    name={field.name}
                    onChange={(file) => field.onChange(file)}
                    defaultValue={
                      typeof field.value === 'string' ? field.value : undefined
                    }
                  />
                  {fieldState.invalid && (
                    <FieldError
                      className="text-xs py-2 text-destructive"
                      errors={[fieldState.error]}
                    />
                  )}
                </div>
              )}
            />
            {fields.length > 1 && (
              <Button
                type="button"
                variant="destructive"
                className="w-full mb-4 flex items-center justify-center"
                onClick={() => remove(index)}
              >
                <Trash size={14} />
              </Button>
            )}
          </div>
        ))}
      </div>
      <div className="flex px-2 items-center mt-4 justify-center">
        {fields.length < 5 && (
          <Button
            className="w-full bg-gray-100 hover:bg-gray-50"
            type="button"
            variant="outline"
            disabled={isPendingAddBooks}
            onClick={() =>
              append({
                title: '',
                authors: [{ name: '' }],
                isbn: [{ value: '' }],
                publisher: '',
                category_id: 0,
                copies: 0,
                cover_url: null,
              })
            }
          >
            <Plus size={14} /> Tambah Buku
          </Button>
        )}
      </div>
      <div className="flex gap-2 items-center justify-end py-2">
        <Button
          variant="destructive"
          type="button"
          disabled={isPendingAddBooks}
          onClick={close}
        >
          Batal
        </Button>
        <Button
          variant="outline"
          type="submit"
          className="bg-primary text-white"
        >
          {isPendingAddBooks ? <Spinner className="size-6" /> : 'Simpan'}
        </Button>
      </div>
    </form>
  );
}
