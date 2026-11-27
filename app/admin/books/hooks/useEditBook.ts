import { BookColumn } from '@/types/books';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  EditBookFormInput,
  EditBookFormOutput,
  editBookSchema,
} from '../components/validation';
import { useFieldArray, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { joinField, splitField } from '@/components/common/book-fields';
import { toast } from 'sonner';
import { booksServices } from '@/services/books.service';

export default function useEditBook({
  book,
  onSuccess,
}: {
  book: BookColumn;
  onSuccess?: () => void;
}) {
  const queryClient = useQueryClient();

  const form = useForm<EditBookFormInput, unknown, EditBookFormOutput>({
    resolver: zodResolver(editBookSchema),
    defaultValues: {
      title: book?.title,
      publisher: book?.publisher,
      cover_url: book?.cover_url,
      authors: splitField(book?.authors).map((name) => ({ name })),
      isbn: splitField(book?.isbn).map((value) => ({ value })),
    },
  });

  const authorsArray = useFieldArray({
    control: form.control,
    name: 'authors',
  });
  const isbnArray = useFieldArray({ control: form.control, name: 'isbn' });

  const { mutate, isPending } = useMutation({
    mutationFn: (v: EditBookFormOutput) =>
      booksServices.update(book.id, book.cover_url, {
        title: v.title,
        publisher: v.publisher,
        authors: joinField(v.authors.map((a) => a.name)),
        isbn: joinField(v.isbn.map((i) => i.value)),
        cover_url: v.cover_url, // string lama atau File baru
      }),
    onSuccess: () => {
      toast.success('Buku diperbarui');
      queryClient.invalidateQueries({ queryKey: ['books'] });
      onSuccess?.();
    },
    onError: (e) => toast.error(e.message),
  });

  return {
    form,
    authorsArray,
    isbnArray,
    handleUpdate: form.handleSubmit((v) => mutate(v)),
    isPending,
    errors: form.formState,
  };
}
