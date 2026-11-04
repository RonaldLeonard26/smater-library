'use client';

import { Button } from '@/components/ui/button';
import useAddCategories from '../hooks/useAddCategories';
import { Plus } from 'lucide-react';
import { Spinner } from '@/components/ui/spinner';
import CategoryRow from '../components/category-row';

interface PropsTypes {
  close: () => void;
  onSuccess: () => void;
}
export default function AddCategoryForm(props: PropsTypes) {
  const { close, onSuccess } = props;
  const {
    handleSubmit,
    control,
    fields,
    setValue,
    errors,
    remove,
    isPendingCategories,
    handleSave,
    addCategory,
  } = useAddCategories(onSuccess);
  return (
    <form onSubmit={handleSubmit(handleSave)} className="grid gap-4">
      <div className="grid gap-4 max-h-74 scrollbar-thin overflow-y-auto">
        {fields.map((field, index) => (
          <CategoryRow
            key={field.id}
            index={index}
            control={control}
            setValue={setValue}
            errors={errors}
            disabled={isPendingCategories}
            onRemove={fields.length > 1 ? () => remove(index) : undefined}
          />
        ))}
      </div>
      {fields.length < 5 && (
        <Button
          className="w-full bg-gray-100 hover:bg-gray-50"
          type="button"
          variant="outline"
          disabled={isPendingCategories}
          onClick={addCategory}
        >
          <Plus size={14} /> Tambah Kategori
        </Button>
      )}
      <div className="mt-2 flex items-center justify-end gap-2">
        <Button
          onClick={close}
          type="button"
          disabled={isPendingCategories}
          variant="destructive"
        >
          Batal
        </Button>
        <Button
          type="submit"
          variant="outline"
          disabled={isPendingCategories}
          className="bg-primary text-white"
        >
          {isPendingCategories ? <Spinner className="size-6" /> : 'Simpan'}
        </Button>
      </div>
    </form>
  );
}
