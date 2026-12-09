export interface BookColumn {
  id: string;
  title: string;
  authors: string;
  isbn: string;
  publisher: string;
  cover_url: string;
  category_id?: number;
  type_id: number | null;
  category_types: { id: number; name: string; code: string } | null;
  categories: { id: number; name: string; code: string } | null;
  book_copies: {
    id: string;
    barcode: string;
    status: 'AVAILABLE' | 'BORROWED';
  }[];
}

export interface CreateBookPayload {
  title: string;
  authors: string;
  isbn: string;
  publisher: string;
  category_id: number;
  cover_url: string;
}
