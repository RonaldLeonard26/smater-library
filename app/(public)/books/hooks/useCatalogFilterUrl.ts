import { CatalogParams } from '@/types/catalog';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState, useTransition } from 'react';
import { catalogHref } from '../components/catalog-params';
import useDebounce from '@/components/hooks/useDebounce';

export default function useCatalogFilterUrl(current: CatalogParams) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [text, setText] = useState(current.q);
  const debounceText = useDebounce(text, 400);
  const lastPushed = useRef(current.q);

  const push = useCallback(
    (update: Partial<CatalogParams>) => {
      startTransition(() => {
        // setiap ada perubahan filter/kata kunci hal selalu di reset ke 1
        router.replace(catalogHref({ ...current, page: 1, ...update }), {
          scroll: false,
        });
      });
    },
    [current, router],
  );

  //=========Kirim ke URL setelah nilai debounce berubah======//
  useEffect(() => {
    const value = debounceText.trim();
    if (value === lastPushed.current) return;
    lastPushed.current = value;
    push({ q: value });
  }, [debounceText, push]);

  //======Sinkronisasi jika URL berubah dari(tombol back atau reset)====//
  useEffect(() => {
    if (current.q !== lastPushed.current) {
      lastPushed.current = current.q;
      setText(current.q);
    }
  }, [current.q]);

  const reset = () => {
    lastPushed.current = '';
    setText('');
    startTransition(() => router.replace('/books', { scroll: false }));
  };

  return { text, setText, isPending, push, reset };
}
