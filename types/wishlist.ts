export type WishlistBook = {
  id: string;
  title: string;
  authors: string[];
  coverUrl: string | null;
  category: string;
  availableCopies: number;
  totalCopies: number;
};

export type WishRow = {
  id: string;
  title: string;
  authors: string | null;
  cover_url: string | null;
  category_name: string;
  type_name: string | null;
  available_copies: number | string;
  total_copies: number | string;
};
