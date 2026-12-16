'use client';

import { Button } from '@/components/ui/button';
import useAdminLogin from '../hooks/use-admin-login';
import { Spinner } from '@/components/ui/spinner';
import { Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react';
import { Controller } from 'react-hook-form';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import InputWithIcon from '@/components/common/input-with-icon';

export default function AdminLoginForm() {
  const {
    handleLogin,
    isPendingAdminLogin,
    control,
    handleSubmit,
    visiblePassword,
    handleVisiblePassword,
  } = useAdminLogin();

  return (
    <form onSubmit={handleSubmit(handleLogin)} className="grid gap-4">
      <Controller
        control={control}
        name="email"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid} className="space-y-1.5">
            <FieldLabel className="text-xs font-medium text-slate-700">
              Email Admin
            </FieldLabel>
            <InputWithIcon
              {...field}
              leftIcon={<Mail className="h-4 w-4 text-slate-400" />}
              type="email"
              aria-invalid={fieldState.invalid}
              placeholder="admin@smatermof.sch.id"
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
                Lupa password?
              </button>
            </div>
            <InputWithIcon
              {...field}
              type={visiblePassword.password ? 'text' : 'password'}
              placeholder="••••••••"
              aria-invalid={fieldState.invalid}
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

      <Button
        type="submit"
        className="mt-2 w-full bg-teal-600 text-white hover:bg-teal-700"
        disabled={isPendingAdminLogin}
      >
        {isPendingAdminLogin ? (
          <Spinner className="size-5" />
        ) : (
          'Masuk ke Dashboard'
        )}
      </Button>
    </form>
  );
}
