import { categoriesServices } from '@/services/categories.service';
import { useQuery } from '@tanstack/react-query';

export type CategoryOption = {
  id: number;
  name: string;
  category_types: { id: number; name: string }[];
};

export default function useCategoryOptions() {
  return useQuery<CategoryOption[]>({
    queryKey: ['category-options'],
    queryFn: () => categoriesServices.getOptions(),
    staleTime: 5 * 60 * 1000,
  });
}
