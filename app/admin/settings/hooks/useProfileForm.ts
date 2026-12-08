'use client';

import { authServices } from '@/services/auth.service';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { ProfileInfoForm, profileInfoSchema } from '../schemas/validation';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { profilePictureServices } from '@/services/profile.picture.service';
import { Profile } from '@/types/profiles';

export default function useProfileForm(profile: Profile) {
  const queryClient = useQueryClient();

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProfileInfoForm>({
    resolver: zodResolver(profileInfoSchema),
    defaultValues: {
      full_name: profile.full_name,
      position: profile.position ?? '',
      profile_picture: profile.profile_picture,
    },
  });

  const { mutate: save, isPending } = useMutation({
    mutationFn: async (v: ProfileInfoForm) => {
      const textChanged =
        v.full_name !== profile.full_name ||
        v.position !== (profile.position ?? '');

      if (textChanged) {
        await authServices.updateName(profile.id, v.full_name, v.position);
      }

      if (v.profile_picture instanceof File) {
        await profilePictureServices.upload(
          profile.id,
          v.profile_picture,
          profile.profile_picture,
        );
      } else if (v.profile_picture === null && profile.profile_picture) {
        await profilePictureServices.remove(
          profile.id,
          profile.profile_picture,
        );
      }
    },
    onSuccess: () => {
      toast.success('Profile berhasil diperbarui');
      queryClient.invalidateQueries({ queryKey: ['my-profile'] });
      queryClient.invalidateQueries({ queryKey: ['nav-profile'] });
    },
    onError: (e) => toast.error(e.message),
  });
  const cancel = () =>
    reset({
      full_name: profile.full_name,
      position: profile.position ?? '',
      profile_picture: profile.profile_picture, // string URL atau null
    });

  return {
    control,
    save: handleSubmit((v) => save(v)),
    cancel,
    isPending,
    errors,
  };
}
