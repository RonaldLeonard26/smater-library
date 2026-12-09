import { splitField } from '@/components/common/book-fields';
import { supabasePublic } from '@/lib/supabase/public';
import {
  CatalogParams,
  CatalogResult,
  CategoryFilter,
  Row,
} from '@/types/catalog';

export const PAGE_SIZE = 15;
export const catalogServices = {
  async search(p: CatalogParams): Promise<CatalogResult> {
    const { data, error } = await supabasePublic.rpc('search_catalog', {
      p_search: p.q,
      p_category_id: p.cat,
      p_type_id: p.type,
      p_only_available: p.avail,
      p_sort: p.sort,
      p_page: p.page,
      p_limit: PAGE_SIZE,
    });
    if (error) {
      console.error('search_catalog:', error.message);
      return { items: [], total: 0, failed: true };
    }

    const d = data as { items: Row[]; total: number | string };
    return {
      total: Number(d.total),
      failed: false,
      items: (d.items ?? []).map((r) => ({
        id: r.id,
        title: r.title,
        authors: splitField(r.authors),
        coverUrl: r.cover_url || null,
        category: r.type_name
          ? `${r.category_name} . ${r.type_name}`
          : r.category_name,
        availableCopies: Number(r.available_copies),
        totalCopies: Number(r.total_copies),
      })),
    };
  },
  //   ------------------------------------------------------- //
  async getFilterOptions(): Promise<CategoryFilter[]> {
    const { data, error } = await supabasePublic
      .from('categories')
      .select('id, name, category_types(id, name)')
      .order('name');
    if (error) {
      console.error('categories:', error.message);
      return [];
    }
    return (data ?? []).map((c) => ({
      id: c.id,
      name: c.name,
      types: Array.isArray(c.category_types) ? c.category_types : [],
    }));
  },
};
