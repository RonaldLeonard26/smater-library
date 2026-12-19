export type ShelfRow = {
  id: string;
  title: string;
  authors: string | null;
  cover_url: string | null;
  category_name: string;
  type_name: string | null;
  available_copies: number | string;
  total_loans?: number | string;
};

export type ShelfBook = {
  id: string;
  title: string;
  authors: string[];
  coverUrl: string | null;
  category: string;
  availableCopies: number;
  totalLoans?: number;
};

export type StaffRow = {
  full_name: string;
  position: string | null;
  profile_picture: string | null;
};

export type RankRow = {
  display_name: string;
  profile_picture: string | null;
  total_borrowed?: number | string;
  total_visits?: number | string;
};

export type PublicStats = {
  monthVisits: number;
  totalVisits: number;
  totalBorrowed: number;
  totalBooks: number;
};

export type Staff = { name: string; position: string; photo: string | null };
export type RankItem = { name: string; photo: string | null; total: number };
