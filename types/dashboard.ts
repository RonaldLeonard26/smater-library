export type DashboardOverview = {
  totalBooks: number;
  totalCopies: number;
  availableCopies: number;
  activeLoans: number;
  overdueLoans: number;
  totalWishlists: number;
};

export type TopBorrowedBook = {
  id: string;
  title: string;
  authors: string[];
  categoryName: string;
  totalLoans: number;
};

export type TopWishlistedBook = {
  id: string;
  title: string;
  authors: string[];
  categoryName: string;
  wishlistCount: number;
  availableCopies: number;
};
