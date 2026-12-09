import { BooksFormOutput } from '@/app/admin/books/components/validation';
import { supabase } from '@/lib/supabase/client';
import { BookColumn } from '@/types/books';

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
  async update(
    id: string,
    oldCoverUrl: string,
    p: {
      title: string;
      publisher: string;
      authors: string;
      isbn: string;
      cover_url: unknown;
    },
  ) {
    let coverUrl = oldCoverUrl;
    let newPath: string | null = null;

    if (p.cover_url instanceof File) {
      const up = await this.uploadCover(p.cover_url, p.title); // mengembalikan { url, path }
      coverUrl = up.url;
      newPath = up.path;
    }

    const { data, error } = await supabase
      .from('books')
      .update({
        title: p.title,
        publisher: p.publisher,
        authors: p.authors,
        isbn: p.isbn,
        cover_url: coverUrl,
      })
      .eq('id', id)
      .select('id');

    if (error || !data?.length) {
      if (newPath) await supabase.storage.from('covers').remove([newPath]); // batalkan upload
      throw new Error(
        error?.message ?? 'Buku tidak ditemukan atau tidak bisa diubah.',
      );
    }

    if (newPath) {
      const oldPath = oldCoverUrl.split('/covers/')[1];
      if (oldPath) await supabase.storage.from('covers').remove([oldPath]);
    }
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
      id, title, authors, isbn, publisher, cover_url,
      category_id, type_id,
      categories ( id, name, code ),
      category_types!books_type_matches_category ( id, name, code ),
      book_copies ( id, barcode, status )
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

    const one = <T>(v: T | T[] | null | undefined) =>
      Array.isArray(v) ? (v[0] ?? null) : (v ?? null);

    const normalizedData: BookColumn[] = (data ?? []).map((book) => ({
      ...book,
      categories: one(book.categories),
      category_types: one(book.category_types),
      copies: book.book_copies?.length ?? 0,
    }));

    return { data: normalizedData, total: count ?? 0 };
  },
};
