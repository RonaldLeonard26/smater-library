import { useState } from 'react';
import {
  ChangePasswordForm,
  changePasswordSchema,
  ChangePasswordValues,
} from '../schemas/validation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { authServices } from '@/services/auth.service';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

type PasswordFieldKey = 'currentPassword' | 'newPassword' | 'confirmPassword';
export default function useChangePassword() {
  const [visiblePassword, setVisiblePassword] = useState({
    currentPassword: false,
    newPassword: false,
    confirmPassword: false,
  });

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ChangePasswordForm>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  });

  const toggleVisibility = (key: PasswordFieldKey) => {
    setVisiblePassword((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const { mutate: handleUpdatePassword, isPending } = useMutation({
    mutationFn: (data: ChangePasswordValues) =>
      authServices.updatePassword(data),
    onSuccess: () => {
      toast.success('Password berhasil diperbarui');
      reset();
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Gagal memperbarui password');
    },
  });

  const onSubmit = (data: ChangePasswordValues) => {
    handleUpdatePassword(data);
  };

  return {
    visiblePassword,
    toggleVisibility,
    control,
    handleSubmit,
    isPending,
    onSubmit,
    errors,
    reset,
  };
}
