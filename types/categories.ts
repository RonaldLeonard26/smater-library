export type CategoryColumn = {
  id: number;
  name: string;
  duration_days: number;
  fine_amount: number;
  duration_options: number[];
  code: string;
  category_types: { id: number; name: string }[];
};

export type Category = {
  id: number;
  name: string;
  duration_days: number;
  duration_options: string[];
  fine_amount: number;
  code: string;
  category_types: {
    id: number;
    category_id: number;
    name: string;
  }[];
};
