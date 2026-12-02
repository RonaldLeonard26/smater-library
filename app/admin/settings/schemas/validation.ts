import {
  ACCEPTED_IMAGE_TYPES,
  MAX_FILE_SIZE,
} from '@/constants/list.constants';
import { z } from 'zod';

export const profileInfoSchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(3, 'Minimal 3 karakter')
    .max(60, 'Maksimal 60 karakter'),
  position: z.string().trim().min(1, 'Jabatan wajib di isi'),
  profile_picture: z
    .any()
    .refine(
      (file) =>
        file === null || typeof file === 'string' || file instanceof File,
      'Foto profil wajib diisi',
    )
    .refine(
      (file: File) => !file || ACCEPTED_IMAGE_TYPES.includes(file?.type),
      'Format  harus jpg, jpeg, or png',
    )
    .refine((file: File) => file?.size <= MAX_FILE_SIZE, 'Ukuran maksimal 2MB'),
});

export type ProfileInfoForm = z.infer<typeof profileInfoSchema>;

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Password saat ini wajib diisi'),
    newPassword: z.string().min(8, 'Minimal 8 karakter'),
    confirmPassword: z.string(),
  })
  .refine((d) => d.newPassword === d.confirmPassword, {
    message: 'Konfirmasi password tidak sama',
    path: ['confirmPassword'],
  })
  .refine((d) => d.newPassword !== d.currentPassword, {
    message: 'Password baru harus berbeda dari yang lama',
    path: ['newPassword'],
  });

export type ChangePasswordForm = z.infer<typeof changePasswordSchema>;

export type ChangePasswordValues = Omit<ChangePasswordForm, 'confirmPassword'>;
