import { Button } from '@/components/ui/button';
import useStudentRegister from '../hooks/use-student-register';
import { Spinner } from '@/components/ui/spinner';
import { Eye, EyeOff, IdCard, LockKeyhole, Mail, User } from 'lucide-react';
import useAdminRegister from '../hooks/use-admin-register';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import InputWithIcon from '@/components/common/input-with-icon';
import { Controller } from 'react-hook-form';

export default function StudentRegisterForm() {
  const {
    control,
    handleSubmit,
    isPendingStudentRegister,
    handleStudentRegister,
  } = useStudentRegister();
  const { handleVisiblePassword, visiblePassword } = useAdminRegister();
  return (
    <form
      onSubmit={handleSubmit(handleStudentRegister)}
      className="grid grid-cols-1 gap-2 sm:grid-cols-2"
    >
      <Controller
        control={control}
        name="fullName"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid} className=" sm:col-span-2">
            <FieldLabel className="text-xs font-medium text-slate-700">
              Nama Lengkap
            </FieldLabel>
            <InputWithIcon
              {...field}
              type="text"
              aria-invalid={fieldState.invalid}
              leftIcon={<User className="h-4 w-4 text-slate-400" />}
              placeholder="Masukan nama lengkap"
              className="text-sm"
            />
            {fieldState.invalid && (
              <FieldError
                className="text-xs text-destructive"
                errors={[fieldState.error]}
              />
            )}
          </Field>
        )}
      />

      <Controller
        control={control}
        name="nisn"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel className="text-xs font-medium text-slate-700">
              NISN
            </FieldLabel>
            <InputWithIcon
              {...field}
              type="text"
              aria-invalid={fieldState.invalid}
              leftIcon={<IdCard className="h-4 w-4 text-slate-400" />}
              placeholder="Masukan NISN"
              className="text-sm"
            />
            {fieldState.invalid && (
              <FieldError
                className="text-xs text-destructive"
                errors={[fieldState.error]}
              />
            )}
          </Field>
        )}
      />

      <Controller
        control={control}
        name="nis"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel className="text-xs font-medium text-slate-700">
              NIS
            </FieldLabel>
            <InputWithIcon
              {...field}
              type="text"
              aria-invalid={fieldState.invalid}
              leftIcon={<IdCard className="h-4 w-4 text-slate-400" />}
              placeholder="Masukan NIS"
              className="text-sm"
            />
            {fieldState.invalid && (
              <FieldError
                className="text-xs text-destructive"
                errors={[fieldState.error]}
              />
            )}
          </Field>
        )}
      />

      <Controller
        control={control}
        name="email"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid} className="sm:col-span-2">
            <FieldLabel className="text-xs font-medium text-slate-700">
              Email
            </FieldLabel>
            <InputWithIcon
              {...field}
              leftIcon={<Mail className="h-4 w-4 text-slate-400" />}
              type="email"
              aria-invalid={fieldState.invalid}
              placeholder="contoh@gmail.com"
              className="text-sm"
            />
            {fieldState.invalid && (
              <FieldError
                className="text-xs text-destructive"
                errors={[fieldState.error]}
              />
            )}
          </Field>
        )}
      />

      <Controller
        control={control}
        name="password"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel className="text-xs font-medium text-slate-700">
              Password
            </FieldLabel>
            <InputWithIcon
              {...field}
              type={visiblePassword.password ? 'text' : 'password'}
              aria-invalid={fieldState.invalid}
              placeholder="••••••••"
              className="text-sm"
              leftIcon={<LockKeyhole className="h-4 w-4 text-slate-400" />}
              rightIcon={
                visiblePassword.password ? (
                  <Eye
                    className="h-4 w-4 cursor-pointer text-slate-400 hover:text-slate-600"
                    onClick={() => handleVisiblePassword('password')}
                  />
                ) : (
                  <EyeOff
                    className="h-4 w-4 cursor-pointer text-slate-400 hover:text-slate-600"
                    onClick={() => handleVisiblePassword('password')}
                  />
                )
              }
            />
            {fieldState.invalid && (
              <FieldError
                className="text-xs text-destructive"
                errors={[fieldState.error]}
              />
            )}
          </Field>
        )}
      />

      <Controller
        control={control}
        name="confirmPassword"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel className="text-xs font-medium text-slate-700">
              Konfirmasi Password
            </FieldLabel>
            <InputWithIcon
              {...field}
              type={visiblePassword.confirmPassword ? 'text' : 'password'}
              placeholder="••••••••"
              className="text-sm"
              leftIcon={<LockKeyhole className="h-4 w-4 text-slate-400" />}
              aria-invalid={fieldState.invalid}
              rightIcon={
                visiblePassword.confirmPassword ? (
                  <Eye
                    className="h-4 w-4 cursor-pointer text-slate-400 hover:text-slate-600"
                    onClick={() => handleVisiblePassword('confirmPassword')}
                  />
                ) : (
                  <EyeOff
                    className="h-4 w-4 cursor-pointer text-slate-400 hover:text-slate-600"
                    onClick={() => handleVisiblePassword('confirmPassword')}
                  />
                )
              }
            />
            {fieldState.error && (
              <FieldError
                className="text-xs text-destructive"
                errors={[fieldState.error]}
              />
            )}
          </Field>
        )}
      />

      <Button
        type="submit"
        disabled={isPendingStudentRegister}
        className="mt-3 w-full bg-teal-600 text-white hover:bg-teal-700 sm:col-span-2"
      >
        {isPendingStudentRegister ? (
          <Spinner className="size-5" />
        ) : (
          'Daftar Sekarang'
        )}
      </Button>
    </form>
  );
}
