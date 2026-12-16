import { Button } from '@/components/ui/button';

import useStudentLogin from '../hooks/use-student-login';
import useAdminRegister from '../hooks/use-admin-register';
import { Eye, EyeOff, IdCard, LockKeyhole } from 'lucide-react';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import InputWithIcon from '@/components/common/input-with-icon';
import { Controller } from 'react-hook-form';

import { Spinner } from '@/components/ui/spinner';

export default function StudentLoginForm() {
  const { handleVisiblePassword, visiblePassword } = useAdminRegister();
  const { control, handleSubmit, isPendingStudentLogin, handleStudentLogin } =
    useStudentLogin();
  return (
    <form onSubmit={handleSubmit(handleStudentLogin)} className="grid gap-4">
      <Controller
        control={control}
        name="identifier"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid} className="space-y-1.5">
            <FieldLabel className="text-xs font-medium text-slate-700">
              NISN / NIS
            </FieldLabel>
            <InputWithIcon
              {...field}
              type="text"
              leftIcon={<IdCard className="h-4 w-4" />}
              aria-invalid={fieldState.invalid}
              placeholder="Masukan NISN atau NIS"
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
          <Field data-invalid={fieldState.invalid} className="space-y-1.5">
            <div className="flex items-center justify-between">
              <FieldLabel className="text-xs font-medium text-slate-700">
                Password
              </FieldLabel>
              <button
                type="button"
                className="text-xs font-medium text-teal-600 hover:text-teal-700 hover:underline"
              >
                Lupa Password?
              </button>
            </div>

            <InputWithIcon
              {...field}
              type={visiblePassword.password ? 'text' : 'password'}
              placeholder="••••••••"
              leftIcon={<LockKeyhole className="h-4 w-4" />}
              aria-invalid={fieldState.invalid}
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

      <Button
        type="submit"
        variant="outline"
        className="mt-2 w-full bg-teal-600 text-white hover:bg-teal-700"
        disabled={isPendingStudentLogin}
      >
        {isPendingStudentLogin ? <Spinner className="size-5" /> : 'Masuk'}
      </Button>
    </form>
  );
}
