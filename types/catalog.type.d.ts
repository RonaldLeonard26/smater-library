export interface WishlistItem {
  id: string;
  bookId: string;
  book: CatalogBook;
}

const item = [
  {
    copy_id: 'aa24fd8e-a5e1-4314-b54b-c91c66a8c2ac',
    barcode: 'SM-MAPL-BINDO-0001',
    status: 'AVAILABLE',
    book_id: '1ac4f882-96fb-4af7-8a09-950f239f9319',
    title: 'Pendidikan Pancasila',
    authors: 'Dwi Astuti',
    cover_url:
      'https://sccbgwbmuusfnqunmuxr.supabase.co/storage/v1/object/public/covers/1793976662156_pendidikan_pancasila_J0HLQG.jpg',
    category_id: 12,
    category_name: 'Mapel',
    duration_days: 1,
    fine_amount: 2000,
    duration_options: [1, 365],
    available_stock: 5,
  },
];
