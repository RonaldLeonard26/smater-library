import InputFile from '@/components/input-file';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';

import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { Controller } from 'react-hook-form';
import { BookColumn } from '@/types/books';
import useEditBook from '../hooks/useEditBook';
import { Plus, X } from 'lucide-react';

interface PropsTypes {
  onSuccess: () => void;
  close: () => void;
  book: BookColumn;
}

export default function EditBookForm(props: PropsTypes) {
  const { onSuccess, close, book } = props;

  const { form, handleUpdate, authorsArray, isbnArray, errors, isPending } =
    useEditBook({ onSuccess, book: book as BookColumn });

  return (
    <form onSubmit={handleUpdate}>
      <div className=" max-h-80 overflow-y-auto scrollbar-thin px-3">
        <div className="grid gap-4">
          {/* title */}
          <Controller
            control={form.control}
            name="title"
            render={({ field, fieldState }) => (
              <Field>
                <FieldLabel>Judul</FieldLabel>
                <Input
                  {...field}
                  disabled={isPending}
                  type="text"
                  value={field.value}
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

          {/* authors */}
          <div className="grid gap-2">
            <FieldLabel>Penulis</FieldLabel>

            {authorsArray.fields.map((f, i) => (
              <Controller
                key={f.id}
                control={form.control}
                name={`authors.${i}.name`}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <div className="flex gap-2">
                      <Input
                        {...field}
                        disabled={isPending}
                        placeholder="Nama penulis"
                        autoComplete="off"
                      />
                      {authorsArray.fields.length > 1 && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => authorsArray.remove(i)}
                          aria-label="Hapus penulis"
                          className="text-destructive"
                        >
                          <X size={14} />
                        </Button>
                      )}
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

            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isPending}
              onClick={() => authorsArray.append({ name: '' })}
              className="bg-accent text-primary hover:bg-primary hover:text-white"
            >
              <Plus size={14} /> Tambah penulis
            </Button>
            {form.formState.errors.authors?.message && (
              <p className="text-xs text-destructive">
                {form.formState.errors.authors.message}
              </p>
            )}
          </div>

          {/* isbn */}
          <div className="grid gap-2">
            <FieldLabel>Isbn</FieldLabel>

            {isbnArray.fields.map((f, i) => (
              <Controller
                key={f.id}
                control={form.control}
                name={`isbn.${i}.value`}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <div className="flex gap-2">
                      <Input
                        {...field}
                        disabled={isPending}
                        placeholder="Nomor ISBN"
                        autoComplete="off"
                      />
                      {isbnArray.fields.length > 1 && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => isbnArray.remove(i)}
                          aria-label="Hapus ISBN"
                          className="text-destructive hover:text-destructive "
                        >
                          <X size={14} />
                        </Button>
                      )}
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

            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isPending}
              onClick={() => isbnArray.append({ value: '' })}
              className="bg-accent text-primary hover:bg-primary hover:text-white"
            >
              <Plus size={14} /> Tambah ISBN
            </Button>
            {form.formState.errors.isbn?.message && (
              <p className="text-xs text-destructive">
                {form.formState.errors.isbn.message}
              </p>
            )}
          </div>

          {/* publisher */}
          <Controller
            control={form.control}
            name="publisher"
            render={({ field, fieldState }) => (
              <Field>
                <FieldLabel>Penerbit</FieldLabel>
                <Input
                  {...field}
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
          {/* <Controller
            control={form.control}
            name="category_id"
            render={({ field: { onChange, value }, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Kategori</FieldLabel>
                <Select
                  value={value ? String(value) : ''}
                  onValueChange={(value) => onChange(Number(value))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Please select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories?.map((category) => (
                      <SelectItem key={category.id} value={String(category.id)}>
                        {category.name}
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
          /> */}
          <div className="space-y-2">
            <Controller
              control={form.control}
              name="cover_url"
              render={({ field, fieldState }) => (
                <InputFile
                  {...field}
                  name="cover_url"
                  defaultValue={book?.cover_url}
                  onChange={(file) => field.onChange(file)}
                />
              )}
            />
          </div>
        </div>
      </div>

      <div className="flex items-center pt-2 justify-end gap-2">
        <Button
          type="button"
          variant="destructive"
          onClick={close}
          disabled={isPending}
        >
          Batal
        </Button>
        <Button
          type="submit"
          variant="outline"
          className="bg-primary text-white hover:bg-accent hover:text-primary"
          disabled={isPending}
        >
          {isPending ? <Spinner className="size-6" /> : 'Simpan'}
        </Button>
      </div>
    </form>
  );
}
