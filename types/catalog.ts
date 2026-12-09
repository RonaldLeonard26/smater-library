export type CatalogSort = 'newest' | 'title' | 'popular';

export type CatalogParams = {
  q: string;
  cat: number | null;
  type: number | null;
  avail: boolean;
  sort: CatalogSort;
  page: number;
};

export type Row = {
  id: string;
  title: string;
  authors: string | null;
  cover_url: string | null;
  category_name: string;
  type_name: string | null;
  available_copies: number | string;
  total_copies: number | string;
};

export type CatalogBook = {
  id: string;
  title: string;
  authors: string[];
  coverUrl: string | null;
  category: string;
  availableCopies: number;
  totalCopies: number;
};

export type CatalogResult = {
  items: CatalogBook[];
  total: number;
  failed: boolean;
};

export type CategoryFilter = {
  id: number;
  name: string;
  types: { id: number; name: string }[];
};
