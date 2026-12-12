'use client';

import { Camera, IdCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
// sesuaikan path
import useStudentAvatar from '../hooks/useStudentAvatar';
import { Profile } from '@/types/profiles';
import InputFile from '@/components/input-file';

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-2 border-b py-2.5 last:border-0">
      <dt className="text-sm text-slate-500">{label}</dt>
      <dd className="truncate text-sm font-medium text-slate-800">
        {value || '-'}
      </dd>
    </div>
  );
}

export default function ProfileTab({ profile }: { profile: Profile }) {
  const { setFile, hasChange, save, cancel, isPending, resetKey } =
    useStudentAvatar(profile);

  return (
    <div className="grid items-start gap-4 md:grid-cols-2">
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Camera className="size-5 text-primary" /> Foto Profil
          </CardTitle>
          <CardDescription>
            Unggah foto agar mudah dikenali petugas.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <InputFile
            key={`${resetKey}-${profile.profile_picture ?? 'none'}`}
            variant="avatar"
            name="profile_picture"
            defaultValue={profile.profile_picture ?? undefined}
            onChange={setFile}
            disabled={isPending}
          />
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={cancel}
              disabled={!hasChange || isPending}
            >
              Batal
            </Button>
            <Button
              type="button"
              onClick={save}
              disabled={!hasChange || isPending}
            >
              {isPending ? <Spinner className="size-5" /> : 'Simpan'}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <IdCard className="size-5 text-primary" /> Data Diri
          </CardTitle>
          <CardDescription>
            Data ini hanya bisa diubah oleh admin perpustakaan.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <dl>
            <Row label="Nama" value={profile.full_name} />
            <Row label="NIS" value={profile.nis ?? ''} />
            <Row label="NISN" value={profile.nisn ?? ''} />
            <Row label="Email" value={profile.email} />
            <div className="flex items-center justify-between gap-4 py-2.5">
              <dt className="text-sm text-slate-500">Status</dt>
              <dd>
                <Badge
                  variant="outline"
                  className="border-teal-200 bg-teal-50 text-teal-700"
                >
                  Aktif
                </Badge>
              </dd>
            </div>
          </dl>
          <p className="mt-3 text-xs text-muted-foreground">
            Ada data yang salah? Hubungi petugas perpustakaan.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
