import { useState } from 'react';
import usePublicVisibility from '../hooks/usePublicVisibility';
import { Globe } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '../ui/alert-dialog';
import { Switch } from '../ui/switch';

interface PublicVisibilityProps {
  userId: string;
  name: string;
  checked: boolean;
  disabled?: boolean;
  kind: 'student' | 'staff';
}

export default function PublicVisibilityToogle({
  checked,
  disabled,
  kind,
  name,
  userId,
}: PublicVisibilityProps) {
  const { mutate, isPending } = usePublicVisibility();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const onToggle = (next: boolean) => {
    if (next)
      setConfirmOpen(true); // menyalakan: minta konfirmasi
    else mutate({ userId, visible: false }); // mematikan: langsung
  };

  return (
    <>
      <div className="flex items-center justify-between gap-4 rounded-lg border p-4">
        <div className="flex items-start gap-3">
          <Globe className="mt-0.5 size-5 text-primary" />
          <div className="space-y-0.5">
            <p className="text-sm font-medium">Tampilkan di halaman publik</p>
            <p className="text-xs text-muted-foreground">
              {kind === 'student'
                ? 'Nama singkat dan foto siswa dapat muncul di daftar pembaca dan pengunjung teraktif.'
                : 'Nama, jabatan, dan foto tampil di bagian Tentang Kami.'}
            </p>
            {disabled && (
              <p className="text-xs text-amber-600">
                Hanya akun aktif yang bisa ditampilkan.
              </p>
            )}
          </div>
        </div>
        <Switch
          checked={checked}
          onCheckedChange={onToggle}
          disabled={disabled || isPending}
          aria-label="Tampilkan di halaman publik"
        />
      </div>

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Tampilkan {name} di halaman publik?
            </AlertDialogTitle>
            <AlertDialogDescription>
              Nama singkat dan foto akan terlihat oleh siapa pun di internet.
              Foto yang sudah terlihat bisa tersimpan orang lain walau nanti
              disembunyikan. Pastikan sudah ada persetujuan.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Batal</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => mutate({ userId, visible: true })}
            >
              Ya, tampilkan
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
