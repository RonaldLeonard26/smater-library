import { ArrowRight, Loader2, LogOut, RotateCcw } from 'lucide-react';
import { CONFIG } from './config';
import { Button } from '@/components/ui/button';
import { RegistrationStatus } from '@/types/student';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

interface StatusContentProps {
  status: RegistrationStatus;
  isFetching: boolean;
  isLoggingOut: boolean;
  isReRegistering: boolean;
  onLogOut: () => void;
  onContinue: () => void;
  onReRegister: () => void;
}

export default function StatusContent(props: StatusContentProps) {
  const {
    status,
    isFetching,
    isLoggingOut,
    isReRegistering,
    onContinue,
    onLogOut,
    onReRegister,
  } = props;
  const { icon: Icon, title, description, iconClass } = CONFIG[status];
  return (
    <>
      <div className={`rounded-full p-4 ${iconClass}`}>
        <Icon className="size-10" />
      </div>

      <div className="space-y-2">
        <h1 className="text-xl font-semibold">{title}</h1>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>

      {status === 'PENDING' && (
        <p className="flex items-center gap-2 text-xs text-muted-foreground">
          <Loader2
            className={`size-3 ${isFetching ? 'animate-spin' : 'opacity-0'}`}
          />
          Status diperbarui otomatis
        </p>
      )}

      <div className="flex w-full flex-col gap-2">
        {status === 'ACTIVE' && (
          <Button onClick={onContinue} className="w-full">
            Masuk ke beranda
            <ArrowRight className="size-4" />
          </Button>
        )}

        {status === 'REJECTED' && (
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button className="w-full" disabled={isReRegistering}>
                {isReRegistering ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <RotateCcw className="size-4" />
                )}
                Daftar ulang
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Daftar ulang?</AlertDialogTitle>
                <AlertDialogDescription>
                  Akun yang ditolak ini akan dihapus, lalu kamu bisa mendaftar
                  lagi dengan email yang sama dan data yang benar. Tindakan ini
                  tidak bisa dibatalkan.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Batal</AlertDialogCancel>
                <AlertDialogAction onClick={onReRegister}>
                  Ya, hapus dan daftar ulang
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        )}

        {/* <Button
          variant={status === 'ACTIVE' ? 'ghost' : 'outline'}
          onClick={onLogOut}
          disabled={isLoggingOut}
          className="w-full"
        >
          {isLoggingOut ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <LogOut className="size-4" />
          )}
          Keluar
        </Button> */}
      </div>
    </>
  );
}
