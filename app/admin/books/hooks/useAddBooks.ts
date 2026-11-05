import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useFieldArray, useForm } from 'react-hook-form';
import {
  BooksFormInput,
  BooksFormOutput,
  booksSchema,
} from '../components/validation';
import { zodResolver } from '@hookform/resolvers/zod';
import { booksServices } from '@/services/books.service';
import { toast } from 'sonner';

interface PropsTypes {
  onSuccess: () => void;
}

const emptyBook = {
  title: '',
  authors: [{ name: '' }],
  isbn: [{ value: '' }],
  publisher: '',
  copies: 0,
  type_id: null,
  cover_url: null,
  category_id: undefined,
};

export default function useAddBooks(props: PropsTypes) {
  const { onSuccess } = props;
  const queryQlient = useQueryClient();

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    setError,
  } = useForm<BooksFormInput, unknown, BooksFormOutput>({
    resolver: zodResolver(booksSchema),
    defaultValues: { books: [emptyBook] },
  });
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'books',
  });

  const { mutate, isPending: isPendingAddBooks } = useMutation({
    mutationFn: (payload: BooksFormOutput) =>
      booksServices.createBooks(payload),
    onError: (error) => {
      toast.error(error.message || 'Gagal menambahkan buku!');
    },
    onSuccess: () => {
      toast.success('Buku berhasil ditambahkan ');
      reset();
      queryQlient.invalidateQueries({ queryKey: ['books'] });

      if (onSuccess) onSuccess();
    },
  });

  return {
    control,
    handleSubmit,
    errors,
    isPendingAddBooks,
    mutate,
    setError,

    fields,
    append,
    remove,
    setValue,
  };
}
