import { useForm } from 'react-hook-form';
import {
  StudentRegisterForm,
  studentRegisterSchema,
  StudentRegisterSchema,
} from '../validation/student-validation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { authStudentService } from '@/services/auth.student.service';
import { useRouter } from 'next/navigation';

export default function useStudentRegister() {
  const router = useRouter();
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<StudentRegisterSchema>({
    resolver: zodResolver(studentRegisterSchema),
    defaultValues: {
      fullName: '',
      nisn: '',
      nis: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const { mutate: mutateStudentRegister, isPending: isPendingStudentRegister } =
    useMutation({
      mutationFn: async (payload: StudentRegisterForm) =>
        authStudentService.register(payload),

      onError: (error) => {
        toast.error(error.message || 'Gagal melakukan pendaftaran');
      },
      onSuccess: () => {
        toast.success('Periksa email untuk melakukan konfirmasi');
        reset();
        router.replace('/auth/activation');
      },
    });

  const handleStudentRegister = (data: StudentRegisterForm) =>
    mutateStudentRegister(data);
  return {
    control,
    handleSubmit,
    errors,
    isPendingStudentRegister,
    handleStudentRegister,
  };
}
