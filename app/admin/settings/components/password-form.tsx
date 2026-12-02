import InputWithIcon from '@/components/common/input-with-icon';
import { Button } from '@/components/ui/button';
import { Field, FieldLabel } from '@/components/ui/field';
import { LockKeyhole } from 'lucide-react';

export default function ChangePassForm() {
  return (
    <form className="grid space-y-3">
      <Field>
        <FieldLabel>Password Lama</FieldLabel>
        <InputWithIcon leftIcon={<LockKeyhole className="h-4 w-4" />} />
      </Field>
      <Field>
        <FieldLabel>Password Baru</FieldLabel>
        <InputWithIcon leftIcon={<LockKeyhole className="h-4 w-4" />} />
      </Field>
      <Field>
        <FieldLabel>Konfirmasi Password</FieldLabel>
        <InputWithIcon leftIcon={<LockKeyhole className="h-4 w-4" />} />
      </Field>

      <div className="flex gap-2 justify-end">
        <Button variant="destructive">Batal</Button>
        <Button>Simpan</Button>
      </div>
    </form>
  );
}
