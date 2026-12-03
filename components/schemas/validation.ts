import z from 'zod';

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
