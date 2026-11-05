import { CategoriesFormOutput } from '@/app/admin/categories/hooks/useAddCategories';
import { EditCategoryFormOutput } from '@/app/admin/categories/components/validation';
import { supabase } from '@/lib/supabase/client';

export const categoriesServices = {
  async getAll(page: number, limit: number, search: string) {
    const from = page * limit;
    const to = from + limit - 1;
    let query = supabase
      .from('categories')
      .select(
        'id, name, code, duration_days, duration_options, fine_amount, category_types(id, name)',
        {
          count: 'exact',
        },
      );

    if (search) {
      query = query.ilike('name', `%${search}%`);
    }
    const { data, error, count } = await query
      .range(from, to)
      .order('id', { ascending: false });

    if (error) throw new Error(error.message);
    return { data, total: count ?? 0 };
  },

  async getOptions() {
    const { data, error } = await supabase
      .from('categories')
      .select('id, name, category_types(id, name)');

    if (error) throw new Error(error.message);

    const normalizedCategories = (data ?? []).map((category) => ({
      id: category.id,
      name: category.name,
      category_types: Array.isArray(category.category_types)
        ? category.category_types.map((ct) => ({
            id: ct.id,
            name: ct.name,
          }))
        : [],
    }));

    return normalizedCategories;
  },
  async create({ categories }: CategoriesFormOutput) {
    for (const c of categories) {
      const { error } = await supabase.rpc('save_category', {
        p_id: null,
        p_name: c.name,
        p_code: c.code,
        p_duration_days: c.duration_days,
        p_duration_options: c.duration_options,
        p_fine_amount: c.fine_amount,
        p_types: c.types,
      });
      if (error) throw new Error(`${c.name}: ${error.message}`);
    }
  },

  async getById(categoryId: number) {
    const { data, error } = await supabase
      .from('categories')
      .select(
        'id, name, code, duration_days, duration_options, fine_amount, category_types(id, name, code)',
      )
      .eq('id', categoryId)
      .single();
    console.log({ data, error });
    if (error)
      throw new Error(error.message || 'Data kategori tidak di temukan');

    return data;
  },

  async update(id: number, payload: EditCategoryFormOutput) {
    const { error } = await supabase.rpc('save_category', {
      p_id: id,
      p_name: payload.name,
      p_code: payload.code,
      p_duration_days: payload.duration_days,
      p_duration_options: payload.duration_options,
      p_fine_amount: payload.fine_amount,
      p_types: payload.types,
    });
    if (error) throw new Error(error.message);
  },

  async remove(id: number) {
    const { data, error } = await supabase
      .from('categories')
      .delete()
      .eq('id', id);

    if (error) {
      if (error.code === '23503') {
        throw new Error(
          'Kategori masih dipakai oleh buku, pindahkan atau hapus bukunya dulu.',
        );
      }
      throw new Error(error.message);
    }
    return data;
  },
};
