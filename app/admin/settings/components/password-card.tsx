import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import ChangePassForm from './password-form';
import { LockKeyhole } from 'lucide-react';

export default function PasswordCard() {
  return (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle className="flex text-lg leading-snug items-center gap-2">
          <LockKeyhole className="h-5 w-5 text-emerald-600" />
          Keamanan Akun Anda
        </CardTitle>
        <CardDescription className="text-sm md:text-sm">
          Ubah password secara berkala untuk menjaga keamanan akun.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 ">
        <ChangePassForm />
      </CardContent>
    </Card>
  );
}
