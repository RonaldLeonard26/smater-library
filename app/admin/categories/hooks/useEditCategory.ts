import { useFieldArray, useForm } from 'react-hook-form';
import {
  EditCategoryFormInput,
  EditCategoryFormOutput,
  editCategorySchema,
} from '../components/validation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { categoriesServices } from '@/services/categories.service';
import { toast } from 'sonner';
import { useEffect } from 'react';

interface EditCategoryProps {
  categoryId: number;
  onSuccess: () => void;
}

export default function useEditCategory({
  categoryId,
  onSuccess,
}: EditCategoryProps) {
  const queryQlient = useQueryClient();

  const { data, isError, isLoading } = useQuery({
    queryKey: ['categories', categoryId],
    queryFn: () => categoriesServices.getById(categoryId),
  });

  const form = useForm<EditCategoryFormInput, unknown, EditCategoryFormOutput>({
    resolver: zodResolver(editCategorySchema),
    defaultValues: {
      name: data?.name,
      code: data?.code,
      duration_days: data?.duration_days,
      duration_options: data?.duration_days,
      fine_amount: data?.fine_amount,
      types: data?.category_types,
    },
  });

  //isi form setelah data tiba
  useEffect(() => {
    if (!data) return;
    form.reset({
      name: data.name,
      code: data.code,
      duration_days: data.duration_days,
      duration_options: data.duration_options,
      fine_amount: data.fine_amount,
      types: data.category_types.map((t) => ({
        id: t.id,
        name: t.name,
        code: t.code,
      })),
    });
  }, [data, form]);

  const typesArray = useFieldArray({
    control: form.control,
    name: 'types',
    keyName: '_key',
  });

  const { mutate, isPending } = useMutation({
    mutationFn: (payload: EditCategoryFormOutput) =>
      categoriesServices.update(categoryId, payload),
    onError: (e) => toast.error(e.message),
    onSuccess: () => {
      toast.success('Kategori diperbarui');
      queryQlient.invalidateQueries({ queryKey: ['categories'] });
      queryQlient.invalidateQueries({ queryKey: ['category', categoryId] });
      onSuccess?.();
    },
  });

  const handleUpdate = form.handleSubmit((payload: EditCategoryFormOutput) =>
    mutate(payload),
  );
  return { form, typesArray, handleUpdate, isPending, isError, isLoading };
}
