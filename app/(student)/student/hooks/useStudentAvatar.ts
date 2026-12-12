// hooks/useStudentAvatar.ts
'use client';

import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Profile } from '@/types/profiles';
import { profilePictureServices } from '@/services/profile.picture.service';

export default function useStudentAvatar(profile: Profile) {
  const qc = useQueryClient();
  // undefined = tidak berubah, File = foto baru, null = dihapus
  const [file, setFile] = useState<File | null | undefined>(undefined);
  const [resetKey, setResetKey] = useState(0);

  const hasChange =
    file instanceof File || (file === null && !!profile.profile_picture);

  const reset = () => {
    setFile(undefined);
    setResetKey((k) => k + 1);
  };

  const { mutate, isPending } = useMutation({
    mutationFn: async () => {
      if (file instanceof File) {
        await profilePictureServices.upload(
          profile.id,
          file,
          profile.profile_picture,
        );
      } else if (file === null && profile.profile_picture) {
        await profilePictureServices.remove(
          profile.id,
          profile.profile_picture,
        );
      }
    },
    onSuccess: () => {
      toast.success('Foto profil diperbarui');
      qc.invalidateQueries({ queryKey: ['my-profile'] });
      qc.invalidateQueries({ queryKey: ['nav-profile'] });
      reset();
    },
    onError: (e: Error) => toast.error(e.message),
  });

  return {
    setFile,
    hasChange,
    save: () => mutate(),
    cancel: reset,
    isPending,
    resetKey,
  };
}
