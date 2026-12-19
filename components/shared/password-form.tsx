'use client';
import InputWithIcon from '@/components/common/input-with-icon';
import useChangePassword from '@/components/hooks/useChangePassword';
import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Spinner } from '@/components/ui/spinner';
import { Eye, EyeOff, LockKeyhole } from 'lucide-react';
import { Controller } from 'react-hook-form';

export default function ChangePassForm() {
  const {
    visiblePassword,
    toggleVisibility,
    control,
    handleSubmit,
    isPending,
    onSubmit,
    reset,
  } = useChangePassword();
  return (
    <form className="space-y-3" onSubmit={handleSubmit(onSubmit)}>
      <Controller
        control={control}
        name="currentPassword"
        render={({ field, fieldState }) => (
          <Field>
            <FieldLabel>Password</FieldLabel>
            <InputWithIcon
              {...field}
              aria-invalid={fieldState.invalid}
              leftIcon={<LockKeyhole className="h-4 w-4" />}
              placeholder="••••••••"
              type={visiblePassword.currentPassword ? 'text' : 'password'}
              rightIcon={
                visiblePassword.currentPassword ? (
                  <Eye
                    className="h-4 w-4 cursor-pointer text-muted-foreground"
                    onClick={() => toggleVisibility('currentPassword')}
                  />
                ) : (
                  <EyeOff
                    className="h-4 w-4 cursor-pointer text-muted-foreground"
                    onClick={() => toggleVisibility('currentPassword')}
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
        name="newPassword"
        render={({ field, fieldState }) => (
          <Field>
            <FieldLabel>Password Baru</FieldLabel>
            <InputWithIcon
              {...field}
              aria-invalid={fieldState.invalid}
              leftIcon={<LockKeyhole className="h-4 w-4" />}
              placeholder="••••••••"
              type={visiblePassword.newPassword ? 'text' : 'password'}
              rightIcon={
                visiblePassword.newPassword ? (
                  <Eye
                    className="h-4 w-4 cursor-pointer text-muted-foreground"
                    onClick={() => toggleVisibility('newPassword')}
                  />
                ) : (
                  <EyeOff
                    className="h-4 w-4 cursor-pointer text-muted-foreground"
                    onClick={() => toggleVisibility('newPassword')}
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
          <Field>
            <FieldLabel>Konfirmasi Password</FieldLabel>
            <InputWithIcon
              {...field}
              aria-invalid={fieldState.invalid}
              leftIcon={<LockKeyhole className="h-4 w-4" />}
              placeholder="••••••••"
              type={visiblePassword.confirmPassword ? 'text' : 'password'}
              rightIcon={
                visiblePassword.confirmPassword ? (
                  <Eye
                    className="h-4 w-4 cursor-pointer text-muted-foreground"
                    onClick={() => toggleVisibility('confirmPassword')}
                  />
                ) : (
                  <EyeOff
                    className="h-4 w-4 cursor-pointer text-muted-foreground"
                    onClick={() => toggleVisibility('confirmPassword')}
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

      <div className="flex items justify-end mt-4 gap-2">
        <Button
          type="button"
          onClick={() => reset()}
          variant="destructive"
          disabled={isPending}
        >
          Batal
        </Button>
        <Button type="submit" disabled={isPending}>
          {isPending ? <Spinner className="size-6" /> : 'Simpan'}
        </Button>
      </div>
    </form>
  );
}
