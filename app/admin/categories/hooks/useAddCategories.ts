import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useFieldArray, useForm } from 'react-hook-form';
import { categoriesSchema } from '../components/validation';
import { zodResolver } from '@hookform/resolvers/zod';
import { categoriesServices } from '@/services/categories.service';
import { toast } from 'sonner';
import * as z from 'zod';

export type CategoriesFormInput = z.input<typeof categoriesSchema>;
export type CategoriesFormOutput = z.output<typeof categoriesSchema>;

const emptyCategory = {
  name: '',
  code: '',
  types: [],
  duration_options: [],
  duration_days: undefined,
  fine_amount: 0,
};

export default function useAddCategories(onSuccess?: () => void) {
  const queryQlient = useQueryClient();

  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
    setValue,
    reset,
  } = useForm<CategoriesFormInput, unknown, CategoriesFormOutput>({
    resolver: zodResolver(categoriesSchema),
    defaultValues: { categories: [emptyCategory] },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'categories',
  });

  const { mutate: mutateCategoies, isPending: isPendingCategories } =
    useMutation({
      mutationFn: (data: CategoriesFormOutput) =>
        categoriesServices.create(data),
      onError: (error) => {
        toast.error(error.message || 'Gagal menambahkan kategori');
      },
      onSuccess: () => {
        toast.success('Kategori berhasil di tambahkan');
        reset({ categories: [emptyCategory] });
        queryQlient.invalidateQueries({ queryKey: ['categories'] });

        if (onSuccess) onSuccess();
      },
    });

  const handleSave = (data: CategoriesFormOutput) => mutateCategoies(data);
  const addCategory = () => append(emptyCategory);

  return {
    register,
    handleSubmit,
    errors,
    control,
    fields,
    append,
    remove,
    isPendingCategories,
    handleSave,
    addCategory,
    setValue,
  };
}
