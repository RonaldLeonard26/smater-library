import {
  BooksFormOutput,
  EditBookFormOutput,
} from '@/app/admin/books/components/validation';
import { supabase } from '@/lib/supabase/client';
import { BookColumn, CatalogBook, CatalogBookParams } from '@/types/books';

export const booksServices = {
  //1.upload cover
  async uploadCover(file: File, title: string) {
    const fileExt = file.name.split('.').pop();
    const safeTitle = title.replace(/[^a-z0-9]/gi, '_').toLowerCase();
    const timestamp = Date.now();
    const uniqueString = Math.random()
      .toString(36)
      .substring(2, 8)
      .toUpperCase();

    // Menggabungkan menjamin tidak akan ada nama file yang kembar dalam satu klik submit
    const fileName = `${timestamp}_${safeTitle}_${uniqueString}.${fileExt}`;
    const { data, error: storageError } = await supabase.storage
      .from('covers')
      .upload(fileName, file);
    if (storageError) throw new Error(`Upload image: ${storageError.message}`);
    //ambil public url
    const {
      data: { publicUrl },
    } = supabase.storage.from('covers').getPublicUrl(fileName);

    return { url: publicUrl, path: fileName };
  },

  async createBooks(payload: BooksFormOutput) {
    const uploaded: string[] = [];
    try {
      const items = [];
      for (const item of payload.books) {
        const { url, path } = await this.uploadCover(
          item.cover_url as File,
          item.title,
        );
        uploaded.push(path);
        items.push({
          title: item.title,
          authors: item.authors.map((a) => a.name).join(' | '),
          isbn: item.isbn.map((i) => i.value).join(' | '),
          publisher: item.publisher,
          category_id: item.category_id,
          type_id: item.type_id ?? null,
          copies: item.copies,
          cover_url: url,
        });
      }

      const { data, error } = await supabase.rpc('create_books', {
        p_books: items,
      });
      if (error) throw new Error(error.message);

      // cover milik buku yang sudah ada tidak terpakai
      const unused = (data as { index: number; created: boolean }[])
        .filter((r) => !r.created)
        .map((r) => uploaded[r.index]);
      if (unused.length) await supabase.storage.from('covers').remove(unused);
    } catch (e) {
      if (uploaded.length)
        await supabase.storage.from('covers').remove(uploaded);
      throw e;
    }
  },

  // 5.update
  async update(id: string, payload: EditBookFormOutput) {
    const { data, error } = await supabase
      .from('books')
      .update(payload)
      .eq('id', id)
      .select();

    if (error) {
      if (error.code === '23505') {
        throw new Error('Book is available');
      }
      throw new Error(error?.message);
    }
    return data;
  },

  // 6.remove
  async remove(id: string) {
    const { data, error } = await supabase.from('books').delete().eq('id', id);

    if (error) throw new Error(error.message);
    return data;
  },

  //7.Fungsi get data buku
  async getAll(page: number, limit: number, search: string) {
    const from = page * limit;
    const to = from + limit - 1;
    let query = supabase.from('books').select(
      `
      id,
      title,
      authors,
      isbn,
      publisher,
      cover_url,
      category_id,
      categories (
        id,
        name
      ),
      book_copies (
        id,
        barcode,
        status
      )
    `,
      { count: 'exact' },
    );
    // buang karakter yang merusak sintaks filter PostgREST
    const keyword = search.trim().replace(/[%,()\\]/g, '');
    if (keyword) {
      const pattern = `%${keyword}%`;
      query = query.or(
        [
          `title.ilike.${pattern}`,
          `authors.ilike.${pattern}`,
          `isbn.ilike.${pattern}`,
          `publisher.ilike.${pattern}`,
        ].join(','),
      );
    }

    const { data, error, count } = await query
      .range(from, to)
      .order('id', { ascending: false });

    if (error) throw new Error(error.message);

    const normalizedData: BookColumn[] =
      data?.map((book) => ({
        ...book,
        categories: Array.isArray(book.categories)
          ? book.categories[0]
          : book.categories,

        copies: book.book_copies?.length ?? 0,
        book_copies: book.book_copies,
      })) ?? [];

    return { data: normalizedData, total: count ?? 0 };
  },

  async getCatalogBooks({
    page,
    limit,
    search = '',
    categories = [],
  }: CatalogBookParams) {
    const from = page * limit;
    const to = from + limit - 1;

    let query = supabase.from('books').select(
      `id,
    title,
    authors,
    cover_url,
    categories (
      id,
      name
    ),
    book_copies (
      status
    )`,
      { count: 'exact' },
    );

    if (search) {
      query = query.or(`title.ilike.%${search}%,author.ilike.%${search}%`);
    }

    if (categories.length > 0) {
      query = query.in('category_id', categories);
    }

    const { data, error, count } = await query
      .range(from, to)
      .order('id', { ascending: false });

    if (error) throw new Error(error.message);

    const normalized: CatalogBook[] =
      data?.map((book) => ({
        id: book.id,
        title: book.title,
        authors: book.authors,
        cover_url: book.cover_url,
        categories: Array.isArray(book.categories)
          ? book.categories[0]
          : book.categories,
        availableCopies:
          book.book_copies?.filter((copy) => copy.status === 'AVAILABLE')
            .length ?? 0,
      })) ?? [];

    return { data: normalized, total: count ?? 0 };
  },
};
