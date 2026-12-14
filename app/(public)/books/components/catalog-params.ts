import { CatalogParams, CatalogSort } from '@/types/catalog';

const SORTS: CatalogSort[] = ['newest', 'title', 'popular'];

const first = (v: string | string[] | undefined) =>
  Array.isArray(v) ? v[0] : v;

const toInt = (v?: string) => {
  const n = Number.parseInt(v ?? '', 10);
  return Number.isInteger(n) && n > 0 ? n : null;
};

export function parseCatalogParams(
  raw: Record<string, string | string[] | undefined>,
): CatalogParams {
  const cat = toInt(first(raw.cat));
  const sort = first(raw.sort) as CatalogSort;

  return {
    q: (first(raw.q) ?? '').trim().slice(0, 100),
    cat,
    type: cat ? toInt(first(raw.type)) : null, // jenis hanya berlaku bila kategori dipilih
    avail: first(raw.avail) === '1',
    sort: SORTS.includes(sort) ? sort : 'newest',
    page: toInt(first(raw.page)) ?? 1,
  };
}

export function catalogHref(p: CatalogParams): string {
  const sp = new URLSearchParams();
  if (p.q) sp.set('q', p.q);
  if (p.cat) sp.set('cat', String(p.cat));
  if (p.type) sp.set('type', String(p.type));
  if (p.avail) sp.set('avail', '1');
  if (p.sort !== 'newest') sp.set('sort', p.sort);
  if (p.page > 1) sp.set('page', String(p.page));
  const qs = sp.toString();
  return qs ? `/books?${qs}` : '/books';
}
