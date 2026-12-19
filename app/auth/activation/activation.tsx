import { Card, CardContent } from '@/components/ui/card';
import { MailCheck } from 'lucide-react';
import Link from 'next/link';

export default function Activation() {
  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-sm">
        <CardContent className="flex flex-col items-center gap-5 p-8 text-center">
          <div className="rounded-full bg-emerald-100 p-4 text-primary dark:bg-emerald-500/15 dark:text-emerald-400">
            <MailCheck className="size-10" />
          </div>

          <div className="space-y-2">
            <h1 className="text-xl font-semibold">Email</h1>
            <p className="text-sm text-muted-foreground">
              Periksa email untuk melakukan konfirmasi, dan tunggu persetujuan
              admin perpustakaan.
            </p>
            <p className="text-xs text-amber-600">
              Tidak menemukannya? Periksa folder spam.
            </p>
          </div>

          <div className="flex w-full flex-col gap-2 sm:flex-row sm:justify-center">
            <Link
              href="/"
              className="flex items-center justify-center gap-2 rounded-lg border-2 bg-accent p-2 text-sm font-medium text-primary hover:bg-primary hover:text-white"
            >
              Kembali ke Beranda
            </Link>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
