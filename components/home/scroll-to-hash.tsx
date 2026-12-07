'use client';

import { useEffect } from 'react';

export default function ScrollToHash() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;

    // tunggu satu frame supaya layout selesai
    const t = setTimeout(() => {
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 300);

    return () => clearTimeout(t);
  }, []);

  return null;
}
