'use client';

import InputWithIcon from '@/components/common/input-with-icon';
import InputFile from '@/components/input-file';
import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { IdCard, Mail, User } from 'lucide-react';
import { Profile } from '@/types/profiles';
import { Controller } from 'react-hook-form';
import { Spinner } from '@/components/ui/spinner';
import { useState } from 'react';
import useProfileForm from '../hooks/useProfileForm';

export default function ProfileForm({ profile }: { profile: Profile }) {
  const [resetKey, setResetKey] = useState(0);
  const { control, save, cancel, isPending } = useProfileForm(profile);
  const handleCancel = () => {
    cancel(); // form.reset()
    setResetKey((k) => k + 1);
  };
  return (
    <form className="grid gap-3" onSubmit={save}>
      <Controller
        control={control}
        name="profile_picture"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <InputFile
              key={resetKey}
              variant="avatar"
              name={field.name}
              onChange={field.onChange}
              defaultValue={profile.profile_picture ?? undefined}
              disabled={isPending}
            />
            {fieldState.invalid && (
              <FieldError
                errors={[fieldState.error]}
                className="text-xs text-destructive"
              />
            )}
          </Field>
        )}
      />
      <Controller
        control={control}
        name="full_name"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel>Nama</FieldLabel>
            <InputWithIcon
              {...field}
              leftIcon={<User className="h-4 w-4" />}
              disabled={isPending}
            />
            {fieldState.invalid && (
              <FieldError
                errors={[fieldState.error]}
                className="text-xs text-destructive"
              />
            )}
          </Field>
        )}
      />

      <Field>
        <FieldLabel>Email</FieldLabel>
        <InputWithIcon
          leftIcon={<Mail className="h-4 w-4" />}
          value={profile.email}
          readOnly
          disabled
        />
      </Field>

      <Controller
        control={control}
        name="position"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel>Jabatan</FieldLabel>
            <InputWithIcon
              {...field}
              leftIcon={<IdCard className="h-4 w-4" />}
              disabled={isPending}
            />
            {fieldState.invalid && (
              <FieldError
                errors={[fieldState.error]}
                className="text-xs text-destructive"
              />
            )}
          </Field>
        )}
      />

      <div className="sticky bottom-0 -mx-4 flex justify-end items-center gap-2 border-t px-4 pt-3">
        <Button
          type="button"
          variant="destructive"
          onClick={handleCancel}
          disabled={isPending}
        >
          Batal
        </Button>
        <Button type="submit" disabled={isPending}>
          {isPending ? <Spinner /> : 'Simpan'}
        </Button>
      </div>
    </form>
  );
}
