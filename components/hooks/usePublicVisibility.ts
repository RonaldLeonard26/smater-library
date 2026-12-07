'use client';

import { authServices } from '@/services/auth.service';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

export default function usePublicVisibility() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (v: { userId: string; visible: boolean }) =>
      authServices.setPublicVisibility(v.userId, v.visible),

    onSuccess: (_, v) => {
      toast.success(
        v.visible ? 'Akan tampil di halaman publik' : 'Disembunyikan dari halaman publik',
      );
      qc.invalidateQueries({ queryKey: ['students'] });
      qc.invalidateQueries({ queryKey: ['student'] }); // key detail, sesuaikan
      qc.invalidateQueries({ queryKey: ['my-profile'] });
    },
    onError: (e: Error) => toast.error(e.message),
  });
}
